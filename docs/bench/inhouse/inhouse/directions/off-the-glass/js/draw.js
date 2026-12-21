// Side-elevation renderer for the court, Cuarto P4 and the one point.
// Everything is drawn in metres through a camera; nothing is an image.

import { COURT, P4, ballAt, pathBetween } from './point.js';

export function readTheme(prefix) {
  const probe = document.createElement('span');
  probe.style.display = 'none';
  document.body.appendChild(probe);
  const get = (name) => {
    probe.style.color = `var(${name})`;
    return getComputedStyle(probe).color;
  };
  const night = prefix === 'night';
  const t = {
    ground: get(night ? '--night' : '--ground'),
    ink: get(night ? '--night-ink' : '--ink'),
    ink2: get(night ? '--night-ink-2' : '--ink-2'),
    rule: get(night ? '--night-rule' : '--rule'),
    glass: get(night ? '--night-glass' : '--glass'),
    glassEdge: get(night ? '--night-glass-edge' : '--glass-edge'),
    trace: get(night ? '--trace-night' : '--trace'),
    slab: get(night ? '--night-rule' : '--ground-2'),
    mono: getComputedStyle(document.documentElement).getPropertyValue('--font-mono').trim() || 'monospace',
  };
  probe.remove();
  return t;
}

// ax: where the view sits across the screen when it is narrower than the
// screen (0.5 centred, 1 right-aligned).
export function makeCam(W, H, view, floorY, topPad, ax = 0.5) {
  const s = Math.min(W / (view.x1 - view.x0), (floorY - topPad) / view.yTop);
  const ox = W * ax - s * (view.x0 + (view.x1 - view.x0) * ax);
  return { s, ox, floorY, W, H, X: (x) => ox + x * s, Y: (y) => floorY - y * s };
}

