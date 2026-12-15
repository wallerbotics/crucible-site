// DNA summary (the vendor's ethnicity percentages, pasted or typed): parse, classify, aggregate.
// Pure functions, no storage. Nothing here recomputes ancestry: it only groups the vendor's own
// numbers into the common schema's regions, so the map shows the user's percentages, summed.

import { mapLabel, normLabel } from './vendor-map.js';

/** Map/display regions: Europe at level 2, the rest at level 1. Order = legend order. */
export const DISPLAY = ['EUR_S', 'EUR_NW', 'EUR_E', 'EUR_JEW', 'EUR', 'MENA', 'SSA', 'AMR', 'SAS', 'EAS', 'OCE', 'UNA'];
export const DISPLAY_LABELS = {
  EUR_S: 'Southern European', EUR_NW: 'Northwestern European', EUR_E: 'Eastern European',
  EUR_JEW: 'Ashkenazi / Sephardic Jewish', EUR: 'European, not specified',
  MENA: 'Middle Eastern & North African', SSA: 'Sub-Saharan African', AMR: 'Indigenous American',
  SAS: 'South Asian', EAS: 'East & Southeast Asian', OCE: 'Oceanian', UNA: 'Unassigned',
};
/** Not places: shown as indicators, never painted on a territory. */
export const NOT_A_PLACE = new Set(['EUR_JEW', 'EUR', 'UNA']);

const TO_DISPLAY = { MENA_NAF: 'MENA', MENA_WAS: 'MENA', EAS_E: 'EAS', EAS_SE: 'EAS' };
export const toDisplay = (l2) => (l2 == null ? null : TO_DISPLAY[l2] || l2);

// Rows that group other rows in vendor reports (23andMe style). Pasting them too double-counts.
const PARENT_ROWS = new Set([
  'european', 'southern european', 'northwestern european', 'eastern european', 'sub-saharan african',
  'western asian & north african', 'east asian & indigenous american', 'central & south asian',
  'europea', 'europeo', 'europea del sur', 'europea del noroeste', 'europea oriental', 'africana subsahariana',
  'asia occidental y norte de africa', 'asia oriental y pueblos indigenas americanos',
]);

const PCT = /(<\s*)?(\d{1,3}(?:[.,]\d+)?)\s*%/;
const TRAILING_NUM = /(?:^|\s)(<\s*)?(\d{1,3}(?:[.,]\d+)?)\s*$/;
const hasLetters = (s) => /\p{L}{2}/u.test(s);
const clean = (s) => s.replace(/^[\s\-–—:|·•*>\t]+|[\s\-–—:|·•*\t]+$/g, '').replace(/\s+/g, ' ');

/**
 * Parse pasted report lines into rows. Accepts "Spain 41%", "41% Spain", "Spain\t41", "<1%",
 * decimal commas, and a label on one line with its number on the next (common when copying).
 * @returns {{label: string, pct: number, approx: boolean}[]}
 */
export function parseSummary(text) {
  const rows = [];
  let pendingLabel = null;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const m = line.match(PCT) || line.match(TRAILING_NUM);
    if (!m) {
      if (hasLetters(line) && line.length <= 70) pendingLabel = clean(line);
      continue;
    }
    const pct = parseFloat(m[2].replace(',', '.'));
    if (!(pct >= 0 && pct <= 100)) continue;
    let label = clean(line.replace(m[0], ' '));
    if (!hasLetters(label)) {
      if (!pendingLabel) continue;
      label = pendingLabel;
    }
    pendingLabel = null;
    if (label.length > 70) continue; // prose, not a report row
    rows.push({ label, pct: m[1] ? 0.5 : pct, approx: Boolean(m[1]) });
  }
  return rows;
}

/**
 * Classify rows. Several screenshots of one report usually overlap, so a row seen twice with the
 * same number is counted once (`duplicates`). The same row with a different number is a
 * contradiction: the first one stays, the later one is switched off and flagged. Parent rows are
 * switched off when they make the total overshoot.
 * @returns {Array} rows, with a `duplicates` count attached to the array
 */
export function classify(rows) {
  const seen = new Map();
  const out = [];
  let duplicates = 0;
  for (const r of rows) {
    const key = normLabel(r.label);
    const prev = seen.get(key);
    if (prev && Math.abs(prev.pct - r.pct) < 0.05) { duplicates++; continue; }
    const row = { ...r, code: toDisplay(mapLabel(r.label)), include: true, auto: '' };
    if (prev) { row.include = false; row.auto = 'conflict'; prev.conflict = true; } else seen.set(key, row);
    out.push(row);
  }
  out.duplicates = duplicates;
  let total = out.reduce((s, r) => s + (r.include ? r.pct : 0), 0);
  if (total > 102) {
    const parents = out.filter((r) => r.include && PARENT_ROWS.has(normLabel(r.label))).sort((a, b) => b.pct - a.pct);
    for (const r of parents) {
      if (total - r.pct >= 97) { r.include = false; r.auto = 'parent'; total -= r.pct; }
    }
  }
  return out;
}

/** Sum included rows by display region. Unrecognised rows go to UNK. */
export function aggregate(rows) {
  const sums = Object.fromEntries([...DISPLAY, 'UNK'].map((k) => [k, 0]));
  let total = 0;
  for (const r of rows) {
    if (!r.include) continue;
    sums[r.code || 'UNK'] += r.pct;
    total += r.pct;
  }
  return { sums, total };
}
