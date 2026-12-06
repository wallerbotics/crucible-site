// Two languages, English (default) and Spanish. The HTML is written in English; Spanish is
// applied by looking each visible string up in ./es.js (keys = exact English, whitespace
// collapsed). Strings set later from JS go through t().
//
// Choice, in order: ?lang=es|en  ->  the toggle in the top bar (remembered in this browser)
// ->  the browser's language (es-* -> Spanish)  ->  English.
// Switching reloads the page: nothing about the visitor's face or results survives it, by design.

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

export const lang = pick();
document.documentElement.lang = lang;

const norm = (s) => s.replace(/\s+/g, ' ').trim();

/** Translate one English string into the page language (unknown strings pass through). */
export function t(s) {
  if (lang === 'en' || s == null) return s;
  return ES[s] ?? ES[norm(s)] ?? s;
}

const ATTRS = ['aria-label', 'title', 'placeholder'];

/** Translate every text node and labelled attribute under root, in place. */
export function translateTree(root = document.documentElement) {
  if (lang === 'en') return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement && !n.parentElement.closest('script, style') && n.data.trim()
      ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const n of nodes) {
    const key = norm(n.data);
    const es = ES[key];
    if (es === undefined) continue;
    const lead = n.data.match(/^\s*/)[0];
    const trail = n.data.match(/\s*$/)[0];
    n.data = lead + es + trail;
  }
  const scope = root.nodeType === 1 ? root : document.documentElement;
  for (const el of [scope, ...scope.querySelectorAll(ATTRS.map((a) => `[${a}]`).join(','))]) {
    for (const a of ATTRS) {
      const v = el.getAttribute?.(a);
      if (v && ES[norm(v)] !== undefined) el.setAttribute(a, ES[norm(v)]);
    }
  }
  if (root === document.documentElement || root === document.body) {
    if (ES[norm(document.title)]) document.title = ES[norm(document.title)];
    const d = document.querySelector('meta[name="description"]');
    if (d && ES[norm(d.content)]) d.content = ES[norm(d.content)];
  }
}

/** Switch language: remember it, drop any ?lang= from the URL, reload. */
export function switchLang() {
  const next = lang === 'en' ? 'es' : 'en';
  try { localStorage.setItem(KEY, next); } catch { /* private mode */ }
  const u = new URL(location.href);
  u.searchParams.delete('lang');
  location.replace(u.href);
}
