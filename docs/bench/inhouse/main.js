/* Cuarto Robotics — elevation-sheet: scenes and motion.
   Hero: one 800 ms scene, no loop.  It plays back: 300 ms fan, then 400 ms track.
   Off the glass: the page's one scroll-driven idea, four steps.
   Reduced motion shows every end state at once. */
(function () {
  "use strict";
  const D = window.CuartoDraw;
  const { el, svgOpen, labelPx, rectM, lineM, circleM, polyM, textPx, dimH, dimV, defs, p4Front, p4Side, p4Plan, machinePlan, racket, sample, partial, ease, easeIO, clamp01, lerp, f } = D;
  const RM = window.matchMedia("(prefers-reduced-motion: reduce)");
  const reduced = () => RM.matches;
  // ?still (capture mode) renders exactly what reduced motion renders
  const STILL = /[?&]still\b/.test(location.search);
  const root = document.documentElement;
  root.classList.add("js");
  if (STILL) root.classList.add("is-still");
  const still = () => reduced() || STILL;
  // Off the glass: screens too short to hold the pinned sheet (landscape phones) get the
  // still, as reduced motion does; the threshold matches styles.css (html.glass-still)
  const SHORT = window.matchMedia("(max-height: 540px)");
  const glassStill = () => still() || SHORT.matches;
  // phones always put the captions under the drawing (styles.css .caps-stacked)
  const PHONE = window.matchMedia("(max-width: 720px)");
  const setGlassStill = () => root.classList.toggle("glass-still", glassStill());
  setGlassStill();
  // CSS shows every end state by default; html.motion is the one switch that lets a reveal arm
  const setMotion = () => root.classList.toggle("motion", !still());
  setMotion();
  RM.addEventListener("change", setMotion);

  function sizeOf(node) { const r = node.getBoundingClientRect(); return [Math.max(1, r.width), Math.max(1, r.height)]; }
  function gutterPx() { const h = document.querySelector(".hero"); return h ? parseFloat(getComputedStyle(h).paddingLeft) || 32 : 32; }

  /* The court's end elevation from behind the far glass: shared by the first
     screen and Book a demo. Returns the back wall, the net and the dimensions. */
  function endElevation(v, W) {
    const GAP = 1;   // between neighbouring enclosures, drawn only as context, never dimensioned
    const xl = -v.ox / v.s, xr = (W - v.ox) / v.s;
    const back = [], net = [], dims = [];
    // slab and turf (section below the floor line)
    back.push(rectM(v, xl, -0.16, xr - xl, 0.16, "f-body-2"));
    back.push(rectM(v, -5, -0.03, 10, 0.03, "f-court"));
    back.push(lineM(v, xl, 0, xr, 0, "ol"));
    // back wall behind P4: five glass panels (3 m) and the fence above (1 m)
    back.push(rectM(v, -5, 0, 10, 3, "f-glass"));
    for (let i = 0; i < 5; i++) {
      const x = -5 + i * 2;
      back.push(rectM(v, x, 0, 2, 3, "ol-thin"));
      // glass convention: two short diagonals per panel
      back.push(lineM(v, x + 1.25, 2.35, x + 1.6, 2.7, "hair"));
      back.push(lineM(v, x + 1.38, 2.2, x + 1.75, 2.57, "hair"));
    }
    back.push(rectM(v, -5, 3, 10, 1, "fence-mesh"));
    back.push(rectM(v, -5, 3, 10, 1, "ol-thin"));
    for (let i = 0; i <= 5; i++) back.push(rectM(v, -5 + i * 2 - 0.025, 3, 0.05, 1, "f-dark"));
    back.push(rectM(v, -5, 3.97, 10, 0.04, "f-dark"));
    // side walls, edge on
    [-5, 5].forEach((x) => back.push(rectM(v, x - 0.04, 0, 0.08, 4, "f-dark")));
    // neighbouring courts of the same club, in hairline only, cropped by the frame
    [-1, 1].forEach((sd) => {
      const c0 = sd < 0 ? -5 - GAP - 10 : 5 + GAP;   // left edge of that enclosure
      if (c0 > xr || c0 + 10 < xl) return;
      back.push(rectM(v, c0, 3, 10, 1, "fence-mesh"));
      for (let i = 0; i < 5; i++) back.push(rectM(v, c0 + i * 2, 0, 2, 3, "hair"));
      back.push(rectM(v, c0, 3, 10, 1, "hair"));
      for (let i = 0; i <= 5; i++) back.push(lineM(v, c0 + i * 2, 3, c0 + i * 2, 4, "hair"));
      back.push(polyM(v, [[c0, 0], [c0, 0.92], [c0 + 5, 0.88], [c0 + 10, 0.92], [c0 + 10, 0]], "net-mesh", true));
      back.push(polyM(v, [[c0, 0.92], [c0 + 5, 0.88], [c0 + 10, 0.92]], "hair"));
      back.push(rectM(v, c0, -0.03, 10, 0.03, "f-court"));
    });

    // net: 0.92 m at the posts, 0.88 m at the centre
    net.push(polyM(v, [[-5, 0], [-5, 0.92], [0, 0.88], [5, 0.92], [5, 0]], "net-mesh", true));
    net.push(polyM(v, [[-5, 0.92], [0, 0.88], [5, 0.92], [5, 0.87], [0, 0.83], [-5, 0.87]], "f-hi ol-thin", true));
    [-5, 5].forEach((x) => net.push(rectM(v, x - 0.05, 0, 0.1, 0.95, "f-dark")));

    // dimensions that carry the numbers
    // the 10 m label moves into the visible part of its line when a phone crop cuts the middle off
    const half10 = ("10 m".length * 7.2 + 8) / 2 + 6;
    const at10 = v.X(0) - half10 < 0 ? Math.min(5, (half10 - v.ox) / v.s) : null;
    dims.push(dimH(v, -5, 5, 4.38, "10 m", [4.08, 4.08], at10));
    dims.push(dimV(v, -5.5, 0, 3, "3 m", "on", [-5.04, -5.04]));
    dims.push(dimV(v, -5.5, 3, 4, "1 m", "on", [-5.04, -5.04]));
    // the net's 0.88 m: left of the centre line, or right of it when a phone crop puts the
    // line near the left edge; omitted when the crop leaves the line out of frame
    const nx = v.X(0), nw = "0.88 m".length * 7.2 + 8;
    if (nx > 12) dims.push(dimV(v, 0, 0, 0.88, "0.88 m", nx - 10 - nw >= 2 ? "left" : "right"));
    return { back, net, dims };
  }

  /* =====================================================================
     First screen: end elevation from behind the far glass
     ===================================================================== */
  const hero = (function () {
    const stage = document.getElementById("hero-stage");
    if (!stage) return null;
    // desktop box is centred on the court; the neighbouring courts either side
    // (hairline context, 1 m apart) carry the drawing to both edges at any width
    const box = { x0: -5.9, x1: 5.9, y0: -0.24, y1: 4.62 };
    let v, nodes = {}, t = 1, started = false;

    // timeline helpers (t in 0..1 over 800 ms)
    const P4X = (t) => 1.2 + 0.5 * easeIO((t - 0.06) / 0.24) + 0.5 * easeIO((t - 0.32) / 0.24);
    const ballIn = (u) => [lerp(-1.6, 2.74, u), (1 - u) * 0.95 + 4 * 1.0 * u * (1 - u)];
    const ballUp = (u) => [lerp(2.74, 2.86, u), 1.05 * (1 - (1 - u) * (1 - u))];
    const ballOut = (u) => [lerp(2.86, -2.7, u), 1.05 + 0.7 * u + 4 * 0.62 * u * (1 - u)];
    // plan depth (m from the net, + on P4's side) for the key plan
    const depth = (t) => t < 0.4 ? lerp(-7, 5.6, t / 0.4) : t < 0.6 ? lerp(5.6, 6.4, (t - 0.4) / 0.2) : lerp(6.4, -4.5, (t - 0.6) / 0.4);
    function ballAt(t) {
      if (t < 0.4) return ballIn(t / 0.4);
      if (t < 0.6) return ballUp((t - 0.4) / 0.2);
      return ballOut(ease((t - 0.6) / 0.4));
    }
    // arm keyframes: wrist offset from the shoulder, racket angle
    const K = [
      { t: 0.00, w: [0.30, 0.34], a: 80 },
      { t: 0.40, w: [0.30, 0.34], a: 80 },
      { t: 0.52, w: [0.44, 0.06], a: 35 },
      { t: 0.60, w: [0.2635, -0.3135], a: 15 },
      { t: 0.80, w: [0.40, 0.30], a: 62 },
      { t: 1.00, w: [0.40, 0.30], a: 62 },
    ];
    function armAt(t) {
      for (let i = 1; i < K.length; i++) if (t <= K[i].t) {
        const a = K[i - 1], b = K[i], u = easeIO((t - a.t) / Math.max(1e-6, b.t - a.t));
        return { wrist: [lerp(a.w[0], b.w[0], u), lerp(a.w[1], b.w[1], u)], ang: lerp(a.a, b.a, u) };
      }
      return { wrist: K[K.length - 1].w, ang: K[K.length - 1].a };
    }

    function build() {
      const [W, H] = sizeOf(stage);
      // phones: a closer crop on P4's side of the court, so the robot reads first
      const b = W < 640 ? { x0: -5.9, x1: 5.6, y0: -0.24, y1: 2.8 } : box;
      v = D.fitView(W, H, b, { focus: 2.0, vAlign: 1, panRatio: 0.7, maxPanScale: 110 });
      const xl = -v.ox / v.s, xr = (W - v.ox) / v.s;
      const { back, net, dims } = endElevation(v, W);

      stage.innerHTML = svgOpen(W, H) + defs(v, "hero") +
        `<g>${back.join("")}</g><g id="h-dyn"></g><g>${net.join("")}</g><g id="h-ann"></g><g>${dims.join("")}</g></svg>`;
      nodes.dyn = stage.querySelector("#h-dyn");
      nodes.ann = stage.querySelector("#h-ann");
      render(t);
    }

    const keyEl = document.getElementById("hero-key");
    function keyPlan(t, ballXZ, p4x) {
      // key plan: the whole 10 x 20 m court, viewer behind the far glass at the left end
      const r = keyEl.getBoundingClientRect();
      const kx = 14, kw = r.width - kx - 2, kh = kw / 2, ky = (r.height - kh) / 2;
      const PX = (z) => kx + (z + 10) / 20 * kw;   // depth -> x
      const PY = (x) => ky + (x + 5) / 10 * kh;    // lateral -> y
      const o = [];
      o.push(el("rect", { x: f(kx), y: f(ky), width: f(kw), height: f(kh), class: "f-court" }));
      o.push(el("line", { x1: f(PX(0)), y1: f(ky - 3), x2: f(PX(0)), y2: f(ky + kh + 3), class: "ol" }));
      [-6.95, 6.95].forEach((z) => o.push(el("line", { x1: f(PX(z)), y1: f(ky), x2: f(PX(z)), y2: f(ky + kh), class: "s-court-line", style: "stroke-width:1" })));
      o.push(el("line", { x1: f(PX(-6.95)), y1: f(PY(0)), x2: f(PX(6.95)), y2: f(PY(0)), class: "s-court-line", style: "stroke-width:1" }));
      o.push(el("rect", { x: f(kx), y: f(ky), width: f(kw), height: f(kh), class: "ol-thin" }));
      // viewer: behind the far glass, looking down the court
      o.push(el("path", { d: `M${f(kx - 13)} ${f(ky + kh / 2 - 5)} L${f(kx - 4)} ${f(ky + kh / 2)} L${f(kx - 13)} ${f(ky + kh / 2 + 5)} Z`, class: "f-ink" }));
      // ball path so far
      const pts = [];
      for (let i = 0; i <= 40; i++) { const tt = Math.min(t, i / 40 * t); pts.push(tt); }
      const pin = pts.filter((tt) => tt <= Math.min(t, 0.6)).map((tt) => { const b = ballAt(tt); return [PX(depth(tt)), PY(b[0])]; });
      if (pin.length > 1) o.push(el("path", { d: "M" + pin.map((p) => f(p[0]) + " " + f(p[1])).join(" L"), class: "s-ink-path", style: "stroke-width:1" }));
      if (t > 0.6) {
        const pout = []; for (let i = 0; i <= 20; i++) { const tt = 0.6 + (t - 0.6) * i / 20; const b = ballAt(tt); pout.push([PX(depth(tt)), PY(b[0])]); }
        o.push(el("path", { d: "M" + pout.map((p) => f(p[0]) + " " + f(p[1])).join(" L"), class: "s-accent-thin" }));
      }
      const pw = Math.max(5, 0.68 / 20 * kw);
      o.push(el("rect", { x: f(PX(7) - pw / 2), y: f(PY(p4x) - pw / 2), width: f(pw), height: f(pw), class: "f-accent" }));
      const bp = [PX(depth(t)), PY(ballXZ[0])];
      o.push(el("circle", { cx: f(bp[0]), cy: f(bp[1]), r: 2.2, class: "f-ink" }));
      return o.join("");
    }

    function render(tt) {
      t = tt;
      if (!v) return;
      const x = P4X(t), arm = armAt(t);
      const p = p4Front(v, x, { wrist: arm.wrist, ang: arm.ang });
      const ball = ballAt(t);
      const o = [p.svg];
      // traces: incoming in ink, P4's return in the accent
      const tin = Math.min(t, 0.6);
      const inPts = sample((u) => ballAt(u * tin), 48);
      if (t > 0.02) o.push(polyM(v, inPts, "s-ink-dash"));
      if (t > 0.6) {
        const outPts = sample((u) => ballAt(0.6 + u * (t - 0.6)), 32);
        o.push(polyM(v, outPts, "s-accent"));
      }
      if (t >= 0.4) o.push(lineM(v, 2.74 - 0.09, 0.004, 2.74 + 0.09, 0.004, "s-accent-thin", { style: "stroke:var(--d-ink)" }));
      o.push(circleM(v, ball[0], ball[1], D.P4.ball, "f-hi ol", 3.4));
      nodes.dyn.innerHTML = o.join("");
      // P4's own height travels with it
      nodes.ann.innerHTML = dimV(v, x - 0.52, 0, 1.78, "1.78 m", "left", [x - 0.17, x - 0.17], true, 1.32);
      if (keyEl) { const r = keyEl.getBoundingClientRect(); keyEl.innerHTML = svgOpen(r.width, r.height) + keyPlan(t, ball, x) + "</svg>"; }
    }

    function inView() {
      const r = stage.getBoundingClientRect();
      return r.bottom > 0 && r.top < window.innerHeight;
    }
    function play() {
      if (started) return; started = true;
      if (still()) { render(0.6); return; }        // P4 already at the ball (reduced motion and ?still)
      if (!inView()) { render(1); return; }        // landed lower down: end state, no half-played scene
      const t0 = performance.now(), dur = 800;
      render(0);
      const tick = (now) => {
        const k = Math.min(1, (now - t0) / dur);
        render(k);
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    t = still() ? 0.6 : 0;
    return { build, play };
  })();

  /* =====================================================================
     It plays back: two plans of the same half court
     ===================================================================== */
  const plans = (function () {
    const m = document.getElementById("plan-machine"), q = document.getElementById("plan-p4");
    if (!m || !q) return null;
    const box = { x0: -0.95, x1: 10.45, y0: -10.95, y1: 1.9 };
    const TARGET_Y = 1.75;   // beyond the net, on the opponent's side
    const feeds = [1.0, 2.4, 3.8, 5.0, 6.2, 7.6, 9.0];
    const MACHINE = [5, 8.7];
    // P4's track across its half (x, depth from the net) and where each ball was met
    const TRACK = [[8.6, 9.0], [2.4, 8.4], [7.4, 6.2], [2.2, 4.4], [6.8, 2.6], [4.4, 1.6]];
    const CONTACTS = [1, 2, 3, 4, 5];
    const RETURNS = [5.2, 2.6, 8.2, 3.4, 7.4];
    let fan = 1, trk = 1, vm, vq, started = false;

    const trackPts = [];
    for (let i = 0; i < TRACK.length - 1; i++) for (let k = 0; k < 24; k++) trackPts.push([lerp(TRACK[i][0], TRACK[i + 1][0], k / 24), lerp(TRACK[i][1], TRACK[i + 1][1], k / 24)]);
    trackPts.push(TRACK[TRACK.length - 1]);
    const contactAt = CONTACTS.map((i) => (i * 24) / (trackPts.length - 1));

    function court(v) {
      const o = [];
      const lw = Math.max(v.L(0.05), 1.4);
      o.push(rectM(v, 0, 0, 10, 1.9, "f-court", 0, { opacity: "0.38" }));
      o.push(rectM(v, 0, -10, 10, 10, "f-court"));
      o.push(lineM(v, 0, -6.95, 10, -6.95, "s-court-line", { style: `stroke-width:${f(lw)}` }));
      o.push(lineM(v, 5, 0, 5, -6.95, "s-court-line", { style: `stroke-width:${f(lw)}` }));
      o.push(lineM(v, 5, 0, 5, 1.9, "s-court-line", { style: `stroke-width:${f(lw)}`, opacity: "0.5" }));
      // walls: back glass and the side enclosure
      o.push(rectM(v, -0.12, -10.12, 10.24, 0.12, "f-dark"));
      o.push(rectM(v, -0.12, -10, 0.12, 10, "f-dark"));
      o.push(rectM(v, 10, -10, 0.12, 10, "f-dark"));
      o.push(rectM(v, -0.12, 0, 0.12, 1.9, "f-dark", 0, { opacity: "0.38" }));
      o.push(rectM(v, 10, 0, 0.12, 1.9, "f-dark", 0, { opacity: "0.38" }));
      // net
      o.push(rectM(v, -0.12, -0.03, 10.24, 0.06, "f-dark"));
      // dimensions
      o.push(dimH(v, 0, 10, -10.6, "10 m", [-10.2, -10.2]));
      o.push(dimV(v, -0.55, -10, 0, "10 m", "on", [-0.16, -0.16]));
      return o.join("");
    }

    function build() {
      [[m, "m"], [q, "q"]].forEach(([node, k]) => {
        const [W, H] = sizeOf(node);
        const v = D.fitView(W, H, box, {});
        if (k === "m") vm = v; else vq = v;
        node.innerHTML = svgOpen(W, H) + `<g>${court(v)}</g><g class="dyn"></g></svg>`;
      });
      render();
    }

    function render() {
      if (!vm || !vq) return;
      // ball machine: one origin, a fan of feed lines
      const om = [];
      feeds.forEach((x, i) => {
        const end = [lerp(MACHINE[0], x, fan), lerp(-MACHINE[1], TARGET_Y, fan)];
        if (fan > 0) om.push(lineM(vm, MACHINE[0], -MACHINE[1], end[0], end[1], "s-feed"));
      });
      om.push(machinePlan(vm, MACHINE[0], MACHINE[1]));
      m.querySelector(".dyn").innerHTML = om.join("");

      // P4: a track, and a return from wherever the ball was met
      const oq = [];
      const tp = trackPts.map((p) => [p[0], -p[1]]);
      if (trk > 0) oq.push(polyM(vq, partial(tp, trk), "s-accent"));
      contactAt.forEach((c, i) => {
        if (trk + 1e-6 < c) return;
        const idx = Math.round(c * (trackPts.length - 1));
        const s = tp[idx];
        const local = clamp01((trk - c) / 0.12);
        const tx = RETURNS[i];
        const e = [lerp(s[0], tx, i === contactAt.length - 1 ? local : 1), lerp(s[1], TARGET_Y, i === contactAt.length - 1 ? local : 1)];
        oq.push(lineM(vq, s[0], s[1], e[0], e[1], "s-accent-thin"));
        oq.push(circleM(vq, s[0], s[1], 0.09, "f-accent", 2.6));
      });
      // P4 in plan at its current point on the track
      const pos = partial(trackPts, Math.max(trk, 0.0001));
      const cur = pos[pos.length - 1], prev = pos[Math.max(0, pos.length - 2)];
      oq.push(p4Plan(vq, cur[0], cur[1], 0));
      q.querySelector(".dyn").innerHTML = oq.join("");
    }

    function play() {
      if (started) return; started = true;
      if (still()) { fan = 1; trk = 1; render(); return; }
      const t0 = performance.now();
      const tick = (now) => {
        const e = now - t0;
        fan = ease(e / 300);
        trk = e < 300 ? 0 : easeIO((e - 300) / 400);
        render();
        if (e < 700) requestAnimationFrame(tick);
      };
      fan = 0; trk = 0; render();
      requestAnimationFrame(tick);
    }
    // armed only when motion is on and the visitor has not already scrolled past the pair
    function arm(past) {
      if (still() || past) { started = true; fan = 1; trk = 1; return false; }
      fan = 0; trk = 0; return true;
    }
    return { build, play, arm };
  })();

  /* =====================================================================
     Off the glass: side elevation, scroll moves one point in four steps
     ===================================================================== */
  const glass = (function () {
    const section = document.querySelector(".glass");
    const stage = document.getElementById("glass-stage");
    const caps = Array.from(document.querySelectorAll(".gcap"));
    const nums = Array.from(document.querySelectorAll(".gnum-step"));
    if (!section || !stage) return null;
    section.classList.toggle("caps-stacked", PHONE.matches);   // before the first paint; build() decides
    // phones (fixed-scale pan) and the still: P4's half with the far-side contact at the left edge
    const box = { x0: -3.6, x1: 11.6, y0: -1.0, y1: 4.45 };
    // stages 720 px wide and up: the whole court, then P4's half as the ball reaches its bounce
    const FULL = { x0: -10.6, x1: 11.6, y0: -1.0, y1: 4.45 };
    const HALF = { x0: -1.2, x1: 11.6, y0: -1.0, y1: 4.45 };
    const VIEW_MOVE = [0.26, 0.40];
    const GHOST_IN = [0.26, 0.32], GHOST_OUT = [0.73, 0.80];
    let wide = false, capW = [], stacked = false;
    const C0 = [-2.6, 1.0], B = [8.1, 0], G = [10, 1.35], R = [7.0, 0.62];
    const segA = (u) => [lerp(C0[0], B[0], u), (1 - u) * C0[1] + 4 * 1.75 * u * (1 - u)];
    const segB = (u) => [lerp(B[0], G[0], u), 2.0 * u - 0.65 * u * u];
    const segC = (u) => [lerp(G[0], R[0], u), G[1] + (R[1] - G[1]) * u + 4 * 0.25 * u * (1 - u)];
    const segD = (u) => [lerp(R[0], -3.4, u), R[1] + (1.4 - R[1]) * u + 4 * 0.9 * u * (1 - u)];
    const A = sample(segA, 60), Bp = sample(segB, 20), Cp = sample(segC, 30), Dp = sample(segD, 50);
    const predicted = Bp.concat(Cp.slice(1));
    // scroll phases: hold, travel, hold, travel, hold, travel, return, hold
    const PH = { t1: [0.10, 0.32], pred: [0.18, 0.32], t2: [0.40, 0.60], t3: [0.68, 0.82], ret: [0.82, 0.93], move: [0.34, 0.80] };
    const STEP_AT = [0, 0.30, 0.58, 0.82];
    const P4_FROM = 3.6, P4_TO = 7.6;
    let v, p = 0, nodes = {};

    const ph = (r) => clamp01((p - r[0]) / (r[1] - r[0]));

    function staticLayer(v) {
      const o = [];
      const xl = -v.ox / v.s, xr = (v.W - v.ox) / v.s;
      // slab, turf, floor line
      o.push(rectM(v, xl - 1, -0.16, xr - xl + 2, 0.16, "f-glass"));
      o.push(rectM(v, Math.max(xl - 1, -10), -0.03, 10 - Math.max(xl - 1, -10), 0.03, "f-court"));
      o.push(lineM(v, xl, 0, xr, 0, "ol"));
      // service line mark at 6.95 m
      o.push(rectM(v, 6.95 - 0.025, -0.03, 0.05, 0.03, "f-hi"));
      // the far side's service line and back wall, in frame only while the view shows the whole court
      if (xl < -6.9) o.push(rectM(v, -6.95 - 0.025, -0.03, 0.05, 0.03, "f-hi"));
      if (xl < -10) {
        o.push(rectM(v, -10.1, 0, 0.1, 3, "f-glass"));
        o.push(rectM(v, -10.1, 0, 0.1, 3, "ol"));
        o.push(rectM(v, -10.08, 3, 0.06, 1, "fence-mesh"));
        o.push(rectM(v, -10.08, 3, 0.06, 1, "ol-thin"));
        o.push(rectM(v, -10.11, 3.97, 0.12, 0.05, "f-ink"));
      }
      // back wall: 3 m glass, 1 m fence
      o.push(rectM(v, 10, 0, 0.1, 3, "f-glass"));
      o.push(rectM(v, 10, 0, 0.1, 3, "ol"));
      o.push(rectM(v, 10.02, 3, 0.06, 1, "fence-mesh"));
      o.push(rectM(v, 10.02, 3, 0.06, 1, "ol-thin"));
      o.push(rectM(v, 9.99, 3.97, 0.12, 0.05, "f-ink"));
      // net in profile: 0.88 m at its centre
      o.push(rectM(v, -0.05, 0, 0.1, 0.88, "net-mesh"));
      o.push(rectM(v, -0.05, 0, 0.1, 0.88, "ol-thin"));
      o.push(rectM(v, -0.06, 0.83, 0.12, 0.05, "f-hi"));
      // dimensions
      // the net's 0.88 m sits left of its line, or on it when the half view puts the line near the left edge
      o.push(dimV(v, -0.42, 0, 0.88, "0.88 m", v.X(-0.42) - 10 - (6 * 7.2 + 8) >= 2 ? "left" : "on", [-0.07, -0.07]));
      o.push(dimH(v, 0, 6.95, -0.42, "6.95 m", [-0.18, -0.18]));
      // the back wall's 3 m and 1 m sit right of their line, or on it when the frame ends too close
      const side = v.X(10.55) + 10 + 3 * 7.2 + 8 <= v.W - 2 ? "right" : "on";
      o.push(dimV(v, 10.55, 0, 3, "3 m", side, [10.12, 10.12]));
      o.push(dimV(v, 10.55, 3, 4, "1 m", side, [10.12, 10.12]));
      return o.join("");
    }

    function layout() {
      const [W, H] = sizeOf(stage);
      wide = !glassStill() && W >= 720;
      if (wide) v = viewAt(W, H, p);
      else v = D.fitView(W, H, box, { focus: focusAt(p), vAlign: 0.55, panRatio: glassStill() ? 0 : 0.75, maxPanScale: 52 });
      stage.innerHTML = svgOpen(W, H) + defs(v, "glass") + `<g class="st">${staticLayer(v)}</g><g class="dy"></g></svg>`;
      nodes.dy = stage.querySelector(".dy");
      nodes.st = stage.querySelector(".st");
      capW = caps.map((c) => c.offsetWidth);
    }
    // Captions sit by their moments only where that layout is clean: no caption touches
    // another caption or a label of the drawing, and none runs past the bottom of the drawing.
    // Checked at the points where the most captions show or the view is moving; anywhere
    // else (721 to about 1100 px wide with motion, about 1270 for the still, short screens)
    // they go under the drawing, one at a time with motion, all four in a grid in the still.
    function anchoredCollides() {
      // the limit is the sheet's own edge: the drawing plus the pinned sheet's bottom padding
      const pin = section.querySelector(".glass-pin");
      const keep = p, sr = stage.getBoundingClientRect(), H = sr.height + (pin ? parseFloat(getComputedStyle(pin).paddingBottom) || 0 : 0) - 4;
      const box = (r) => ({ l: r.left - sr.left, t: r.top - sr.top, r: r.right - sr.left, b: r.bottom - sr.top });
      // at least 8 px of clear ground between a caption and anything else
      const hit = (a, b) => Math.min(a.r, b.r) - Math.max(a.l, b.l) > -8 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > -8;
      let bad = false;
      (glassStill() ? [1] : [0.3, 0.36, 0.58, 1]).forEach((q) => {
        if (bad) return;
        p = q; render();
        const step = glassStill() ? 3 : STEP_AT.filter((s) => q >= s).length - 1;
        const cb = caps.slice(0, step + 1).map((c) => ({ l: c.offsetLeft, t: c.offsetTop, r: c.offsetLeft + c.offsetWidth, b: c.offsetTop + c.offsetHeight }));
        const lb = Array.from(stage.querySelectorAll("text")).map((t) => box(t.getBoundingClientRect()));
        bad = cb.some((a, i) => a.b > H || cb.some((b, j) => j > i && hit(a, b)) || lb.some((l) => hit(a, l)));
      });
      p = keep;
      return bad;
    }

    function build() {
      setGlassStill();
      stacked = PHONE.matches;
      section.classList.toggle("caps-stacked", stacked);
      layout();
      if (!stacked && anchoredCollides()) {
        stacked = true;
        section.classList.add("caps-stacked");
        layout();
      }
      render();
    }

    // the view on wide stages: whole court to P4's half over p 0.26-0.40 (easeIO).
    // Scale is interpolated; P4's back glass (x 11.6 m) stays on the right edge and
    // the floor line keeps its screen height (the half view's, so both views fit).
    function viewAt(W, H, p) {
      const a = D.fitView(W, H, FULL, { vAlign: 0.55, panRatio: 0 });
      const b = D.fitView(W, H, HALF, { vAlign: 0.55, panRatio: 0 });
      const u = easeIO((p - VIEW_MOVE[0]) / (VIEW_MOVE[1] - VIEW_MOVE[0]));
      const s = lerp(a.s, b.s, u);
      return makeView(W, H, s, W - FULL.x1 * s, b.oy);
    }

    function focusAt(p) {
      const keys = [[0, 0.75], [0.32, 6.6], [0.6, 7.6], [0.84, 6.4], [1, 5.4]];
      for (let i = 1; i < keys.length; i++) if (p <= keys[i][0]) {
        const a = keys[i - 1], b = keys[i];
        return lerp(a[1], b[1], easeIO((p - a[0]) / (b[0] - a[0])));
      }
      return keys[keys.length - 1][1];
    }

    // caption anchors (metres): [x, y, align]
    const ANCH = [[-3.45, 4.4, "left"], [7.15, 2.9, "right"], [9.85, 4.4, "right"], [7.3, -0.2, "left"]];
    function placeCaptions() {
      const narrow = v.pan || stacked;
      caps.forEach((c, i) => {
        if (narrow) { c.style.left = ""; c.style.top = ""; return; }
        const a = ANCH[i];
        const w = capW[i] || c.offsetWidth;
        c.style.top = f(v.Y(a[1])) + "px";
        const g = gutterPx();
        let left = a[2] === "left" ? v.X(a[0]) : v.X(a[0]) - w;
        left = Math.max(g, Math.min(v.W - g - w, left));
        c.style.left = f(left) + "px";
      });
    }

    function render() {
      if (!v) return;
      if (v.pan) {
        // phones: the drawing keeps its scale and follows the point
        const s = v.s, f0 = focusAt(p);
        let ox = v.W / 2 - f0 * s;
        ox = Math.min(ox, -box.x0 * s); ox = Math.max(ox, v.W - box.x1 * s);
        if (Math.abs(ox - v.ox) > 0.5) { const keepP = p; v = D.fitView(v.W, v.H, box, { focus: f0, vAlign: 0.55, panRatio: 0.75, maxPanScale: 52 }); nodes.st.innerHTML = staticLayer(v); p = keepP; }
      } else if (wide) {
        // the view moves to P4's half at the bounce; the static layer follows it
        const nv = viewAt(v.W, v.H, p);
        if (Math.abs(nv.s - v.s) > 1e-3) { v = nv; nodes.st.innerHTML = staticLayer(v); }
      }
      // captions stay by their moments while the view moves
      placeCaptions();
      const o = [];
      const step = p >= STEP_AT[3] ? 3 : p >= STEP_AT[2] ? 2 : p >= STEP_AT[1] ? 1 : 0;

      // ball position along the single point
      let ball, trail;
      const t1 = easeIO(ph(PH.t1)), t2 = easeIO(ph(PH.t2)), t3 = easeIO(ph(PH.t3)), tr = ease(ph(PH.ret));
      if (p < PH.t2[0]) { ball = segA(t1); trail = partial(A, t1); }
      else if (p < PH.t3[0]) { ball = segB(t2); trail = A.concat(partial(Bp, t2)); }
      else if (p < PH.ret[0]) { ball = segC(t3); trail = A.concat(Bp, partial(Cp, t3)); }
      else { ball = segD(tr); trail = A.concat(Bp, Cp); }

      // P4 rolls into place once the return is decided
      const px = lerp(P4_FROM, P4_TO, easeIO(ph(PH.move)));
      // arm: ready, then the strike after the rebound
      const strike = easeIO(clamp01((p - 0.74) / 0.08)), follow = easeIO(clamp01((p - 0.82) / 0.1));
      const ready = { w: [-0.22, 0.30], a: 100 };
      const contact = { w: [-0.393, -0.413], a: 230 };
      const fol = { w: [-0.30, 0.42], a: 150 };
      let w, a;
      if (follow > 0) { w = [lerp(contact.w[0], fol.w[0], follow), lerp(contact.w[1], fol.w[1], follow)]; a = lerp(contact.a, fol.a, follow); }
      else { w = [lerp(ready.w[0], contact.w[0], strike), lerp(ready.w[1], contact.w[1], strike)]; a = lerp(ready.a, contact.a, strike); }
      const robot = p4Side(v, px, { wrist: w, ang: a, face: 0.5 });

      // the opponent's contact on the far side
      o.push(circleM(v, C0[0], C0[1], 0.16, "ol-thin", 0, { style: "stroke:var(--d-soft)" }));
      o.push(`<g opacity="0.75">${racket(v, [C0[0] - 0.42, C0[1] - 0.18], 24, { foreshorten: 0.3, collar: false })}</g>`);
      // the cameras' line of sight to the ball
      o.push(polyM(v, [robot.head, ball], "s-ink-dash"));
      // P4's ghost at the strike point: on as the prediction lands, off as P4's outline lands on it
      const gh = glassStill() ? 0 : Math.min(ph(GHOST_IN), 1 - ph(GHOST_OUT));
      if (gh > 0) o.push(`<g class="ghost" style="opacity:${f(gh)}">${p4Side(v, P4_TO, { ghost: true, wrist: ready.w, ang: ready.a }).svg}</g>`);
      o.push(robot.svg);
      // predicted path off the glass, drawn before the ball gets there
      const pr = ph(PH.pred);
      if (pr > 0) {
        o.push(polyM(v, partial(predicted, pr), "s-accent-dash"));
        if (pr >= 1) o.push(circleM(v, R[0], R[1], 0.13, "s-accent-thin"));
      }
      // the real ball's path so far
      if (trail.length > 1) o.push(polyM(v, trail, "s-ink-path", false, { style: "stroke:var(--d-soft);stroke-width:1" }));
      if (p >= PH.t2[0]) o.push(lineM(v, B[0] - 0.12, 0.006, B[0] + 0.12, 0.006, "ol"));
      // P4's return
      if (p >= PH.ret[0]) o.push(polyM(v, partial(Dp, tr), "s-accent"));
      // contact range, 0.15 m to 2.70 m
      if (step >= 3) {
        const rx = px + 0.62;
        o.push(`<g style="opacity:${f(clamp01((p - STEP_AT[3]) / 0.04))}">` +
          lineM(v, rx, 0.15, rx, 2.7, "s-accent-thin") +
          lineM(v, rx - 0.08, 0.15, rx + 0.08, 0.15, "s-accent-thin") + lineM(v, rx - 0.08, 2.7, rx + 0.08, 2.7, "s-accent-thin") +
          textPx(v.X(rx) + 9, v.Y(2.7), "2.70 m", "dim-text", "start") + textPx(v.X(rx) + 9, v.Y(0.15), "0.15 m", "dim-text", "start") + `</g>`);
      }
      o.push(circleM(v, ball[0], ball[1], D.P4.ball, "f-hi ol", 3.6, { style: "stroke:var(--d-ground)" }));
      nodes.dy.innerHTML = o.join("");

      // captions and the step numeral change in the same pass, from the same step
      caps.forEach((c, i) => {
        c.classList.toggle("is-on", glassStill() || i <= step);
        c.classList.toggle("is-current", !glassStill() && i === step);
        if (nums[i]) nums[i].classList.toggle("is-current", glassStill() || i === step);
      });
    }

    function onScroll() {
      if (glassStill()) { p = 1; render(); return; }
      const r = section.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const np = span > 0 ? clamp01(-r.top / span) : 1;
      if (Math.abs(np - p) > 1e-4 || !v) { p = np; render(); }
    }
    return { build, onScroll, setFull() { p = 1; render(); } };
  })();

  /* =====================================================================
     Shared helpers for the page-stage drawings
     ===================================================================== */
  // a view with its own scale and origin (floor at oy), same shape as fitView's
  function makeView(W, H, s, ox, oy) {
    return { s, W, H, pan: false, ox, oy, X: (x) => ox + x * s, Y: (y) => oy - y * s, L: (m) => m * s };
  }
  // greedy word wrap for monospace labels
  function wrap(str, n) {
    const out = []; let line = "";
    str.split(/\s+/).forEach((w) => {
      if (!line) line = w;
      else if ((line + " " + w).length <= n) line += " " + w;
      else { out.push(line); line = w; }
    });
    if (line) out.push(line);
    return out;
  }
  const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  function tspans(x, y, lines, lh) {
    return lines.map((l, i) => `<tspan x="${f(x)}" ${i ? `dy="${lh}"` : `y="${f(y)}"`}>${esc(l)}</tspan>`).join("");
  }
  function pathD(pts) { return "M" + pts.map((p) => f(p[0]) + " " + f(p[1])).join(" L"); }
  // a drawable stroke: class "draw" and pathLength 1 so a reveal can run its dash
  function drawM(v, pts, cls, closed) {
    return polyM(v, pts, cls + " draw", closed, { pathLength: 1 });
  }
  function rectPts(x, y, w, h) { return [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]; }
  // a person in plan: a filled head-and-shoulders mark, facing (dx, dy)
  function personPlan(v, x, y, dx, dy) {
    const r = Math.max(v.L(0.26), 5);
    const n = Math.hypot(dx, dy) || 1, ux = dx / n, uy = dy / n;
    const cx = v.X(x), cy = v.Y(y), tip = [cx + ux * r * 1.75, cy - uy * r * 1.75];
    return el("circle", { cx: f(cx), cy: f(cy), r: f(r), class: "f-ink" }) +
      el("line", { x1: f(cx), y1: f(cy), x2: f(tip[0]), y2: f(tip[1]), class: "ol", style: "stroke-width:2" });
  }

  /* =====================================================================
     The robot: one dimensioned sheet, side and front elevation
     ===================================================================== */
  const robot = (function () {
    const stage = document.getElementById("robot-stage");
    const notes = document.getElementById("robot-notes");
    if (!stage || !notes) return null;
    // callout copy lives once, in the HTML list (read by screen readers and shown on phones)
    const copy = {};
    notes.querySelectorAll("li[data-dim]").forEach((li) => {
      const aside = li.querySelector(".robot-note-aside");
      copy[li.dataset.dim] = {
        key: li.querySelector(".robot-note-key").textContent.trim(),
        text: li.querySelector(".robot-note-text").textContent.trim(),
        aside: aside ? aside.textContent.trim() : "",
      };
    });
    // order the lines extend in: top to bottom of the machine (motion.md)
    const WIDE = window.matchMedia("(min-width: 1101px)");
    const ORDER = { height: 0, shot: 1, racket: 2, balls: 3, power: 4, base: 5, speed: 6 };
    const FRONT_POSE = { wrist: [0.30, 0.34], ang: 80 };
    const SIDE_POSE = { wrist: [-0.5, 0.26], ang: 96, face: 0.35, elbow: -1 };

    function build() {
      // wide: both views with the full callouts; narrower: the front view with short labels,
      // the full callouts in the list under it (the same 1100 px break as styles.css)
      const wide = WIDE.matches;
      stage.style.height = "";
      const W = sizeOf(stage)[0];
      const fs = wide ? Math.round(Math.min(17, Math.max(13, W / 140))) : 13, lh = Math.round(fs * 1.38), cw = fs * 0.6;
      const colW = wide ? Math.min(25 * fs, Math.max(230, W * 0.2)) : Math.ceil(8 * cw) + 4;
      const gap = wide ? 64 : 22;
      // robot extents in metres: front view at 0; side view, mirrored to face right, at XS
      const XS = 1.42;
      const mx0 = -0.62, mx1 = wide ? XS + 0.62 : 0.66, my0 = -0.3, my1 = 2.14;
      const padT = 18, padB = 22;
      let H = sizeOf(stage)[1];
      let s;
      if (wide) s = Math.min((W - 2 * (colW + gap)) / (mx1 - mx0), (H - padT - padB) / (my1 - my0));
      else {
        // the stage takes the drawing's own height
        s = Math.min((W - 2 * (colW + gap)) / (mx1 - mx0), 240);
        H = Math.ceil((my1 - my0) * s + padT + padB);
        stage.style.height = H + "px";
      }
      const ox = (W - (mx1 - mx0) * s) / 2 - mx0 * s;
      const oy = padT + my1 * s;
      const v = makeView(W, H, s, ox, oy);
      const leftEdge = v.X(mx0), rightEdge = v.X(mx1);

      const o = [];
      // floor and turf under both views
      o.push(rectM(v, mx0 - 0.1, -0.03, mx1 - mx0 + 0.2, 0.03, "f-court"));
      o.push(lineM(v, mx0 - 0.1, 0, mx1 + 0.1, 0, "ol"));
      const front = p4Front(v, 0, FRONT_POSE);
      o.push(front.svg);
      let side = null;
      const mirror = (p) => [2 * XS - p[0], p[1]];
      if (wide) {
        side = p4Side(v, XS, SIDE_POSE);
        o.push(`<g transform="matrix(-1 0 0 1 ${f(2 * v.X(XS))} 0)">${side.svg}</g>`);
      }

      // anchors (metres) and the column each label sits in
      const fr = front;
      const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const A = {
        height: { at: [-0.55, 1.78], side: "L" },
        balls: { at: [-0.15, 0.107], side: "L" },
        power: { at: [-0.17, 0.18], side: "L" },
        base: { at: [-0.34, -0.15], side: "L" },
      };
      if (wide) {
        A.shot = { at: mirror(mid(side.elbow, side.wrist)), side: "R" };
        A.racket = { at: mirror(side.wrist), side: "R" };
        A.speed = { at: [XS + 0.22, 0.1], side: "R" };
      } else {
        A.shot = { at: mid(fr.elbow, fr.wrist), side: "R" };
        A.racket = { at: fr.wrist, side: "R" };
        A.speed = { at: [0.27, 0.12], side: "R" };
      }

      // static drafting: extension lines and the base dimension's ticks
      const stat = [];
      stat.push(lineM(v, -0.2, 1.78, -0.62, 1.78, "hair"));
      stat.push(lineM(v, -0.34, -0.06, -0.34, -0.2, "hair"));
      stat.push(lineM(v, 0.34, -0.06, 0.34, -0.2, "hair"));

      // labels: wrap, then stack per column without overlaps
      const labels = Object.keys(A).map((k) => {
        const c = copy[k], a = A[k];
        const lines = wide ? wrap(c.text, Math.floor((colW - 4) / cw)) : [c.key];
        const afs = fs - 1, alh = Math.round(afs * 1.35);
        const asideLines = wide && c.aside ? wrap(c.aside, Math.floor((colW - 4) / (afs * 0.6))) : [];
        const h = lines.length * lh + (asideLines.length ? 8 + asideLines.length * alh : 0);
        return { k, a, lines, asideLines, alh, afs, h, ay: v.Y(a.at[1]), ax: v.X(a.at[0]) };
      });
      ["L", "R"].forEach((sd) => {
        const col = labels.filter((l) => l.a.side === sd).sort((p, q) => p.ay - q.ay);
        const between = wide ? 22 : 14;
        col.forEach((l, i) => {
          l.top = l.ay - lh / 2;
          if (i) l.top = Math.max(l.top, col[i - 1].top + col[i - 1].h + between);
        });
        const last = col[col.length - 1];
        const over = last ? last.top + last.h - (H - 4) : 0;
        if (over > 0) {
          for (let i = col.length - 1; i >= 0; i--) {
            const lim = i === col.length - 1 ? H - 4 - col[i].h : col[i + 1].top - between - col[i].h;
            col[i].top = Math.min(col[i].top, lim);
          }
        }
      });

      const g = [];
      labels.forEach((l) => {
        const left = l.a.side === "L";
        const textX = left ? leftEdge - gap : rightEdge + gap;
        const ly = l.top + lh / 2;
        const ex = left ? leftEdge - 14 : rightEdge + 14;
        const end = left ? textX + 8 : textX - 8;
        let d;
        if (l.k === "height") {
          // the dimension itself, floor to head, then out to its label
          d = pathD([[l.ax, v.Y(0)], [l.ax, v.Y(1.78)], [ex, v.Y(1.78)], [ex, ly], [end, ly]]);
        } else if (l.k === "base") {
          // the footprint dimension under the base, then out to its label
          d = pathD([[v.X(0.34), l.ay], [v.X(-0.34), l.ay], [ex, l.ay], [ex, ly], [end, ly]]);
        } else {
          d = pathD([[l.ax, l.ay], [ex, l.ay], [ex, ly], [end, ly]]);
        }
        const parts = [];
        parts.push(`<path class="dim-line" pathLength="1" d="${d}"/>`);
        // end marks: a dot on the part, a 45-degree tick at the label
        const tick = (x, y) => el("line", { x1: f(x - 4), y1: f(y + 4), x2: f(x + 4), y2: f(y - 4), class: "dim-tick" });
        if (l.k === "height") { parts.push(tick(l.ax, v.Y(0)), tick(l.ax, v.Y(1.78))); }
        else if (l.k === "base") { parts.push(tick(v.X(0.34), l.ay), tick(v.X(-0.34), l.ay)); }
        else parts.push(el("circle", { cx: f(l.ax), cy: f(l.ay), r: 2.6, class: "dim-dot" }));
        parts.push(tick(end, ly));
        const anchor = left ? "end" : "start";
        parts.push(`<text class="dim-text dim-text-lg dim-callout" style="font-size:${fs}px" text-anchor="${anchor}" dominant-baseline="middle">${tspans(textX, ly, l.lines, lh)}</text>`);
        if (l.asideLines.length) {
          const ay = ly + l.lines.length * lh + 8 - lh / 2 + l.alh / 2;
          parts.push(`<text class="dim-text dim-note" style="font-size:${l.afs}px" text-anchor="${anchor}" dominant-baseline="middle">${tspans(textX, ay, l.asideLines, l.alh)}</text>`);
        }
        g.push(`<g class="dim" data-dim="${l.k}" data-order="${ORDER[l.k]}">${parts.join("")}</g>`);
      });
      stage.dataset.layout = wide ? "wide" : "compact";
      stage.innerHTML = svgOpen(W, H) + `<g>${o.join("")}</g><g>${stat.join("")}</g>` + g.join("") + "</svg>";
    }
    return { build };
  })();

  /* The robot: close crop of the quick-release grip at larger scale */
  const grip = (function () {
    const stage = document.getElementById("grip-stage");
    if (!stage) return null;
    function build() {
      const [W, H] = sizeOf(stage);
      // metres from -0.36 to 0.2 across, -0.34 to 0.58 up, plus the callout labels' own pixel width
      const LBL = 166;
      const s = Math.min((H - 12) / 0.92, (W - LBL) / 0.56);
      const ox = (W - (0.56 * s + LBL)) / 2 + 0.36 * s, oy = (H - 0.92 * s) / 2 + 0.58 * s;
      const v = makeView(W, H, s, ox, oy);
      const o = [];
      // forearm into the wrist, drawn as P4's arm links are
      const Wr = [0, -0.035], E = [0.15, -0.27];
      o.push(polyM(v, [E, Wr], "p4-ol", false, { style: `stroke-width:${f(v.L(0.066))};stroke:var(--d-p4-line)` }));
      o.push(polyM(v, [E, Wr], "p4-ol", false, { style: `stroke-width:${f(Math.max(v.L(0.066) - 3, 1))};stroke:var(--d-p4-2)` }));
      // grip body clamping the handle
      o.push(rectM(v, -0.042, -0.085, 0.084, 0.06, "p4-a p4-ol", 0.008));
      o.push(rectM(v, 0.042, -0.075, 0.03, 0.03, "p4-dark", 0.004));   // release lever
      o.push(racket(v, [0, 0], 90, { foreshorten: 1 }));
      // the wrist cord
      o.push(`<path class="hair" style="stroke:var(--d-soft);stroke-width:1" d="M${f(v.X(-0.02))} ${f(v.Y(-0.05))} C${f(v.X(-0.12))} ${f(v.Y(-0.12))} ${f(v.X(-0.1))} ${f(v.Y(-0.26))} ${f(v.X(-0.03))} ${f(v.Y(-0.22))}"/>`);
      // dimensions at the FIP limits
      o.push(dimV(v, -0.24, 0, 0.455, "45.5 cm", "on", [-0.05, -0.14]));
      o.push(dimH(v, -0.13, 0.13, 0.53, "26 cm", [0.33, 0.33]));
      // callouts
      const lab = (pt, to, str) => lineM(v, pt[0], pt[1], to[0], to[1], "hair", { style: "stroke:var(--d-soft)" }) +
        textPx(v.X(to[0]) + 8, v.Y(to[1]), str, "dim-text dim-text-lg", "start");
      o.push(lab([0.03, -0.015], [0.2, -0.015], "quick-release grip"));
      o.push(lab([0.08, 0.33], [0.2, 0.33], "holes 9–13 mm"));
      stage.innerHTML = svgOpen(W, H) + o.join("") + "</svg>";
    }
    return { build };
  })();

  /* =====================================================================
     Four ways to play: a doubles plan, P4 in the fourth place
     ===================================================================== */
  const fourth = (function () {
    const stage = document.getElementById("plan-fourth");
    if (!stage) return null;
    // court along x (net at 0, P4's side on the right), width along y
    const box = { x0: -10.9, x1: 10.9, y0: -6.2, y1: 5.6 };
    const PLAYERS = [[6.4, -2.6, -1, 0], [-3.4, 2.4, 1, 0], [-7.2, -2.6, 1, 0]];
    const P4_AT = [6.4, 2.6], BEHIND = 2;
    function build() {
      const [W, H] = sizeOf(stage);
      const v = D.fitView(W, H, box, {});
      const lw = Math.max(v.L(0.05), 1.2);
      const o = [];
      o.push(rectM(v, -10, -5, 20, 10, "f-court"));
      [-6.95, 6.95].forEach((x) => o.push(lineM(v, x, -5, x, 5, "s-court-line", { style: `stroke-width:${f(lw)}` })));
      o.push(lineM(v, -6.95, 0, 6.95, 0, "s-court-line", { style: `stroke-width:${f(lw)}` }));
      o.push(rectM(v, -10.12, -5.12, 0.12, 10.24, "f-dark"));
      o.push(rectM(v, 10, -5.12, 0.12, 10.24, "f-dark"));
      o.push(rectM(v, -10, -5.12, 20, 0.12, "f-dark"));
      o.push(rectM(v, -10, 5, 20, 0.12, "f-dark"));
      o.push(rectM(v, -0.05, -5.12, 0.1, 10.24, "f-dark"));
      o.push(dimH(v, -10, 10, -5.75, "20 m", [-5.16, -5.16]));
      o.push(dimV(v, -10.6, -5, 5, "10 m", "on", [-10.16, -10.16]));
      const players = PLAYERS.map((p, i) => `<g class="fp-player" data-player="${i + 1}">${personPlan(v, p[0], p[1], p[2], p[3])}</g>`).join("");
      // the empty fourth place, dashed; P4 fills it
      const sq = 0.5;
      const slot = polyM(v, rectPts(P4_AT[0] - sq, P4_AT[1] - sq, 2 * sq, 2 * sq), "fp-slot s-ink-dash", true, { style: "stroke:var(--d-ink)" });
      const p4 = `<g class="fp-p4" data-from-x="${f(v.L(BEHIND))}" style="--fp-from:${f(v.L(BEHIND))}px">${p4Plan(v, P4_AT[0], -P4_AT[1], -90)}</g>`;
      const label = labelPx(v.X(P4_AT[0]), v.Y(P4_AT[1] - sq) + 16, "Cuarto P4", "middle");
      stage.innerHTML = svgOpen(W, H) + o.join("") + slot + players + p4 + label + "</svg>";
    }
    return { build };
  })();

  /* =====================================================================
     Safe on a busy court: calibration lap, lidar ring, stop distance
     ===================================================================== */
  const safe = (function () {
    const stage = document.getElementById("plan-safe");
    if (!stage) return null;
    // P4's half in plan, as It plays back draws it: x across, y from the net (0) to its back glass (-10)
    const box = { x0: -1.25, x1: 11.25, y0: -11.0, y1: 2.6 };
    const P4 = [2.9, -4.3], HALF = 0.34, RING = HALF + 1.5, PERSON = HALF + 1.4;
    function build() {
      const [W, H] = sizeOf(stage);
      const v = D.fitView(W, H, box, {});
      const lw = Math.max(v.L(0.05), 1.2);
      const o = [];
      o.push(rectM(v, 0, 0, 10, 2.4, "f-court", 0, { opacity: "0.38" }));
      o.push(rectM(v, 0, -10, 10, 10, "f-court"));
      o.push(lineM(v, 0, -6.95, 10, -6.95, "s-court-line", { style: `stroke-width:${f(lw)}` }));
      o.push(lineM(v, 5, 0, 5, -6.95, "s-court-line", { style: `stroke-width:${f(lw)}` }));
      o.push(lineM(v, 5, 0, 5, 2.4, "s-court-line", { style: `stroke-width:${f(lw)}`, opacity: "0.5" }));
      o.push(rectM(v, -0.12, -10.12, 10.24, 0.12, "f-dark"));
      o.push(rectM(v, -0.12, -10, 0.12, 10, "f-dark"));
      o.push(rectM(v, 10, -10, 0.12, 10, "f-dark"));
      o.push(rectM(v, -0.12, 0, 0.12, 2.4, "f-dark", 0, { opacity: "0.38" }));
      o.push(rectM(v, 10, 0, 0.12, 2.4, "f-dark", 0, { opacity: "0.38" }));
      // the net: a hard line P4 does not cross
      o.push(rectM(v, -0.2, -0.07, 10.4, 0.14, "f-dark"));
      o.push(dimH(v, 0, 10, -10.6, "10 m", [-10.2, -10.2]));
      o.push(dimV(v, -0.6, -10, 0, "10 m", "on", [-0.16, -0.16]));
      // calibration lap: once round the perimeter of P4's half, from its baseline and back
      const i = HALF;
      const lapPts = [[5, -10 + i], [10 - i, -10 + i], [10 - i, -i], [i, -i], [i, -10 + i], [5, -10 + i]];
      const lapD = lapPts.map((p, k) => (k ? "L" : "M") + f(v.X(p[0])) + " " + f(v.Y(p[1]))).join(" ");
      const mask = `<mask id="lap-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="${f(W)}" height="${f(H)}"><path class="lap-mask-path" pathLength="1" d="${lapD}"/></mask>`;
      const lap = `<path class="lap s-accent-dash" mask="url(#lap-mask)" d="${lapD}"/>`;
      // the lidar ring: 1.5 m out from P4's base
      const ring = el("circle", { class: "ring", cx: f(v.X(P4[0])), cy: f(v.Y(P4[1])), r: f(v.L(RING)), "data-r0": f(v.L(HALF)), "data-r1": f(v.L(RING)) });
      // a person who has stepped inside it, approaching from the baseline side
      const PY = P4[1] - (PERSON + 0.26);
      const figure = `<g class="figure" data-from-y="${f(v.L(1))}" style="--fig-from:${f(v.L(1))}px">${personPlan(v, P4[0], PY, 0, 1)}</g>`;
      // P4's stop distance toward the person, 0.3 m, beside its base
      const sx = P4[0] + 0.62, sy0 = P4[1] - HALF, sy1 = sy0 - 0.3;
      const tk = (y) => el("line", { x1: f(v.X(sx) - 4), y1: f(v.Y(y) + 4), x2: f(v.X(sx) + 4), y2: f(v.Y(y) - 4), class: "dim-tick" });
      const stop = `<g class="stop-dim"><path class="dim-line" pathLength="1" d="M${f(v.X(sx))} ${f(v.Y(sy0))} L${f(v.X(sx))} ${f(v.Y(sy1))}"/>${tk(sy0)}${tk(sy1)}</g>`;
      // static labels
      const lab = [];
      lab.push(lineM(v, P4[0] + 0.2, sy0, sx + 0.12, sy0, "hair"));
      lab.push(labelPx(v.X(sx) + 8, v.Y((sy0 + sy1) / 2), "0.3 m stop", "start"));
      lab.push(dimH(v, P4[0] - RING, P4[0] - HALF, P4[1], "1.5 m"));
      lab.push(labelPx(v.X(P4[0]) + Math.max(v.L(0.26), 5) + 8, v.Y(PY), "person", "start"));
      lab.push(labelPx(v.X(10 - i) - 4, v.Y(-10 + i) - 12, "calibration lap", "end"));
      lab.push(labelPx(v.X(10.2), v.Y(0), "net", "start"));
      stage.innerHTML = svgOpen(W, H) + `<defs>${mask}</defs>` + o.join("") + lap + ring +
        p4Plan(v, P4[0], -P4[1], 0) + figure + stop + lab.join("") + "</svg>";
    }
    return { build };
  })();

  /* =====================================================================
     From demo to court: three drawings on one line, left to right
     ===================================================================== */
  const steps = (function () {
    const arts = [1, 2, 3].map((n) => document.getElementById("step-art-" + n));
    if (arts.some((a) => !a)) return null;
    const BASE = 26;   // the shared line sits this far above each stage's bottom edge

    function frame(node, n, inner, W, H) {
      const y = H - BASE;
      const seg = `<path class="steps-line-seg" data-step="${n}" pathLength="1" d="M0 ${f(y)} L${f(W)} ${f(y)}"/>`;
      return svgOpen(W, H).replace("<svg ", `<svg class="step-art" data-step="${n}" `) + inner + seg + "</svg>";
    }

    // 1. Demo: one of the club's courts in plan, P4 on its half, members on the other
    function demo(W, H) {
      const s = Math.min((W - 24) / 20.8, (H - BASE - 44) / 10.4);
      const top = H - BASE - 10 - 10.24 * s;
      const v = makeView(W, H, s, Math.min(W / 2, 12 + 10.4 * s), top + 5.12 * s);
      const lw = Math.max(v.L(0.05), 1);
      const o = [];
      o.push(rectM(v, -10, -5, 20, 10, "f-court"));
      [-6.95, 6.95].forEach((x) => o.push(lineM(v, x, -5, x, 5, "s-court-line", { style: `stroke-width:${f(lw)}` })));
      o.push(lineM(v, -6.95, 0, 6.95, 0, "s-court-line", { style: `stroke-width:${f(lw)}` }));
      o.push(drawM(v, rectPts(-10, -5, 20, 10), "ol", true));
      o.push(drawM(v, [[0, -5.3], [0, 5.3]], "ol"));
      o.push(`<g>${personPlan(v, -6, 2.4, 1, 0)}${personPlan(v, -3.4, -2.6, 1, 0)}</g>`);
      o.push(p4Plan(v, 6.4, -1.2, -90));
      o.push(labelPx(v.X(0), top - 14, "one of your courts, 3 hours", "middle"));
      return o.join("");
    }
    // 2. Lease: one signed sheet
    function lease(W, H) {
      const h = Math.max(Math.min((H - BASE - 30) * 0.74, 170), 96), w = Math.max(h * 0.72, 100), x0 = Math.min(W * 0.18, 40), y1 = H - BASE, y0 = y1 - h, c = w * 0.16;
      const P = (pts) => `<path class="ol draw" pathLength="1" d="${pathD(pts)}"/>`;
      const o = [];
      o.push(`<path class="f-body" d="${pathD([[x0, y0], [x0 + w - c, y0], [x0 + w, y0 + c], [x0 + w, y1], [x0, y1]])} Z"/>`);
      o.push(P([[x0, y1], [x0, y0], [x0 + w - c, y0], [x0 + w, y0 + c], [x0 + w, y1]]));
      o.push(P([[x0 + w - c, y0], [x0 + w - c, y0 + c], [x0 + w, y0 + c]]));
      o.push(textPx(x0 + 12, y0 + 18, "Lease", "dim-text dim-text-lg", "start", { style: "stroke:none" }));
      o.push(textPx(x0 + 12, y0 + 38, "36 months", "dim-text", "start", { style: "stroke:none" }));
      for (let k = 0; k < 5; k++) {
        const ly = y0 + 58 + k * 12;
        if (ly > y1 - 40) break;
        o.push(`<path class="hair draw" pathLength="1" d="M${f(x0 + 12)} ${f(ly)} L${f(x0 + w - 14 - (k % 2) * 18)} ${f(ly)}"/>`);
      }
      // the signature
      const sy = y1 - 22;
      o.push(`<path class="ol draw" pathLength="1" d="M${f(x0 + 14)} ${f(sy)} c6 -10 10 -10 12 -2 s6 8 10 -2 s8 -8 12 2 s6 4 12 -4"/>`);
      o.push(`<path class="hair draw" pathLength="1" d="M${f(x0 + 12)} ${f(sy + 6)} L${f(x0 + w * 0.7)} ${f(sy + 6)}"/>`);
      return o.join("");
    }
    // 3. On court: P4 in front elevation against a panel of its new court's glass
    function onCourt(W, H) {
      const s = Math.min((H - BASE - 30) / 4.4, W / 4.2);
      const cx = Math.min(W * 0.4, 1.6 * s + 10);
      const v = makeView(W, H, s, cx, H - BASE);
      const o = [];
      o.push(rectM(v, -1.4, 0, 3, 3, "f-glass"));
      o.push(drawM(v, rectPts(-1.4, 0, 3, 3), "ol-thin"));
      o.push(lineM(v, -0.6, 2.35, -0.25, 2.7, "hair"));
      o.push(lineM(v, -0.48, 2.2, -0.11, 2.57, "hair"));
      o.push(rectM(v, -1.4, 0, 3, 0.05, "f-court"));
      o.push(p4Front(v, 0, { wrist: [0.30, 0.34], ang: 80 }).svg);
      o.push(dimV(v, 1.95, 0, 1.78, "1.78 m", "right", [0.4, 0.4]));
      return o.join("");
    }
    const DRAW = [demo, lease, onCourt];
    function build() {
      arts.forEach((node, i) => {
        const [W, H] = sizeOf(node);
        node.innerHTML = frame(node, i + 1, DRAW[i](W, H), W, H);
      });
    }
    return { build };
  })();

  /* =====================================================================
     Book a demo: the first screen's court, empty, P4 waiting at its baseline
     ===================================================================== */
  const demoArt = (function () {
    const stage = document.getElementById("demo-stage");
    if (!stage) return null;
    function build() {
      const [W, H] = sizeOf(stage);
      // beside the form the stage takes the form column's height: the court keeps its
      // proportions, fills that height and crops to P4's side, as the hero does on phones
      // (panRatio just under 1: the phone stage has the court's own ratio and never crops)
      const opt = { focus: 2.0, vAlign: 1, panRatio: 0.97 };
      let v = D.fitView(W, H, { x0: -5.9, x1: 5.9, y0: -0.24, y1: 4.62 }, opt);
      // cropped, the 10 m line above the fence goes, so the fence top sits near the frame top
      if (v.pan) v = D.fitView(W, H, { x0: -5.9, x1: 5.9, y0: -0.24, y1: 4.12 }, opt);
      const { back, net, dims } = endElevation(v, W);
      // dims: [10 m width, 3 m glass, 1 m fence, 0.88 m net]. A cropped view keeps only the
      // net, so no line labelled 10 m spans less than the court.
      const shown = v.pan ? dims.slice(3) : dims;
      const p = p4Front(v, 1.6, { wrist: [0.22, 0.38], ang: 84 });
      const ann = dimV(v, 1.6 - 0.52, 0, 1.78, "1.78 m", "left", [1.6 - 0.17, 1.6 - 0.17], true, 1.32);
      stage.innerHTML = svgOpen(W, H) + defs(v, "demo") + `<g>${back.join("")}</g><g>${p.svg}</g><g>${net.join("")}</g><g>${ann}</g><g>${shown.join("")}</g></svg>`;
    }
    return { build };
  })();

  /* Book a demo: the form confirms on the page and sends nothing (decisions.md) */
  (function () {
    const form = document.getElementById("demo-form");
    const sent = document.getElementById("demo-sent");
    if (!form || !sent) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      form.hidden = true;
      sent.hidden = false;
      demoArt && demoArt.build();   // the column is shorter now; the drawing refits to it
      sent.focus();
    });
  })();

  /* =====================================================================
     Navigation: gains a solid ground after the first screen
     ===================================================================== */
  const nav = document.querySelector(".nav");
  const heroEl = document.querySelector(".hero");
  function navState() {
    const r = heroEl.getBoundingClientRect();
    nav.dataset.solid = r.bottom < 80 ? "true" : "false";
  }

  // phone menu: a disclosure for the section links (shown below 960 px)
  const menuBtn = nav.querySelector(".nav-menu");
  const menuLinks = nav.querySelector(".nav-links");
  function setMenu(open, refocus) {
    nav.dataset.open = open ? "true" : "false";
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Menu");
    if (!open && refocus) menuBtn.focus();
  }
  if (menuBtn && menuLinks) {
    menuBtn.addEventListener("click", () => setMenu(nav.dataset.open !== "true"));
    // any in-page link (the menu's, the bar's "Book a demo", or one elsewhere) closes it,
    // as does a click outside the bar
    document.addEventListener("click", (e) => {
      if (nav.dataset.open !== "true") return;
      if (e.target.closest('a[href^="#"]') || !nav.contains(e.target)) setMenu(false);
    });
    window.addEventListener("hashchange", () => { if (nav.dataset.open === "true") setMenu(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.dataset.open === "true") setMenu(false, true); });
    // focus leaving the bar (Tab past the last link) closes it, so focus never lands behind the panel
    nav.addEventListener("focusout", (e) => {
      if (nav.dataset.open === "true" && e.relatedTarget && !nav.contains(e.relatedTarget)) setMenu(false);
    });
    window.matchMedia("(min-width: 961px)").addEventListener("change", (m) => { if (m.matches) setMenu(false); });
  }

  /* =====================================================================
     Scroll-entry reveals (motion.md). The node's data-reveal moves
     armed -> play -> done; CSS holds the start state under html.motion
     [data-reveal="armed"] and the transitions under [data-reveal="play"].
     The state lives on the trigger node, which survives every rebuild.
     ===================================================================== */
  const $ = (s) => document.querySelector(s);
  // the safety plan: an 800 ms lap (easeIO), then three 300 ms elements (ease)
  function playSafe(node) {
    const t0 = performance.now();
    const q = (s) => node.querySelector(s);
    const frame = (now) => {
      const e = now - t0;
      const mask = q(".lap-mask-path"), ring = q(".ring"), fig = q(".figure"), stop = q(".stop-dim .dim-line");
      if (mask) { mask.style.strokeDasharray = "1"; mask.style.strokeDashoffset = f(1 - easeIO(e / 800)); }
      if (ring) {
        const u = ease((e - 800) / 300), r0 = +ring.dataset.r0, r1 = +ring.dataset.r1;
        ring.setAttribute("r", f(lerp(r0, r1, u))); ring.style.opacity = f(u);
      }
      if (fig) fig.setAttribute("transform", `translate(0 ${f(+fig.dataset.fromY * (1 - ease((e - 1000) / 300)))})`);
      if (stop) { stop.style.strokeDasharray = "1"; stop.style.strokeDashoffset = f(1 - ease((e - 1300) / 300)); }
      if (e < 1600) { requestAnimationFrame(frame); return; }
      // the built end state takes over
      [mask, stop].forEach((n) => n && n.removeAttribute("style"));
      if (ring) { ring.setAttribute("r", ring.dataset.r1); ring.removeAttribute("style"); }
      if (fig) fig.removeAttribute("transform");
      node.dataset.reveal = "done";
    };
    frame(t0);
  }
  // [trigger node, scene length in ms, custom player]
  const REVEALS = [
    [$(".robot-sheet"), 780],
    [$("#plan-fourth"), 670],
    [$("#plan-safe"), 1600, playSafe],
    [$(".booking-row"), 200],
    [$(".steps-strip"), 750],
    [$(".map-pilots"), 600],
  ].filter((r) => r[0]);
  // arm before the first paint, so nothing is shown and then hidden
  if (!still()) REVEALS.forEach(([node]) => { node.dataset.reveal = "armed"; });

  function startReveal([node, dur, player]) {
    if (node.dataset.reveal !== "armed") return;
    node.getBoundingClientRect();     // the armed state is computed before the change
    node.dataset.reveal = "play";
    if (player) player(node);
    else setTimeout(() => { node.dataset.reveal = "done"; }, dur + 50);
  }
  // one observer per reveal at 35% visibility, then disconnect. A trigger taller than
  // the viewport / 0.35 could never reach 35%, so it plays at 35% of the viewport instead.
  function observe(node, play) {
    const h = node.getBoundingClientRect().height;
    const th = Math.min(0.35, (0.35 * window.innerHeight) / Math.max(1, h));
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting && e.intersectionRatio >= th - 1e-3) { io.disconnect(); play(); }
    }), { threshold: th });
    io.observe(node);
  }
  // a reveal the visitor has already scrolled past (landed on an anchor below it) is not armed:
  // it stays at its end state, so scrolling back up never meets a hidden drawing
  const past = (node) => node.getBoundingClientRect().top < 0;

  // ---------- boot ----------
  function buildAll() {
    hero && hero.build(); plans && plans.build(); glass && glass.build(); glass && glass.onScroll();
    [robot, grip, fourth, safe, steps, demoArt].forEach((m) => m && m.build());
  }
  let raf = 0;
  window.addEventListener("resize", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(buildAll); });
  window.addEventListener("scroll", () => { navState(); glass && glass.onScroll(); }, { passive: true });

  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => {
    const pair = $(".plays-pair");
    const plansArmed = plans && plans.arm(pair && past(pair));
    buildAll();
    navState();
    setTimeout(() => hero && hero.play(), still() ? 0 : 350);
    if (plansArmed) observe(pair, () => plans.play());
    REVEALS.forEach((r) => {
      if (r[0].dataset.reveal !== "armed") return;
      if (past(r[0])) { r[0].dataset.reveal = "done"; return; }
      observe(r[0], () => startReveal(r));
    });
  });
})();
