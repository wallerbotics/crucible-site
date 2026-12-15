// "Distance to": how close this genotype sits to each 1000 Genomes reference cohort.
//
// This is the exhibit that reproduces what hobbyist ancestry tools publish -- a ranked
// list of reference groups -- and then shows the two things those lists leave out.
//
//   THE TIE.      Cohorts within TIE_NATS of the best fit are not ranked, they are tied.
//                 Six nats is the margin already measured for the European split test in
//                 admixture.js, not a number chosen to make this table look good.
//   THE WOBBLE.   The markers are resampled with replacement; how often does the leader
//                 stay the leader? A leader that holds 40% of the time is not a result.
//
// What the measurement says about this table, from reports/distance_table.md: run on all
// 2,504 1000 Genomes individuals it commits to a single cohort for 33% of people, and
// names the wrong cohort in 15% of those. The errors are nearly all inside one continental
// group (816 of 823 committed answers land in the right one), and the confident mistakes
// cluster in admixed cohorts -- Mexican-American samples commit 64% of the time and are
// wrong on 39% of those. So: good at the resolution Crucible reports, bad at the
// resolution this table displays. The UI has to carry that, not bury it.
//
// A cohort is a recruitment group ("Gujarati Indian in Houston"), never a place of origin,
// and distance to one is not ancestry.

/** evidence, in nats, below which two cohorts are not ranked against each other */
export const TIE_NATS = 6;
/** fewer markers than this and no cohort is named at all: the claim is finer than a region */
export const MIN_MARKERS = 60;

const EPS = 1e-3;
const clip = (x) => Math.min(1 - EPS, Math.max(EPS, x));

function prng(seed) {
  let s = (seed >>> 0) || 1;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * @param {object} ref        cohorts.json
 * @param {Map<string, number>} dosage  panel snp id -> copies of the panel's "freq" allele
 * @param {{seed?: number, boot?: number}} [opts]
 * @returns {{ok: boolean, reason?: string, used: number, size: number, tie: number,
 *            rows: {id,label,sup,n,gap,tied,hold}[], tiedCount: number, committed: boolean}}
 */
export function nearest(ref, dosage, opts = {}) {
  const boot = opts.boot ?? 200;
  const rnd = prng(opts.seed ?? 0xc0ffee);
  const K = ref.cohorts.length;
  const scale = ref.scale || 1000;

  // per-marker log-likelihood under each cohort, for the markers this file actually has
  const rows = [];
  for (let m = 0; m < ref.ids.length; m++) {
    const g = dosage.get(ref.ids[m]);
    if (g === undefined) continue;
    const ll = new Float64Array(K);
    for (let k = 0; k < K; k++) {
      const p = clip(ref.f[m][k] / scale);
      ll[k] = g * Math.log(p) + (2 - g) * Math.log(1 - p);
    }
    rows.push(ll);
  }
  const used = rows.length;
  if (used < MIN_MARKERS) return { ok: false, reason: 'TOO FEW MARKERS', used, size: ref.ids.length, tie: TIE_NATS, rows: [], tiedCount: 0, committed: false };

  const total = new Float64Array(K);
  for (const ll of rows) for (let k = 0; k < K; k++) total[k] += ll[k];
  const best = Math.max(...total);

  // resample the markers: a leader that depends on which markers you happened to read
  // is not a leader. Counted for every cohort, not only the winner.
  const wins = new Float64Array(K);
  for (let b = 0; b < boot; b++) {
    const draw = new Float64Array(K);
    for (let j = 0; j < used; j++) {
      const ll = rows[(rnd() * used) | 0];
      for (let k = 0; k < K; k++) draw[k] += ll[k];
    }
    let top = 0;
    for (let k = 1; k < K; k++) if (draw[k] > draw[top]) top = k;
    wins[top] += 1;
  }

  const out = ref.cohorts
    .map((c, k) => ({
      id: c.id,
      label: c.label,
      sup: c.sup,
      n: c.n,
      gap: best - total[k],
      tied: best - total[k] < TIE_NATS,
      hold: wins[k] / boot,
    }))
    .sort((a, b) => a.gap - b.gap);
  const tiedCount = out.filter((r) => r.tied).length;
  return { ok: true, used, size: ref.ids.length, tie: TIE_NATS, rows: out, tiedCount, committed: tiedCount === 1 };
}
