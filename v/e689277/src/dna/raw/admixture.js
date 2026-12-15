// Supervised ADMIXTURE projection (Alexander, Novembre & Lange 2009).
// Reference allele frequencies stay fixed. Only the ancestry proportions move.
// Nothing here touches the network or the DOM. The worker and the tests both call it.
//
// Calibration: a small public reference (Indigenous American ~30 alleles, Oceania ~30)
// is not treated as a frequency of exactly 0 or 1. After the fit, a region is kept
// only when dropping it makes the genotypes fit worse. A region with almost no
// markers of its own has to clear a higher bar, so a leftover slice is not handed
// to a neighbour (the failure that painted Indigenous American ancestry as Oceania).

const EPS = 1e-4;
// Likelihood gain, in nats, required to keep a region. Tuned on synthetic draws
// from this panel: pure samples stay pure, a real Oceania admixture stays, and a
// draw that matches Oceania only on shared East-Eurasian markers does not grow one.
const SOLID_LOSS = 2;
const THIN_LOSS = 6;
const PRIVATE_DELTA = 0.2;
const PRIVATE_MIN = 8;
// Indigenous American and Oceania are the references built from a few dozen alleles.
const THIN_ALLELES = 100;
// The three European groups. On this panel they are nearly collinear: many splits of the
// European total explain the genotypes about equally well, so the fit picks one and commits.
// Pruning freezes that choice before the bootstrap, which is why the intervals looked tight.
const EUROPE_IDS = ['EUR_NW', 'EUR_S', 'EUR_E'];
// Log-likelihood, in nats, by which the best European group must beat the runner-up before
// the split is reported. Bootstrapping is the wrong test here: resampling markers measures
// sampling noise, and the failure is identifiability. Two different splits of the European
// total explain the same genotypes about equally well, so the fit lands confidently in the
// wrong place. This asks the question directly: if all of Europe were northwest instead of
// south, would the genotypes be much less likely? The test is on the evidence, not a ban.
// 4 nats, not 2: at 2 a mixture of southern and northwestern Europe is named anyway
// (9 of 24 draws). At 4 the mixture stays one block and a clearly southern sample still splits.
const EUROPE_MARGIN = 4;
// A marker separates Oceania from the Americas only past this frequency gap. Markers where
// the two are alike cannot be the evidence that keeps an Oceania share.
const OCEANIA_GAP = 0.4;
// Nats by which those separating markers must prefer keeping Oceania rather than moving
// that share onto the Americas. Below this, the Oceania share is the shared East-Eurasian
// signal, which belongs with the Americas when both are in the fit.
const OCEANIA_SUPPORT = 6;

const clip = (x) => Math.min(1 - EPS, Math.max(EPS, x));

function shrunk(p, an) {
  return p.map((x, j) => {
    const n = an && an[j] > 0 ? an[j] : 400;
    // One pseudocount. A reference of ~30 alleles moves off 0 and 1.
    // A reference of a thousand alleles moves by less than a thousandth.
    return (x * n + 1) / (n + 2);
  });
}

function em(P, dosage, q0, maxIter = 80, tol = 1e-7, active = null) {
  const n = dosage.length;
  const k = q0.length;
  const on = active || Array.from({ length: k }, () => true);
  const q = q0.map((x, j) => (on[j] ? Math.max(0, x) : 0));
  let mass = q.reduce((a, b) => a + b, 0);
  if (!(mass > 0)) {
    const nOn = on.filter(Boolean).length || 1;
    for (let j = 0; j < k; j++) q[j] = on[j] ? 1 / nOn : 0;
  } else {
    for (let j = 0; j < k; j++) q[j] = on[j] ? q[j] / mass : 0;
  }
  let ll = -Infinity;
  for (let iter = 0; iter < maxIter; iter++) {
    const nk = new Array(k).fill(0);
    let llNew = 0;
    let used = 0;
    for (let i = 0; i < n; i++) {
      const g = dosage[i];
      if (g !== g) continue;
      let f = 0;
      for (let j = 0; j < k; j++) if (on[j]) f += q[j] * P[i][j];
      f = clip(f);
      const alt = g;
      const ref = 2 - g;
      llNew += alt * Math.log(f) + ref * Math.log(1 - f);
      for (let j = 0; j < k; j++) {
        if (!on[j]) continue;
        nk[j] += alt * (q[j] * P[i][j] / f) + ref * (q[j] * (1 - P[i][j]) / (1 - f));
      }
      used += 1;
    }
    if (!used) throw new Error('NO PANEL SNPS IN THIS FILE');
    const sum = nk.reduce((a, b) => a + b, 0) || 1;
    for (let j = 0; j < k; j++) q[j] = on[j] ? nk[j] / sum : 0;
    if (Math.abs(llNew - ll) < tol) break;
    ll = llNew;
  }
  return { q, ll };
}

