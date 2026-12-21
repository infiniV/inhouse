(() => {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const COLORS = {
    cobalt: "#1b3a8c", ink: "#142b6b", tile: "#f2f5f8", pale: "#c9d5ef",
    wash: "#8fa6dc", yellow: "#f2b519", yellowDeep: "#c98a00", manganese: "#4a2638",
  };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const portraitQuery = window.matchMedia("(max-width: 560px)");

  /* ---------------- Court: drawn in metres, mapped to either orientation ---------------- */
  const court = document.getElementById("court");
  const readout = document.getElementById("readout");
  const S = 52;   // px per metre

  const PLAYERS = {
    carla: { x: 3.0, y: 3.2, name: "Carla" },
    jaume: { x: 6.4, y: 7.0, name: "Jaume" },
    pau: { x: 12.6, y: 7.4, name: "Pau" },
  };
  const CUARTO_HOME = { x: 16.6, y: 3.2 };

  // Each segment flies from the previous point to this one: dur in s, h0/h1 heights in m, apex extra height in m.
  const SCENARIOS = {
    back: {
      hitter: "carla",
      readout: "Ball off the back glass. Read in 140 ms; Cuarto moves 2.1 m and plays a bandeja crosscourt.",
      stand: { x: 17.4, y: 5.1 },
      points: [
        { x: 3.0, y: 3.2, kind: "hit" },
        { x: 18.3, y: 4.1, kind: "floor", dur: 1.5, h0: 1.0, h1: 0, apex: 4.2 },
        { x: 20.0, y: 4.7, kind: "glass", dur: 0.36, h0: 0, h1: 1.8, apex: 0.6 },
        { x: 18.0, y: 5.3, kind: "contact", dur: 0.44, h0: 1.8, h1: 1.0, apex: 0.4 },
        { x: 5.4, y: 8.2, kind: "end", dur: 1.25, h0: 1.0, h1: 0, apex: 1.7 },
      ],
    },
    side: {
      hitter: "jaume",
      readout: "Ball off the side glass. Read in 160 ms; Cuarto crosses 5.2 m and drives it down the line.",
      stand: { x: 17.7, y: 8.3 },
      points: [
        { x: 6.4, y: 7.0, kind: "hit" },
        { x: 16.4, y: 8.7, kind: "floor", dur: 1.25, h0: 1.0, h1: 0, apex: 2.4 },
        { x: 17.3, y: 10.0, kind: "glass", dur: 0.3, h0: 0, h1: 1.6, apex: 0.5 },
        { x: 18.2, y: 8.6, kind: "contact", dur: 0.42, h0: 1.6, h1: 1.0, apex: 0.3 },
        { x: 4.2, y: 8.9, kind: "end", dur: 1.1, h0: 1.0, h1: 0, apex: 1.1 },
      ],
    },
    double: {
      hitter: "carla",
      readout: "Back glass, then side glass. Read in 210 ms; Cuarto moves 5.3 m and lobs it crosscourt.",
      stand: { x: 17.4, y: 8.4 },
      points: [
        { x: 3.0, y: 3.2, kind: "hit" },
        { x: 18.4, y: 8.0, kind: "floor", dur: 1.5, h0: 1.0, h1: 0, apex: 3.6 },
        { x: 20.0, y: 9.0, kind: "glass", dur: 0.3, h0: 0, h1: 1.6, apex: 0.5 },
        { x: 19.1, y: 10.0, kind: "glass", dur: 0.2, h0: 1.6, h1: 1.4, apex: 0.1 },
        { x: 17.9, y: 8.9, kind: "contact", dur: 0.4, h0: 1.4, h1: 1.0, apex: 0.2 },
        { x: 4.6, y: 2.3, kind: "end", dur: 1.6, h0: 1.0, h1: 0, apex: 4.0 },
      ],
    },
  };

  let portrait = portraitQuery.matches;
  let scenarioKey = "back";
  let raf = 0;
  let layers = null;

  const MARGIN = () => (portrait ? 60 : 40); // margin around the court, in px of the viewBox
  const W = () => (portrait ? 10 : 20) * S + 2 * MARGIN();
  const H = () => (portrait ? 20 : 10) * S + 2 * MARGIN();
  const P = (x, y) => { const M = MARGIN(); return portrait ? [M + y * S, M + (20 - x) * S] : [M + x * S, M + y * S]; };
  const fs = () => (portrait ? 23 : 15);

  function el(name, attrs = {}, parent) {
    const n = document.createElementNS(NS, name);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function rectM(x0, y0, x1, y1, attrs, parent) {
    const [ax, ay] = P(x0, y0), [bx, by] = P(x1, y1);
    return el("rect", { x: Math.min(ax, bx), y: Math.min(ay, by), width: Math.abs(bx - ax), height: Math.abs(by - ay), ...attrs }, parent);
  }
  function lineM(x0, y0, x1, y1, attrs, parent) {
    const [ax, ay] = P(x0, y0), [bx, by] = P(x1, y1);
    return el("line", { x1: ax, y1: ay, x2: bx, y2: by, ...attrs }, parent);
  }
  function label(text, x, y, attrs, parent) {
    const [px, py] = P(x, y);
    const t = el("text", {
      x: px, y: py, "font-size": fs(), "font-weight": 700, fill: COLORS.tile,
      stroke: COLORS.ink, "stroke-width": portrait ? 5 : 4, "paint-order": "stroke", "stroke-linejoin": "round", ...attrs,
    }, parent);
    t.textContent = text;
    return t;
  }

  function drawCourt() {
    court.setAttribute("viewBox", `0 0 ${W()} ${H()}`);
    while (court.lastChild && court.lastChild.nodeName !== "desc") court.removeChild(court.lastChild);

    // club floor around the court, in tiles
    const floor = el("g", {}, court);
    el("rect", { x: 0, y: 0, width: W(), height: H(), fill: COLORS.ink }, floor);
    const tile = portrait ? 47 : 49;
    for (let gx = tile; gx < W(); gx += tile) el("line", { x1: gx, y1: 0, x2: gx, y2: H(), stroke: "#ffffff", "stroke-opacity": 0.06, "stroke-width": 1 }, floor);
    for (let gy = tile; gy < H(); gy += tile) el("line", { x1: 0, y1: gy, x2: W(), y2: gy, stroke: "#ffffff", "stroke-opacity": 0.06, "stroke-width": 1 }, floor);

    // the turf, painted
    const paint = el("g", { filter: "url(#brush)" }, court);
    rectM(0, 0, 20, 10, { fill: COLORS.cobalt, filter: "url(#glaze)" }, paint);
    for (let i = 0; i < 10; i += 2) rectM(i * 2, 0, i * 2 + 2, 10, { fill: "#2448a3", "fill-opacity": 0.55 }, paint);

    // lines
    const lw = 3.4;
    const lines = el("g", { stroke: COLORS.tile, "stroke-width": lw, "stroke-linecap": "square" }, paint);
    lineM(3.05, 0, 3.05, 10, {}, lines);
    lineM(16.95, 0, 16.95, 10, {}, lines);
    lineM(3.05, 5, 16.95, 5, {}, lines);

    // glass and mesh
    const g = 0.36;
    const walls = el("g", { stroke: COLORS.tile, "stroke-width": 1.6 }, paint);
    rectM(-g, -g, 0, 10 + g, { fill: "url(#hatch)" }, walls);
    rectM(20, -g, 20 + g, 10 + g, { fill: "url(#hatch)" }, walls);
    [[0, 4], [16, 20]].forEach(([a, b]) => {
      rectM(a, -g, b, 0, { fill: "url(#hatch)" }, walls);
      rectM(a, 10, b, 10 + g, { fill: "url(#hatch)" }, walls);
    });
    const mesh = el("g", { stroke: COLORS.wash, "stroke-width": 3, "stroke-dasharray": "1 7", "stroke-linecap": "round" }, paint);
    lineM(4, -g / 2, 16, -g / 2, {}, mesh);
    lineM(4, 10 + g / 2, 16, 10 + g / 2, {}, mesh);

    // net
    lineM(10, -0.5, 10, 10.5, { stroke: COLORS.tile, "stroke-width": 6, "stroke-dasharray": "2 5" }, paint);
    [[-0.5], [10.5]].forEach(([y]) => { const [px, py] = P(10, y); el("circle", { cx: px, cy: py, r: 6, fill: COLORS.yellow, stroke: COLORS.ink, "stroke-width": 2 }, paint); });

    // wall labels on the club floor
    const lab = el("g", {}, court);
    const small = { "font-size": portrait ? 19 : 15, "font-weight": 600, fill: COLORS.pale, stroke: "none" };
    if (portrait) {
      label("back glass", 20.7, 5, { ...small, "text-anchor": "middle", dy: "0.35em" }, lab);
    } else {
      label("back glass", 20.5, 5, { ...small, "text-anchor": "middle", dy: "0.35em", transform: rotAt(20.5, 5, 90) }, lab);
      label("side glass", 2, -0.42, { ...small, "text-anchor": "middle" }, lab);
      label("mesh", 7, -0.42, { ...small, "text-anchor": "middle" }, lab);
    }

    // dynamic layers
    layers = {
      trail: el("path", { fill: "none", stroke: COLORS.yellow, "stroke-width": portrait ? 4 : 3, "stroke-dasharray": portrait ? "2 9" : "1.5 7", "stroke-linecap": "round" }, court),
      marks: el("g", {}, court),
      people: el("g", {}, court),
      bot: el("g", {}, court),
      ball: el("g", {}, court),
    };
    Object.values(PLAYERS).forEach((p) => drawPerson(p, layers.people));
    drawBot(layers.bot);
    el("ellipse", { class: "ball-shadow", rx: 7, ry: 5, fill: "#000", "fill-opacity": 0.35 }, layers.ball);
    el("circle", { class: "ball", r: portrait ? 9 : 7.5, fill: COLORS.yellow, stroke: COLORS.ink, "stroke-width": 2 }, layers.ball);
    layers.ball.style.opacity = 0;
  }

  function rotAt(x, y, deg) { const [px, py] = P(x, y); return `rotate(${deg} ${px} ${py})`; }

  function drawPerson(p, parent) {
    const [px, py] = P(p.x, p.y);
    const g = el("g", { transform: `translate(${px} ${py})` }, parent);
    // shoulders run across the court (perpendicular to the net)
    const along = portrait ? { rx: 0.36 * S, ry: 0.17 * S } : { rx: 0.17 * S, ry: 0.36 * S };
    el("ellipse", { cx: 0, cy: 0, ...along, fill: COLORS.tile, stroke: COLORS.ink, "stroke-width": 2 }, g);
    el("circle", { cx: 0, cy: 0, r: 0.13 * S, fill: COLORS.manganese }, g);
    const rk = portrait ? [0.42 * S, -0.22 * S] : [0.22 * S, 0.42 * S];
    el("ellipse", { cx: rk[0], cy: rk[1], rx: 0.13 * S, ry: 0.18 * S, fill: "none", stroke: COLORS.tile, "stroke-width": 2.5 }, g);
    const t = el("text", {
      x: 0, y: (portrait ? 0.62 : 0.72) * S + fs() * 0.4, "text-anchor": "middle", "font-size": fs(), "font-weight": 700,
      fill: COLORS.tile, stroke: COLORS.ink, "stroke-width": portrait ? 5 : 4, "paint-order": "stroke",
    }, g);
    if (portrait) t.setAttribute("y", 0.7 * S + fs() * 0.4);
    t.textContent = p.name;
  }

  function drawBot(g) {
    const w = 0.84 * S, d = 0.62 * S;
    const bw = portrait ? d : w, bh = portrait ? w : d;
    const body = el("g", { class: "bot-body" }, g);
    el("rect", { x: -bw / 2, y: -bh / 2, width: bw, height: bh, rx: 9, fill: COLORS.tile, stroke: COLORS.yellow, "stroke-width": 5 }, body);
    el("rect", { x: -bw / 2, y: -bh / 2, width: bw, height: bh, rx: 9, fill: "none", stroke: COLORS.ink, "stroke-width": 1.5 }, body);
    // in metres: masts on the net side, arm reaching back toward its own glass
    const toPx = (dx, dy) => (portrait ? [dy * S, -dx * S] : [dx * S, dy * S]);
    [[-0.22, -0.16], [-0.22, 0.16]].forEach(([dx, dy]) => { const [mx, my] = toPx(dx, dy); el("circle", { cx: mx, cy: my, r: 5, fill: COLORS.ink }, body); });
    const [ax, ay] = toPx(0.55, 0.12), [rx, ry] = toPx(0.78, 0.17);
    el("line", { x1: 0, y1: 0, x2: ax, y2: ay, stroke: COLORS.ink, "stroke-width": 5, "stroke-linecap": "round" }, body);
    el("ellipse", { cx: rx, cy: ry, rx: portrait ? 0.2 * S : 0.14 * S, ry: portrait ? 0.14 * S : 0.2 * S, fill: COLORS.tile, stroke: COLORS.ink, "stroke-width": 2.5 }, body);
    const t = el("text", {
      x: 0, y: (portrait ? -0.95 : -0.6) * S, "text-anchor": "middle", "font-size": fs() + 1, "font-weight": 800,
      fill: COLORS.yellow, stroke: COLORS.ink, "stroke-width": portrait ? 5 : 4, "paint-order": "stroke",
    }, body);
    if (portrait) { t.setAttribute("x", 0.95 * S); t.setAttribute("y", fs() * 0.35); t.setAttribute("text-anchor", "start"); }
    t.textContent = "Cuarto";
  }

  function placeBot(pt) {
    const [px, py] = P(pt.x, pt.y);
    layers.bot.setAttribute("transform", `translate(${px.toFixed(1)} ${py.toFixed(1)})`);
  }

  function addMark(pt, kind) {
    const [px, py] = P(pt.x, pt.y);
    const g = el("g", { transform: `translate(${px} ${py})`, class: "mark" }, layers.marks);
    const r = portrait ? 13 : 11;
    let text = "";
    if (kind === "floor") { el("circle", { r, fill: "none", stroke: COLORS.tile, "stroke-width": 3 }, g); text = "floor"; }
    if (kind === "glass") {
      el("path", { d: `M${-r} 0H${r}M0 ${-r}V${r}M${-r * 0.7} ${-r * 0.7}L${r * 0.7} ${r * 0.7}M${-r * 0.7} ${r * 0.7}L${r * 0.7} ${-r * 0.7}`, stroke: COLORS.yellow, "stroke-width": 3.2, "stroke-linecap": "round" }, g);
      text = "glass";
    }
    if (kind === "contact") { el("circle", { r: r + 2, fill: "none", stroke: COLORS.yellow, "stroke-width": 4 }, g); }
    if (text) {
      // put the label on the side away from the nearest wall so it never sits in the glass
      const toLeft = !portrait ? pt.x > 18.5 : pt.y > 8.5;
      const above = !portrait && pt.y > 8.5;
      const t = el("text", {
        x: toLeft ? -r - 6 : r + 6, y: above ? -r - 4 : r + fs(), "text-anchor": toLeft ? "end" : "start",
        "font-size": fs() - 1, "font-weight": 700, fill: COLORS.tile, stroke: COLORS.ink, "stroke-width": 4, "paint-order": "stroke",
      }, g);
      t.textContent = text;
    }
    if (!reduceMotion.matches && g.animate) {
      g.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: "cubic-bezier(.16,1,.3,1)" });
    }
  }

  // Precompute the rally as a timeline
  function timeline(sc) {
    const segs = [];
    let t = 0;
    for (let i = 1; i < sc.points.length; i++) {
      const a = sc.points[i - 1], b = sc.points[i];
      segs.push({ a, b, t0: t, t1: t + b.dur });
      t += b.dur;
    }
    const contactSeg = segs.find((s) => s.b.kind === "contact");
    return { segs, total: t, contactAt: contactSeg.t1 };
  }
  const easeInOut = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
  const lerp = (a, b, u) => a + (b - a) * u;

  function stateAt(sc, tl, t) {
    // ball
    let seg = tl.segs[tl.segs.length - 1], u = 1;
    for (const s of tl.segs) { if (t <= s.t1) { seg = s; u = Math.max(0, (t - s.t0) / (s.t1 - s.t0)); break; } }
    const x = lerp(seg.a.x, seg.b.x, u), y = lerp(seg.a.y, seg.b.y, u);
    const h = lerp(seg.b.h0, seg.b.h1, u) + 4 * seg.b.apex * u * (1 - u);
    // Cuarto: reads at 0.15 s, arrives 0.12 s before contact, then drifts back toward home
    const read = 0.15, arrive = tl.contactAt - 0.12;
    let bot;
    if (t < read) bot = CUARTO_HOME;
    else if (t < arrive) { const v = easeInOut((t - read) / (arrive - read)); bot = { x: lerp(CUARTO_HOME.x, sc.stand.x, v), y: lerp(CUARTO_HOME.y, sc.stand.y, v) }; }
    else if (t < tl.contactAt + 0.2) bot = sc.stand;
    else { const v = easeInOut(Math.min(1, (t - tl.contactAt - 0.2) / 1.4)); bot = { x: lerp(sc.stand.x, (sc.stand.x + CUARTO_HOME.x) / 2, v), y: lerp(sc.stand.y, (sc.stand.y + CUARTO_HOME.y) / 2, v) }; }
    return { x, y, h, bot };
  }

  function renderBall(s) {
    const [gx, gy] = P(s.x, s.y);
    const lift = s.h * S * 0.32; // height drawn as an offset from the shadow, light from the upper left
    const shadow = layers.ball.querySelector(".ball-shadow");
    const ball = layers.ball.querySelector(".ball");
    shadow.setAttribute("cx", gx); shadow.setAttribute("cy", gy);
    ball.setAttribute("cx", gx - lift * 0.55); ball.setAttribute("cy", gy - lift);
    const sc = 1 + Math.min(0.5, s.h * 0.08);
    ball.setAttribute("r", (portrait ? 9 : 7.5) * sc);
  }

  function trailD(pts) {
    return pts.map((p, i) => { const [px, py] = P(p.x, p.y); return (i ? "L" : "M") + px.toFixed(1) + " " + py.toFixed(1); }).join("");
  }

  function finalState(key) {
    cancelAnimationFrame(raf);
    const sc = SCENARIOS[key], tl = timeline(sc);
    layers.marks.replaceChildren();
    const pts = [];
    for (let t = 0; t <= tl.total; t += 0.02) { const s = stateAt(sc, tl, t); pts.push({ x: s.x, y: s.y }); }
    layers.trail.setAttribute("d", trailD(pts));
    sc.points.slice(1).forEach((p) => p.kind !== "end" && addMark(p, p.kind));
    const end = stateAt(sc, tl, tl.total);
    placeBot(end.bot); renderBall(end);
    layers.ball.style.opacity = 1;
    readout.textContent = sc.readout;
  }

  function play(key) {
    cancelAnimationFrame(raf);
    scenarioKey = key;
    if (reduceMotion.matches) { finalState(key); return; }
    const sc = SCENARIOS[key], tl = timeline(sc);
    layers.marks.replaceChildren();
    layers.trail.setAttribute("d", "");
    placeBot(CUARTO_HOME);
    layers.ball.style.opacity = 1;
    readout.textContent = "Watching the ball…";
    const pts = [];
    const shown = new Set();
    const speed = 0.8; // a little slower than real time so the eye can follow it
    let start = 0;
    const step = (now) => {
      if (!start) start = now;
      const t = Math.min(tl.total, ((now - start) / 1000) * speed);
      const s = stateAt(sc, tl, t);
      pts.push({ x: s.x, y: s.y });
      layers.trail.setAttribute("d", trailD(pts));
      tl.segs.forEach((sg, i) => { if (t >= sg.t1 && !shown.has(i) && sg.b.kind !== "end") { shown.add(i); addMark(sg.b, sg.b.kind); } });
      placeBot(s.bot); renderBall(s);
      if (t >= tl.contactAt && readout.textContent !== sc.readout) readout.textContent = sc.readout;
      if (t < tl.total) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }

  if (court) {
    drawCourt();
    finalState("back");
    layers.ball.style.opacity = 0;
    layers.trail.setAttribute("d", "");
    layers.marks.replaceChildren();
    placeBot(CUARTO_HOME);

    const buttons = document.querySelectorAll(".seg-btn");
    buttons.forEach((b) => b.addEventListener("click", () => {
      buttons.forEach((o) => o.setAttribute("aria-pressed", String(o === b)));
      play(b.dataset.scenario);
    }));
    document.getElementById("replay").addEventListener("click", () => play(scenarioKey));

    let started = false;
    const kick = () => { if (started) return; started = true; play("back"); };
    const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    ready.then(() => {
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          if (entries.some((e) => e.isIntersecting)) { io.disconnect(); setTimeout(kick, 350); }
        }, { threshold: 0.35 });
        io.observe(court);
      } else kick();
    });

    portraitQuery.addEventListener("change", (e) => { portrait = e.matches; drawCourt(); finalState(scenarioKey); started = true; });
  }

  /* ---------------- Level scale ---------------- */
  const level = document.getElementById("level");
  if (level) {
    const out = document.getElementById("level-out");
    const text = document.getElementById("level-text");
    const tool = level.closest(".level-tool");
    const rows = document.querySelectorAll(".shot-table tbody tr");
    const froms = [1.0, 1.5, 2.5, 3.0, 3.5, 4.5, null];
    const say = (v) => {
      if (v <= 2.0) return "Slow, centred balls and soft returns. It plays to your forehand and lets the glass do the work, so you learn to wait for it.";
      if (v <= 3.5) return "Steady rallies, lobs you can reach, your first bandejas. It starts using the side glass to move you.";
      if (v <= 5.0) return "Pace up to 80 km/h, chiquitas at your feet, víboras into the corner. It will make you defend from your own back glass.";
      if (v === 5.5) return "Its ceiling: full pace, every wall, very few free points. Above this it stops pretending.";
      return "Above Cuarto. At this level you need four humans, and we won't tell you otherwise.";
    };
    const update = () => {
      const v = parseFloat(level.value);
      out.textContent = v.toFixed(1);
      level.setAttribute("aria-valuetext", `Level ${v.toFixed(1)}`);
      text.textContent = say(v);
      tool.dataset.over = String(v > 5.5);
      rows.forEach((r, i) => {
        const f = froms[i];
        r.classList.toggle("is-on", f !== null && f <= v && v <= 5.5);
        r.classList.toggle("is-off", f !== null && (f > v || v > 5.5));
      });
    };
    level.addEventListener("input", update);
    update();
  }

  /* ---------------- Demo form ---------------- */
  const form = document.getElementById("demo-form");
  if (form) {
    const done = document.getElementById("form-done");
    const doneText = document.getElementById("done-text");
    const checks = {
      club: (v) => (v.trim() ? "" : "Add your club's name so we know who to call."),
      city: (v) => (v.trim() ? "" : "Add the city or town the club is in."),
      courts: (v) => (v ? "" : "Pick how many courts you have."),
      email: (v) => (!v.trim() ? "Add an email we can reach you on." : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "That email looks incomplete. Check it has a name, an @ and a domain."),
    };
    const validate = (name) => {
      const input = form.elements[name];
      const msg = checks[name](input.value);
      const err = document.getElementById("e-" + name);
      err.textContent = msg;
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      if (msg) input.setAttribute("aria-describedby", "e-" + name); else input.removeAttribute("aria-describedby");
      return !msg;
    };
    Object.keys(checks).forEach((n) => {
      const input = form.elements[n];
      input.addEventListener("blur", () => { if (input.value) validate(n); });
      input.addEventListener("input", () => { if (input.getAttribute("aria-invalid") === "true") validate(n); });
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const bad = Object.keys(checks).filter((n) => !validate(n));
      if (bad.length) { form.elements[bad[0]].focus(); return; }
      const btn = form.querySelector("button[type=submit]");
      btn.setAttribute("aria-busy", "true");
      btn.querySelector(".btn-text").textContent = "Booking…";
      setTimeout(() => {
        const club = form.elements.club.value.trim();
        doneText.textContent = `Inés or Joan will call ${club} within two working days to pick an afternoon for the visit.`;
        form.hidden = true;
        done.hidden = false;
        done.focus();
      }, 650);
    });
  }

  /* Close button: scroll to the form and put the cursor in the first field */
  document.querySelectorAll("[data-focus]").forEach((a) => a.addEventListener("click", (e) => {
    const target = document.getElementById(a.dataset.focus);
    if (!target || target.offsetParent === null) return;
    e.preventDefault();
    document.getElementById("demo").scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
    setTimeout(() => target.focus({ preventScroll: true }), reduceMotion.matches ? 0 : 600);
  }));
})();
