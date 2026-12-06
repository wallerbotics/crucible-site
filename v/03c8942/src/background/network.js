// Background network: a calm graph of nodes and hairline edges, the look of a link-analysis
// screen. Nodes drift very slowly; nearby nodes are joined by edges that fade with distance.
//
// A red reticle "acquires targets": it travels across the screen toward a node, tracing a faint
// line behind it, closes in and locks on, holds, then releases and goes after another node.
// On desktop (fine pointer) nodes shy away from the cursor and drift back.
// No geography, no routes (decision 2026-12-06).
//
// Cost control: ~30 fps cap, DPR capped at 1.5, a uniform grid for neighbour search, edges
// batched into a few alpha buckets, paused while the tab is hidden or the canvas is off
// screen, and a single static frame when motion is reduced.

import { motionQuery } from '../motion.js';

const FRAME_MS = 1000 / 30;
const DPR_CAP = 1.5;
const AREA_PER_NODE = 11000; // px² per node
const MAX_NODES = 170;
const LINK = 120;            // px: max edge length
const SPEED = 0.12;          // px per frame, max drift speed
const SHY_RADIUS = 130;      // px: how close the cursor gets before nodes move away
const SHY_FORCE = 1.4;
const SHY_DAMP = 0.9;        // push decays each frame, so nodes drift back to normal motion

// reticle
const TRAVEL_EASE = 0.13;    // fraction of the remaining distance covered per frame…
const TRAVEL_MIN = 4;        // …but never less than this (px/frame), so it arrives instead of crawling
const OPEN = 26, CLOSED = 9; // bracket half-size while travelling / when locked
const HOLD_FRAMES = 30 * 3;  // ~3 s locked on a node
const LOCK_DIST = 1.5;

