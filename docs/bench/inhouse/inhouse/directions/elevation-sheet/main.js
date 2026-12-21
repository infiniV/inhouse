/* Cuarto Robotics — elevation-sheet: scenes and motion.
   Hero: one 800 ms scene, no loop.  It plays back: 300 ms fan, then 400 ms track.
   Off the glass: the page's one scroll-driven idea, four steps.
   Reduced motion shows every end state at once. */
(function () {
  "use strict";
  const D = window.CuartoDraw;
  const { el, svgOpen, rectM, lineM, circleM, polyM, textPx, dimH, dimV, defs, p4Front, p4Side, p4Plan, machinePlan, racket, sample, partial, ease, easeIO, clamp01, lerp, f } = D;
  const RM = window.matchMedia("(prefers-reduced-motion: reduce)");
  const reduced = () => RM.matches;
  // ?still: the scroll-pinned section is shown as its end-state still (for full-page captures)
  const STILL = /[?&]still\b/.test(location.search);
  if (STILL) document.documentElement.classList.add("is-still");
  const glassStill = () => reduced() || STILL;

  function sizeOf(node) { const r = node.getBoundingClientRect(); return [Math.max(1, r.width), Math.max(1, r.height)]; }
  function gutterPx() { const h = document.querySelector(".hero"); return h ? parseFloat(getComputedStyle(h).paddingLeft) || 32 : 32; }

  /* =====================================================================
     First screen: end elevation from behind the far glass
     ===================================================================== */
  const hero = (function () {
    const stage = document.getElementById("hero-stage");
    if (!stage) return null;
    const box = { x0: -6.1, x1: 5.6, y0: -0.24, y1: 4.62 };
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
      const b = W < 640 ? { x0: -6.1, x1: 5.6, y0: -0.24, y1: 2.8 } : box;
      v = D.fitView(W, H, b, { focus: 2.0, vAlign: 1, panRatio: 0.7, maxPanScale: 110 });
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

      // net: 0.92 m at the posts, 0.88 m at the centre
      net.push(polyM(v, [[-5, 0], [-5, 0.92], [0, 0.88], [5, 0.92], [5, 0]], "net-mesh", true));
      net.push(polyM(v, [[-5, 0.92], [0, 0.88], [5, 0.92], [5, 0.87], [0, 0.83], [-5, 0.87]], "f-hi ol-thin", true));
      [-5, 5].forEach((x) => net.push(rectM(v, x - 0.05, 0, 0.1, 0.95, "f-dark")));

      // dimensions that carry the numbers
      dims.push(dimH(v, -5, 5, 4.38, "10 m", [4.08, 4.08]));
      dims.push(dimV(v, -5.55, 0, 3, "3 m", "left", [-5.04, -5.04]));
      dims.push(dimV(v, -5.55, 3, 4, "1 m", "left", [-5.04, -5.04]));
      dims.push(dimV(v, -0.0, 0, 0.88, "0.88 m", "left"));

      stage.innerHTML = svgOpen(W, H) + defs(v) +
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

    function play() {
      if (started) return; started = true;
      if (reduced()) { render(0.6); return; }      // P4 already at the ball
      const t0 = performance.now(), dur = 800;
      render(0);
      const tick = (now) => {
        const k = Math.min(1, (now - t0) / dur);
        render(k);
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    t = reduced() ? 0.6 : 0;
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
      if (reduced()) { fan = 1; trk = 1; render(); return; }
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
    function arm() { if (!reduced()) { fan = 0; trk = 0; } }
    return { build, play, arm };
  })();

  /* =====================================================================
     Off the glass: side elevation, scroll moves one point in four steps
     ===================================================================== */
  const glass = (function () {
    const section = document.querySelector(".glass");
    const stage = document.getElementById("glass-stage");
    const caps = Array.from(document.querySelectorAll(".gcap"));
    if (!section || !stage) return null;
    const box = { x0: -3.6, x1: 11.6, y0: -1.0, y1: 4.45 };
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
      // slab, turf, floor line
      o.push(rectM(v, box.x0 - 2, -0.16, (box.x1 - box.x0) + 4, 0.16, "f-glass"));
      o.push(rectM(v, box.x0 - 2, -0.03, 10 - box.x0 + 2, 0.03, "f-court"));
      o.push(lineM(v, -v.ox / v.s, 0, (v.W - v.ox) / v.s, 0, "ol"));
      // service line mark at 6.95 m
      o.push(rectM(v, 6.95 - 0.025, -0.03, 0.05, 0.03, "f-hi"));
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
      o.push(dimV(v, -0.42, 0, 0.88, "0.88 m", "left", [-0.07, -0.07]));
      o.push(dimH(v, 0, 6.95, -0.42, "6.95 m", [-0.18, -0.18]));
      o.push(dimV(v, 10.55, 0, 3, "3 m", "right", [10.12, 10.12]));
      o.push(dimV(v, 10.55, 3, 4, "1 m", "right", [10.12, 10.12]));
      return o.join("");
    }

    function build() {
      const [W, H] = sizeOf(stage);
      const focus = focusAt(p);
      v = D.fitView(W, H, box, { focus, vAlign: 0.55, panRatio: glassStill() ? 0 : 0.75, maxPanScale: 52 });
      stage.innerHTML = svgOpen(W, H) + defs(v) + `<g class="st">${staticLayer(v)}</g><g class="dy"></g></svg>`;
      nodes.dy = stage.querySelector(".dy");
      placeCaptions();
      render();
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
      const narrow = v.pan || window.innerWidth <= 720;
      caps.forEach((c, i) => {
        if (narrow) { c.style.left = ""; c.style.top = ""; return; }
        const a = ANCH[i];
        const w = c.offsetWidth;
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
        if (Math.abs(ox - v.ox) > 0.5) { const keepP = p; v = D.fitView(v.W, v.H, box, { focus: f0, vAlign: 0.55, panRatio: 0.75, maxPanScale: 52 }); stage.querySelector(".st").innerHTML = staticLayer(v); p = keepP; }
      }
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

      caps.forEach((c, i) => {
        c.classList.toggle("is-on", glassStill() || i <= step);
        c.classList.toggle("is-current", !glassStill() && i === step);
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
     Navigation: gains a solid ground after the first screen
     ===================================================================== */
  const nav = document.querySelector(".nav");
  const heroEl = document.querySelector(".hero");
  function navState() {
    const r = heroEl.getBoundingClientRect();
    nav.dataset.solid = r.bottom < 80 ? "true" : "false";
  }

  // ---------- boot ----------
  function buildAll() { hero && hero.build(); plans && plans.build(); glass && glass.build(); glass && glass.onScroll(); }
  let raf = 0;
  window.addEventListener("resize", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(buildAll); });
  window.addEventListener("scroll", () => { navState(); glass && glass.onScroll(); }, { passive: true });

  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => {
    plans && plans.arm();
    buildAll();
    navState();
    setTimeout(() => hero && hero.play(), reduced() ? 0 : 350);
    if (plans) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { plans.play(); io.disconnect(); } }), { threshold: 0.35 });
      io.observe(document.querySelector(".plays-pair"));
    }
  });
})();