export function lerpView(a, b, k) {
  return {
    x0: a.x0 + (b.x0 - a.x0) * k,
    x1: a.x1 + (b.x1 - a.x1) * k,
    yTop: a.yTop + (b.yTop - a.yTop) * k,
    ax: (a.ax ?? 0.5) + ((b.ax ?? 0.5) - (a.ax ?? 0.5)) * k,
  };
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function polyline(ctx, cam, pts) {
  if (!pts.length) return;
  ctx.beginPath();
  ctx.moveTo(cam.X(pts[0].x), cam.Y(pts[0].y));
  for (let i = 1; i < pts.length; i++) ctx.lineTo(cam.X(pts[i].x), cam.Y(pts[i].y));
  ctx.stroke();
}

function label(ctx, th, text, x, y, align = 'center', base = 'middle', color) {
  ctx.fillStyle = color || th.ink2;
  ctx.textAlign = align;
  ctx.textBaseline = base;
  ctx.fillText(text, x, y);
}

function dimH(ctx, cam, th, x0, x1, sy, text) {
  const a = cam.X(x0), b = cam.X(x1);
  ctx.strokeStyle = th.rule;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(a, sy); ctx.lineTo(b, sy);
  ctx.moveTo(a, sy - 5); ctx.lineTo(a, sy + 5);
  ctx.moveTo(b, sy - 5); ctx.lineTo(b, sy + 5);
  ctx.stroke();
  const w = ctx.measureText(text).width + 12;
  const mx = (a + b) / 2;
  ctx.fillStyle = th.ground;
  ctx.fillRect(mx - w / 2, sy - 8, w, 16);
  label(ctx, th, text, mx, sy);
}

function dimV(ctx, cam, th, x, y0, y1, text, side = 1, color) {
  const sx = cam.X(x);
  const a = cam.Y(y0), b = cam.Y(y1);
  ctx.strokeStyle = color || th.rule;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(sx, a); ctx.lineTo(sx, b);
  ctx.moveTo(sx - 5, a); ctx.lineTo(sx + 5, a);
  ctx.moveTo(sx - 5, b); ctx.lineTo(sx + 5, b);
  ctx.stroke();
  label(ctx, th, text, sx + side * 9, (a + b) / 2, side > 0 ? 'left' : 'right', 'middle', color === th.ink ? th.ink : undefined);
}

function endWall(ctx, cam, th, x, dir, emphasis) {
  // dir: -1 for the far wall (glass face on its right), +1 for P4's wall
  const thick = Math.max(0.1 * cam.s, 5) / cam.s;
  const xa = dir < 0 ? x - thick : x;
  const xb = dir < 0 ? x : x + thick;
  const X0 = cam.X(xa), X1 = cam.X(xb);
  // glass, 0 to 3 m
  ctx.fillStyle = th.glass;
  ctx.fillRect(X0, cam.Y(COURT.glass), X1 - X0, cam.Y(0) - cam.Y(COURT.glass));
  ctx.strokeStyle = th.glassEdge;
  ctx.lineWidth = emphasis ? 2 : 1;
  ctx.strokeRect(X0 + 0.5, cam.Y(COURT.glass) + 0.5, X1 - X0 - 1, cam.Y(0) - cam.Y(COURT.glass));
  // fence, 3 to 4 m: a mesh panel
  ctx.strokeStyle = th.rule;
  ctx.lineWidth = 1;
  const top = cam.Y(COURT.glass + COURT.fence), bot = cam.Y(COURT.glass);
  ctx.strokeRect(X0 + 0.5, top + 0.5, X1 - X0 - 1, bot - top);
  ctx.beginPath();
  const stepPx = Math.max(4, 0.1 * cam.s);
  for (let y = top + stepPx; y < bot - 1; y += stepPx) {
    ctx.moveTo(X0, y); ctx.lineTo(X1, y);
  }
  ctx.stroke();
}

function net(ctx, cam, th) {
  const x = cam.X(COURT.net);
  const w = Math.max(3, 0.05 * cam.s);
  ctx.fillStyle = th.rule;
  ctx.fillRect(x - w / 2, cam.Y(COURT.netCentre), w, cam.Y(0) - cam.Y(COURT.netCentre));
  ctx.strokeStyle = th.ink;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x, cam.Y(0));
  ctx.lineTo(x, cam.Y(COURT.netPost));
  ctx.stroke();
}

function opponentRacket(ctx, cam, th, A) {
  // the far player's racket at the moment of contact, drawn only as a racket
  ctx.save();
  ctx.translate(cam.X(A.x), cam.Y(A.y));
  ctx.rotate(-0.35);
  ctx.strokeStyle = th.ink2;
  ctx.lineWidth = 1.25;
  const s = cam.s;
  ctx.beginPath();
  ctx.ellipse(-0.06 * s, 0, 0.165 * s, 0.085 * s, 0, 0, Math.PI * 2);
  ctx.moveTo(-0.225 * s, 0);
  ctx.lineTo(-0.355 * s, 0);
  ctx.stroke();
  ctx.restore();
}

function ik(S, Wr, L1, L2, elbowUp) {
  const dx = Wr.x - S.x, dy = Wr.y - S.y;
  let d = Math.hypot(dx, dy);
  d = clamp(d, Math.abs(L1 - L2) + 1e-3, L1 + L2 - 1e-3);
  const a = Math.atan2(dy, dx);
  const cosB = (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d);
  const b = Math.acos(clamp(cosB, -1, 1));
  const ang = a + (elbowUp ? b : -b);
  return { x: S.x + L1 * Math.cos(ang), y: S.y + L1 * Math.sin(ang) };
}

