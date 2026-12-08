// Region map: one zoomable world map (Europe at true size, no inset; see map-zoom.js).
// Each broad region has its own colour. Share still darkens the colour, so a small
// slice stays dim without turning into the same orange as everything else.
// A face still lights Europe as one block. A raw file can split it into
// northwest, south and east when the estimate carries those three shares.

import { WORLD } from './world.js';
import { DISPLAY_LABELS } from './summary.js';
import { t, lang } from '../i18n/i18n.js';

const EMPTY = '#1f2226'; // land with no share: lighter than the sea, darker than any region
const EUROPE = ['EUR_S', 'EUR_NW', 'EUR_E'];
/** Distinct on near-black. Europe's three groups stay in one family. */
export const REGION_COLOR = {
  EUR: '#e4d2a8',
  EUR_NW: '#e4d2a8',
  EUR_S: '#e07a3d',
  EUR_E: '#c9b6e4',
  MENA: '#3f9e95',
  SSA: '#7dad6a',
  AMR: '#d46a6a',
  SAS: '#d2b15a',
  EAS: '#6f8fbf',
  OCE: '#b07aa0',
};
export const regionColor = (code) => REGION_COLOR[code] || '#8e949a';
const SHORT = {
  EUR_S: 'EUROPE S', EUR_NW: 'EUROPE NW', EUR_E: 'EUROPE E', MENA: 'MENA', SSA: 'SUB-SAHARAN AFRICA',
  AMR: 'INDIGENOUS AMERICAS', SAS: 'SOUTH ASIA', EAS: 'EAST ASIA', OCE: 'OCEANIA',
};
// The user's own numbers, as in their report: one decimal when there is one, local separator.
const fmt = (v) => { const r = Math.round(v * 10) / 10; const str = Number.isInteger(r) ? String(r) : r.toFixed(1); return lang === 'es' ? str.replace('.', ',') : str; };

function rgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
// Intensity follows the share: the largest region gets its full colour, a 2% slice is a
// faint tint of it over the empty land. Floor so even a small slice reads as "there".
function fill(code, v, max) {
  if (!(v > 0)) return EMPTY;
  const [r, g, b] = rgb(regionColor(code));
  const [er, eg, eb] = rgb(EMPTY);
  const t = 0.16 + 0.84 * Math.min(1, v / max) ** 0.75;
  const mix = (c, e) => Math.round(c * t + e * (1 - t));
  return `rgb(${mix(r, er)},${mix(g, eg)},${mix(b, eb)})`;
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function collapseEurope(mode, values) {
  if (mode === 'face') return true;
  if (mode !== 'raw') return false;
  const split = (values.EUR_S || 0) + (values.EUR_NW || 0) + (values.EUR_E || 0);
  return split < 1;
}

// Each region's shape is drawn twice: as the fill, and as the heartbeat,
// a wave that leaves the region's whole outline and fades out over the sea. No centre
// point: a region is not a place of origin. A larger share sends a wider, brighter wave.
// Stroke colour is an attribute and the reach is data: the CSP blocks inline style.
// One wave: a soft halo that travels out from the region's silhouette and fades. It is a
// growing stroke, drawn under the fills so only the outward half shows. The halo uses the
// coarse outline from world.js, not the full one: animating a 98,000-point path every frame
// stalls a real browser (measured 2026-12-08, this is what broke the map).
// Colour is an attribute and timing is data: the CSP blocks inline style.
function wave(d, c, reach, amp, delay) {
  return `<path d="${d}" class="beat" stroke="${c}" data-reach="${reach}" data-amp="${amp}" data-delay="${delay}"/>`;
}

// Each region is drawn as a fill and, under it, as a heartbeat: waves that leave the
// region's whole outline. No centre point: a region is not a place of origin. A larger
// share sends a wave that travels further and starts brighter.
function paths(values, max, faceMode) {
  let fills = '';
  let beats = '';
  let i = 0;
  for (const [code, { d }] of Object.entries(WORLD.regions)) {
    const v = faceMode && EUROPE.includes(code) ? values.EUR || 0 : values[code] || 0;
    const colorCode = faceMode && EUROPE.includes(code) ? 'EUR' : code;
    const name = faceMode && EUROPE.includes(code) ? t('European, not specified') : t(DISPLAY_LABELS[code]);
    fills += `<path class="map-reg" d="${d}" fill="${fill(colorCode, v, max)}"><title>${esc(name)}: ${fmt(v)}%</title></path>`;
    if (v >= 1) {
      const share = Math.sqrt(Math.min(1, v / max));
      const reach = (4 + 10 * share).toFixed(1); // px the halo travels out
      const amp = (0.3 + 0.35 * share).toFixed(2); // how bright it starts
      const c = regionColor(colorCode);
      const off = (i++ * 0.73) % 3.4;
      beats += wave(WORLD.regions[code].halo, c, reach, amp, `-${off.toFixed(2)}s`);
    }
  }
  return `<g class="map-beats" aria-hidden="true">${beats}</g><path class="map-rest" d="${WORLD.rest}"/>${fills}`;
}

// Labels live in screen pixels: map-zoom.js moves and scales them on every zoom, so they
// keep their size. data-tier: "eu-all" shows when zoomed out, "eu-part" when zoomed in on Europe.
function label(x, y, text, tier = '') {
  return `<g class="map-lbl" data-x="${x}" data-y="${y}"${tier ? ` data-tier="${tier}"` : ''}>`
    + `<text y="4" text-anchor="middle">${esc(text)}</text></g>`;
}

/**
 * One map, zoomable (see map-zoom.js): graticule, globe outline, region fills, land borders
 * as hairlines, then labels. Europe is drawn at its true size, no inset.
 * @param {Record<string, number>} values  display-region shares, in percent
 * @param {'dna'|'face'|'raw'} mode
 * @returns {{ svg: string, max: number }}
 */
export function renderMap(values, mode = 'dna') {
  const face = collapseEurope(mode, values);
  const keys = Object.keys(WORLD.regions);
  const max = Math.max(1, ...keys.map((k) => (face && EUROPE.includes(k) ? values.EUR || 0 : values[k] || 0)));
  const [, , W, H] = WORLD.viewBox;

  let lbl = '';
  for (const k of keys) {
    if (EUROPE.includes(k)) continue;
    const v = values[k] || 0;
    if (v >= 1) {
      lbl += label(...WORLD.regions[k].anchor, `${t(SHORT[k])} ${fmt(v)}%`);
    }
  }
  const [ex, ey, ew, eh] = WORLD.europeViewBox;
  const eur = face ? values.EUR || 0 : EUROPE.reduce((s, k) => s + (values[k] || 0), 0);
  if (face) {
    if (eur >= 1) {
      lbl += label(ex + ew * 0.5, ey + eh * 0.55, `${t('EUROPE, NOT SPLIT')} ${fmt(eur)}%`);
    }
  } else {
    if (eur >= 1) {
      lbl += label(ex + ew * 0.42, ey + eh * 0.55, `${t('EUROPE')} ${fmt(eur)}%`, 'eu-all');
    }
    for (const k of EUROPE) {
      const v = values[k] || 0;
      if (v >= 1) {
        lbl += label(...WORLD.regions[k].anchor, `${t(SHORT[k])} ${fmt(v)}%`, 'eu-part');
      }
    }
  }
  const svg = `<svg class="map-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t('World map of the DNA summary by broad region'))}">`
    + `<path class="map-grat" d="${WORLD.graticule}"/><path class="map-outline" d="${WORLD.outline}"/>`
    + `${paths(values, max, face)}<path class="map-borders" d="${WORLD.borders}"/>`
    + `<g class="map-labels">${lbl}</g></svg>`;
  return { svg, max };
}

/** Totals per map region, largest first: the text version of the map. */
export function totals(values, mode = 'dna') {
  const face = collapseEurope(mode, values);
  const items = face
    ? [['EUR', 'EUROPE, NOT SPLIT', values.EUR || 0], ...['MENA', 'SSA', 'AMR', 'SAS', 'EAS', 'OCE'].map((k) => [k, SHORT[k], values[k] || 0])]
    : Object.keys(WORLD.regions).map((k) => [k, SHORT[k], values[k] || 0]);
  return items.filter(([, , v]) => v > 0).sort((a, b) => b[2] - a[2])
    .map(([code, name, v]) => `<span><i class="reg-dot" data-c="${regionColor(code)}"></i><b>${esc(t(name))}</b> ${fmt(v)}%</span>`).join('');
}

/** Colour key for the regions that are actually on this map. */
export function legend(values, mode = 'dna') {
  const face = collapseEurope(mode, values);
  const items = face
    ? [['EUR', 'EUROPE']]
    : EUROPE.map((k) => [k, SHORT[k]]);
  items.push(...['MENA', 'SSA', 'AMR', 'SAS', 'EAS', 'OCE'].map((k) => [k, SHORT[k]]));
  const shown = items.filter(([code]) => (face && code === 'EUR' ? values.EUR : values[code]) > 0);
  return shown.map(([code, name]) => `<span class="leg-item"><i class="reg-dot" data-c="${regionColor(code)}"></i>${esc(t(name))}</span>`).join('');
}
