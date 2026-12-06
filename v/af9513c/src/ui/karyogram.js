// Illustrative chromosome painting (22 autosomes, two homologs each).
// Tracts are generated from a seeded RNG: decorative, not anyone's genome.
// Accent ticks mark a few well-known pigmentation / facial-trait loci at
// approximate positions (GRCh38, Mb).
import { REGION_BY_ID } from '../regions.js';

const LENGTHS_MB = [248, 242, 198, 190, 181, 171, 159, 145, 138, 134, 135, 133, 114, 107, 102, 90, 83, 80, 59, 64, 47, 51];

const TRAIT_LOCI = [
  { chr: 2, mb: 108.9, gene: 'EDAR' },
  { chr: 5, mb: 34.0, gene: 'SLC45A2' },
  { chr: 6, mb: 0.4, gene: 'IRF4' },
  { chr: 11, mb: 89.2, gene: 'TYR' },
  { chr: 12, mb: 88.5, gene: 'KITLG' },
  { chr: 15, mb: 28.2, gene: 'HERC2/OCA2' },
  { chr: 15, mb: 48.1, gene: 'SLC24A5' },
  { chr: 16, mb: 89.9, gene: 'MC1R' },
];

function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickRegion(rand, mix) {
  let x = rand();
  for (const [id, p] of mix) { if ((x -= p) <= 0) return id; }
  return mix[0][0];
}

/**
 * @param {Record<string, number>} mix  target proportions per region (sum ~ 1)
 */
export function karyogram(mix = { EUR: 0.74, AMR: 0.17, MENA: 0.05, SSA: 0.03, EAS: 0.01 }, seed = 1816, perRow = 22) {
  const rand = mulberry32(seed);
  const entries = Object.entries(mix);
  const rows = Math.ceil(22 / perRow);
  const W = perRow * 26, H = 150, maxMb = LENGTHS_MB[0];
  const at = (i) => ({ cx: 8 + (i % perRow) * 26, oy: Math.floor(i / perRow) * H });
  const scale = (H - 22) / maxMb;
  let out = '';

  LENGTHS_MB.forEach((len, i) => {
    const { cx, oy } = at(i);
    const h = len * scale;
    for (const hom of [0, 1]) {
      const x = cx + hom * 7;
      // Tracts: admixture ~6-8 generations back gives tracts of tens of Mb.
      let pos = 0;
      while (pos < len) {
        const tract = Math.min(len - pos, 6 + rand() * 38);
        const id = pickRegion(rand, entries);
        out += `<rect x="${x}" y="${(oy + pos * scale).toFixed(2)}" width="5" height="${(tract * scale).toFixed(2)}" fill="${REGION_BY_ID[id].shade}"/>`;
        pos += tract;
      }
      out += `<rect x="${x}" y="${oy}" width="5" height="${h.toFixed(2)}" rx="2.5" class="kg-outline"/>`;
    }
    out += `<text x="${cx + 6}" y="${oy + H - 6}" class="kg-num">${i + 1}</text>`;
  });

  for (const l of TRAIT_LOCI) {
    const { cx, oy } = at(l.chr - 1);
    const y = (oy + l.mb * scale).toFixed(2);
    out += `<line x1="${cx - 2}" x2="${cx + 14}" y1="${y}" y2="${y}" class="kg-locus"><title>${l.gene} (chr${l.chr}, ~${l.mb} Mb)</title></line>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" class="kg" viewBox="0 0 ${W} ${H * rows}" role="img" aria-label="Illustrative chromosome painting of an admixed genome, with a handful of trait loci marked">${out}</svg>`;
}

export { TRAIT_LOCI };
