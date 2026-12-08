// Zoom and pan for the region map, by moving the SVG viewBox (vector, so it stays sharp).
// Wheel or pinch zooms around the pointer, drag moves, double-click zooms in, and the
// buttons zoom in, zoom out, or fly to the WORLD / EUROPE presets. Labels are rescaled on
// every frame so they keep the same size on screen. The view survives re-renders of the map.

import { WORLD } from './world.js';
import { reducedMotion } from '../motion.js';

const [, , W, H] = WORLD.viewBox;
const MIN_W = W / 12;
// The viewBox always has the on-screen shape of the map (taller on phones, see the CSS),
// so screen and map coordinates map 1:1 with no letterboxing.
let RATIO = W / H;
const maxW = () => Math.max(W, H * RATIO);
const EU_ZOOM = 2.2; // from this zoom on, Europe is labelled by its three parts

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

function bound(v) {
  const w = clamp(v.w, MIN_W, maxW());
  const h = w / RATIO;
  // when the view is larger than the map on one axis, centre it there; otherwise keep some map in view
  const x = w >= W ? (W - w) / 2 : clamp(v.x, -w * 0.25, W - w * 0.75);
  const y = h >= H ? (H - h) / 2 : clamp(v.y, -h * 0.25, H - h * 0.75);
  return { w, h, x, y };
}
function centred([x, y, w, h], pad = 0.08) {
  let ww = w * (1 + pad), hh = h * (1 + pad);
  if (ww / hh < RATIO) ww = hh * RATIO; else hh = ww / RATIO;
  return bound({ x: x + w / 2 - ww / 2, y: y + h / 2 - hh / 2, w: ww, h: hh });
}

export const PRESETS = {
  world: () => bound({ x: 0, y: 0, w: maxW() }),
  europe: () => centred(WORLD.europeViewBox),
};

/**
 * @param {HTMLElement} stage  element that holds the <svg> (its innerHTML is replaced on re-render)
 * @param {{ onChange?: (zoom: number) => void }} [opts]
 */