export function startNetwork(canvas, { accent = '#ff4a1c' } = {}) {
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return () => {};
  const reduced = motionQuery; // OS preference unless overridden by the MOTION toggle
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  let W = 0, H = 0, dpr = 1, nodes = [];
  let raf = 0, last = 0, visible = true, onScreen = true;
  let mouse = null; // {x, y} in canvas px, desktop only
  const ret = { x: 0, y: 0, size: OPEN, target: -1, from: null, hold: 0, locked: false, flash: 0 };

  const rnd = (a, b) => a + Math.random() * (b - a);

  /** A node in the open area to the right of the text, when there is one. */
  function pickTarget(exclude = -1) {
    const pool = nodes.map((p, i) => [p, i]).filter(([p, i]) => i !== exclude && p.x > W * 0.62 && p.x < W - 30 && p.y > H * 0.15 && p.y < H * 0.85);
    const from = pool.length ? pool : nodes.map((p, i) => [p, i]).filter(([, i]) => i !== exclude);
    return from.length ? from[Math.floor(Math.random() * from.length)][1] : -1;
  }

  function acquire() {
    ret.from = { x: ret.x, y: ret.y };
    ret.target = pickTarget(ret.target);
    ret.locked = false;
    ret.hold = 0;
  }

  function seed() {
    const n = Math.min(MAX_NODES, Math.round((W * H) / AREA_PER_NODE));
    nodes = Array.from({ length: n }, () => ({
      x: rnd(0, W), y: rnd(0, H),
      vx: rnd(-SPEED, SPEED), vy: rnd(-SPEED, SPEED), px: 0, py: 0,
      r: Math.random() < 0.12 ? 1.9 : 1.2, // a few hubs
    }));
    // the reticle enters from the upper right
    ret.x = W * 0.92; ret.y = H * 0.12; ret.size = OPEN;
    acquire();
    if (reduced.matches && ret.target >= 0) { // static frame: already locked
      const t = nodes[ret.target];
      Object.assign(ret, { x: t.x, y: t.y, size: CLOSED, locked: true, from: null });
    }
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
    W = Math.max(1, Math.round(rect.width));
    H = Math.max(1, Math.round(rect.height));
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  }

  function step() {
    const target = nodes[ret.target];
    for (const p of nodes) {
      if (mouse && p !== target) { // the targeted node doesn't flee: the reticle keeps it
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < SHY_RADIUS && d > 0.01) {
          const f = SHY_FORCE * (1 - d / SHY_RADIUS) ** 2;
          p.px += (dx / d) * f; p.py += (dy / d) * f;
        }
      }
      p.x += p.vx + p.px; p.y += p.vy + p.py;
      p.px *= SHY_DAMP; p.py *= SHY_DAMP;
      if (p.x < -20) p.x = W + 20; else if (p.x > W + 20) p.x = -20;
      if (p.y < -20) p.y = H + 20; else if (p.y > H + 20) p.y = -20;
    }
    // reticle: travel, close in, lock, hold, release
    const t = nodes[ret.target];
    if (!t) { acquire(); return; }
    const dx = t.x - ret.x, dy = t.y - ret.y;
    const d = Math.hypot(dx, dy);
    if (!ret.locked) {
      const move = Math.min(d, Math.max(TRAVEL_MIN, d * TRAVEL_EASE));
      if (d > 0) { ret.x += (dx / d) * move; ret.y += (dy / d) * move; }
      ret.size += ((d < 40 ? CLOSED : OPEN) - ret.size) * 0.12;
      if (d < LOCK_DIST) { ret.locked = true; ret.flash = 1; }
    } else {
      ret.x = t.x; ret.y = t.y; // stay on the node as it drifts
      ret.size += (CLOSED - ret.size) * 0.2;
      ret.flash *= 0.9;
      if (++ret.hold > HOLD_FRAMES) acquire();
    }
  }

  function drawReticle() {
    const { x, y, size: s } = ret;
    // the traced line from where it set off, fading once locked
    if (ret.from) {
      const alpha = ret.locked ? Math.max(0, 0.35 - ret.hold / 90) : 0.35;
      if (alpha > 0.01) {
        ctx.strokeStyle = `rgba(255,74,28,${alpha})`;
        ctx.lineWidth = 0.8;
        ctx.setLineDash([3, 4]);
        ctx.beginPath(); ctx.moveTo(ret.from.x, ret.from.y); ctx.lineTo(x, y); ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    ctx.strokeStyle = accent; ctx.lineWidth = 1;
    const arm = Math.max(4, s * 0.45);
    ctx.beginPath();
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      ctx.moveTo(x + sx * s, y + sy * (s - arm)); ctx.lineTo(x + sx * s, y + sy * s); ctx.lineTo(x + sx * (s - arm), y + sy * s);
    }
    if (!ret.locked) { // crosshair while hunting
      ctx.moveTo(x - 4, y); ctx.lineTo(x + 4, y); ctx.moveTo(x, y - 4); ctx.lineTo(x, y + 4);
    }
    ctx.stroke();
    if (ret.locked) {
      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
      if (ret.flash > 0.05) { // lock-on pulse
        ctx.strokeStyle = `rgba(255,74,28,${ret.flash * 0.6})`;
        ctx.beginPath(); ctx.arc(x, y, CLOSED + (1 - ret.flash) * 14, 0, Math.PI * 2); ctx.stroke();
      }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // neighbour search on a uniform grid
    const cols = Math.ceil(W / LINK) + 2;
    const grid = new Map();
    nodes.forEach((p, i) => {
      const k = (Math.floor(p.y / LINK) + 1) * cols + Math.floor(p.x / LINK) + 1;
      (grid.get(k) || grid.set(k, []).get(k)).push(i);
    });
    const buckets = [[], [], []]; // far, mid, near
    nodes.forEach((p, i) => {
      const cx = Math.floor(p.x / LINK) + 1, cy = Math.floor(p.y / LINK) + 1;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const cell = grid.get((cy + dy) * cols + cx + dx);
        if (!cell) continue;
        for (const j of cell) {
          if (j <= i) continue;
          const q = nodes[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < LINK) buckets[d < LINK * 0.4 ? 2 : d < LINK * 0.7 ? 1 : 0].push(p.x, p.y, q.x, q.y);
        }
      }
    });
    ctx.lineWidth = 0.6;
    [0.07, 0.13, 0.22].forEach((alpha, b) => {
      const seg = buckets[b];
      if (!seg.length) return;
      ctx.strokeStyle = `rgba(200,205,210,${alpha})`;
      ctx.beginPath();
      for (let k = 0; k < seg.length; k += 4) { ctx.moveTo(seg[k], seg[k + 1]); ctx.lineTo(seg[k + 2], seg[k + 3]); }
      ctx.stroke();
    });

    ctx.fillStyle = 'rgba(200,205,210,0.55)';
    ctx.beginPath();
    for (const p of nodes) { ctx.moveTo(p.x + p.r, p.y); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); }
    ctx.fill();

    if (ret.target >= 0) drawReticle();
  }

  function loop(t) {
    raf = 0;
    if (!visible || !onScreen || reduced.matches) return;
    if (t - last >= FRAME_MS) { last = t; step(); draw(); }
    raf = requestAnimationFrame(loop);
  }

  function start() {
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    draw();
    if (!reduced.matches && visible && onScreen) raf = requestAnimationFrame(loop);
  }

  // cursor (desktop only): the canvas ignores pointer events, so listen on the window
  const onMove = (e) => {
    if (!finePointer.matches) { mouse = null; return; }
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    mouse = x >= -SHY_RADIUS && y >= -SHY_RADIUS && x <= W + SHY_RADIUS && y <= H + SHY_RADIUS ? { x, y } : null;
  };
  const onLeave = () => { mouse = null; };

  const onVis = () => { visible = !document.hidden; start(); };
  const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; start(); });
  const ro = new ResizeObserver(() => { resize(); start(); });

  resize();
  document.addEventListener('visibilitychange', onVis);
  window.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('pointerleave', onLeave);
  reduced.addEventListener('change', start);
  io.observe(canvas);
  ro.observe(canvas);
  start();

  return () => {
    if (raf) cancelAnimationFrame(raf);
    document.removeEventListener('visibilitychange', onVis);
    window.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerleave', onLeave);
    reduced.removeEventListener('change', start);
    io.disconnect(); ro.disconnect();
  };
}