/** How many SNPs actually separate each region from every other region. */
function privateCounts(P) {
  const k = P[0].length;
  const counts = new Array(k).fill(0);
  for (const p of P) {
    for (let j = 0; j < k; j++) {
      let hi = -Infinity;
      let lo = Infinity;
      for (let t = 0; t < k; t++) {
        if (t === j) continue;
        hi = Math.max(hi, p[t]);
        lo = Math.min(lo, p[t]);
      }
      if (p[j] - hi >= PRIVATE_DELTA || lo - p[j] >= PRIVATE_DELTA) counts[j] += 1;
    }
  }
  return counts;
}

function lossFloor(count, alleles, opts) {
  const solid = opts.solidLoss ?? SOLID_LOSS;
  const thin = opts.thinLoss ?? THIN_LOSS;
  // A large reference with few private markers (MENA next to Europe) uses the
  // ordinary bar. Only a small reference that also lacks its own markers — Oceania
  // on this panel — has to improve the fit by more before a slice is kept.
  const thinRef = count < PRIVATE_MIN && alleles < THIN_ALLELES;
  return thinRef ? thin : solid;
}

/**
 * Drop the region that the genotypes can spare, and repeat.
 * Starts from the fitted proportions so a good basin is not thrown away.
 */
function prune(P, g, fitted, opts) {
  const k = fitted.q.length;
  const alleles = opts.alleles || Array.from({ length: k }, () => 400);
  const counts = privateCounts(P);
  const floors = counts.map((count, j) => lossFloor(count, alleles[j], opts));
  const active = fitted.q.map((x) => x > 1e-4);
  if (!active.some(Boolean)) active.fill(true);
  let cur = em(P, g, fitted.q, 40, 1e-7, active);
  const dropped = [];
  for (;;) {
    const nOn = active.filter(Boolean).length;
    if (nOn <= 1) break;
    let victim = null;
    for (let j = 0; j < k; j++) {
      if (!active[j]) continue;
      const trial = active.slice();
      trial[j] = false;
      const start = cur.q.map((x, i) => (trial[i] ? x : 0));
      const run = em(P, g, start, 40, 1e-7, trial);
      const loss = cur.ll - run.ll;
      if (!(loss < floors[j])) continue;
      // Don't hand a region to a neighbour that has fewer markers of its own.
      // That is how Europe was rewritten as MENA, and how a shared East-Eurasian
      // signal was rewritten as Oceania.
      let absorber = -1;
      let moved = 0;
      for (let i = 0; i < k; i++) {
        const d = run.q[i] - cur.q[i];
        if (d > moved) { moved = d; absorber = i; }
      }
      const thinVictim = counts[j] < PRIVATE_MIN && alleles[j] < THIN_ALLELES;
      if (!thinVictim && absorber >= 0 && counts[absorber] + 2 < counts[j]) continue;
      if (!victim || loss < victim.loss) victim = { j, loss, run };
    }
    if (!victim) break;
    active[victim.j] = false;
    cur = victim.run;
    dropped.push(victim.j);
  }
  return { q: cur.q, ll: cur.ll, active, dropped };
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
    rows.push({ p: shrunk(snp.p, snp.an), g });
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
  const rawQ = best.q.slice();
  const alleleSums = new Array(k).fill(0);
  const alleleN = new Array(k).fill(0);
  for (const snp of panel.snps) {
    if (!snp.an) continue;
    snp.an.forEach((n, j) => { alleleSums[j] += n; alleleN[j] += 1; });
  }
  const alleles = alleleSums.map((s, j) => (alleleN[j] ? s / alleleN[j] : 400));
  const pruned = opts.prune === false
    ? { q: best.q, active: rawQ.map(() => true), dropped: [] }
    : prune(P, g, best, { ...opts, alleles });
  const kept = pruned.active;
  const start = pruned.q.map((x, j) => (kept[j] ? x : 0));
  // A small Oceania slice beside Indigenous American is the known confusion
  // between those two thin East-Eurasian references. Fold it into the Americas.
  const fold = (q) => foldOceania(q, panel.regions, P, g);
  const qFull = fold(pruned.q.map((x, j) => (kept[j] ? x : 0)));
  const boots = [];
  for (let b = 0; b < bootstraps; b++) {
    const idx = Array.from({ length: overlap }, () => Math.floor(rnd() * overlap));
    const qBoot = em(idx.map((i) => P[i]), idx.map((i) => g[i]), start, 40, 1e-6, kept).q;
    boots.push(fold(qBoot));
  }
  // Can this panel tell the European groups apart for this person? Put the whole European
  // total on one group at a time and compare the fits. If the runner-up is nearly as good,
  // the split is a coin toss and naming a group would be a false claim.
  const euroIdx = EUROPE_IDS.map((id) => panel.regions.indexOf(id)).filter((j) => j >= 0);
  const euroSum = euroIdx.reduce((a, j) => a + qFull[j], 0);
  let europeSplit = true;
  let europeBoots = null;
  if (euroIdx.length > 1 && euroSum > 0.01) {
    const lls = euroIdx.map((only) => {
      const act = kept.slice();
      for (const j of euroIdx) act[j] = j === only;
      const startOne = qFull.map((x, j) => (euroIdx.includes(j) ? (j === only ? euroSum : 0) : x));
      return em(P, g, startOne, 60, 1e-7, act).ll;
    }).sort((a, b) => b - a);
    europeSplit = lls[0] - lls[1] >= EUROPE_MARGIN;
    if (!europeSplit) {
      // Europe's total is well determined even when its split is not: bootstrap that.
      const euroActive = kept.slice();
      for (const j of euroIdx) euroActive[j] = true;
      const even = qFull.slice();
      for (const j of euroIdx) even[j] = euroSum / euroIdx.length;
      europeBoots = [];
      for (let b = 0; b < bootstraps; b++) {
        const idx = Array.from({ length: overlap }, () => Math.floor(rnd() * overlap));
        const qb = em(idx.map((i) => P[i]), idx.map((i) => g[i]), even, 40, 1e-6, euroActive).q;
        europeBoots.push(euroIdx.reduce((a, j) => a + qb[j], 0) * 100);
      }
    }
  }

  const point = toPercents(qFull);
  const drift = 100 - point.reduce((a, b) => a + b, 0);
  if (drift !== 0) {
    let give = 0;
    for (let j = 1; j < k; j++) if (point[j] >= point[give]) give = j;
    point[give] += drift;
  }
  const rawPoint = toPercents(rawQ);
  // pct is for tests and diagnostics; the page must not print it. It comes from the
  // unpruned fit, which is the fit that was rejected, and a thin reference can carry a
  // large share there (Oceania is 28 alleles, 14 people, and shares East-Eurasian markers
  // with Indigenous American ancestry). Printing it hands a rejected number credibility.
  const suppressed = panel.regions.map((id, j) => ({ id, pct: rawPoint[j] }))
    .filter((row, j) => !kept[j] && row.pct >= 8);
  const intervals = panel.regions.map((id, j) => {
    const col = boots.map((q) => q[j] * 100).sort((a, b) => a - b);
    const lo = Math.max(0, Math.round(percentile(col, 0.1)));
    const hi = Math.min(100, Math.round(percentile(col, 0.9)));
    if (!(point[j] > 0)) return { id, pct: 0, lo: 0, hi: 0 };
    return { id, pct: point[j], lo: Math.min(lo, point[j]), hi: Math.max(hi, point[j]) };
  });
  // Not determined: report one European block with the total's interval, rather than
  // naming a group the data does not support.
  let shown = intervals;
  if (!europeSplit && europeBoots) {
    const pct = euroIdx.reduce((a, j) => a + point[j], 0);
    const col = europeBoots.slice().sort((a, b) => a - b);
    const lo = Math.max(0, Math.round(percentile(col, 0.1)));
    const hi = Math.min(100, Math.round(percentile(col, 0.9)));
    shown = intervals.filter((row) => !EUROPE_IDS.includes(row.id));
    shown.push({ id: 'EUR', pct, lo: Math.min(lo, pct), hi: Math.max(hi, pct) });
  }
  return {
    ok: true,
    overlap,
    panelSize: panel.snps.length,
    intervals: shown,
    europeSplit,
    q: qFull,
    suppressed,
  };
}

