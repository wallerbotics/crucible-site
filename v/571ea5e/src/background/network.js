// Background network: a calm graph of nodes and hairline edges, the look of a link-analysis
// screen. Nodes drift very slowly; nearby nodes are joined by edges that fade with distance.
// One node is "under observation" (accent brackets): the surveillance look, used against itself.
// No geography, no routes, no particles travelling toward anything (decision 2026-12-06: the
// earlier migration version read as something else entirely).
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

export function startNetwork(canvas, { accent = '#ff4a1c' } = {}) {
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return () => {};
  const reduced = motionQuery; // OS preference unless overridden by the MOTION toggle

  let W = 0, H = 0, dpr = 1, nodes = [], watched = 0;
  let raf = 0, last = 0, visible = true, onScreen = true;

  const rnd = (a, b) => a + Math.random() * (b - a);

  function seed() {
    const n = Math.min(MAX_NODES, Math.round((W * H) / AREA_PER_NODE));
    nodes = Array.from({ length: n }, () => ({
      x: rnd(0, W), y: rnd(0, H),
      vx: rnd(-SPEED, SPEED), vy: rnd(-SPEED, SPEED),
      r: Math.random() < 0.12 ? 1.9 : 1.2, // a few hubs
    }));
    // watch a node away from the left text column when possible
    const right = nodes.map((p, i) => [p, i]).filter(([p]) => p.x > W * 0.55 && p.y > H * 0.2 && p.y < H * 0.8);
    watched = right.length ? right[Math.floor(Math.random() * right.length)][1] : 0;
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
    for (const p of nodes) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < -20) p.x = W + 20; else if (p.x > W + 20) p.x = -20;
      if (p.y < -20) p.y = H + 20; else if (p.y > H + 20) p.y = -20;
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

    // the node under observation: accent dot + corner brackets, no label
    const w = nodes[watched];
    if (w) {
      const s = 9;
      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.arc(w.x, w.y, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = accent; ctx.lineWidth = 1;
      ctx.beginPath();
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        ctx.moveTo(w.x + sx * s, w.y + sy * (s - 4)); ctx.lineTo(w.x + sx * s, w.y + sy * s); ctx.lineTo(w.x + sx * (s - 4), w.y + sy * s);
      }
      ctx.stroke();
    }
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

  const onVis = () => { visible = !document.hidden; start(); };
  const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; start(); });
  const ro = new ResizeObserver(() => { resize(); start(); });

  resize();
  document.addEventListener('visibilitychange', onVis);
  reduced.addEventListener('change', start);
  io.observe(canvas);
  ro.observe(canvas);
  start();

  return () => {
    if (raf) cancelAnimationFrame(raf);
    document.removeEventListener('visibilitychange', onVis);
    reduced.removeEventListener('change', start);
    io.disconnect(); ro.disconnect();
  };
}
