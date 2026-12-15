// Read a raw genotype file down to the ancestry-SNP allow-list.
// Every other line is discarded as it is seen. No genotype is kept unless its
// rsID is on the panel. ClinVar sites are simply not on the panel.

import { Gunzip } from './fflate.js';

const COMPLEMENT = { A: 'T', T: 'A', C: 'G', G: 'C' };
const RS = /rs\d+/i;
const BASE = /[ACGT]/i;

function complement(base) {
  return COMPLEMENT[base] || '';
}

// new Response(decompressionStream).text() throws "Failed to fetch" on a large gzip
// (the FamilyTreeDNA concatenated file). Read the stream directly.
async function readStream(stream) {
  const reader = stream.getReader();
  const chunks = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    total += value.byteLength;
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return out;
}

/** Turn file bytes into text. Gzip and zip stay in this function; the caller drops the buffer. */
export async function bytesToText(buffer, name = '') {
  const bytes = new Uint8Array(buffer);
  if (bytes.length >= 2 && bytes[0] === 0x1f && bytes[1] === 0x8b) {
    // FamilyTreeDNA appends bytes after the gzip member. Reading the size from the
    // end of the file yields 0 and the CSV comes out empty. Stream the member instead.
    const chunks = [];
    const gunzip = new Gunzip();
    gunzip.ondata = (data) => { if (data && data.length) chunks.push(data); };
    gunzip.push(bytes, true);
    let total = 0;
    for (const chunk of chunks) total += chunk.length;
    const raw = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
      raw.set(chunk, offset);
      offset += chunk.length;
    }
    return new TextDecoder('utf-8', { fatal: false }).decode(raw);
  }
  if (bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b) {
    const text = await unzipFirstTable(bytes);
    if (!text) throw new Error('NO GENOTYPE TABLE IN THE ZIP');
    return text;
  }
  const lower = name.toLowerCase();
  if (lower.endsWith('.zip')) throw new Error('COULD NOT READ THE ZIP');
  return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
}

function u16(b, o) { return b[o] | (b[o + 1] << 8); }
function u32(b, o) { return (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0; }

async function inflate(bytes) {
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
  return readStream(stream);
}

/** First .txt or .csv entry. STORE and DEFLATE only. */
async function unzipFirstTable(bytes) {
  // End of central directory, searched from the tail (comment is at most 64KiB).
  let eocd = -1;
  const start = Math.max(0, bytes.length - 22 - 65536);
  for (let i = bytes.length - 22; i >= start; i--) {
    if (bytes[i] === 0x50 && bytes[i + 1] === 0x4b && bytes[i + 2] === 0x05 && bytes[i + 3] === 0x06) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error('COULD NOT READ THE ZIP');
  const count = u16(bytes, eocd + 10);
  let ptr = u32(bytes, eocd + 16);
  const entries = [];
  for (let n = 0; n < count; n++) {
    if (u32(bytes, ptr) !== 0x02014b50) break;
    const method = u16(bytes, ptr + 10);
    const compSize = u32(bytes, ptr + 20);
    const nameLen = u16(bytes, ptr + 28);
    const extraLen = u16(bytes, ptr + 30);
    const commentLen = u16(bytes, ptr + 32);
    const localOff = u32(bytes, ptr + 42);
    const name = new TextDecoder().decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));
    entries.push({ method, compSize, name, localOff });
    ptr += 46 + nameLen + extraLen + commentLen;
  }
  const entry = entries.find((e) => /\.(txt|csv)$/i.test(e.name) && !e.name.endsWith('/'));
  if (!entry) return '';
  const local = entry.localOff;
  if (u32(bytes, local) !== 0x04034b50) throw new Error('COULD NOT READ THE ZIP');
  const nameLen = u16(bytes, local + 26);
  const extraLen = u16(bytes, local + 28);
  const dataOff = local + 30 + nameLen + extraLen;
  const comp = bytes.subarray(dataOff, dataOff + entry.compSize);
  const raw = entry.method === 0 ? comp : entry.method === 8 ? await inflate(comp) : null;
  if (!raw) throw new Error('UNSUPPORTED ZIP COMPRESSION');
  return new TextDecoder('utf-8', { fatal: false }).decode(raw);
}