export function initMapZoom(stage, { onChange } = {}) {
  let view = PRESETS.world();
  let anim = 0;
  const pointers = new Map();
  let pinch = null;
  let drag = null;

  const svg = () => stage.querySelector('svg.map-svg');

  function syncRatio(el) {
    if (!el.clientHeight) return;
    const r = el.clientWidth / el.clientHeight;
    if (Math.abs(r - RATIO) < 1e-3) return;
    const whole = view.w >= maxW() * 0.999;
    const cx = view.x + view.w / 2, cy = view.y + view.h / 2;
    RATIO = r;
    view = whole ? PRESETS.world() : bound({ w: view.w, x: cx - view.w / 2, y: cy - view.w / RATIO / 2 });
  }

  function apply() {
    const el = svg();
    if (!el) return;
    syncRatio(el);
    // stagger the heartbeat waves and set their reach (set through the CSSOM: inline style attributes are blocked by the CSP)
    for (const c of el.querySelectorAll('.beat[data-delay], .beat-cut[data-delay]')) {
      c.style.animationDelay = c.dataset.delay;
      c.style.setProperty('--reach', `${c.dataset.reach}px`);
      c.style.setProperty('--amp', c.dataset.amp);
      c.removeAttribute('data-delay');
    }
    el.setAttribute('viewBox', `${view.x.toFixed(2)} ${view.y.toFixed(2)} ${view.w.toFixed(2)} ${view.h.toFixed(2)}`);
    const px = el.clientWidth || 1;
    const k = view.w / px; // map units per screen pixel
    const zoom = maxW() / view.w;
    for (const g of el.querySelectorAll('.map-lbl')) {
      g.setAttribute('transform', `translate(${g.dataset.x} ${g.dataset.y}) scale(${k.toFixed(4)})`);
      const tier = g.dataset.tier;
      g.style.display = (tier === 'eu-all' && zoom >= EU_ZOOM) || (tier === 'eu-part' && zoom < EU_ZOOM) ? 'none' : '';
    }
    el.style.touchAction = zoom > 1.01 ? 'none' : 'pan-y';
    el.classList.toggle('zoomed', zoom > 1.01);
    onChange?.(zoom);
  }

  function set(v) { cancelAnimationFrame(anim); view = bound(v); apply(); }

  function fly(target) {
    cancelAnimationFrame(anim);
    target = bound(target);
    if (reducedMotion()) { view = target; apply(); return; }
    const from = { ...view };
    const t0 = performance.now();
    const ease = (t) => 1 - (1 - t) ** 3;
    const step = (now) => {
      const t = Math.min(1, (now - t0) / 520);
      const e = ease(t);
      // interpolate the zoom geometrically so the flight feels even
      const w = from.w * (target.w / from.w) ** e;
      const cx = from.x + from.w / 2 + (target.x + target.w / 2 - from.x - from.w / 2) * e;
      const cy = from.y + from.h / 2 + (target.y + target.h / 2 - from.y - from.h / 2) * e;
      view = { w, h: w / RATIO, x: cx - w / 2, y: cy - w / RATIO / 2 };
      apply();
      if (t < 1) anim = requestAnimationFrame(step);
    };
    anim = requestAnimationFrame(step);
  }

  /** screen point -> map units */
  function toMap(clientX, clientY) {
    const r = svg().getBoundingClientRect();
    return [view.x + ((clientX - r.left) / r.width) * view.w, view.y + ((clientY - r.top) / r.height) * view.h];
  }

  function zoomAt(factor, mx, my) {
    const w = clamp(view.w / factor, MIN_W, maxW());
    const f = w / view.w;
    set({ w, h: w / RATIO, x: mx - (mx - view.x) * f, y: my - (my - view.y) * f });
  }

  function zoomBy(factor) {
    const cx = view.x + view.w / 2, cy = view.y + view.h / 2;
    const w = clamp(view.w / factor, MIN_W, maxW());
    fly({ w, h: w / RATIO, x: cx - w / 2, y: cy - w / RATIO / 2 });
  }

  stage.addEventListener('wheel', (e) => {
    if (!svg()) return;
    e.preventDefault();
    const [mx, my] = toMap(e.clientX, e.clientY);
    const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    zoomAt(Math.exp(-dy * 0.0022), mx, my);
  }, { passive: false });

  stage.addEventListener('dblclick', (e) => {
    if (!svg()) return;
    const [mx, my] = toMap(e.clientX, e.clientY);
    const w = clamp(view.w / 2, MIN_W, maxW());
    fly({ w, h: w / RATIO, x: mx - w / 2, y: my - w / RATIO / 2 });
  });

  stage.addEventListener('pointerdown', (e) => {
    if (!svg() || e.button > 0) return;
    stage.setPointerCapture?.(e.pointerId);
    pointers.set(e.pointerId, [e.clientX, e.clientY]);
    cancelAnimationFrame(anim);
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), view: { ...view }, mid: toMap((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) };
      drag = null;
    } else {
      drag = { x: e.clientX, y: e.clientY, view: { ...view } };
    }
  });
  stage.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, [e.clientX, e.clientY]);
    const r = svg()?.getBoundingClientRect();
    if (!r) return;
    if (pinch && pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      const w = clamp(pinch.view.w * (pinch.d / d), MIN_W, maxW());
      const [mx, my] = pinch.mid;
      // keep the map point that was under the fingers' midpoint under it
      const sx = ((a[0] + b[0]) / 2 - r.left) / r.width, sy = ((a[1] + b[1]) / 2 - r.top) / r.height;
      cancelAnimationFrame(anim);
      view = bound({ w, h: w / RATIO, x: mx - sx * w, y: my - sy * (w / RATIO) });
      apply();
    } else if (drag) {
      const dx = ((e.clientX - drag.x) / r.width) * drag.view.w;
      const dy = ((e.clientY - drag.y) / r.height) * drag.view.h;
      if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 3) stage.classList.add('dragging');
      set({ ...drag.view, x: drag.view.x - dx, y: drag.view.y - dy });
    }
  });
  const end = (e) => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    if (!pointers.size) { drag = null; stage.classList.remove('dragging'); }
    else if (pointers.size === 1) {
      const [p] = [...pointers.values()];
      drag = { x: p[0], y: p[1], view: { ...view } };
    }
  };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);
  // re-place the labels when the map changes size (and when its panel is first shown)
  new ResizeObserver(() => apply()).observe(stage);

  return {
    apply,
    zoomIn: () => zoomBy(1.8),
    zoomOut: () => zoomBy(1 / 1.8),
    show: (name) => fly(PRESETS[name]()),
    get zoom() { return maxW() / view.w; },
  };
}
