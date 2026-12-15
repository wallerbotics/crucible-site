// Two languages, English (default) and Spanish. The HTML is written in English; Spanish is
// applied by looking each visible string up in ./es.js (keys = exact English, whitespace
// collapsed). Strings set later from JS go through t().
//
// Choice, in order: ?lang=es|en  ->  the toggle in the top bar (remembered in this browser)
// ->  the browser's language (es-* -> Spanish)  ->  English.
// Switching happens in place, with no reload: the original English of every node is kept in
// a WeakMap, so either direction is a swap rather than a re-parse. Results on screen are
// re-rendered by their owners through onLangChange, so nothing is lost and nothing is asked.

import ES from './es.js';

const KEY = 'crucible.lang';
const LANGS = ['en', 'es'];

function pick() {
  const q = new URLSearchParams(location.search).get('lang');
  if (LANGS.includes(q)) return q;
  try { const s = localStorage.getItem(KEY); if (LANGS.includes(s)) return s; } catch { /* private mode */ }
  const nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
  return nav.toLowerCase().startsWith('es') ? 'es' : 'en';
}

export let lang = pick();
document.documentElement.lang = lang;

const norm = (s) => s.replace(/\s+/g, ' ').trim();

/** Translate one English string into the page language (unknown strings pass through). */
export function t(s) {
  if (lang === 'en' || s == null) return s;
  return ES[s] ?? ES[norm(s)] ?? s;
}

const ATTRS = ['aria-label', 'title', 'placeholder'];

// The English a node started with, so switching back is exact rather than a reverse lookup.
const originalText = new WeakMap();
const originalAttr = new WeakMap();
const headOriginals = {};

/** Translate every text node and labelled attribute under root, in place. */
export function translateTree(root = document.documentElement, to = lang) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement && !n.parentElement.closest('script, style') && n.data.trim()
      ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const n of nodes) {
    const was = originalText.get(n) ?? n.data;
    const key = norm(was);
    if (ES[key] === undefined) continue;
    originalText.set(n, was);
    const lead = was.match(/^\s*/)[0];
    const trail = was.match(/\s*$/)[0];
    n.data = to === 'es' ? lead + ES[key] + trail : was;
  }
  const scope = root.nodeType === 1 ? root : document.documentElement;
  for (const el of [scope, ...scope.querySelectorAll(ATTRS.map((a) => `[${a}]`).join(','))]) {
    for (const a of ATTRS) {
      const now = el.getAttribute?.(a);
      if (now == null) continue;
      const kept = originalAttr.get(el) || {};
      const was = kept[a] ?? now;
      if (ES[norm(was)] === undefined) continue;
      kept[a] = was;
      originalAttr.set(el, kept);
      el.setAttribute(a, to === 'es' ? ES[norm(was)] : was);
    }
  }
  if (root === document.documentElement || root === document.body) {
    headOriginals.title ??= document.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) headOriginals.description ??= desc.content;
    const swap = (was) => (to === 'es' ? ES[norm(was)] ?? was : was);
    if (headOriginals.title) document.title = swap(headOriginals.title);
    if (desc && headOriginals.description) desc.content = swap(headOriginals.description);
  }
}

const listeners = new Set();
/** Called after the page has been switched, so live results can be re-rendered. */
export function onLangChange(fn) { listeners.add(fn); }

const POS = 'crucible.pos';

/**
 * What the reader is looking at: the deepest element a third of the way down the viewport,
 * plus the nearest ancestor carrying an id as a fallback. The element itself is the better
 * anchor, but a re-rendered result replaces its own nodes, and then the ancestor is used.
 */
function readingPosition() {
  const y = Math.min(window.innerHeight * 0.33, 260);
  const node = document.elementFromPoint(window.innerWidth / 2, y);
  if (!node || node === document.body || node === document.documentElement) return null;
  let up = node;
  while (up && !(up.id && up.offsetParent !== null) && up !== document.body) up = up.parentElement;
  return {
    node,
    top: Math.round(node.getBoundingClientRect().top),
    id: up && up !== document.body ? up.id : '',
    idTop: up && up !== document.body ? Math.round(up.getBoundingClientRect().top) : 0,
    y: window.scrollY,
  };
}

/** Put the anchor back where it was on screen. */
function restoreAnchor(a) {
  if (!a) return;
  const useNode = a.node && a.node.isConnected && a.node.offsetParent !== null;
  const el = useNode ? a.node : (a.id && document.getElementById(a.id));
  if (!el || el.offsetParent === null) return;
  const want = useNode ? a.top : a.idTop;
  window.scrollTo({ top: Math.max(0, window.scrollY + el.getBoundingClientRect().top - want), behavior: 'instant' });
}

/** Kept so an older bookmark with ?lang= still lands where it should; switching no longer
 * reloads, so there is normally nothing to restore. */
export function restoreReadingPosition() {
  let pos = null;
  try { pos = JSON.parse(sessionStorage.getItem(POS) || 'null'); sessionStorage.removeItem(POS); } catch { return; }
  if (!pos) return;
  const el = pos.id && document.getElementById(pos.id);
  const target = el && el.offsetParent !== null ? window.scrollY + el.getBoundingClientRect().top - (pos.idTop ?? pos.top) : pos.y;
  window.scrollTo({ top: Math.max(0, target), behavior: 'instant' });
}

/**
 * Switch language in place. No reload, so the reader keeps their scroll position and any
 * result on screen; owners of rendered results re-render through onLangChange.
 * Returns the language now showing.
 */
export function switchLang() {
  // Spanish runs longer than English, so the page reflows under the reader. Anchor on
  // whatever is at the top of the viewport and put it back where it was.
  const anchor = readingPosition();
  lang = lang === 'en' ? 'es' : 'en';
  document.documentElement.lang = lang;
  try { localStorage.setItem(KEY, lang); } catch { /* private mode */ }
  translateTree(document.documentElement, lang);
  for (const fn of listeners) {
    try { fn(lang); } catch { /* one bad listener must not stop the rest */ }
  }
  restoreAnchor(anchor);
  return lang;
}