function basesOf(token) {
  const chars = token.toUpperCase().replace(/[^ACGT]/g, '');
  return chars.length === 2 ? [chars[0], chars[1]] : null;
}

/**
 * Keep only allow-listed SNPs. `panel.snps` supplies the two alleles.
 * @returns {{dosage: Map<string, number>, overlap: number, strandFlips: number, mismatches: number, uncalled: number}}
 */
/** True for a VCF (Big Y and whole-genome exports). */
export const isVcfText = (text) => /^##fileformat=VCF/i.test(text.slice(0, 200));

/**
 * One VCF data line -> the sample's own alleles. Columns are
 * CHROM POS ID REF ALT QUAL FILTER INFO FORMAT SAMPLE...
 * The call is read from the first sample's GT, so REF and ALT sitting in their own columns
 * are never mistaken for a heterozygous genotype. Returns null for a no-call or an indel.
 */
export function vcfCall(parts) {
  if (parts.length < 10) return null;
  const [, , id, ref, alt, , , , format] = parts;
  const gtAt = String(format).split(':').indexOf('GT');
  if (gtAt < 0) return null;
  const gt = String(parts[9]).split(':')[gtAt];
  if (!gt) return null;
  const alleles = [ref, ...String(alt).split(',')];
  const bases = [];
  for (const tok of gt.split(/[|/]/)) {
    if (tok === '.') continue;
    const base = alleles[Number(tok)];
    if (!base || !/^[ACGT]$/i.test(base)) return null;
    bases.push(base.toUpperCase());
  }
  if (!bases.length) return null;
  return { rsid: /^rs\d+$/i.test(id) ? id : null, bases };
}

export function parseGenotypeText(text, panel) {
  const allow = new Map(panel.snps.map((s) => [s.id.toLowerCase(), s]));
  const dosage = new Map();
  let strandFlips = 0;
  let mismatches = 0;
  let uncalled = 0;
  const vcf = isVcfText(text);
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const rsid = (line.match(RS) || [])[0];
    if (!rsid) continue;
    const hit = allow.get(rsid.toLowerCase());
    if (!hit) continue;
    const parts = line.split(/[\t,; ]+/).map((s) => s.replace(/^"|"$/g, ''));
    let bases = null;
    if (vcf) {
      const call = vcfCall(parts);
      if (!call) { uncalled += 1; continue; }
      // haploid call on the Y or mtDNA: the one allele counts for both copies
      bases = call.bases.length > 1 ? call.bases.slice(0, 2) : [call.bases[0], call.bases[0]];
    }
    const genoTokens = bases ? [] : parts.filter((p) => p !== rsid && p !== rsid.toLowerCase());
    // AncestryDNA: allele1 allele2 as the last two single-base columns.
    const singles = genoTokens.filter((p) => /^[ACGT]$/i.test(p));
    if (!bases && singles.length >= 2) bases = [singles[singles.length - 2].toUpperCase(), singles[singles.length - 1].toUpperCase()];
    if (!bases) {
      const packed = [...genoTokens].reverse().find((p) => /^[ACGT]{2}$/i.test(p) || /^(--|00|NC|DD|II)$/i.test(p));
      if (!packed) continue;
      if (/^(--|00|NC|DD|II)$/i.test(packed)) { uncalled += 1; continue; }
      bases = basesOf(packed);
    }
    if (!bases || !BASE.test(bases[0])) { uncalled += 1; continue; }
    let [a, b] = bases;
    const freq = hit.freq;
    const other = hit.other;
    const ok = (x) => x === freq || x === other;
    if (!ok(a) || !ok(b)) {
      const ca = complement(a);
      const cb = complement(b);
      if (ok(ca) && ok(cb)) { a = ca; b = cb; strandFlips += 1; }
      else { mismatches += 1; continue; }
    }
    const copies = (a === freq ? 1 : 0) + (b === freq ? 1 : 0);
    dosage.set(hit.id, copies);
  }
  return { dosage, overlap: dosage.size, strandFlips, mismatches, uncalled };
}

