// Terminal-style reveal for all the page's text, once per block, as it scrolls into view.
// Fast on purpose: ~9 ms per character, but no block takes longer than MAX_BLOCK_MS (long
// paragraphs speed up), and blocks on screen together are staggered. Works through inline
// markup (<em>, <a>, <strong>…) because it types text nodes, not elements. Layout never shifts:
// untyped characters are present but invisible. Nothing runs when motion is reduced.

import { reducedMotion } from '../motion.js';

const MS_PER_CHAR = 9;
const MAX_BLOCK_MS = 650;
const STAGGER_MS = 22;
const MAX_DELAY_MS = 450;

// A "block" is the nearest of these around a piece of text: it is typed as one unit.
const BLOCK = [
  'h1', 'h2', 'h3', 'h4', 'p', 'li', 'dt', 'dd', 'th', 'td', 'figcaption', 'caption', 'legend',
  'label', 'button', 'a', 'blockquote', '.lbl', '.kicker', '.state', '.illus-flag', '.stamp',
  '.mock-cap', '.foot-mark', '[role="cell"]', '[role="rowheader"]', '[role="columnheader"]',
  '.panel-h > span', '.adm-labels span',
].join(',');
const SKIP = 'script, style, noscript, svg, canvas, textarea, select, option, input, .face-msg, [data-tw-skip]';

function textNodes(el) {
  const out = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.data.trim() && !n.parentElement.closest(SKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
  });
  while (walker.nextNode()) out.push(walker.currentNode);
  return out;
}

function type(block, delay, { msPerChar: perChar = MS_PER_CHAR, maxBlockMs = MAX_BLOCK_MS, perBlock = {} } = {}) {
  // a block can have its own fixed pace (e.g. the h1), uncapped by maxBlockMs
  const own = Object.entries(perBlock).find(([sel]) => block.matches(sel));
  // The original text node is kept and emptied, not replaced. i18n remembers each node's
  // English in a WeakMap keyed by the node itself, so swapping in a fresh node left the
  // block stuck in whatever language it was typed in.
  const parts = textNodes(block).map((node) => {
    const full = node.data;
    const rest = document.createElement('span');
    rest.className = 'tw-rest';
    rest.textContent = full;
    node.data = '';
    node.after(rest);
    return { full, typed: node, rest };
  });
  if (!parts.length) return;
  const total = parts.reduce((n, p) => n + p.full.length, 0);
  const msPerChar = own ? own[1] : Math.min(perChar, maxBlockMs / total);
  block.classList.add('tw-on');

  const finish = () => {
    for (const p of parts) {
      if (p.typed.isConnected) p.typed.data = p.full;
      if (p.rest.isConnected) p.rest.remove();
    }
    block.classList.remove('tw-on');
  };
  let start = 0;
  const step = (t) => {
    if (!parts[0].typed.isConnected) return; // someone rewrote the block: leave their text alone
    if (!start) start = t;
    let left = Math.floor((t - start) / msPerChar);
    for (const p of parts) {
      const n = Math.max(0, Math.min(p.full.length, left));
      p.typed.data = p.full.slice(0, n);
      p.rest.textContent = p.full.slice(n);
      p.rest.classList.toggle('tw-head', n < p.full.length && left >= 0);
      left -= p.full.length;
    }
    if (left < 0) requestAnimationFrame(step); else finish();
  };
  setTimeout(() => requestAnimationFrame(step), delay);
}

/**
 * Type every block of text under root, as it scrolls into view. Safe to call again: blocks
 * already typed are skipped. Options set the pace for this root (the hero is typed slower).
 * @param {{msPerChar?: number, maxBlockMs?: number, staggerMs?: number, maxDelayMs?: number, perBlock?: Record<string, number>}} [pace]
 */
export function typewriter(root = document.body, pace = {}) {
  // pace.again: type blocks that were already typed once (used after a language switch).
  if (pace.again) for (const el of root.querySelectorAll('[data-tw-done]')) delete el.dataset.twDone;
  const staggerMs = pace.staggerMs ?? STAGGER_MS;
  const maxDelayMs = pace.maxDelayMs ?? MAX_DELAY_MS;
  if (reducedMotion()) return;
  const blocks = new Set();
  for (const node of textNodes(root)) {
    const block = node.parentElement.closest(BLOCK) || node.parentElement;
    // type the outermost block only (a <a> inside a <p> goes with its <p>)
    let outer = block;
    for (let up = block.parentElement?.closest(BLOCK); up && root.contains(up); up = up.parentElement?.closest(BLOCK)) outer = up;
    if (!outer.dataset.twDone && outer.offsetParent !== null) blocks.add(outer);
  }
  let batch = 0;
  let batchTimer = 0;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      type(e.target, Math.min(batch++ * staggerMs, maxDelayMs), pace);
    }
    clearTimeout(batchTimer);
    batchTimer = setTimeout(() => { batch = 0; }, 120);
  }, { rootMargin: '0px 0px -5% 0px' });
  for (const b of blocks) { b.dataset.twDone = '1'; io.observe(b); }
}
