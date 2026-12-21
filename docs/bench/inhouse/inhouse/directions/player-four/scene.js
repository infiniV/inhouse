/* Cuarto Robotics, direction "player-four".
   Every drawing on the page is built here from the court's real geometry (FIP: 10 x 20 m,
   net 0.88 m at centre and 0.92 m at the posts, service lines 6.95 m from the net,
   3 m of glass and 1 m of fence at each end) and from Cuarto P4's invented specs in facts.md
   (1.78 m tall, 0.68 x 0.68 m base, contact 0.15 to 2.70 m).
   Court coordinates are metres: x across the court (0..10), y along it (0..20), z up. */
(() => {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  if (!reduce) root.classList.add("js-scroll");

  const f2 = (n) => Math.round(n * 100) / 100;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  /* ------------------------------------------------------------------ robot
     Drawn in metres, origin at the floor under the mast, SVG y = -height.
     The arm group rotates about the shoulder: 0 deg is "racket up", 86 deg puts the
     racket face at about 1.0 m, 0.65 m to the side (the contact pose). */
  const SHOULDER = { x: 0.05, z: 1.36 };
  const RACKET_C = { x: 0.45, z: 1.93 };
  function racketCentre(angleDeg) {
    const a = (angleDeg * Math.PI) / 180;
    const dx = RACKET_C.x - SHOULDER.x;
    const dy = -(RACKET_C.z - SHOULDER.z); // svg y
    const rx = dx * Math.cos(a) - dy * Math.sin(a);
    const ry = dx * Math.sin(a) + dy * Math.cos(a);
    return { x: SHOULDER.x + rx, z: SHOULDER.z - ry };
  }
  function armSVG() {
    return `
      <line x1="0.05" y1="-1.36" x2="0.30" y2="-1.47" stroke="currentColor" class="b-arm-o"/>
      <line x1="0.30" y1="-1.47" x2="0.42" y2="-1.63" stroke="currentColor" class="b-arm-o"/>
      <line x1="0.05" y1="-1.36" x2="0.30" y2="-1.47" class="b-arm-i"/>
      <line x1="0.30" y1="-1.47" x2="0.42" y2="-1.63" class="b-arm-i"/>
      <circle class="b-panel" cx="0.05" cy="-1.36" r="0.05"/>
      <circle class="b-panel" cx="0.30" cy="-1.47" r="0.035"/>
      <rect class="b-dark" x="0.395" y="-1.70" width="0.07" height="0.11" rx="0.015"/>
      <line x1="0.43" y1="-1.70" x2="0.445" y2="-1.79" class="b-handle"/>
      <ellipse class="b-face" cx="0.45" cy="-1.93" rx="0.13" ry="0.15"/>`;
  }
  function botFront(angle) {
    return `
      <ellipse class="b-shadow" cx="0" cy="0" rx="0.52" ry="0.06"/>
      <rect class="b-dark" x="-0.37" y="-0.2" width="0.12" height="0.2" rx="0.03"/>
      <rect class="b-dark" x="0.25" y="-0.2" width="0.12" height="0.2" rx="0.03"/>
      <rect class="b-dark" x="-0.34" y="-0.37" width="0.68" height="0.31" rx="0.04"/>
      <rect class="b-detail" x="-0.27" y="-0.31" width="0.19" height="0.17"/>
      <rect class="b-detail" x="0.08" y="-0.31" width="0.19" height="0.17"/>
      <rect class="b-detail" x="-0.05" y="-0.2" width="0.10" height="0.035"/>
      <rect class="b-ring" x="-0.33" y="-0.41" width="0.66" height="0.045"/>
      <rect class="b-panel" x="-0.055" y="-1.14" width="0.11" height="0.73"/>
      <rect class="b-panel" x="-0.038" y="-1.54" width="0.076" height="0.42"/>
      <rect class="b-panel" x="-0.16" y="-1.78" width="0.32" height="0.26" rx="0.05"/>
      <rect class="b-dark" x="-0.135" y="-1.715" width="0.27" height="0.09" rx="0.03"/>
      <circle class="b-lens" cx="-0.098" cy="-1.67" r="0.016"/>
      <circle class="b-lens" cx="-0.058" cy="-1.67" r="0.016"/>
      <circle class="b-lens" cx="0.058" cy="-1.67" r="0.016"/>
      <circle class="b-lens" cx="0.098" cy="-1.67" r="0.016"/>
      <g class="b-armg" transform="rotate(${f2(angle)} 0.05 -1.36)">${armSVG()}</g>`;
  }
  function botSide(angle) {
    // Facing left (toward the net). The arm swings out on the glass side.
    return `
      <ellipse class="b-shadow" cx="0" cy="0" rx="0.5" ry="0.05"/>
      <circle class="b-dark" cx="-0.22" cy="-0.1" r="0.1"/>
      <circle class="b-dark" cx="0.22" cy="-0.1" r="0.1"/>
      <rect class="b-dark" x="-0.34" y="-0.37" width="0.68" height="0.29" rx="0.04"/>
      <rect class="b-detail" x="-0.26" y="-0.31" width="0.22" height="0.15"/>
      <rect class="b-detail" x="0.04" y="-0.31" width="0.22" height="0.15"/>
      <rect class="b-ring" x="-0.33" y="-0.41" width="0.66" height="0.045"/>
      <rect class="b-panel" x="-0.055" y="-1.14" width="0.11" height="0.73"/>
      <rect class="b-panel" x="-0.038" y="-1.54" width="0.076" height="0.42"/>
      <rect class="b-panel" x="-0.15" y="-1.78" width="0.28" height="0.26" rx="0.05"/>
      <rect class="b-dark" x="-0.17" y="-1.715" width="0.07" height="0.09" rx="0.02"/>
      <circle class="b-lens" cx="-0.15" cy="-1.69" r="0.014"/>
      <circle class="b-lens" cx="-0.15" cy="-1.65" r="0.014"/>
      <g class="b-armg" transform="rotate(${f2(angle)} 0.05 -1.36)">${armSVG()}</g>`;
  }
  // Arm tube strokes are set here so they stay in metres in every drawing.
  const botStyle = `
    .bot .b-arm-o{stroke:var(--ink);stroke-width:0.07;stroke-linecap:round}
    .bot .b-arm-i{stroke:var(--ground);stroke-width:0.042;stroke-linecap:round}
    .bot .b-handle{stroke:var(--ink);stroke-width:0.035;stroke-linecap:round}`;
  const st = document.createElement("style");
  st.textContent = botStyle;
  document.head.appendChild(st);

  /* ------------------------------------------------------------------ hero */
  const hero = document.querySelector("[data-hero-scene]");
  const mark = document.querySelector(".hero__mark");

  // The one point in the hero, in court metres. P4 slides from x 4.35 to 5.55 (two side-steps).
  const P4_Y = 14.2;
  const P4_X0 = 4.35, P4_X1 = 5.55;
  const ARM_UP = 0, ARM_HIT = 86;
  const hit = racketCentre(ARM_HIT);
  const C = { x: P4_X1 + hit.x, y: P4_Y - 0.1, z: hit.z };
  const A = { x: 3.4, y: 1.0, z: 1.1 };   // the visitor's contact, near side
  const B = { x: 6.2, y: 14.7, z: 0 };    // bounce on P4's half
  const D = { x: 3.3, y: 8.6, z: 1.5 };   // the return, just over the net when the scene holds

  function arc(p0, p1, apex, t) {
    // straight in plan, parabolic in height with a given extra apex height
    return {
      x: lerp(p0.x, p1.x, t),
      y: lerp(p0.y, p1.y, t),
      z: lerp(p0.z, p1.z, t) + 4 * apex * t * (1 - t),
    };
  }
  const inPath = (t) => arc(A, B, 1.3, t);   // A -> B, clears the net at about 1.9 m
  const upPath = (t) => arc(B, C, 0.25, t);  // B -> C, rising off the bounce
  const retPath = (t) => arc(C, D, 0.7, t);  // C -> D, back over the net

  let heroState = { t: reduce ? 1 : 0 };
  let cam = null;

  function makeCamera(W, H) {
    const portrait = H > W * 1.05;
    const cpos = portrait ? { x: 5, y: -1.0, z: 4.4 } : { x: 5, y: -1.5, z: 3.9 };
    const pitch = ((portrait ? 12 : 9) * Math.PI) / 180;
    const s = Math.sin(pitch), c = Math.cos(pitch);
    const raw = (p) => {
      const dx = p.x - cpos.x, dy = p.y - cpos.y, dz = p.z - cpos.z;
      const zc = dy * c - dz * s;
      const yc = dy * s + dz * c;
      return { X: dx / zc, Y: -yc / zc, k: 1 / zc };
    };
    // Two anchors fix the framing at every size: the top of the far fence crosses the
    // lower part of the P4 mark, and the foot of the net sits above the headline block.
    const mr = mark.getBoundingClientRect();
    const hr = hero.getBoundingClientRect();
    const copy = document.querySelector(".hero__copy").getBoundingClientRect();
    const markTop = mr.top - hr.top, markH = mr.height;
    const yFence = markTop + markH * (portrait ? 0.5 : 0.42);
    const yNet = Math.min(copy.top - hr.top + (portrait ? -34 : 40), H * 0.9);
    const rF = raw({ x: 5, y: 20, z: 4 }), rN = raw({ x: 5, y: 10, z: 0 });
    const F = (yNet - yFence) / (rN.Y - rF.Y);
    const cx = W / 2, cy = yFence - F * rF.Y;
    return {
      W, H, F, nearY: cpos.y + 0.6,
      p(pt) { const r = raw(pt); return { X: cx + F * r.X, Y: cy + F * r.Y, k: F * r.k }; },
    };
  }

  const pts = (arr) => arr.map((q) => `${f2(q.X)},${f2(q.Y)}`).join(" ");
  function quad(cm, a, b, cc, d, cls) {
    return `<polygon class="${cls}" points="${pts([cm.p(a), cm.p(b), cm.p(cc), cm.p(d)])}"/>`;
  }
  // Painted line as a ground-plane strip; never thinner than 1.4 px on screen.
  function floorLine(cm, x0, y0, x1, y1) {
    const pa = cm.p({ x: x0, y: y0, z: 0 }), pb = cm.p({ x: x1, y: y1, z: 0 });
    const hwA = Math.max(0.025, 0.7 / pa.k), hwB = Math.max(0.025, 0.7 / pb.k);
    const horiz = Math.abs(y1 - y0) < 1e-6;
    const o = (hw) => (horiz ? { x: 0, y: hw } : { x: hw, y: 0 });
    const oa = o(hwA), ob = o(hwB);
    return quad(cm,
      { x: x0 - oa.x, y: y0 - oa.y, z: 0 }, { x: x1 - ob.x, y: y1 - ob.y, z: 0 },
      { x: x1 + ob.x, y: y1 + ob.y, z: 0 }, { x: x0 + oa.x, y: y0 + oa.y, z: 0 }, "cl");
  }

  function drawHero() {
    if (!hero) return;
    const W = hero.clientWidth, H = hero.clientHeight;
    if (!W || !H) return;
    cam = makeCamera(W, H);
    const cm = cam;
    let s = "";
    // hall floor around the court, the court, its painted lines
    const ny = cm.nearY;
    s += quad(cm, { x: -30, y: ny, z: 0 }, { x: 40, y: ny, z: 0 }, { x: 40, y: 20, z: 0 }, { x: -30, y: 20, z: 0 }, "hall");
    s += quad(cm, { x: 0, y: ny, z: 0 }, { x: 10, y: ny, z: 0 }, { x: 10, y: 20, z: 0 }, { x: 0, y: 20, z: 0 }, "court");
    s += floorLine(cm, 0, 16.95, 10, 16.95);
    s += floorLine(cm, 0, 3.05, 10, 3.05);
    s += floorLine(cm, 5, 3.05, 5, 16.95);
    // far end: 3 m glass, 1 m fence above it
    s += quad(cm, { x: 0, y: 20, z: 0 }, { x: 10, y: 20, z: 0 }, { x: 10, y: 20, z: 3 }, { x: 0, y: 20, z: 3 }, "glass-pane");
    let fence = "";
    for (let x = 0; x <= 10.001; x += 0.25) {
      const a = cm.p({ x, y: 20, z: 3 }), b = cm.p({ x, y: 20, z: 4 });
      fence += `M${f2(a.X)} ${f2(a.Y)}L${f2(b.X)} ${f2(b.Y)}`;
    }
    for (let z = 3.25; z <= 4.001; z += 0.25) {
      const a = cm.p({ x: 0, y: 20, z }), b = cm.p({ x: 10, y: 20, z });
      fence += `M${f2(a.X)} ${f2(a.Y)}L${f2(b.X)} ${f2(b.Y)}`;
    }
    s += `<path class="fence" d="${fence}"/>`;
    const r3a = cm.p({ x: 0, y: 20, z: 3 }), r3b = cm.p({ x: 10, y: 20, z: 3 });
    const r4a = cm.p({ x: 0, y: 20, z: 4 }), r4b = cm.p({ x: 10, y: 20, z: 4 });
    const g0a = cm.p({ x: 0, y: 20, z: 0 }), g0b = cm.p({ x: 10, y: 20, z: 0 });
    s += `<path class="rail" d="M${f2(r3a.X)} ${f2(r3a.Y)}L${f2(r3b.X)} ${f2(r3b.Y)}M${f2(r4a.X)} ${f2(r4a.Y)}L${f2(r4b.X)} ${f2(r4b.Y)}M${f2(g0a.X)} ${f2(g0a.Y)}L${f2(r4a.X)} ${f2(r4a.Y)}M${f2(g0b.X)} ${f2(g0b.Y)}L${f2(r4b.X)} ${f2(r4b.Y)}"/>`;
    s += `<g data-hero-dyn></g>`;
    // net (in front of P4 from the viewer's side)
    const nA = cm.p({ x: 0, y: 10, z: 0 }), nB = cm.p({ x: 10, y: 10, z: 0 });
    const nAt = cm.p({ x: 0, y: 10, z: 0.92 }), nMt = cm.p({ x: 5, y: 10, z: 0.88 }), nBt = cm.p({ x: 10, y: 10, z: 0.92 });
    s += `<path class="net" d="M${f2(nA.X)} ${f2(nA.Y)}L${f2(nB.X)} ${f2(nB.Y)}L${f2(nBt.X)} ${f2(nBt.Y)}Q${f2(nMt.X)} ${f2(nMt.Y + (nMt.Y - (nAt.Y + nBt.Y) / 2))} ${f2(nAt.X)} ${f2(nAt.Y)}Z"/>`;
    s += `<path class="net-tape" fill="none" d="M${f2(nAt.X)} ${f2(nAt.Y)}Q${f2(nMt.X)} ${f2(nMt.Y + (nMt.Y - (nAt.Y + nBt.Y) / 2))} ${f2(nBt.X)} ${f2(nBt.Y)}"/>`;
    s += `<path class="netpost" d="M${f2(nA.X)} ${f2(nA.Y)}L${f2(nAt.X)} ${f2(nAt.Y)}M${f2(nB.X)} ${f2(nB.Y)}L${f2(nBt.X)} ${f2(nBt.Y)}"/>`;
    s += `<g data-hero-front></g>`;
    // On narrow screens the copy sits on a solid floor band so no court line runs through it.
    if (H > W * 1.05) {
      const ct = document.querySelector(".hero__copy").getBoundingClientRect().top - hero.getBoundingClientRect().top;
      s += `<rect class="hall" x="0" y="${f2(ct - 16)}" width="${W}" height="${f2(H - ct + 16)}"/>`;
    }
    hero.setAttribute("viewBox", `0 0 ${W} ${H}`);
    hero.innerHTML = s;
    renderHeroDyn(heroState.t);
  }

  function pathD(cm, fn, t0, t1, n) {
    let d = "";
    for (let i = 0; i <= n; i++) {
      const t = lerp(t0, t1, i / n);
      const q = cm.p(fn(t));
      d += (i ? "L" : "M") + f2(q.X) + " " + f2(q.Y);
    }
    return d;
  }

  // t runs 0..1 over the 800 ms scene: 0-0.5 ball to the bounce, 0.5-0.72 up to the racket,
  // 0.72-1 the return. P4 slides over 0.1-0.72 and swings over 0.55-0.75.
  function renderHeroDyn(t) {
    if (!cam || !hero) return;
    const cm = cam;
    const dyn = hero.querySelector("[data-hero-dyn]");
    const front = hero.querySelector("[data-hero-front]");
    const slide = easeInOut(clamp((t - 0.1) / 0.62, 0, 1));
    const px = lerp(P4_X0, P4_X1, slide);
    const swing = easeOut(clamp((t - 0.55) / 0.2, 0, 1));
    const ang = lerp(ARM_UP, ARM_HIT, swing);

    let ball, inEnd = 1, upEnd = 0, retEnd = 0;
    if (t < 0.5) { inEnd = t / 0.5; ball = inPath(inEnd); }
    else if (t < 0.72) { upEnd = (t - 0.5) / 0.22; ball = upPath(upEnd); }
    else { upEnd = 1; retEnd = easeOut((t - 0.72) / 0.28); ball = retPath(retEnd); }

    // robot sprite at its depth
    const foot = cm.p({ x: px, y: P4_Y, z: 0 });
    let back = `<g class="bot" transform="translate(${f2(foot.X)} ${f2(foot.Y)}) scale(${f2(foot.k)})">${botFront(ang)}</g>`;
    // traces behind or in front of the net
    let tr = "";
    const tVis = (8.5 - A.y) / (B.y - A.y);
    const inD = (inEnd > tVis ? pathD(cm, inPath, tVis, inEnd, 30) : "M0 0") + (upEnd > 0 ? pathD(cm, upPath, 0, upEnd, 12).replace(/^M/, "L") : "");
    tr += `<path class="trace-in" d="${inD}"/>`;
    if (retEnd > 0) tr += `<path class="trace-ret" d="${pathD(cm, retPath, 0, retEnd, 30)}"/>`;
    const bp = cm.p(ball), bs = cm.p({ x: ball.x, y: ball.y, z: 0 });
    const r = Math.max(4.5, 0.0335 * bp.k);
    const shadow = t < 1 ? `<ellipse class="ball-shadow" cx="${f2(bs.X)}" cy="${f2(bs.Y)}" rx="${f2(r * 1.1)}" ry="${f2(r * 0.35)}"/>` : "";
    const ballSVG = shadow + `<circle class="ball" cx="${f2(bp.X)}" cy="${f2(bp.Y)}" r="${f2(r)}"/>`;
    const ballBeyondNet = ball.y > 10;
    dyn.innerHTML = back + (ballBeyondNet ? tr + ballSVG : "");
    front.innerHTML = ballBeyondNet ? "" : tr + ballSVG;
  }

  function playHero() {
    if (reduce) { heroState.t = 1; renderHeroDyn(1); return; }
    const DUR = 800;
    let start = null;
    const step = (ts) => {
      if (start === null) start = ts;
      heroState.t = clamp((ts - start) / DUR, 0, 1);
      renderHeroDyn(heroState.t);
      if (heroState.t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------ plans */
  function planBase(withLabels) {
    let s = "";
    s += `<rect class="run" x="0" y="-2.2" width="10" height="2.2"/>`;
    s += `<rect class="court" x="0" y="0" width="10" height="10"/>`;
    s += `<path class="cline" d="M0 6.95H10M5 0V6.95"/>`;
    s += `<path class="wall" d="M0 0V10H10V0"/>`;
    s += `<line class="net" x1="-0.15" y1="0" x2="10.15" y2="0"/>`;
    if (withLabels) {
      s += `<text class="lbl" x="0" y="10.62" dominant-baseline="hanging">10 x 10 m half court</text>`;
      s += `<text class="lbl" x="10" y="-0.22" text-anchor="end">net</text>`;
      s += `<text class="lbl lbl--on" x="0.25" y="6.75">service line, 6.95 m</text>`;
    }
    return s;
  }

  function drawPlans() {
    const m = document.querySelector('[data-plan="machine"]');
    const p = document.querySelector('[data-plan="p4"]');
    if (!m || !p) return;
    // Ball machine: one origin, seven feed lines.
    const O = { x: 5, y: 8.4 };
    const targets = [0.9, 2.3, 3.6, 5, 6.4, 7.7, 9.1];
    let s = planBase(true);
    targets.forEach((tx, i) => {
      const t0 = (0 - O.y) / (-2.0 - O.y); // fraction where line meets the net
      const nx = lerp(O.x, tx, t0);
      s += `<line class="feed" data-draw pathLength="1" style="--dur:300ms;--delay:${i * 18}ms" x1="${O.x}" y1="${O.y}" x2="${f2(nx)}" y2="0"/>`;
      s += `<line class="feed feed--beyond" data-fade style="--delay:${260 + i * 10}ms" x1="${f2(nx)}" y1="0" x2="${tx}" y2="-2.0"/>`;
    });
    s += `<rect class="machine" x="${O.x - 0.32}" y="${O.y - 0.32}" width="0.64" height="0.64"/>`;
    m.innerHTML = s;

    // Cuarto P4: one track, a return from every point where the ball was met.
    const start = { x: 5, y: 8.4 };
    const meets = [
      { x: 2.2, y: 7.6, to: 2.8 },
      { x: 3.2, y: 3.4, to: 3.9 },
      { x: 6.6, y: 2.8, to: 6.0 },
      { x: 8.4, y: 5.4, to: 7.9 },
      { x: 7.4, y: 8.9, to: 6.6 },  // after the back glass
    ];
    const P = [start, ...meets];
    // Catmull-Rom through the points, as cubic Beziers
    let d = `M${P[0].x} ${P[0].y}`;
    for (let i = 0; i < P.length - 1; i++) {
      const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
      const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
      const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
      d += `C${f2(c1.x)} ${f2(c1.y)} ${f2(c2.x)} ${f2(c2.y)} ${p2.x} ${p2.y}`;
    }
    let q = planBase(true);
    q += `<path class="track" data-draw pathLength="1" style="--dur:400ms;--delay:300ms" d="${d}"/>`;
    meets.forEach((mt, i) => {
      const delay = 300 + Math.round(((i + 1) / meets.length) * 400);
      const t0 = (0 - mt.y) / (-2.0 - mt.y);
      const nx = lerp(mt.x, mt.to, t0);
      q += `<line class="ret" data-draw pathLength="1" style="--dur:220ms;--delay:${delay}ms" x1="${mt.x}" y1="${mt.y}" x2="${f2(nx)}" y2="0"/>`;
      q += `<line class="ret ret--beyond" data-fade style="--delay:${delay + 150}ms" x1="${f2(nx)}" y1="0" x2="${mt.to}" y2="-2.0"/>`;
      q += `<circle class="ball" data-fade style="--delay:${delay - 60}ms" cx="${mt.x}" cy="${mt.y}" r="0.17"/>`;
    });
    const last = meets[meets.length - 1];
    q += `<g data-fade style="--delay:700ms" transform="translate(${last.x + 0.62} ${last.y + 0.2})">
            <rect class="bot-base" x="-0.34" y="-0.34" width="0.68" height="0.68" rx="0.05"/>
            <circle class="bot-ring" r="0.24"/>
            <circle class="bot-mast" r="0.09"/>
          </g>`;
    p.innerHTML = q;
  }

  function revealOnEnter(el) {
    if (reduce || !("IntersectionObserver" in window)) return;
    el.classList.add("is-armed");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          requestAnimationFrame(() => el.classList.add("is-in"));
          io.disconnect();
        }
      });
    }, { threshold: 0.35 });
    io.observe(el);
  }

  /* ------------------------------------------------------------------ elevation
     Side view. x 0 is the far end, 10 the net, 20 P4's back glass. z up. */
  const elev = document.querySelector("[data-elev]");
  const E = {
    opp: { x: 4.0, z: 1.1 },
    bounce: { x: 15.1, z: 0 },
    glass: { x: 20, z: 1.45 },
    hit: null,
    away: { x: 4.6, z: 0.5 },
    p4Start: 12.9,
    p4End: 15.95,
  };
  const ELEV_HIT = 84;
  const eh = racketCentre(ELEV_HIT);
  E.hit = { x: E.p4End + eh.x, z: eh.z };
  // keyframes along the scroll: contact 0, bounce .33, glass .6, return .8, end 1
  const K = { bounce: 0.33, glass: 0.6, hit: 0.8 };
  const seg = {
    a: (t) => ({ x: lerp(E.opp.x, E.bounce.x, t), z: lerp(E.opp.z, 0, t) + 4 * 1.25 * t * (1 - t) }),
    b: (t) => ({ x: lerp(E.bounce.x, E.glass.x, t), z: lerp(0, E.glass.z, t) + 4 * 0.55 * t * (1 - t) }),
    c: (t) => ({ x: lerp(E.glass.x, E.hit.x, t), z: lerp(E.glass.z, E.hit.z, t) + 4 * 0.3 * t * (1 - t) }),
    d: (t) => ({ x: lerp(E.hit.x, E.away.x, t), z: lerp(E.hit.z, E.away.z, t) + 4 * 1.5 * t * (1 - t) }),
  };
  const zy = (z) => -z;
  function segD(fn, t0, t1, n, move = true) {
    let d = "";
    for (let i = 0; i <= n; i++) {
      const q = fn(lerp(t0, t1, i / n));
      d += (i === 0 && move ? "M" : "L") + f2(q.x) + " " + f2(zy(q.z));
    }
    return d;
  }
  let elevBox = null;
  function drawElev() {
    if (!elev) return;
    const narrow = elev.clientWidth < 700;
    elevBox = narrow ? [8.7, -4.55, 12.3, 5.25] : [-0.9, -4.55, 21.8, 5.25];
    elev.setAttribute("viewBox", elevBox.join(" "));
    let s = "";
    s += `<rect class="court-band" x="0" y="0" width="20" height="0.16"/>`;
    s += `<line class="floor" x1="-60" y1="0" x2="80" y2="0"/>`;
    // service line marks and the net
    s += `<path class="floor" d="M3.05 0V0.16M16.95 0V0.16"/>`;
    s += `<rect class="netpost" x="9.97" y="-0.92" width="0.06" height="0.92"/>`;
    s += `<line class="netline" x1="10" y1="0" x2="10" y2="-0.88"/>`;
    // end walls, seen edge-on: 3 m glass, 1 m fence
    [[-0.18, 0], [20, 20.18]].forEach(([x0, x1]) => {
      s += `<rect class="glass-pane" x="${x0}" y="-3" width="${f2(x1 - x0)}" height="3"/>`;
      let fz = "";
      for (let z = 3.1; z < 4; z += 0.1) fz += `M${x0} ${f2(-z)}H${x1}`;
      s += `<path class="fence" d="${fz}"/><rect class="fence-frame" x="${x0}" y="-4" width="${f2(x1 - x0)}" height="1"/>`;
    });
    // dimensions
    s += `<path class="dim" d="M20.5 0V-3M20.4 0H20.6M20.4 -3H20.6M20.5 -3V-4M20.4 -4H20.6"/>`;
    s += `<text class="dimtext" x="20.62" y="-1.4">3 m</text><text class="dimtext" x="20.62" y="-3.4">1 m</text>`;
    s += `<text class="dimtext" x="10.12" y="-0.98">0.88 m</text>`;
    s += `<path class="dim" d="M10 0.42H16.95M10 0.32V0.52M16.95 0.32V0.52"/>`;
    s += `<text class="dimtext" x="13.47" y="0.82" text-anchor="middle">6.95 m</text>`;
    if (!narrow) s += `<text class="dimtext" x="0" y="0.82">far side</text>`;
    s += `<text class="dimtext" x="19.85" y="0.82" text-anchor="end">P4's half</text>`;
    // opponent's racket at contact (a marker, not a person)
    s += `<g class="opp" transform="translate(${E.opp.x} ${-E.opp.z}) rotate(-35)"><ellipse rx="0.13" ry="0.15" cx="0" cy="-0.16"/><line x1="0" y1="0" x2="0" y2="0.18"/></g>`;
    // moment labels
    s += `<text class="moment" data-m="1" x="${E.opp.x}" y="${f2(-E.opp.z - 0.48)}" text-anchor="middle">Contact</text>`;
    s += `<text class="moment" data-m="2" x="${E.bounce.x}" y="-0.32" text-anchor="middle">Bounce</text>`;
    s += `<text class="moment" data-m="3" x="19.82" y="${f2(-E.glass.z + 0.08)}" text-anchor="end">Glass</text>`;
    s += `<text class="moment" data-m="4" x="${f2(E.hit.x + 0.1)}" y="-0.5">Return</text>`;
    s += `<g data-elev-dyn></g>`;
    elev.innerHTML = s;
    renderElev(elevP);
  }

  let elevP = reduce ? 1 : 0;
  function renderElev(p) {
    if (!elev) return;
    const dyn = elev.querySelector("[data-elev-dyn]");
    if (!dyn) return;
    let ball, d = "";
    if (p <= K.bounce) {
      const t = p / K.bounce; ball = seg.a(t); d = segD(seg.a, 0, t, 40);
    } else if (p <= K.glass) {
      const t = (p - K.bounce) / (K.glass - K.bounce); ball = seg.b(t);
      d = segD(seg.a, 0, 1, 40) + segD(seg.b, 0, t, 20, false);
    } else if (p <= K.hit) {
      const t = (p - K.glass) / (K.hit - K.glass); ball = seg.c(t);
      d = segD(seg.a, 0, 1, 40) + segD(seg.b, 0, 1, 20, false) + segD(seg.c, 0, t, 16, false);
    } else {
      d = segD(seg.a, 0, 1, 40) + segD(seg.b, 0, 1, 20, false) + segD(seg.c, 0, 1, 16, false);
      const t = clamp((p - K.hit) / (1 - K.hit), 0, 1);
      ball = seg.d(t);
    }
    // P4 rolls back into place between the bounce and the hit
    const roll = easeInOut(clamp((p - K.bounce * 0.7) / (K.hit - K.bounce * 0.7), 0, 1));
    const px = lerp(E.p4Start, E.p4End, roll);
    const swing = easeOut(clamp((p - (K.hit - 0.08)) / 0.1, 0, 1));
    const ang = lerp(0, ELEV_HIT, swing);
    let s = "";
    s += `<path class="trace" d="${d}"/>`;
    // P4's prediction appears at the bounce, before the ball reaches the glass
    if (p >= K.bounce) s += `<path class="predict" d="${segD(seg.b, 0, 1, 20)}${segD(seg.c, 0, 1, 16, false)}"/>`;
    if (p > K.hit) s += `<path class="ret" d="${segD(seg.d, 0, clamp((p - K.hit) / (1 - K.hit), 0, 1), 40)}"/>`;
    s += `<g class="bot" transform="translate(${f2(px)} 0)">${botSide(ang)}</g>`;
    if (p > K.hit - 0.02) {
      const rx = f2(E.hit.x + 1.1);
      s += `<path class="reach" d="M${rx} -0.15V-2.7M${rx - 0.1} -0.15H${rx + 0.1}M${rx - 0.1} -2.7H${rx + 0.1}"/>`;
      s += `<text class="dimtext" x="${f2(rx + 0.16)}" y="-2.62">2.70 m</text><text class="dimtext" x="${f2(rx + 0.16)}" y="-0.1">0.15 m</text>`;
    }
    s += `<circle class="ball" cx="${f2(ball.x)}" cy="${f2(zy(ball.z))}" r="0.09"/>`;
    dyn.innerHTML = s;
    // moment labels follow the point
    const reached = [true, p >= K.bounce, p >= K.glass, p >= K.hit];
    elev.querySelectorAll("[data-m]").forEach((el, i) => { el.style.opacity = reached[i] ? 1 : 0; });
  }

  const NUMS = [
    ["240", "frames per second"],
    ["160", "milliseconds to decide the return"],
    ["3 m", "of glass, 1 m of fence above"],
    ["0.15–2.70", "metres, contact height"],
  ];
  const numEl = document.querySelector("[data-glass-num]");
  const unitEl = document.querySelector("[data-glass-unit]");
  const steps = Array.from(document.querySelectorAll(".step"));
  let curStep = -1;
  function setStep(i) {
    if (i === curStep) return;
    curStep = i;
    if (numEl) { numEl.textContent = NUMS[i][0]; unitEl.textContent = NUMS[i][1]; }
    steps.forEach((s, j) => s.classList.toggle("is-current", j === i));
  }

  function placeSteps() {
    if (reduce || !elev || !elevBox) return;
    const track = document.querySelector("[data-glass]");
    const tw = track.clientWidth;
    const narrow = window.innerWidth <= 860;
    const xs = [E.opp.x, E.bounce.x, E.glass.x, E.hit.x];
    const er = elev.getBoundingClientRect();
    const tr = track.getBoundingClientRect();
    steps.forEach((st, i) => {
      if (narrow) { st.style.setProperty("--x", "0px"); return; }
      const sx = er.left - tr.left + ((xs[i] - elevBox[0]) / elevBox[2]) * er.width;
      const w = st.getBoundingClientRect().width;
      const gut = parseFloat(getComputedStyle(track.querySelector(".glass__steps")).paddingLeft) || 0;
      const left = clamp(sx - gut - w * 0.3, 0, tw - 2 * gut - w);
      st.style.setProperty("--x", `${Math.round(left)}px`);
    });
  }

  function onScroll() {
    if (reduce || !elev) return;
    const stage = document.querySelector(".glass__stage");
    const sr = stage.getBoundingClientRect();
    const line = sr.bottom + (window.innerHeight - sr.bottom) * 0.35;
    // scroll anchors: each caption's top crossing the line under the pinned stage
    const tops = steps.map((s) => s.getBoundingClientRect().top - line);
    const keys = [0, K.bounce, K.glass, K.hit, 1];
    let p = 0, cur = 0;
    for (let i = 0; i < 4; i++) {
      if (tops[i] <= 0) {
        cur = i;
        const nextGap = i < 3 ? tops[i + 1] - tops[i] : window.innerHeight * 0.3;
        const f = clamp(-tops[i] / Math.max(1, nextGap), 0, 1);
        p = lerp(keys[i], keys[i + 1], f);
      }
    }
    if (p !== elevP) { elevP = p; renderElev(p); }
    setStep(cur);
  }

  /* ------------------------------------------------------------------ nav */
  const nav = document.querySelector("[data-nav]");
  function onNav() {
    if (!nav || !hero) return;
    const solid = window.scrollY > (document.querySelector(".hero").offsetHeight - 80);
    nav.classList.toggle("is-solid", solid);
  }

  /* ------------------------------------------------------------------ boot */
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; onScroll(); onNav(); });
  }, { passive: true });
  let rz;
  window.addEventListener("resize", () => {
    clearTimeout(rz);
    rz = setTimeout(() => { drawHero(); drawElev(); placeSteps(); onScroll(); }, 120);
  });

  const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  drawPlans();
  revealOnEnter(document.querySelector("[data-reveal]"));
  ready.then(() => {
    drawHero();
    drawElev();
    placeSteps();
    if (reduce) { setStep(1); } else { setStep(0); onScroll(); }
    onNav();
    setTimeout(playHero, reduce ? 0 : 350);
  });
})();
