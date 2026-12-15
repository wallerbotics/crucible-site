// Keeping a result in this browser, only when the reader asks for it.
//
// What is kept: the finished reading only -- broad-region percentages, the coarse
// haplogroup calls, the trait calls and the reference-cohort distances. Never the genotype file, never a frame of anyone's
// face, never a marker outside the reading. It stays in this browser's localStorage: it is
// not uploaded, not synced, and anyone who can open this browser can read it.
//
// Off by default. The status bar says NONE until something is saved, and LOCAL after.

const KEY = 'crucible.result.v1';

/** Written on every save: if the shape changes, old entries are dropped rather than guessed at. */
const VERSION = 1;

export function readSaved() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw);
    if (!saved || saved.version !== VERSION) { localStorage.removeItem(KEY); return null; }
    return saved;
  } catch { return null; }
}

/**
 * @param {{rows: object[], haplogroups: object, traits: object[], nearest: object, shape: object, europeSplit: boolean}} result
 * @returns {boolean} false when the browser refuses to store (private mode, quota)
 */
export function save(result) {
  try {
    localStorage.setItem(KEY, JSON.stringify({
      version: VERSION,
      savedAt: new Date().toISOString(),
      rows: result.rows || [],
      haplogroups: result.haplogroups || null,
      traits: result.traits || null,
      nearest: result.nearest || null,
      shape: result.shape || null,
      europeSplit: result.europeSplit,
    }));
    return true;
  } catch { return false; }
}

export function clear() {
  try { localStorage.removeItem(KEY); } catch { /* private mode */ }
}

export const hasSaved = () => readSaved() !== null;
