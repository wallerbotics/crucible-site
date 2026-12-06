// Region map: a world view plus a Europe inset (the same paths through a smaller viewBox).
// Sequential single-hue encoding: the accent's opacity follows the region's share.
// In "face" mode the three European regions are lit together: the face can't split Europe.

import { WORLD } from './world.js';
import { DISPLAY_LABELS } from './summary.js';
import { t, lang } from '../i18n/i18n.js';

const ACCENT = [255, 74, 28];
const EMPTY = '#15171a';
const EUROPE = ['EUR_S', 'EUR_NW', 'EUR_E'];
const SHORT = {
  EUR_S: 'EUROPE S', EUR_NW: 'EUROPE NW', EUR_E: 'EUROPE E', MENA: 'MENA', SSA: 'SUB-SAHARAN AFRICA',
  AMR: 'INDIGENOUS AMERICAS', SAS: 'SOUTH ASIA', EAS: 'EAST ASIA', OCE: 'OCEANIA',
};
// The user's own numbers, as in their report: one decimal when there is one, local separator.
const fmt = (v) => { const r = Math.round(v * 10) / 10; const str = Number.isInteger(r) ? String(r) : r.toFixed(1); return lang === 'es' ? str.replace('.', ',') : str; };

function fill(v, max) {
  if (!(v > 0)) return EMPTY;
  const a = 0.18 + 0.82 * Math.sqrt(v / max);
  return `rgba(${ACCENT.join(',')},${a.toFixed(3)})`;
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function paths(values, max, faceMode) {
  let out = `<path class="map-rest" d="${WORLD.rest}"/>`;
  for (const [code, { d }] of Object.entries(WORLD.regions)) {
    const v = faceMode && EUROPE.includes(code) ? values.EUR || 0 : values[code] || 0;
    const name = faceMode && EUROPE.includes(code) ? t('European, not specified') : t(DISPLAY_LABELS[code]);
    out += `<path class="map-reg" d="${d}" fill="${fill(v, max)}"><title>${esc(name)}: ${fmt(v)}%</title></path>`;
  }
  return out;
}

function label(x, y, text, size, anchor = 'middle') {
  return `<g class="map-lbl"><circle cx="${x}" cy="${y}" r="${size * 0.18}"/>`
    + `<text x="${x}" y="${y - size * 0.55}" font-size="${size}" text-anchor="${anchor}">${esc(text)}</text></g>`;
}

/**
 * @param {Record<string, number>} values  display-region shares, in percent
 * @param {'dna'|'face'} mode
 * @returns {{ world: string, europe: string, max: number }}
 */
export function renderMap(values, mode = 'dna') {
  const face = mode === 'face';
  const keys = Object.keys(WORLD.regions);
  const max = Math.max(1, ...keys.map((k) => (face && EUROPE.includes(k) ? values.EUR || 0 : values[k] || 0)));
  const [, , W, H] = WORLD.viewBox;

  // world: label every non-European region with a share; Europe gets one combined label
  let wl = '';
  for (const k of keys) {
    if (EUROPE.includes(k)) continue;
    const v = values[k] || 0;
    if (v >= 1) wl += label(...WORLD.regions[k].anchor, `${t(SHORT[k])} ${fmt(v)}%`, 12);
  }
  const eur = face ? values.EUR || 0 : EUROPE.reduce((s, k) => s + (values[k] || 0), 0);
  if (eur >= 1) {
    const [ex, ey, ew, eh] = WORLD.europeViewBox;
    wl += label(ex + ew * 0.42, ey + eh * 0.55, `${t('EUROPE')} ${fmt(eur)}%`, 12);
  }
  const world = `<svg class="map-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t('World map of the DNA summary by broad region'))}">${paths(values, max, face)}${wl}</svg>`;

  // Europe inset
  const [x0, y0, w0, h0] = WORLD.europeViewBox;
  const fs = w0 / 30;
  let el = '';
  const clampPt = ([x, y]) => [Math.min(x0 + w0 * 0.85, Math.max(x0 + w0 * 0.15, x)), Math.min(y0 + h0 * 0.9, Math.max(y0 + h0 * 0.12, y))];
  if (face) {
    if ((values.EUR || 0) >= 1) el += label(x0 + w0 * 0.5, y0 + h0 * 0.5, `${t('EUROPE, NOT SPLIT')} ${fmt(values.EUR)}%`, fs);
  } else {
    for (const k of EUROPE) {
      const v = values[k] || 0;
      if (v >= 1) el += label(...clampPt(WORLD.regions[k].anchor), `${t(SHORT[k])} ${fmt(v)}%`, fs);
    }
  }
  const europe = `<svg class="map-svg" viewBox="${x0} ${y0} ${w0} ${h0}" role="img" aria-label="${esc(t('Europe, enlarged'))}">${paths(values, max, face)}${el}</svg>`;
  return { world, europe, max };
}

/** Totals per map region, largest first: the text version of the map. */
export function totals(values, mode = 'dna') {
  const face = mode === 'face';
  const items = face
    ? [['EUROPE, NOT SPLIT', values.EUR || 0], ...['MENA', 'SSA', 'AMR', 'SAS', 'EAS', 'OCE'].map((k) => [SHORT[k], values[k] || 0])]
    : Object.keys(WORLD.regions).map((k) => [SHORT[k], values[k] || 0]);
  return items.filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1])
    .map(([name, v]) => `<span><b>${esc(t(name))}</b> ${fmt(v)}%</span>`).join('');
}

/** Legend: the opacity ramp from 0 to the largest share on the map. */
export function legend(max) {
  const stops = [0, 0.25, 0.5, 0.75, 1].map((f) => `<i style-bg="${fill(f * max || 0.0001, max)}"></i>`).join('');
  return `<span class="lbl">0%</span><span class="ramp">${stops}</span><span class="lbl">${fmt(max)}%</span>`;
}
