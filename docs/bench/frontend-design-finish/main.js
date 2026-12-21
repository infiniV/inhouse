(() => {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------------- Rally on the hero court ----------------
     Court units are centimetres: x runs 0..2000 along the court,
     y runs 0..1000 across it, z is ball height. */
  const svg = document.getElementById("court");
  if (svg) {
    const staticG = svg.querySelector(".court-static");
    const marksG = svg.querySelector(".marks");
    const playersG = svg.querySelector(".players");
    const trail = svg.querySelector(".trail");
    const ball = svg.querySelector(".ball");
    const shadow = svg.querySelector(".ball-shadow");
    const label = document.querySelector(".shot-label");
    const toggle = document.querySelector(".rally-toggle");
    const portraitMQ = matchMedia("(max-width: 700px)");
    let portrait = false;

    const map = (x, y) => (portrait ? [1000 - y, x] : [x, y]);
    const setOrientation = () => {
      portrait = portraitMQ.matches;
      svg.setAttribute("viewBox", portrait ? "-44 -44 1088 2088" : "-44 -44 2088 1088");
      if (portrait) staticG.setAttribute("transform", "translate(1000,0) rotate(90)");
      else staticG.removeAttribute("transform");
    };

    // One scripted point. arc = extra height (cm) at the middle of the segment that starts here.
    const rally = [
      { t: 0.0,  x: 250,  y: 770, z: 90,  kind: "hit", by: "cuarto", arc: 70,  say: "Cuarto serves underhand, across the court." },
      { t: 0.95, x: 1520, y: 300, z: 0,   kind: "bounce", arc: 80 },
      { t: 1.55, x: 1830, y: 235, z: 80,  kind: "hit", by: "iker", arc: 45,  say: "Iker returns it low and across." },
      { t: 2.5,  x: 640,  y: 700, z: 0,   kind: "bounce", arc: 70 },
      { t: 3.1,  x: 0,    y: 830, z: 120, kind: "wall", arc: 25,  say: "Cuarto lets it go to the back glass." },
      { t: 3.6,  x: 190,  y: 800, z: 75,  kind: "hit", by: "cuarto", arc: 420, say: "It plays the ball off the glass and lobs." },
      { t: 5.1,  x: 1680, y: 620, z: 0,   kind: "bounce", arc: 80 },
      { t: 5.7,  x: 1800, y: 660, z: 90,  kind: "hit", by: "sol", arc: 30,  say: "Sol drives it down the middle." },
      { t: 6.35, x: 730,  y: 420, z: 110, kind: "hit", by: "marta", arc: 30, say: "Marta volleys at the net." },
      { t: 7.0,  x: 1330, y: 800, z: 0,   kind: "bounce", arc: 70 },
      { t: 7.45, x: 1440, y: 790, z: 80,  kind: "hit", by: "sol", arc: 380, say: "Sol lobs to get back in the point." },
      { t: 8.75, x: 460,  y: 690, z: 240, kind: "hit", by: "cuarto", arc: 40, say: "Cuarto plays a bandeja, flat and deep." },
      { t: 9.45, x: 1610, y: 480, z: 0,   kind: "bounce", arc: 60 },
      { t: 10.0, x: 2000, y: 440, z: 80,  kind: "wall", arc: 30 },
      { t: 10.6, x: 1790, y: 410, z: 0,   kind: "bounce", arc: 18 },
      { t: 11.1, x: 1690, y: 395, z: 0,   kind: "bounce", arc: 6, say: "Point to Marta and Cuarto." },
      { t: 11.6, x: 1630, y: 385, z: 0,   kind: "rest", arc: 0 },
    ];
    const LOOP = 14.2;

    const players = [
      { id: "marta",  initial: "M", robot: false, home: [720, 380] },
      { id: "cuarto", initial: "C", robot: true,  home: [300, 720], start: [215, 790] },
      { id: "iker",   initial: "I", robot: false, home: [1720, 270] },
      { id: "sol",    initial: "S", robot: false, home: [1660, 720] },
    ];
    // Extra movement so the losing pair chases the last ball.
    const chase = { iker: [[10.2, 1760, 360], [11.0, 1720, 330]], sol: [[10.0, 1560, 600], [11.0, 1600, 560]] };

    // Build keyframes [t, x, y] for each player from the hits they make.
    players.forEach((p) => {
      const kf = [[0, ...(p.start || p.home)]];
      rally.filter((e) => e.by === p.id).forEach((e, i, hits) => {
        const side = e.x < 1000 ? -1 : 1; // stand a little behind the ball, toward own glass
        const pos = [e.x + side * 40, e.y + (e.y > 500 ? 30 : -30)];
        const last = kf[kf.length - 1];
        if (e.t - 1.0 > last[0] + 0.15 && i > 0) kf.push([e.t - 1.0, ...p.home]);
        kf.push([e.t, ...pos]);
        const next = hits[i + 1];
        if (!next || next.t - e.t > 1.8) kf.push([e.t + 1.1, ...p.home]);
      });
      (chase[p.id] || []).forEach((c) => kf.push(c));
      kf.sort((a, b) => a[0] - b[0]);
      kf.push([LOOP - 0.6, ...(p.start || p.home)]);
      p.kf = kf;

      const g = document.createElementNS(NS, "g");
      const shape = document.createElementNS(NS, p.robot ? "rect" : "circle");
      if (p.robot) {
        Object.entries({ x: -36, y: -36, width: 72, height: 72, rx: 16, fill: "#CFE5DC", stroke: "#0F2142", "stroke-width": 6 })
          .forEach(([k, v]) => shape.setAttribute(k, v));
      } else {
        Object.entries({ r: 38, fill: "#0F2142", stroke: "#F6F8FB", "stroke-width": 6 })
          .forEach(([k, v]) => shape.setAttribute(k, v));
      }
      const text = document.createElementNS(NS, "text");
      Object.entries({ "text-anchor": "middle", dy: "0.36em", "font-size": 38, "font-weight": 750, fill: p.robot ? "#0F2142" : "#F6F8FB" })
        .forEach(([k, v]) => text.setAttribute(k, v));
      text.style.fontStretch = "110%";
      text.textContent = p.initial;
      g.append(shape, text);
      playersG.append(g);
      p.el = g;
    });

    const ease = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);

    const playerAt = (p, t) => {
      const kf = p.kf;
      if (t <= kf[0][0]) return kf[0].slice(1);
      for (let i = 0; i < kf.length - 1; i++) {
        const a = kf[i], b = kf[i + 1];
        if (t >= a[0] && t <= b[0]) {
          const u = ease((t - a[0]) / Math.max(b[0] - a[0], 0.001));
          return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
        }
      }
      return kf[kf.length - 1].slice(1);
    };

    const ballAt = (t) => {
      const last = rally[rally.length - 1];
      if (t >= last.t) return { x: last.x, y: last.y, z: 0 };
      let i = 0;
      while (i < rally.length - 2 && t >= rally[i + 1].t) i++;
      const a = rally[i], b = rally[i + 1];
      const u = (t - a.t) / (b.t - a.t);
      return {
        x: a.x + (b.x - a.x) * u,
        y: a.y + (b.y - a.y) * u,
        z: a.z + (b.z - a.z) * u + a.arc * 4 * u * (1 - u),
      };
    };

    const screen = (x, y, z = 0) => {
      const [sx, sy] = map(x, y);
      return [sx, sy - z * 0.32];
    };

    let samples = [];
    let marks = [];
    let lastSay = "";
    let nextEvent = 0;

    const addMark = (e, t) => {
      const c = document.createElementNS(NS, "circle");
      const [sx, sy] = screen(e.x, e.y);
      Object.entries({ cx: sx, cy: sy, r: 16, fill: "none", stroke: "#F6F8FB", "stroke-width": 4 })
        .forEach(([k, v]) => c.setAttribute(k, v));
      marksG.append(c);
      marks.push({ el: c, t, e });
    };

    const resetLoop = () => {
      samples = [];
      marks.forEach((m) => m.el.remove());
      marks = [];
      nextEvent = 0;
    };

    const draw = (t, keepMarks) => {
      // events passed since last frame
      while (nextEvent < rally.length && rally[nextEvent].t <= t) {
        const e = rally[nextEvent];
        if (e.kind === "bounce" || e.kind === "wall") addMark(e, e.t);
        if (e.say && e.say !== lastSay) { label.textContent = e.say; lastSay = e.say; }
        nextEvent++;
      }

      const b = ballAt(t);
      const end = rally[rally.length - 1].t;
      const fade = t > end ? Math.max(0, 1 - (t - end) / 1.2) : 1;
      const [bx, by] = screen(b.x, b.y, b.z);
      const [gx, gy] = screen(b.x, b.y);
      ball.setAttribute("cx", bx);
      ball.setAttribute("cy", by);
      ball.setAttribute("r", 13 + b.z * 0.012);
      ball.setAttribute("opacity", fade);
      shadow.setAttribute("cx", gx);
      shadow.setAttribute("cy", gy);
      shadow.setAttribute("opacity", (0.35 - Math.min(b.z, 400) / 1600) * fade);

      if (!keepMarks) {
        samples.push({ t, x: b.x, y: b.y, z: b.z });
        while (samples.length && t - samples[0].t > 1.1) samples.shift();
      }
      trail.setAttribute("d", samples.map((s, i) => {
        const [sx, sy] = screen(s.x, s.y, s.z);
        return (i ? "L" : "M") + sx.toFixed(1) + " " + sy.toFixed(1);
      }).join(" "));
      trail.setAttribute("opacity", keepMarks ? 0.55 : 0.5 * fade);

      marks.forEach((m) => {
        const age = t - m.t;
        m.el.setAttribute("opacity", keepMarks ? 0.7 : Math.max(0, 0.85 - age / 2.6));
      });

      players.forEach((p) => {
        const [px, py] = playerAt(p, t);
        const [sx, sy] = map(px, py);
        p.el.setAttribute("transform", `translate(${sx.toFixed(1)} ${sy.toFixed(1)})`);
      });
    };

    // Static frame: whole point traced, players at the moment of the winning bandeja.
    const drawStatic = () => {
      resetLoop();
      for (let t = 0; t <= rally[rally.length - 1].t; t += 0.04) {
        const b = ballAt(t);
        samples.push({ t, x: b.x, y: b.y, z: b.z });
      }
      nextEvent = 0;
      draw(rally[rally.length - 1].t, true);
      players.forEach((p) => {
        const [px, py] = playerAt(p, 8.75);
        const [sx, sy] = map(px, py);
        p.el.setAttribute("transform", `translate(${sx} ${sy})`);
      });
      label.textContent = "The whole point: serve, return, off the back glass, lob, volley, lob, bandeja, point to Marta and Cuarto.";
    };

    let clock = 0;
    let lastNow = null;
    let playing = !reduceMotion.matches;
    let visible = true;
    let raf = 0;

    const frame = (now) => {
      if (lastNow !== null) clock += Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;
      if (clock >= LOOP) { clock = 0; resetLoop(); }
      draw(clock, false);
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (raf || !playing || !visible) return;
      lastNow = null;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    const setPlaying = (on) => {
      playing = on;
      toggle.setAttribute("aria-pressed", String(!on));
      toggle.textContent = on ? "Pause the rally" : "Play the rally";
      if (on) {
        if (clock === 0) resetLoop();
        start();
      } else {
        stop();
      }
    };

    toggle.addEventListener("click", () => {
      if (!playing && reduceMotion.matches && clock === 0) resetLoop();
      setPlaying(!playing);
    });

    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) start(); else stop();
    }).observe(svg);

    // Trail samples are in court units and survive a rotation; bounce marks are
    // placed in screen units, so only they are rebuilt.
    const relayout = () => {
      setOrientation();
      if (!playing && reduceMotion.matches && clock === 0) { drawStatic(); return; }
      marks.forEach((m) => m.el.remove());
      marks = [];
      nextEvent = 0;
      draw(clock, false);
    };
    portraitMQ.addEventListener("change", relayout);

    setOrientation();
    if (playing) {
      draw(0, false);
      start();
    } else {
      drawStatic();
      setPlaying(false);
    }
  }

  /* ---------------- Level slider ---------------- */
  const input = document.getElementById("level-input");
  if (input) {
    const out = document.getElementById("level-out");
    const desc = document.getElementById("level-desc");
    const name = desc.querySelector(".level-name");
    const fields = {
      speed: desc.querySelector('[data-k="speed"]'),
      errors: desc.querySelector('[data-k="errors"]'),
      plays: desc.querySelector('[data-k="plays"]'),
    };
    const bands = [
      { upTo: 2,   name: "Beginner",     plays: "Easy, central balls and long rallies. Lobs now and then; no smashes." },
      { upTo: 3,   name: "Improver",     plays: "Adds volleys and lobs, and starts using the back glass. Bandeja on." },
      { upTo: 4,   name: "Club player",  plays: "Every ball off the glass, bandeja and chiquita, and it aims at the weaker side." },
      { upTo: 5,   name: "Strong club",  plays: "Adds the víbora and punishes short lobs. Wins the net back quickly." },
      { upTo: 6,   name: "Competition",  plays: "The full set of shots, including por cuatro if your club turns it on." },
    ];
    const update = () => {
      const lv = parseFloat(input.value);
      const band = bands.find((b) => lv <= b.upTo);
      out.textContent = lv % 1 ? lv.toFixed(1) : String(lv);
      name.textContent = band.name;
      fields.speed.textContent = `${Math.round(30 + lv * 15)} km/h`;
      fields.errors.textContent = `About 1 shot in ${Math.round(3 + lv * lv * 0.75)}`;
      fields.plays.textContent = band.plays;
      input.setAttribute("aria-valuetext", `Level ${out.textContent}, ${band.name}`);
    };
    input.addEventListener("input", update);
    update();
  }

  /* ---------------- Trial form ---------------- */
  const form = document.querySelector(".trial-form");
  if (form) {
    const email = form.querySelector("#f-email");
    const club = form.querySelector("#f-club");
    const err = form.querySelector("#f-email-error");
    const status = form.querySelector(".form-status");
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const ok = email.value.trim() !== "" && email.checkValidity();
      err.hidden = ok;
      email.setAttribute("aria-invalid", String(!ok));
      if (!ok) {
        err.textContent = email.value.trim() === ""
          ? "Enter your email so we can send installation dates."
          : "Check the email address. It needs an @ and a domain, like name@club.es.";
        status.textContent = "";
        email.focus();
        return;
      }
      const who = club.value.trim() || "your club";
      status.textContent = `Trial requested for ${who}. Look for three installation dates in your inbox within two working days.`;
      form.querySelector('button[type="submit"]').disabled = true;
    });
  }
})();