// Cuarto P4 in side elevation, facing the net (towards -x).
// x is the mast centre. k: 0 = ready, racket up; 1 = at contact point R.
export function drawP4(ctx, cam, th, x, k, R, opts = {}) {
  const s = cam.s;
  const X = cam.X, Y = cam.Y;
  const ghost = opts.ghost;
  const lw = Math.max(1.25, s * 0.012);
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const half = P4.footprint / 2;
  const wheelR = 0.085;
  const baseY0 = 0.07, baseY1 = 0.33;
  const mastTop = 1.58 + (opts.extend || 0);
  const headTop = mastTop + 0.2; // 1.78 m standing

  if (ghost) {
    // where P4 has decided to be: an outline only
    ctx.globalAlpha = opts.alpha ?? 1;
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = th.ink2;
    ctx.lineWidth = 1;
    roundRect(ctx, X(x - half), Y(baseY1), half * 2 * s, (baseY1 - baseY0) * s, 0.04 * s);
    ctx.stroke();
    ctx.strokeRect(X(x - 0.045), Y(mastTop), 0.09 * s, (mastTop - baseY1) * s);
    roundRect(ctx, X(x - 0.14), Y(headTop), 0.26 * s, 0.2 * s, 0.04 * s);
    ctx.stroke();
    for (const wx of [x - 0.22, x + 0.22]) {
      ctx.beginPath();
      ctx.arc(X(wx), Y(wheelR), wheelR * s, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  const body = th.ink;     // the robot is the one solid object on the drawing
  const cut = th.ground;   // detail lines cut into it

  // arm geometry first, so the far-side parts sit behind the mast
  const S = { x: x - 0.03, y: 1.36 };
  const ready = { R: { x: x - 0.5, y: 1.72 }, dir: norm(-0.45, 1) };
  const strike = { R: R || { x: x - 0.42, y: 0.95 }, dir: norm(-1, 0.15) };
  const Rk = { x: ready.R.x + (strike.R.x - ready.R.x) * k, y: ready.R.y + (strike.R.y - ready.R.y) * k };
  const dk = norm(ready.dir.x + (strike.dir.x - ready.dir.x) * k, ready.dir.y + (strike.dir.y - ready.dir.y) * k);
  const reachToCentre = 0.13 + 0.165;
  const Wr = { x: Rk.x - dk.x * reachToCentre, y: Rk.y - dk.y * reachToCentre };
  const E = ik(S, Wr, 0.36, 0.34, false);

  // drive base
  ctx.fillStyle = body;
  roundRect(ctx, X(x - half), Y(baseY1), half * 2 * s, (baseY1 - baseY0) * s, 0.045 * s);
  ctx.fill();
  // omnidirectional wheels with turf treads
  for (const wx of [x - 0.22, x + 0.22]) {
    ctx.beginPath();
    ctx.arc(X(wx), Y(wheelR), wheelR * s, 0, Math.PI * 2);
    ctx.fillStyle = body;
    ctx.fill();
    if (s > 30) {
      ctx.strokeStyle = cut;
      ctx.lineWidth = Math.max(1, s * 0.006);
      ctx.beginPath();
      ctx.arc(X(wx), Y(wheelR), wheelR * 0.42 * s, 0, Math.PI * 2);
      ctx.stroke();
      const roll = opts.roll || 0;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = roll + (i * Math.PI) / 4;
        ctx.moveTo(X(wx) + Math.cos(a) * wheelR * 0.6 * s, Y(wheelR) + Math.sin(a) * wheelR * 0.6 * s);
        ctx.lineTo(X(wx) + Math.cos(a) * wheelR * 0.88 * s, Y(wheelR) + Math.sin(a) * wheelR * 0.88 * s);
      }
      ctx.stroke();
    }
  }
  if (s > 30) {
    // two battery bays, and the ball store slot along the top of the base
    ctx.strokeStyle = cut;
    ctx.lineWidth = Math.max(1, s * 0.006);
    ctx.strokeRect(X(x - half + 0.07), Y(0.29), 0.22 * s, 0.1 * s);
    ctx.strokeRect(X(x + 0.05), Y(0.29), 0.22 * s, 0.1 * s);
    ctx.beginPath();
    ctx.moveTo(X(x - half + 0.06), Y(0.305));
    ctx.lineTo(X(x + half - 0.06), Y(0.305));
    ctx.stroke();
  }
  // telescoping mast: a wider lower tube and a slimmer upper stage
  ctx.fillStyle = body;
  ctx.fillRect(X(x - 0.055), Y(1.18), 0.11 * s, (1.18 - baseY1 + 0.01) * s);
  ctx.fillRect(X(x - 0.038), Y(mastTop), 0.076 * s, (mastTop - 1.16) * s);
  // head, stereo camera pairs on its net-facing side
  roundRect(ctx, X(x - 0.15), Y(headTop), 0.27 * s, 0.2 * s, 0.045 * s);
  ctx.fill();
  if (s > 30) {
    ctx.fillStyle = cut;
    const lr = Math.max(1.1, 0.02 * s);
    for (const yy of [headTop - 0.065, headTop - 0.135]) {
      ctx.beginPath();
      ctx.arc(X(x - 0.15) + lr * 2.2, Y(yy), lr, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // arm: shoulder, elbow, wrist, then the quick-release grip
  ctx.strokeStyle = body;
  ctx.lineWidth = Math.max(2.2, s * 0.045);
  ctx.beginPath();
  ctx.moveTo(X(S.x), Y(S.y));
  ctx.lineTo(X(E.x), Y(E.y));
  ctx.lineTo(X(Wr.x), Y(Wr.y));
  ctx.stroke();
  if (s > 30) {
    ctx.fillStyle = cut;
    for (const J of [S, E]) {
      ctx.beginPath();
      ctx.arc(X(J.x), Y(J.y), Math.max(1.2, 0.014 * s), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // a regulation racket: 45.5 cm long, 26 cm head
  const ang = Math.atan2(dk.y, dk.x);
  ctx.save();
  ctx.translate(X(Wr.x), Y(Wr.y));
  ctx.rotate(-ang);
  ctx.fillStyle = body;
  ctx.fillRect(-0.035 * s, -0.03 * s, 0.07 * s, 0.06 * s);
  ctx.lineWidth = Math.max(1.5, s * 0.018);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0.14 * s, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0.13 * s + 0.165 * s, 0, 0.165 * s, 0.075 * s, 0, 0, Math.PI * 2);
  ctx.fillStyle = cut;
  ctx.fill();
  ctx.lineWidth = lw * 1.2;
  ctx.stroke();
  ctx.restore();
  ctx.restore();
}

function norm(x, y) {
  const l = Math.hypot(x, y) || 1;
  return { x: x / l, y: y / l };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h);
}

function fenceCameras(ctx, cam, th) {
  // two clip-on cameras on the far back fence, looking down the court
  ctx.fillStyle = th.ink;
  for (const y of [3.32, 3.62]) {
    const w = Math.max(5, 0.16 * cam.s), h = Math.max(4, 0.09 * cam.s);
    ctx.fillRect(cam.X(0.02), cam.Y(y) - h / 2, w, h);
  }
}

function ball(ctx, cam, th, b) {
  const r = Math.max(3.2, 0.0335 * cam.s);
  ctx.beginPath();
  ctx.arc(cam.X(b.x), cam.Y(b.y), r + 1.5, 0, Math.PI * 2);
  ctx.fillStyle = th.ground;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cam.X(b.x), cam.Y(b.y), r, 0, Math.PI * 2);
  ctx.fillStyle = th.trace;
  ctx.fill();
}

// Draw the partial length (0..1) of a sampled path.
function partial(pts, k) {
  if (k >= 1) return pts;
  if (k <= 0) return [];
  let total = 0;
  const segs = [];
  for (let i = 1; i < pts.length; i++) {
    const d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    segs.push(d);
    total += d;
  }
  let want = total * k;
  const out = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    if (want >= segs[i - 1]) {
      out.push(pts[i]);
      want -= segs[i - 1];
    } else {
      const f = want / segs[i - 1];
      out.push({ x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * f, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * f });
      break;
    }
  }
  return out;
}

/*
  scene = {
    point, tBall,                       ball time along the point
    trailFrom,                          solid trace start time (default 0)
    predict: 0..1                       dashed predicted path (ball now -> contact)
    predictFrom                         time the prediction starts from
    returnDash: 0..1                    dashed return from contact
    p4x, swing (0..1), roll
    ghost: 0..1                         dashed P4 at the strike position
    freeHeight, dims: 'hero' | 'glass', glassEmphasis, reach (0..1),
    sight (0..1), showBall
  }
*/
export function drawElevation(ctx, cam, th, scene) {
  const { W, H } = cam;
  const pt = scene.point;
  const s = cam.s;
  const small = W < 640;
  ctx.clearRect(0, 0, W, H);
  ctx.font = `500 ${small ? 11 : W > 1800 ? 13 : 12}px ${th.mono}`;

  // minimum free height above the court
  if (scene.freeHeight && cam.Y(COURT.freeHeight) > 40) {
    const y = cam.Y(COURT.freeHeight);
    ctx.strokeStyle = th.rule;
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 6]);
    ctx.beginPath();
    ctx.moveTo(cam.X(0), y);
    ctx.lineTo(cam.X(COURT.length), y);
    ctx.stroke();
    ctx.setLineDash([]);
    label(ctx, th, '6 m minimum free height', cam.X(COURT.length) - 4, y - 10, 'right');
  }

  // floor slab and playing surface, edge to edge of the screen
  const slab = clamp(0.16 * s, 6, 16);
  ctx.fillStyle = th.slab;
  ctx.fillRect(0, cam.floorY, W, slab);
  ctx.strokeStyle = th.ink;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, cam.floorY);
  ctx.lineTo(W, cam.floorY);
  ctx.stroke();

  // service lines, 6.95 m either side of the net
  ctx.strokeStyle = th.ink;
  ctx.lineWidth = 2;
  for (const x of [COURT.net - COURT.serviceFromNet, COURT.net + COURT.serviceFromNet]) {
    ctx.beginPath();
    ctx.moveTo(cam.X(x), cam.floorY);
    ctx.lineTo(cam.X(x), cam.floorY - Math.max(4, 0.06 * s));
    ctx.stroke();
  }

  endWall(ctx, cam, th, 0, -1, false);
  endWall(ctx, cam, th, COURT.length, 1, scene.glassEmphasis > 0.5);
  net(ctx, cam, th);
  fenceCameras(ctx, cam, th);

  // dimensions
  if (scene.dims === 'hero') {
    if (!small) dimH(ctx, cam, th, COURT.net, COURT.length, cam.floorY + slab + 16, '10 m');
    if (!small) {
      dimV(ctx, cam, th, COURT.length + 0.42, 0, COURT.glass, '3 m glass', 1);
      dimV(ctx, cam, th, COURT.length + 0.42, COURT.glass, COURT.glass + COURT.fence, '1 m fence', 1);
    }
    if (!small) label(ctx, th, '0.88 m', cam.X(COURT.net) + 8, cam.Y(COURT.netCentre) - 9, 'left');
  } else if (scene.dims === 'glass') {
    const emph = scene.glassEmphasis || 0;
    const c = emph > 0.5 ? th.ink : undefined;
    dimV(ctx, cam, th, COURT.length + 0.42, 0, COURT.glass, '3 m', 1, c);
    dimV(ctx, cam, th, COURT.length + 0.42, COURT.glass, COURT.glass + COURT.fence, '1 m', 1, c);
    dimH(ctx, cam, th, COURT.net, COURT.net + COURT.serviceFromNet, cam.floorY + slab + 16, '6.95 m');
    if (!small) label(ctx, th, '0.88 m', cam.X(COURT.net) - 8, cam.Y(COURT.netCentre) - 9, 'right');
  }

  // sight lines from the head cameras and the far fence cameras to the ball
  const b = ballAt(pt, scene.tBall);
  if (scene.sight > 0) {
    ctx.save();
    ctx.globalAlpha = 0.55 * scene.sight;
    ctx.strokeStyle = th.ink2;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const o of [{ x: scene.p4x - 0.13, y: 1.69 }, { x: 0.15, y: 3.32 }, { x: 0.15, y: 3.62 }]) {
      ctx.moveTo(cam.X(o.x), cam.Y(o.y));
      ctx.lineTo(cam.X(b.x), cam.Y(b.y));
    }
    ctx.stroke();
    ctx.restore();
  }

  opponentRacket(ctx, cam, th, pt.A);

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // P4's predicted path off the glass, drawn ahead of the real ball
  if (scene.predict > 0) {
    const from = scene.predictFrom ?? scene.tBall;
    const pts = pathBetween(pt, from, pt.times.contact);
    ctx.strokeStyle = th.trace;
    ctx.lineWidth = Math.max(1.5, s * 0.014);
    ctx.setLineDash([6, 6]);
    polyline(ctx, cam, partial(pts, scene.predict));
    ctx.setLineDash([]);
  }

  if (scene.ghost > 0) {
    drawP4(ctx, cam, th, pt.p4Strike, 1, pt.C, { ghost: true, alpha: scene.ghost });
  }

  // reach: contact from 0.15 m to 2.70 m
  if (scene.reach > 0) {
    ctx.save();
    ctx.globalAlpha = scene.reach;
    const rx = scene.p4x + 0.62;
    dimV(ctx, cam, th, rx, P4.reachLow, P4.reachHigh, '', 1, th.ink);
    label(ctx, th, '2.70 m', cam.X(rx) + 9, cam.Y(P4.reachHigh), 'left', 'middle', th.ink);
    label(ctx, th, '0.15 m', cam.X(rx) + 9, cam.Y(P4.reachLow) - 2, 'left', 'middle', th.ink);
    ctx.restore();
  }

  // solid trace of where the ball has been
  const trailFrom = scene.trailFrom ?? 0;
  const tIn = Math.min(scene.tBall, pt.times.contact);
  ctx.strokeStyle = th.trace;
  ctx.lineWidth = Math.max(1.5, s * 0.014);
  polyline(ctx, cam, pathBetween(pt, trailFrom, tIn));
  if (scene.tBall > pt.times.contact) {
    ctx.lineWidth = Math.max(1.5, s * 0.014);
    polyline(ctx, cam, pathBetween(pt, pt.times.contact, scene.tBall));
  }
  // the return, dashed while it is still P4's intention
  if (scene.returnDash > 0) {
    ctx.setLineDash([6, 6]);
    polyline(ctx, cam, partial(pathBetween(pt, pt.times.contact, pt.times.end), scene.returnDash));
    ctx.setLineDash([]);
  }

  drawP4(ctx, cam, th, scene.p4x, scene.swing, pt.C, { roll: scene.roll || 0 });

  if (scene.showBall !== false) ball(ctx, cam, th, b);

  // the four moments of the point, named, for the still
  if (scene.moments) {
    for (const m of scene.moments) {
      const mx = cam.X(m.x), my = cam.Y(m.y);
      ctx.beginPath();
      ctx.arc(mx, my, 4.5, 0, Math.PI * 2);
      ctx.strokeStyle = th.ink;
      ctx.lineWidth = 1.25;
      ctx.stroke();
      const [dx, dy] = m.at; // label offset in px; dx < 0 sets it to the left
      const w = ctx.measureText(m.label).width;
      const lx = dx < 0 ? mx + dx - w : mx + dx;
      ctx.fillStyle = th.ground;
      ctx.fillRect(lx - 4, my + dy - 9, w + 8, 18);
      label(ctx, th, m.label, lx, my + dy, 'left', 'middle', th.trace);
    }
  }
  return b;
}