/**
 * What kind of file is this? Counts of shapes only: no genotype, no marker name and no
 * line is kept or returned, so the answer can be shown without anything leaving the page.
 * Used to explain a file the haplogroup tree could not read.
 */
export function fileShape(text) {
  const shape = { lines: 0, vcf: /^##fileformat=VCF/i.test(text.slice(0, 200)), str: 0, modernSnp: 0, classicSnp: 0, rsids: 0, yPos: 0, mtPos: 0 };
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    shape.lines += 1;
    if (shape.lines > 200000) break;
    // Y-STR results (Y-37, Y-111): repeat counts at DYS markers, not SNPs.
    if (/\bDYS\s*\d+/i.test(line) || /\bY[-\s]?GATA/i.test(line)) shape.str += 1;
    // Modern Y-SNP names (BY, FGC, FT, ZS, CTS, PF...). The coarse tree does not carry them.
    if (/\b(?:BY|FGC|FT|ZS|ZP|CTS|PF|YP|YSC)\d{2,6}\b/i.test(line)) shape.modernSnp += 1;
    // Classic names the tree does carry.
    if (/\b[MPLUV]\d{1,4}\b/.test(line)) shape.classicSnp += 1;
    if (/rs\d+/i.test(line)) shape.rsids += 1;
    const parts = line.split(/[\t,; ]+/).map((s) => s.replace(/^"|"$/g, '').toUpperCase());
    if (parts.some((p) => p === 'Y' || p === 'CHRY' || p === '24')) shape.yPos += 1;
    else if (parts.some((p) => p === 'MT' || p === 'CHRM' || p === 'M' || p === '26')) shape.mtPos += 1;
  }
  return shape;
}

/**
 * Read the benign trait markers out of a raw file.
 *
 * Separate from the ancestry panel on purpose: these are not ancestry markers and must not
 * reach the estimator. Everything not on this short allow-list is discarded as it is read,
 * and nothing clinical is on it.
 *
 * A trait carries several markers, because chips differ and because some traits have more
 * than one cause:
 *   primary   - the variant the trait is usually read from
 *   alternate - a different causal variant, in another population. Lactase persistence
 *               arose several times over; shipping only the European one answers
 *               "non-persistent" to everyone else, which is a biased wrong answer.
 *   proxy     - a neighbour inherited with the primary. Read indirectly, so its confidence
 *               is capped and the page says the reading was indirect.
 *
 * combine "any-positive": the trait is present if ANY marker says so (lactase).
 * combine "single" (default): the first marker that can be read wins, primary first.
 *
 * Files are usually written on the reference plus strand, which is what the table uses,
 * but some exports flip. A genotype matching no call is retried complemented, and the flip
 * is reported rather than guessed at.
 */
export function readTraits(text, traits) {
  const spec = traits && (traits.traits || []);
  const wanted = new Map();
  for (const trait of spec) {
    for (const m of markersOf(trait)) wanted.set(m.rsid.toLowerCase(), true);
  }
  const seen = readGenotypes(text, wanted);
  return spec.map((trait) => resolveTrait(trait, seen));
}

/** Both schemas: v2 traits carry `markers`, v1 carried `snps` plus one set of `calls`. */
function markersOf(trait) {
  if (Array.isArray(trait.markers)) return trait.markers;
  return (trait.snps || []).map((rsid) => ({ rsid, role: 'primary', strand: trait.strand, calls: trait.calls || [] }));
}

