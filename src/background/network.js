// Crisol network: a background that reads both as a social graph and as a
// genealogy / migration map.
//
// - Migrants travel along arcs from a few broad origins toward a Río de la Plata
//   cluster. Indigenous American ancestry is not a migration: those nodes start
//   close to the cluster, on a short local route.
// - Settled nodes drift inside the cluster, link to near neighbours (social graph)
//   and occasionally pair up to produce a child, drawn with parent->child edges
//   (genealogy). Old nodes fade out, so the population stays bounded.
// - One node is "under observation" with accent brackets: the surveillance look,
//   used against itself.
//
// Cost control: ~30 fps cap, DPR capped at 1.5, a uniform grid for neighbour
// search (no O(n^2)), edges batched into a few alpha buckets (one stroke each),
// routes and labels pre-rendered to an offscreen layer, rAF cancelled while the
// tab is hidden, and a single static frame under prefers-reduced-motion.

// Anchor positions are normalised to the "stage" (the map frame in the hero,
// or the whole canvas when there is no frame). Schematic, not a projection.
const ORIGINS = [
  { id: 'IBERIA', at: [0.70, 0.22], coord: '40.4N 03.7W', w: 0.32 },
  { id: 'ITALIAN PENINSULA', at: [0.86, 0.12], coord: '44.4N 08.9E', w: 0.32 },
  { id: 'LEVANT', at: [0.95, 0.34], coord: '33.9N 35.5E', w: 0.07 },
  { id: 'W-C AFRICA', at: [0.78, 0.62], coord: '08.8S 13.2E', w: 0.09 },
  { id: 'INDIGENOUS AMERICAS', at: [0.08, 0.30], coord: 'IN SITU', w: 0.20, local: true },
];
const TARGET = { id: 'RÍO DE LA PLATA', at: [0.28, 0.68], coord: '34.6S 58.4W' };

const FRAME_MS = 1000 / 30;
const DPR_CAP = 1.5;

import { motionQuery } from '../motion.js';
import { t } from '../i18n/i18n.js';

