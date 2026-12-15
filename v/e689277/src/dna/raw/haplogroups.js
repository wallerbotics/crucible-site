// Coarse Y and mtDNA haplogroups from a raw file.
// The tree is a published one (see haplotree.json). A call is the deepest branch
// whose defining marker is actually in the file. Missing markers do not block a
// deeper call. An ancestral call on an ancestor does.

import { isVcfText, vcfCall } from './parse.js';

const Y_CHR = new Set(['Y', 'CHRY', '24']);
const MT_CHR = new Set(['MT', 'M', 'CHRM', '26']);

function indexTree(nodes) {
  const rs = new Map();
  const y37 = new Map();
  const y38 = new Map();
  const mt = new Map();
  const name = new Map();
  for (const node of nodes) {
    for (const marker of node.markers) {
      const rec = { marker, node };
      if (marker.rs) rs.set(marker.rs.toLowerCase(), rec);
      if (marker.b37) y37.set(marker.b37, rec);
      if (marker.b38) y38.set(marker.b38, rec);
      if (marker.pos) mt.set(marker.pos, rec);
      // Y exports often name the SNP (M269, +) and omit the rsID.
      if (marker.name && /[A-Z]/i.test(marker.name) && !/^\d+$/.test(marker.name)) name.set(marker.name.toUpperCase(), rec);
    }
  }
  return { rs, y37, y38, mt, name };
}

function stateOf(marker, alleles) {
  const got = [...new Set(alleles)];
  if (got.length !== 1) return null;
  const a = got[0];
  if (a === marker.der) return 'derived';
  if (a === marker.anc) return 'ancestral';
  return null;
}

/** Read only the tree's own markers. Every other line is ignored. */
export function readHaploCalls(text, nodes) {
  const idx = indexTree(nodes);
  const head = text.slice(0, 2500);
  const build38 = /GRCh38|hg38|build 38/i.test(head);
  const vcf = isVcfText(text);
  const observed = new Map();
  let yTested = 0;
  let mtTested = 0;
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const parts = line.split(/[\t,; ]+/).map((s) => s.replace(/^"|"$/g, ''));
    const rsid = (line.match(/rs\d+/i) || [])[0];
    let rec = rsid ? idx.rs.get(rsid.toLowerCase()) : null;
    if (!rec) rec = parts.map((p) => idx.name.get(p.toUpperCase())).find(Boolean) || null;
    const chrom = parts.find((p) => Y_CHR.has(p.toUpperCase()) || MT_CHR.has(p.toUpperCase()));
    const pos = parts.map((p) => (/^\d{3,9}$/.test(p) ? Number(p) : 0)).find((n) => n > 0);
    if (!rec && chrom && pos) {
      const kind = chrom.toUpperCase();
      if (Y_CHR.has(kind)) rec = (build38 ? idx.y38.get(pos) : idx.y37.get(pos)) || idx.y37.get(pos) || idx.y38.get(pos);
      else rec = idx.mt.get(pos);
    }
    if (!rec) continue;
    const sign = parts.map((p) => p.toUpperCase());
    let state = null;
    if (sign.some((p) => p === '+' || p === 'POS' || p === 'POSITIVE' || p === 'DER' || p === 'DERIVED' || p === 'YES')) state = 'derived';
    else if (sign.some((p) => p === '-' || p === 'NEG' || p === 'NEGATIVE' || p === 'ANC' || p === 'ANCESTRAL' || p === 'NO')) state = 'ancestral';
    else {
      // MyHeritage and FamilyTreeDNA write the pair doubled ("CC") even on the Y, which
      // has one copy. 23andMe writes one letter there. Accept both, and let a no-call
      // ("--", "00") fall through as nothing to read.
      // A VCF keeps REF and ALT in their own columns, so the letters on the line are not
      // the sample's call: that comes from GT.
      const alleles = vcf
        ? (vcfCall(parts) || {}).bases || []
        : parts.flatMap((p) => (/^[ACGTDI]{1,2}$/i.test(p) ? [...p.toUpperCase()] : []));
      if (!alleles.length) continue;
      state = stateOf(rec.marker, alleles);
    }
    if (!state) continue;
    const key = `${rec.node.line}:${rec.marker.name}`;
    if (!observed.has(key)) {
      observed.set(key, state);
      if (rec.node.line === 'y') yTested += 1;
      else mtTested += 1;
    }
  }
  return {
    y: callLine(nodes.filter((n) => n.line === 'y'), observed, yTested),
    mt: callLine(nodes.filter((n) => n.line === 'mt'), observed, mtTested),
  };
}

function callLine(nodes, observed, tested) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const status = (node) => {
    const states = node.markers.map((m) => observed.get(`${node.line}:${m.name}`)).filter(Boolean);
    if (!states.length) return 'missing';
    const der = states.includes('derived');
    const anc = states.includes('ancestral');
    if (der && anc) return 'conflict';
    if (der) return 'derived';
    return 'ancestral';
  };
  const blocked = (id) => {
    let parent = byId.get(id)?.parent;
    while (parent) {
      const st = status(byId.get(parent));
      if (st === 'ancestral' || st === 'conflict') return true;
      parent = byId.get(parent)?.parent;
    }
    return false;
  };
  const under = (ancestor, desc) => {
    let parent = byId.get(desc)?.parent;
    while (parent) {
      if (parent === ancestor) return true;
      parent = byId.get(parent)?.parent;
    }
    return false;
  };
  if (!tested) return { haplogroup: null, reason: 'NOT IN THIS FILE', tested: 0, conflict: false };
  const positive = nodes.filter((n) => status(n) === 'derived' && !blocked(n.id));
  if (!positive.length) return { haplogroup: null, reason: 'NO DERIVED MARKER ON THIS TREE', tested, conflict: false };
  const ids = new Set(positive.map((n) => n.id));
  const leaves = positive.filter((n) => ![...ids].some((other) => other !== n.id && under(n.id, other)));
  if (leaves.length === 1) {
    const node = leaves[0];
    const hit = node.markers.filter((m) => observed.get(`${node.line}:${m.name}`) === 'derived').map((m) => m.name);
    return { haplogroup: node.label, marker: hit.join(' '), tested, conflict: false };
  }
  let mrca = leaves[0].id;
  for (const other of leaves.slice(1)) {
    const ancestors = new Set();
    let cursor = mrca;
    while (cursor) { ancestors.add(cursor); cursor = byId.get(cursor)?.parent; }
    cursor = other.id;
    while (cursor && !ancestors.has(cursor)) cursor = byId.get(cursor)?.parent;
    mrca = cursor;
  }
  const node = mrca ? byId.get(mrca) : null;
  return {
    haplogroup: node ? node.label : null,
    marker: '',
    tested,
    conflict: true,
    branches: leaves.map((n) => n.label),
  };
}