function bernoulli(g, f) {
  const clipped = clip(f);
  return g * Math.log(clipped) + (2 - g) * Math.log(1 - clipped);
}

function foldOceania(q, regions, P, g) {
  const o = regions.indexOf('OCE');
  const a = regions.indexOf('AMR');
  if (o < 0 || a < 0 || !(q[o] > 0)) return q;
  const folded = q.slice();
  folded[a] += folded[o];
  folded[o] = 0;
  // A few percent beside a larger Indigenous share is the sampling wobble of two thin
  // references. It does not need a second test.
  if (q[o] < 0.12 && q[a] > q[o]) return folded;
  // A larger share has to be carried by the markers that actually separate the two.
  // Without that, Oceania is only a second copy of the Indigenous component.
  if (!(q[a] > 0.02) || !P || !g) return q;
  let keep = 0;
  let drop = 0;
  let n = 0;
  for (let i = 0; i < P.length; i++) {
    if (Math.abs(P[i][o] - P[i][a]) < OCEANIA_GAP) continue;
    const dosage = g[i];
    if (dosage !== dosage) continue;
    let withOceania = 0;
    let without = 0;
    for (let j = 0; j < q.length; j++) {
      withOceania += q[j] * P[i][j];
      without += folded[j] * P[i][j];
    }
    keep += bernoulli(dosage, withOceania);
    drop += bernoulli(dosage, without);
    n += 1;
  }
  if (n < 8 || keep - drop < OCEANIA_SUPPORT) return folded;
  return q;
}
