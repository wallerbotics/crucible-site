// Terminal-style reveal for the monospace uppercase labels, once per element.
// Fast on purpose: ~9 ms per character, staggered, everything on screen done in under a second.
// Layout never shifts (untyped characters are present but invisible), screen readers get
// the full text from the start, and nothing runs when motion is reduced.

import { reducedMotion } from '../motion.js';

const SELECTOR = [
  '.nav a', '.status dt', '.status dd', '.kicker', '.lbl', '.panel-h > span', '.section-h .idx',
  '.section-h h2', '.illus-flag', '.state', '.stamp', '.mock-cap', '.status-table th',
  '.status-table td.warn', '.legend span', '.foot-mark', '.btn',
].join(',');
const MS_PER_CHAR = 9;
const STAGGER_MS = 22;
const MAX_DELAY_MS = 450;

function type(el, delay) {
  const full = el.textContent;
  if (!full.trim()) return;
  const typed = document.createTextNode('');
  const rest = document.createElement('span');
  rest.className = 'tw-rest';
  rest.textContent = full;
  el.textContent = '';
  el.append(typed, rest);
  el.setAttribute('aria-label', full);
  el.classList.add('tw-on');

  let i = 0;
  let last = 0;
  const finish = () => {
    el.classList.remove('tw-on');
    el.removeAttribute('aria-label');
    if (typed.parentNode === el) el.textContent = full;
  };
  const step = (t) => {
    if (typed.parentNode !== el) return finish(); // someone else rewrote the element: let it be
    if (!last) last = t;
    const n = Math.max(1, Math.floor((t - last) / MS_PER_CHAR));
    if (n >= 1 && t - last >= MS_PER_CHAR) { i = Math.min(full.length, i + n); last = t; }
    typed.data = full.slice(0, i);
    rest.textContent = full.slice(i);
    if (i < full.length) requestAnimationFrame(step); else finish();
  };
  setTimeout(() => requestAnimationFrame(step), delay);
}

/** Type every matching leaf label under root as it scrolls into view. */
export function typewriter(root = document) {
  if (reducedMotion()) return;
  const els = [...root.querySelectorAll(SELECTOR)].filter(
    (el) => el.children.length === 0 && !el.dataset.twDone && el.offsetParent !== null);
  els.forEach((el) => { el.dataset.twDone = '1'; });
  let batch = 0;
  let batchTimer = 0;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      type(e.target, Math.min(batch++ * STAGGER_MS, MAX_DELAY_MS));
    }
    clearTimeout(batchTimer);
    batchTimer = setTimeout(() => { batch = 0; }, 120); // new stagger for each scroll batch
  }, { rootMargin: '0px 0px -5% 0px' });
  els.forEach((el) => io.observe(el));
}