/** Genotypes for the wanted rsIDs only; every other line is dropped as it is read. */
function readGenotypes(text, wanted) {
  const seen = new Map();
  const vcf = isVcfText(text);
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const rsid = (line.match(RS) || [])[0];
    if (!rsid) continue;
    const key = rsid.toLowerCase();
    if (!wanted.has(key) || seen.has(key)) continue;
    const parts = line.split(/[\t,; ]+/).map((s) => s.replace(/^"|"$/g, ''));
    let bases = null;
    if (vcf) {
      const call = vcfCall(parts);
      if (call) bases = call.bases.length > 1 ? call.bases.slice(0, 2) : [call.bases[0], call.bases[0]];
    } else {
      const toks = parts.filter((p) => p.toLowerCase() !== key);
      const singles = toks.filter((p) => /^[ACGT]$/i.test(p));
      if (singles.length >= 2) {
        bases = [singles[singles.length - 2].toUpperCase(), singles[singles.length - 1].toUpperCase()];
      } else {
        const packed = [...toks].reverse().find((p) => /^[ACGT]{2}$/i.test(p));
        if (packed) bases = [packed[0].toUpperCase(), packed[1].toUpperCase()];
      }
    }
    if (bases) seen.set(key, bases);
  }
  return seen;
}

const normGeno = (g) => [...String(g).toUpperCase()].sort().join('');

/** Match one marker's genotype to its calls, trying the other strand before giving up. */
function callFor(marker, bases) {
  const hit = (g) => (marker.calls || []).find((c) => normGeno(c.genotype) === normGeno(g));
  const direct = hit(bases.join(''));
  if (direct) return { call: direct, flipped: false };
  const comp = bases.map((b) => COMPLEMENT[b] || b).join('');
  const other = hit(comp);
  return other ? { call: other, flipped: true } : null;
}

const WEAKER = { high: 'moderate', moderate: 'low', low: 'low' };

/**
 * A proxy's confidence. The table already hedges its proxy calls, so stepping every proxy
 * down again punished twice and showed "read indirectly, agreement 100%" beside "weak",
 * which contradicts itself. Step down only when the measured agreement is not good enough
 * to stand in for the real marker.
 */
function proxyConfidence(call, agreement) {
  if (typeof agreement !== 'number') return WEAKER[call.confidence] || 'low';
  if (agreement >= 0.95) return call.confidence;
  if (agreement >= 0.8) return WEAKER[call.confidence] || 'low';
  return 'low';
}

function resolveTrait(trait, seen) {
  const markers = markersOf(trait);
  const read = [];
  for (const m of markers) {
    const bases = seen.get(m.rsid.toLowerCase());
    if (!bases) continue;
    const got = callFor(m, bases);
    if (!got) continue;
    read.push({ marker: m, ...got });
  }
  if (!read.length) {
    return { id: trait.id, state: markers.some((m) => seen.has(m.rsid.toLowerCase())) ? 'unreadable' : 'missing' };
  }

  const order = { primary: 0, alternate: 1, proxy: 2 };
  read.sort((a, b) => (order[a.marker.role] ?? 3) - (order[b.marker.role] ?? 3));

  let chosen = read[0];
  if (trait.combine === 'any-positive') {
    // the trait is present if any variant says so: a second cause must not be masked
    chosen = read.find((r) => r.call.positive) || read[0];
  }
  const indirect = chosen.marker.role === 'proxy';
  return {
    id: trait.id,
    state: 'read',
    rsid: chosen.marker.rsid,
    role: chosen.marker.role || 'primary',
    population: chosen.marker.population || '',
    genotype: chosen.call.genotype,
    result: chosen.call.result,
    // a neighbour is not the variant itself, so it cannot carry the variant's confidence
    confidence: indirect ? proxyConfidence(chosen.call, chosen.marker.agreement) : chosen.call.confidence,
    indirect,
    agreement: indirect ? chosen.marker.agreement ?? null : null,
    flipped: read.some((r) => r.flipped),
    markersRead: read.length,
  };
}
