// The page's text is in the HTML and stays visible. Motion, when the reader allows it,
// only adds a caret on the title. Characters are never hidden, and nothing waits on scroll.
// prefers-reduced-motion (and the MOTION control set to OFF) leaves the caret off.

import { reducedMotion, motionQuery } from '../motion.js';

function paintCaret() {
  const title = document.querySelector('h1');
  if (!title) return;
  title.classList.toggle('tw-caret', !reducedMotion());
}

/** Kept so callers can pass a root. It never rewrites or hides text. */
export function typewriter() {
  paintCaret();
}

motionQuery.addEventListener('change', paintCaret);