export function startNetwork(canvas, { accent = '#ff4a1c', stageEl = null } = {}) {
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return () => {};

  const reduced = motionQuery; // OS preference unless overridden by the MOTION toggle
  let W = 0, H = 0, dpr = 1;
  let stage = { x: 0, y: 0, w: 1, h: 1 }; // px, relative to the canvas
  let onScreen = true;
  let layer = null;          // offscreen canvas with routes + labels
  let routes = [];
  let migrants = [];
  let nodes = [];
  let cap = 80, linkDist = 70, cell = 70;
  let raf = 0, last = 0, tick = 0;
  let subject = null, subjectSince = 0;

  const rnd = (a = 0, b = 1) => a + Math.random() * (b - a);

  function bezier(r, t) {
    const u = 1 - t;
    return [
      u * u * r.p0[0] + 2 * u * t * r.c[0] + t * t * r.p1[0],
      u * u * r.p0[1] + 2 * u * t * r.c[1] + t * t * r.p1[1],
    ];
  }

  const P = ([u, v]) => [stage.x + u * stage.w, stage.y + v * stage.h];

  function center() {
    return P(TARGET.at);
  }

  function clusterR() {
    return Math.min(stage.w, stage.h) * 0.16;
  }

  function buildRoutes() {
    const [tx, ty] = center();
    routes = ORIGINS.map((o) => {
      const p0 = P(o.at);
      const p1 = [tx + rnd(-8, 8), ty + rnd(-8, 8)];
      const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2;
      const dx = p1[0] - p0[0], dy = p1[1] - p0[1];
      const len = Math.hypot(dx, dy) || 1;
      const bow = o.local ? 0.12 : 0.28; // arcs bow upward, like flight paths
      const c = [mx + (dy / len) * len * bow, my - Math.abs(dx / len) * len * bow];
      return { origin: o, p0, p1, c, len };
    });
  }

  function buildLayer() {
    layer = document.createElement('canvas');
    layer.width = Math.floor(W * dpr);
    layer.height = Math.floor(H * dpr);
    const g = layer.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.lineWidth = 1;
    g.setLineDash([2, 5]);
    g.strokeStyle = 'rgba(200,205,210,0.10)';
    for (const r of routes) {
      g.beginPath();
      g.moveTo(r.p0[0], r.p0[1]);
      g.quadraticCurveTo(r.c[0], r.c[1], r.p1[0], r.p1[1]);
      g.stroke();
    }
    g.setLineDash([]);
    g.font = '10px ui-monospace, "SF Mono", Menlo, Consolas, monospace';
    g.textBaseline = 'middle';
    const label = (x, y, a, b, align) => {
      g.textAlign = align;
      const off = align === 'right' ? -8 : 8;
      g.strokeStyle = 'rgba(200,205,210,0.35)';
      g.beginPath();
      g.moveTo(x - 3, y); g.lineTo(x + 3, y); g.moveTo(x, y - 3); g.lineTo(x, y + 3);
      g.stroke();
      g.fillStyle = 'rgba(200,205,210,0.42)';
      g.fillText(t(a), x + off, y - 6);
      g.fillStyle = 'rgba(200,205,210,0.22)';
      g.fillText(t(b), x + off, y + 6);
    };
    for (const r of routes) {
      const right = r.origin.at[0] > 0.6;
      label(r.p0[0], r.p0[1], r.origin.id, r.origin.coord, right ? 'right' : 'left');
    }
    const [tx, ty] = center();
    const R = clusterR();
    g.strokeStyle = 'rgba(200,205,210,0.08)';
    g.beginPath(); g.arc(tx, ty, R * 1.25, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(tx, ty, R * 1.6, 0, Math.PI * 2); g.stroke();
    label(tx + R * 1.25, ty + R * 1.25 * 0.9, TARGET.id, TARGET.coord, 'left');
  }

  function spawnMigrant() {
    let x = Math.random();
    let r = routes[0];
    for (const rt of routes) { if ((x -= rt.origin.w) <= 0) { r = rt; break; } }
    migrants.push({
      r,
      t: r.origin.local ? rnd(0.3, 0.6) : 0,
      v: (r.origin.local ? 0.6 : 1) * rnd(0.9, 1.3) / Math.max(200, r.len) * 1.6,
      jit: rnd(-14, 14),
    });
  }

  function settle(x, y, parents = null) {
    nodes.push({
      x, y, vx: rnd(-0.2, 0.2), vy: rnd(-0.2, 0.2),
      age: 0, life: rnd(900, 1600), parents, alive: true,
    });
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    W = Math.max(1, Math.floor(rect.width));
    H = Math.max(1, Math.floor(rect.height));
    dpr = Math.min(DPR_CAP, window.devicePixelRatio || 1);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const sr = stageEl && stageEl.getClientRects().length ? stageEl.getBoundingClientRect() : null;
    stage = sr && sr.width > 200
      ? { x: sr.left - rect.left, y: sr.top - rect.top, w: sr.width, h: sr.height }
      : { x: W * 0.04, y: H * 0.06, w: W * 0.92, h: H * 0.88 };
    cap = Math.max(36, Math.min(100, Math.floor((stage.w * stage.h) / 5000)));
    linkDist = Math.max(44, Math.min(80, Math.min(stage.w, stage.h) * 0.11));
    cell = linkDist;
    buildRoutes();
    buildLayer();
    // Re-seed so the cluster sits in the right place after a big resize.
    nodes = []; migrants = [];
    const [tx, ty] = center(), R = clusterR();
    for (let i = 0; i < cap * 0.6; i++) {
      const a = rnd(0, Math.PI * 2), d = Math.sqrt(Math.random()) * R;
      settle(tx + Math.cos(a) * d, ty + Math.sin(a) * d * 0.75);
      nodes[nodes.length - 1].age = rnd(0, 800);
    }
    for (let i = 0; i < 14; i++) { spawnMigrant(); migrants[migrants.length - 1].t = rnd(0, 0.95); }
  }

  function step() {
    tick++;
    const [tx, ty] = center(), R = clusterR();

    if (migrants.length < 22 && Math.random() < 0.08) spawnMigrant();
    for (let i = migrants.length - 1; i >= 0; i--) {
      const m = migrants[i];
      m.t += m.v;
      if (m.t >= 1) {
        const [x, y] = bezier(m.r, 1);
        if (nodes.length < cap * 1.15) settle(x + rnd(-6, 6), y + rnd(-6, 6));
        migrants.splice(i, 1);
      }
    }

    for (const n of nodes) {
      n.age++;
      // weak spring to the cluster ellipse + brownian noise + damping
      const dx = tx - n.x, dy = (ty - n.y) / 0.75;
      const d = Math.hypot(dx, dy);
      const pull = d > R ? 0.0009 * (d - R) : 0;
      n.vx += (dx / (d || 1)) * pull + rnd(-0.03, 0.03);
      n.vy += (dy / (d || 1)) * pull * 0.75 + rnd(-0.03, 0.03);
      n.vx *= 0.97; n.vy *= 0.97;
      n.x += n.vx; n.y += n.vy;
      if (n.age > n.life) n.alive = false;
    }

    // Births: two nearby adults have a child between them.
    if (nodes.length < cap && Math.random() < 0.05) {
      const a = nodes[(Math.random() * nodes.length) | 0];
      if (a && a.age > 200) {
        let best = null, bd = linkDist * linkDist;
        for (const b of nodes) {
          if (b === a || b.age < 200) continue;
          const dd = (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
          if (dd < bd) { bd = dd; best = b; }
        }
        if (best) settle((a.x + best.x) / 2 + rnd(-10, 10), (a.y + best.y) / 2 + rnd(-10, 10), [a, best]);
      }
    }
    if (tick % 30 === 0) nodes = nodes.filter((n) => n.alive);

    if (!subject || !subject.alive || tick - subjectSince > 420) {
      const pool = nodes.filter((n) => n.age > 120 && n.life - n.age > 300);
      subject = pool.length ? pool[(Math.random() * pool.length) | 0] : null;
      subjectSince = tick;
    }
  }

  function fade(n) {
    const inA = Math.min(1, n.age / 60);
    const outA = Math.min(1, (n.life - n.age) / 120);
    return Math.max(0, Math.min(inA, outA));
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(layer, 0, 0, W, H);
    ctx.lineWidth = 1;

    // Neighbour links via a uniform grid. Three alpha buckets, one stroke each.
    const grid = new Map();
    for (const n of nodes) {
      const k = ((n.x / cell) | 0) + ',' + ((n.y / cell) | 0);
      let b = grid.get(k); if (!b) grid.set(k, (b = [])); b.push(n);
    }
    const buckets = [new Path2D(), new Path2D(), new Path2D()];
    const L2 = linkDist * linkDist;
    nodes.forEach((n, i) => { n._i = i; }); // index order de-duplicates pairs
    for (const n of nodes) {
      const cx = (n.x / cell) | 0, cy = (n.y / cell) | 0;
      const fn = fade(n);
      for (let gx = cx - 1; gx <= cx + 1; gx++) {
        for (let gy = cy - 1; gy <= cy + 1; gy++) {
          const b = grid.get(gx + ',' + gy); if (!b) continue;
          for (const m of b) {
            if (m._i <= n._i) continue;
            const dd = (n.x - m.x) ** 2 + (n.y - m.y) ** 2;
            if (dd >= L2) continue;
            const s = (1 - Math.sqrt(dd) / linkDist) * Math.min(fn, fade(m));
            const bi = s > 0.66 ? 2 : s > 0.33 ? 1 : 0;
            buckets[bi].moveTo(n.x, n.y); buckets[bi].lineTo(m.x, m.y);
          }
        }
      }
    }
    const alphas = [0.05, 0.10, 0.17];
    buckets.forEach((p, i) => { ctx.strokeStyle = `rgba(200,205,210,${alphas[i]})`; ctx.stroke(p); });

    // Genealogy: parent -> child edges, brighter while the child is young.
    const kin = [new Path2D(), new Path2D()];
    for (const n of nodes) {
      if (!n.parents) continue;
      const k = n.age < 400 ? 1 : 0;
      for (const p of n.parents) {
        if (!p.alive) continue;
        kin[k].moveTo(p.x, p.y); kin[k].lineTo(n.x, n.y);
      }
    }
    ctx.setLineDash([1, 3]);
    ctx.strokeStyle = 'rgba(230,232,234,0.16)'; ctx.stroke(kin[0]);
    ctx.strokeStyle = 'rgba(230,232,234,0.34)'; ctx.stroke(kin[1]);
    ctx.setLineDash([]);

    // Migrants: a dot with a short trail along its route.
    const trail = new Path2D();
    ctx.fillStyle = 'rgba(230,232,234,0.75)';
    for (const m of migrants) {
      const [x, y] = bezier(m.r, m.t);
      const [px, py] = bezier(m.r, Math.max(0, m.t - 0.035));
      trail.moveTo(px, py); trail.lineTo(x, y);
      ctx.fillRect(x - 1, y - 1, 2, 2);
    }
    ctx.strokeStyle = 'rgba(230,232,234,0.22)'; ctx.stroke(trail);

    // Settled nodes: small squares, alpha by age (no per-node path work).
    for (const n of nodes) {
      const a = fade(n);
      if (a <= 0.02) continue;
      ctx.fillStyle = `rgba(230,232,234,${(0.25 + 0.55 * a).toFixed(2)})`;
      ctx.fillRect(n.x - 1, n.y - 1, 2, 2);
    }

    // The node under observation.
    if (subject && subject.alive) {
      const { x, y } = subject, s = 9, c = 3;
      ctx.strokeStyle = accent;
      ctx.beginPath();
      ctx.moveTo(x - s, y - s + c); ctx.lineTo(x - s, y - s); ctx.lineTo(x - s + c, y - s);
      ctx.moveTo(x + s - c, y - s); ctx.lineTo(x + s, y - s); ctx.lineTo(x + s, y - s + c);
      ctx.moveTo(x + s, y + s - c); ctx.lineTo(x + s, y + s); ctx.lineTo(x + s - c, y + s);
      ctx.moveTo(x - s + c, y + s); ctx.lineTo(x - s, y + s); ctx.lineTo(x - s, y + s - c);
      ctx.stroke();
      ctx.fillStyle = accent;
      ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
      ctx.font = '9px ui-monospace, "SF Mono", Menlo, Consolas, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(t('SUBJECT  ANCESTRY: UNDETERMINED'), x + s + 4, y - s + 3);
    }
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (now - last < FRAME_MS) return;
    last = now;
    step();
    draw();
  }

  function start() {
    cancelAnimationFrame(raf);
    if (document.hidden || !onScreen) return;
    if (reduced.matches) {
      for (let i = 0; i < 500; i++) step(); // settle into a plausible still
      draw();
      return;
    }
    raf = requestAnimationFrame(frame);
  }

  function stop() { cancelAnimationFrame(raf); raf = 0; }

  const onVis = () => (document.hidden ? stop() : start());
  // Stop entirely once the hero scrolls out of view.
  const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; onScreen ? start() : stop(); });
  let rT = 0;
  const ro = new ResizeObserver(() => { clearTimeout(rT); rT = setTimeout(() => { resize(); start(); }, 120); });

  resize();
  start();
  ro.observe(canvas);
  io.observe(canvas);
  document.addEventListener('visibilitychange', onVis);
  reduced.addEventListener('change', start);

  return () => {
    stop(); ro.disconnect(); io.disconnect();
    document.removeEventListener('visibilitychange', onVis);
    reduced.removeEventListener('change', start);
  };
}
