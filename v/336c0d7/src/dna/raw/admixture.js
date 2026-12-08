// Supervised ADMIXTURE projection (Alexander, Novembre & Lange 2009).
// Reference allele frequencies stay fixed. Only the ancestry proportions move.
// Nothing here touches the network or the DOM. The worker and the tests both call it.

const EPS = 1e-4;

const clip = (x) => Math.min(1 - EPS, Math.max(EPS, x));

function em(P, dosage, q0, maxIter = 80, tol = 1e-7) {
  const n = dosage.length;
  const k = q0.length;
  const q = q0.slice();
  let ll = -Infinity;
  for (let iter = 0; iter < maxIter; iter++) {
    const nk = new Array(k).fill(0);
    let llNew = 0;
    let used = 0;
    for (let i = 0; i < n; i++) {
      const g = dosage[i];
      if (g !== g) continue;
      let f = 0;
      for (let j = 0; j < k; j++) f += q[j] * P[i][j];
      f = clip(f);
      const alt = g;
      const ref = 2 - g;
      llNew += alt * Math.log(f) + ref * Math.log(1 - f);
      for (let j = 0; j < k; j++) {
        nk[j] += alt * (q[j] * P[i][j] / f) + ref * (q[j] * (1 - P[i][j]) / (1 - f));
      }
      used += 1;
    }
    if (!used) throw new Error('NO PANEL SNPS IN THIS FILE');
    const sum = nk.reduce((a, b) => a + b, 0) || 1;
    for (let j = 0; j < k; j++) q[j] = nk[j] / sum;
    if (Math.abs(llNew - ll) < tol) break;
    ll = llNew;
  }
  return { q, ll };
}

function dirichlet(k, rnd) {
  const raw = Array.from({ length: k }, () => -Math.log(Math.max(1e-12, rnd())));
  const sum = raw.reduce((a, b) => a + b, 0);
  return raw.map((x) => x / sum);
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function percentile(sorted, p) {
  if (!sorted.length) return 0;
  const x = (sorted.length - 1) * p;
  const lo = Math.floor(x);
  const hi = Math.min(sorted.length - 1, lo + 1);
  return sorted[lo] * (1 - (x - lo)) + sorted[hi] * (x - lo);
}

/** Largest-remainder rounding so the displayed percents sum to 100. */
export function toPercents(q) {
  const scaled = q.map((x) => x * 100);
  const floors = scaled.map((x) => Math.floor(x));
  let left = 100 - floors.reduce((a, b) => a + b, 0);
  const order = scaled.map((x, i) => [x - floors[i], i]).sort((a, b) => b[0] - a[0]);
  for (let n = 0; n < left; n++) floors[order[n % order.length][1]] += 1;
  return floors;
}

/**
 * @param {{regions: string[], snps: {id: string, freq: string, other: string, p: number[]}[]}} panel
 * @param {Map<string, number>} dosage  copies of the panel's frequency allele, 0..2
 * @param {{restarts?: number, bootstraps?: number, seed?: number}} [opts]
 */
export function estimate(panel, dosage, opts = {}) {
  const restarts = opts.restarts ?? 5;
  const bootstraps = opts.bootstraps ?? 80;
  const rnd = mulberry32(opts.seed ?? 0x5a17);
  const k = panel.regions.length;
  const rows = [];
  for (const snp of panel.snps) {
    const g = dosage.get(snp.id);
    if (g == null || g !== g) continue;
    rows.push({ p: snp.p, g });
  }
  const overlap = rows.length;
  if (overlap < 20) {
    return { ok: false, overlap, reason: 'TOO FEW PANEL SNPS' };
  }
  const P = rows.map((r) => r.p);
  const g = rows.map((r) => r.g);
  const uniform = Array.from({ length: k }, () => 1 / k);
  let best = em(P, g, uniform);
  for (let r = 1; r < restarts; r++) {
    const run = em(P, g, dirichlet(k, rnd));
    if (run.ll > best.ll) best = run;
  }
  const boots = [];
  for (let b = 0; b < bootstraps; b++) {
    const idx = Array.from({ length: overlap }, () => Math.floor(rnd() * overlap));
    const Pb = idx.map((i) => P[i]);
    const gb = idx.map((i) => g[i]);
    boots.push(em(Pb, gb, uniform, 40).q);
  }
  const point = toPercents(best.q);
  const intervals = panel.regions.map((id, j) => {
    const col = boots.map((q) => q[j] * 100).sort((a, b) => a - b);
    const lo = Math.max(0, Math.round(percentile(col, 0.1)));
    const hi = Math.min(100, Math.round(percentile(col, 0.9)));
    return { id, pct: point[j], lo: Math.min(lo, point[j]), hi: Math.max(hi, point[j]) };
  });
  return { ok: true, overlap, panelSize: panel.snps.length, intervals, q: best.q };
}
