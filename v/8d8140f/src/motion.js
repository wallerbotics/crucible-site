// Motion preference: AUTO follows the OS (prefers-reduced-motion); ON / OFF override it.
// The only thing this site keeps in the browser is this UI preference (localStorage key
// below). Nothing about faces, results or the visitor is ever stored.

const KEY = 'crucible.motion';
const MODES = ['auto', 'on', 'off'];
const os = window.matchMedia('(prefers-reduced-motion: reduce)');
const listeners = new Set();

function readMode() {
  try { const m = localStorage.getItem(KEY); return MODES.includes(m) ? m : 'auto'; } catch { return 'auto'; }
}
let mode = readMode();

export const motionMode = () => mode;
export const reducedMotion = () => (mode === 'auto' ? os.matches : mode === 'off');

function apply() {
  document.documentElement.dataset.motion = reducedMotion() ? 'reduced' : 'full';
  listeners.forEach((fn) => fn());
}

export function setMotionMode(m) {
  mode = MODES.includes(m) ? m : 'auto';
  try { mode === 'auto' ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, mode); } catch { /* private mode */ }
  apply();
}

export function cycleMotionMode() {
  setMotionMode(MODES[(MODES.indexOf(mode) + 1) % MODES.length]);
  return mode;
}

/** MediaQueryList-like object, so callers written for matchMedia keep working. */
export const motionQuery = {
  get matches() { return reducedMotion(); },
  addEventListener: (_type, fn) => listeners.add(fn),
  removeEventListener: (_type, fn) => listeners.delete(fn),
};

os.addEventListener('change', () => { if (mode === 'auto') apply(); });
apply();
