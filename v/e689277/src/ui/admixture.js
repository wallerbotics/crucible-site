// Admixture / ancestry-painting primitives, rendered as inline SVG strings.
import { REGIONS } from '../regions.js';
import { t } from '../i18n/i18n.js';

let uid = 0;
const SVG_NS = 'xmlns="http://www.w3.org/2000/svg"';

/**
 * Stacked admixture bar.
 * @param {Record<string, number>} values  percent per region (any scale; normalised)
 * @param {object} [opts]
 * @param {Record<string, number>} [opts.blur]  per-region uncertainty (pct points). Segment
 *        boundaries are smeared over this width, so a vague witness paints a vague bar.
 * @param {boolean} [opts.labels=true]
 */
export function stackedBar(values, { blur = null, labels = true, height = 18 } = {}) {
  const total = REGIONS.reduce((s, r) => s + (values[r.id] || 0), 0) || 1;
  const segs = [];
  let acc = 0;
  for (const r of REGIONS) {
    const w = ((values[r.id] || 0) / total) * 100;
    if (w <= 0) continue;
    segs.push({ r, x: acc, w });
    acc += w;
  }

  const id = `adm${++uid}`;
  let fill;
  let defs = '';
  if (blur) {
    // One horizontal gradient for the whole bar: hard stops inside segments,
    // linear blends across each boundary, width = mean half-interval of the two sides.
    const stops = [];
    segs.forEach((s, i) => {
      const prev = segs[i - 1];
      const next = segs[i + 1];
      const hIn = prev ? Math.min(((blur[prev.r.id] + blur[s.r.id]) / 4), s.w / 2) : 0;
      const hOut = next ? Math.min(((blur[s.r.id] + blur[next.r.id]) / 4), s.w / 2) : 0;
      stops.push([s.x + hIn, s.r.shade]);
      stops.push([s.x + s.w - hOut, s.r.shade]);
    });
    defs = `<defs><linearGradient id="${id}" x1="0" x2="1" y1="0" y2="0">${stops
      .map(([o, c]) => `<stop offset="${(o / 100).toFixed(4)}" stop-color="${c}"/>`)
      .join('')}</linearGradient></defs>`;
    fill = `<rect x="0" y="0" width="100" height="${height}" fill="url(#${id})"/>`;
  } else {
    fill = segs
      .map((s) => `<rect x="${s.x}" y="0" width="${s.w}" height="${height}" fill="${s.r.shade}"/>`)
      .join('');
  }

  const ticks = segs
    .slice(1)
    .map((s) => `<line x1="${s.x}" x2="${s.x}" y1="0" y2="${height}" class="adm-tick"/>`)
    .join('');

  // Labels are HTML, not SVG <text>: the bar stretches (preserveAspectRatio=none)
  // and SVG text would stretch with it.
  const labelHtml = labels
    ? `<div class="adm-labels" aria-hidden="true">${segs
        .filter((s) => s.w >= 9)
        .map((s) => `<span class="${s.r.onLight ? 'on-light' : ''}" data-x="${s.x}">${s.r.short}</span>`)
        .join('')}</div>`
    : '';

  const aria = segs.map((s) => `${t(s.r.label)} ${Math.round(s.w)}`).join(', ');
  return `<div class="adm"><svg ${SVG_NS} class="adm-bar" viewBox="0 0 100 ${height}" preserveAspectRatio="none" role="img" aria-label="${aria}">${defs}${fill}${blur ? '' : ticks}</svg>${labelHtml}</div>`;
}

/**
 * One cell of the verdict matrix: a 0-100 track, the witness interval, and the
 * DNA reference as a tick. Returns { svg, hit }.
 */
export function intervalCell([lo, hi], ref) {
  const hit = ref >= lo && ref <= hi;
  const svg = `<svg ${SVG_NS} class="iv" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
    <line x1="0" x2="100" y1="5" y2="5" class="iv-track"/>
    <rect x="${lo}" y="2" width="${Math.max(hi - lo, 0.6)}" height="6" class="iv-range${hit ? '' : ' miss'}"/>
    <line x1="${ref}" x2="${ref}" y1="0" y2="10" class="iv-ref"/>
  </svg>`;
  return { svg, hit };
}

/** Midpoints of a witness's intervals, used only to paint its (blurred) bar. */
export function midpoints(intervals) {
  return Object.fromEntries(Object.entries(intervals).map(([k, [lo, hi]]) => [k, (lo + hi) / 2]));
}

export function halfWidths(intervals) {
  return Object.fromEntries(Object.entries(intervals).map(([k, [lo, hi]]) => [k, (hi - lo) / 2]));
}

/**
 * Scores a witness against the DNA reference.
 * coverage: share of regions whose DNA value falls inside the interval.
 * sharpness: 1 - mean interval width / 100. An honest but vague witness scores
 *            high coverage and low sharpness; that is the face's expected profile.
 */
export function score(intervals, ref) {
  const ids = REGIONS.map((r) => r.id);
  let hits = 0;
  let width = 0;
  for (const id of ids) {
    const [lo, hi] = intervals[id];
    if (ref[id] >= lo && ref[id] <= hi) hits++;
    width += hi - lo;
  }
  return { hits, n: ids.length, coverage: hits / ids.length, sharpness: 1 - width / ids.length / 100 };
}

/**
 * Positions label spans emitted with data-x. Done through the CSSOM because the
 * page's CSP (style-src 'self') blocks inline style attributes.
 */
export function placeLabels(root) {
  root.querySelectorAll('.adm-labels [data-x]').forEach((el) => {
    el.style.left = `${el.dataset.x}%`;
  });
}
