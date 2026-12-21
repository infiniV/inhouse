/* Cuarto Robotics — elevation-sheet drawings.
   Every drawing is built in metres from the FIP court geometry and Cuarto P4's
   published dimensions, then mapped to pixels for the current box, so line
   widths and labels stay crisp at every size. No images. */
(function () {
  "use strict";

  // ---------- geometry (metres) ----------
  const COURT = {
    width: 10, length: 20, half: 10,
    service: 6.95,              // service line from the net
    netCentre: 0.88, netEnd: 0.92,
    glass: 3, fence: 1,         // end enclosure: 3 m wall + 1 m fence
    line: 0.05,                 // court line width
  };
  const P4 = {
    height: 1.78, base: 0.68, baseH: 0.34, wheelD: 0.2,
    contactMin: 0.15, contactMax: 2.70,
    ball: 0.0335,               // ball radius (6.7 cm diameter)
    upper: 0.40, fore: 0.38,    // arm links
  };

  // ---------- view: metres -> pixels ----------
  // box: {x0, x1, y0, y1} in metres (y up). Returns {s, X, Y, W, H}.
  // When the box is far wider than the frame (phones), the drawing keeps a
  // useful scale from the height and pans to `focus` instead of shrinking.
  function fitView(W, H, box, opt) {
    opt = opt || {};
    const bw = box.x1 - box.x0, bh = box.y1 - box.y0;
    const sW = W / bw, sH = H / bh;
    let s = Math.min(sW, sH), ox, oy;
    const pan = sW < sH * (opt.panRatio != null ? opt.panRatio : 0.72);
    if (pan) {
      s = Math.min(sH, opt.maxPanScale || sH);
      const f = opt.focus != null ? opt.focus : (box.x0 + box.x1) / 2;
      ox = W / 2 - f * s;
      ox = Math.min(ox, -box.x0 * s);               // left edge not inside frame
      ox = Math.max(ox, W - box.x1 * s);            // right edge not inside frame
    } else {
      ox = (W - bw * s) / 2 - box.x0 * s;
    }
    const contentH = bh * s;
    const vAlign = opt.vAlign == null ? 0.5 : opt.vAlign;
    const top = (H - contentH) * vAlign;
    oy = top + box.y1 * s;
    return {
      s, W, H, pan, ox, oy,
      X: (x) => ox + x * s,
      Y: (y) => oy - y * s,
      L: (m) => m * s,
    };
  }

  // ---------- svg helpers ----------
  const f = (n) => (Math.round(n * 100) / 100);
  function el(tag, attrs, inner) {
    let a = "";
    for (const k in attrs) if (attrs[k] != null && attrs[k] !== false) a += ` ${k}="${attrs[k]}"`;
    return inner == null ? `<${tag}${a}/>` : `<${tag}${a}>${inner}</${tag}>`;
  }
  function svgOpen(W, H) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f(W)} ${f(H)}" width="${f(W)}" height="${f(H)}" aria-hidden="true" focusable="false">`;
  }
  // rect in metres: x, y = lower-left corner
  function rectM(v, x, y, w, h, cls, rx, extra) {
    return el("rect", Object.assign({ x: f(v.X(x)), y: f(v.Y(y + h)), width: f(Math.max(0, v.L(w))), height: f(Math.max(0, v.L(h))), rx: rx ? f(v.L(rx)) : null, class: cls }, extra || {}));
  }
  function lineM(v, x1, y1, x2, y2, cls, extra) {
    return el("line", Object.assign({ x1: f(v.X(x1)), y1: f(v.Y(y1)), x2: f(v.X(x2)), y2: f(v.Y(y2)), class: cls }, extra || {}));
  }
  function circleM(v, x, y, r, cls, minPx, extra) {
    return el("circle", Object.assign({ cx: f(v.X(x)), cy: f(v.Y(y)), r: f(Math.max(v.L(r), minPx || 0)), class: cls }, extra || {}));
  }
  function polyM(v, pts, cls, closed, extra) {
    const d = pts.map((p, i) => (i ? "L" : "M") + f(v.X(p[0])) + " " + f(v.Y(p[1]))).join(" ") + (closed ? " Z" : "");
    return el("path", Object.assign({ d, class: cls }, extra || {}));
  }
  // a label on a dimension line gets a knock-out box in the ground colour
  function labelPx(x, y, str, anchor, lg) {
    const fs = lg ? 13 : 12, w = str.length * fs * 0.6 + 8, h = fs + 6;
    const x0 = anchor === "start" ? x - 4 : anchor === "end" ? x - w + 4 : x - w / 2;
    return el("rect", { x: f(x0), y: f(y - h / 2), width: f(w), height: f(h), class: "f-ground" }) +
      textPx(x, y, str, "dim-text" + (lg ? " dim-text-lg" : ""), anchor);
  }
  function textPx(x, y, str, cls, anchor, extra) {
    return el("text", Object.assign({ x: f(x), y: f(y), class: cls, "text-anchor": anchor || "middle", "dominant-baseline": "middle" }, extra || {}), str);
  }

  // Dimension lines: architectural ticks, label centred on the line.
  // labelAt (optional, metres): where the label sits along the line, when its middle is out of frame
  function dimH(v, x1, x2, y, label, ext, labelAt) {
    const t = 5, out = [];
    if (ext) { out.push(lineM(v, x1, ext[0], x1, y - 0.06 * Math.sign(y - ext[0] || 1), "hair")); out.push(lineM(v, x2, ext[1], x2, y - 0.06 * Math.sign(y - ext[1] || 1), "hair")); }
    out.push(lineM(v, x1, y, x2, y, "dim"));
    [x1, x2].forEach((x) => out.push(el("line", { x1: f(v.X(x) - t), y1: f(v.Y(y) + t), x2: f(v.X(x) + t), y2: f(v.Y(y) - t), class: "dim-tick" })));
    out.push(labelPx(labelAt != null ? v.X(labelAt) : (v.X(x1) + v.X(x2)) / 2, v.Y(y), label, "middle"));
    return out.join("");
  }
  function dimV(v, x, y1, y2, label, side, ext, lg, labelY) {
    const t = 5, out = [];
    if (ext) { out.push(lineM(v, ext[0], y1, x, y1, "hair")); out.push(lineM(v, ext[1], y2, x, y2, "hair")); }
    out.push(lineM(v, x, y1, x, y2, "dim"));
    [y1, y2].forEach((y) => out.push(el("line", { x1: f(v.X(x) - t), y1: f(v.Y(y) + t), x2: f(v.X(x) + t), y2: f(v.Y(y) - t), class: "dim-tick" })));
    const ym = v.Y(labelY != null ? labelY : (y1 + y2) / 2);
    if (side === "on") out.push(labelPx(v.X(x), ym, label, "middle", lg));
    else out.push(labelPx(v.X(x) + (side === "right" ? 10 : -10), ym, label, side === "right" ? "start" : "end", lg));
    return out.join("");
  }

  // key: one per drawing (hero, glass, demo), so each sheet uses its own patterns
  // and their colours; styles.css points each stage's .net-mesh / .fence-mesh at them
  function defs(v, key) {
    // Net mesh (about 4.5 cm) and fence mesh, sized in metres.
    const m = Math.max(v.L(0.045), 3.2), fm = Math.max(v.L(0.05), 4);
    return `<defs>
      <pattern id="${key}-mesh" width="${f(m)}" height="${f(m)}" patternUnits="userSpaceOnUse">
        <path d="M0 0H${f(m)}M0 0V${f(m)}" class="hair" style="stroke-width:0.6"/></pattern>
      <pattern id="${key}-fence" width="${f(fm)}" height="${f(fm)}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <path d="M0 0H${f(fm)}M0 0V${f(fm)}" class="hair" style="stroke-width:0.6"/></pattern>
    </defs>`;
  }

  // ---------- Cuarto P4, front elevation ----------
  // cx: base centre (m). pose: {mast: extension m, wrist:[dx,dy] from shoulder, ang: racket deg}
  function ik(S, W, L1, L2, elbowSign) {
    let dx = W[0] - S[0], dy = W[1] - S[1];
    let d = Math.hypot(dx, dy);
    const max = L1 + L2 - 1e-4;
    if (d > max) { W = [S[0] + dx / d * max, S[1] + dy / d * max]; dx = W[0] - S[0]; dy = W[1] - S[1]; d = max; }
    const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d);
    const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
    const px = S[0] + a * dx / d, py = S[1] + a * dy / d;
    const s = elbowSign || 1;
    return { E: [px + s * h * dy / d, py - s * h * dx / d], W };
  }

  function racket(v, W, angDeg, opts) {
    // Regulation racket: 45.5 cm long, 26 cm wide. Local axis: grip -> head.
    opts = opts || {};
    const a = angDeg * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a);
    const across = opts.foreshorten == null ? 1 : opts.foreshorten;
    const P = (along, side) => [W[0] + ux * along - uy * side * across, W[1] + uy * along + ux * side * across];
    const out = [];
    // handle with grip tape
    out.push(polyM(v, [P(-0.02, -0.018), P(0.17, -0.018), P(0.17, 0.018), P(-0.02, 0.018)], "p4-dark", true));
    // throat
    out.push(polyM(v, [P(0.16, -0.02), P(0.215, -0.085), P(0.215, 0.085), P(0.16, 0.02)], "p4-b p4-ol-thin", true));
    // head: ellipse centred 0.3225 along, semi-axes 0.1325 along, 0.13 across
    const c = P(0.3225, 0);
    const rx = v.L(0.1325), ry = v.L(0.13 * across);
    out.push(el("ellipse", { cx: f(v.X(c[0])), cy: f(v.Y(c[1])), rx: f(rx), ry: f(Math.max(ry, 1)), transform: `rotate(${f(-angDeg)} ${f(v.X(c[0]))} ${f(v.Y(c[1]))})`, class: "p4-b p4-ol" }));
    out.push(el("ellipse", { cx: f(v.X(c[0])), cy: f(v.Y(c[1])), rx: f(rx * 0.82), ry: f(Math.max(ry * 0.8, 0.5)), transform: `rotate(${f(-angDeg)} ${f(v.X(c[0]))} ${f(v.Y(c[1]))})`, class: "p4-a p4-ol-thin" }));
    // perforations, only when large enough to read as holes (9 to 13 mm)
    if (v.s * across > 150) {
      const holes = [];
      for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
        const al = 0.3225 + i * 0.026, sd = j * 0.026 + (i % 2 ? 0.013 : 0);
        if (((al - 0.3225) / 0.095) ** 2 + (sd / 0.09) ** 2 > 1) continue;
        const p = P(al, sd);
        holes.push(circleM(v, p[0], p[1], 0.0055, "f-ink"));
      }
      out.push(`<g opacity="0.55">${holes.join("")}</g>`);
    }
    // quick-release grip collar at the wrist: the accent part of the robot
    if (opts.collar !== false) out.push(polyM(v, [P(-0.05, -0.034), P(0.02, -0.034), P(0.02, 0.034), P(-0.05, 0.034)], "f-accent", true));
    return out.join("");
  }

  function p4Front(v, cx, pose) {
    pose = Object.assign({ mast: 0, wrist: [0.30, 0.34], ang: 80 }, pose || {});
    const o = [], X = (x) => cx + x;
    // wheels: four omni wheels with turf treads; front pair visible
    [-1, 1].forEach((sd) => {
      const wx = X(sd * 0.27);
      o.push(rectM(v, wx - 0.055, 0, 0.11, 0.2, "p4-dark", 0.03));
      for (let k = 1; k <= 4; k++) o.push(lineM(v, wx - 0.055, k * 0.04, wx + 0.055, k * 0.04, "hair", { style: "stroke:var(--d-glass)" }));
    });
    // base
    o.push(polyM(v, [[X(-0.34), 0.07], [X(0.34), 0.07], [X(0.34), 0.29], [X(0.29), 0.34], [X(-0.29), 0.34], [X(-0.34), 0.29]], "p4-a p4-ol", true));
    // lidar ring
    o.push(rectM(v, X(-0.34), 0.24, 0.68, 0.035, "p4-dark"));
    // ball intake slot (24-ball store in the base)
    o.push(rectM(v, X(-0.15), 0.085, 0.3, 0.045, "p4-dark", 0.02));
    // battery bays: two hot-swap packs
    o.push(rectM(v, X(-0.29), 0.145, 0.24, 0.075, "p4-ol-thin", 0.01));
    o.push(rectM(v, X(0.05), 0.145, 0.24, 0.075, "p4-ol-thin", 0.01));
    // mast: lower sleeve + telescoping stage
    const top = 1.52 + pose.mast;
    o.push(rectM(v, X(-0.08), 0.34, 0.16, 0.80, "p4-b p4-ol"));
    o.push(rectM(v, X(-0.056), 1.14, 0.112, top - 1.14, "p4-a p4-ol"));
    o.push(rectM(v, X(-0.088), 1.10, 0.176, 0.05, "p4-dark"));
    // head with two stereo camera pairs
    const hy = top + 0.02;
    o.push(rectM(v, X(-0.035), top - 0.01, 0.07, 0.04, "p4-dark"));
    o.push(rectM(v, X(-0.19), hy, 0.38, 0.24, "p4-a p4-ol", 0.06));
    o.push(rectM(v, X(-0.16), hy + 0.06, 0.32, 0.11, "p4-dark", 0.035));
    [-0.12, -0.07, 0.07, 0.12].forEach((lx) => o.push(circleM(v, X(lx), hy + 0.115, 0.02, "f-glass", 1.3)));
    // arm
    const S = [X(0.1), top - 0.24];
    const Wt = [S[0] + pose.wrist[0], S[1] + pose.wrist[1]];
    const k = ik(S, Wt, P4.upper, P4.fore, pose.elbow || 1);
    o.push(polyM(v, [S, k.E], "p4-ol", false, { style: `stroke-width:${f(Math.max(v.L(0.08), 3.5))};stroke:var(--d-p4-line)` }));
    o.push(polyM(v, [S, k.E], "p4-ol", false, { style: `stroke-width:${f(Math.max(v.L(0.08) - 3, 1))};stroke:var(--d-p4)` }));
    o.push(polyM(v, [k.E, k.W], "p4-ol", false, { style: `stroke-width:${f(Math.max(v.L(0.066), 3))};stroke:var(--d-p4-line)` }));
    o.push(polyM(v, [k.E, k.W], "p4-ol", false, { style: `stroke-width:${f(Math.max(v.L(0.066) - 3, 0.8))};stroke:var(--d-p4-2)` }));
    o.push(circleM(v, S[0], S[1], 0.065, "p4-b p4-ol"));
    o.push(circleM(v, k.E[0], k.E[1], 0.042, "p4-dark"));
    o.push(racket(v, k.W, pose.ang, { foreshorten: pose.face == null ? 1 : pose.face }));
    return { svg: o.join(""), racketCentre: [k.W[0] + Math.cos(pose.ang * Math.PI / 180) * 0.3225, k.W[1] + Math.sin(pose.ang * Math.PI / 180) * 0.3225], head: [cx, hy + 0.115], shoulder: S, elbow: k.E, wrist: k.W };
  }

  // ---------- Cuarto P4, side elevation (facing left, toward the net) ----------
  function p4Side(v, cx, pose) {
    pose = Object.assign({ mast: 0, wrist: [-0.25, 0.2], ang: 120, face: 0.35 }, pose || {});
    const o = [], X = (x) => cx + x;
    if (pose.ghost) {
      // where P4 will be: base, wheels, mast, head and arm as a dashed outline, no fill
      const top = 1.52 + pose.mast, hy = top + 0.02;
      o.push(polyM(v, [[X(-0.34), 0.07], [X(0.34), 0.07], [X(0.34), 0.29], [X(0.29), 0.34], [X(-0.29), 0.34], [X(-0.34), 0.29]], "s-ghost", true));
      [-0.22, 0.22].forEach((wx) => o.push(circleM(v, X(wx), 0.1, 0.1, "s-ghost")));
      o.push(polyM(v, [[X(-0.08), 0.34], [X(-0.08), 1.14], [X(-0.056), 1.14], [X(-0.056), top], [X(0.056), top], [X(0.056), 1.14], [X(0.08), 1.14], [X(0.08), 0.34]], "s-ghost"));
      o.push(rectM(v, X(-0.12), hy, 0.24, 0.24, "s-ghost", 0.05));
      const S = [X(0.0), top - 0.24];
      const k = ik(S, [S[0] + pose.wrist[0], S[1] + pose.wrist[1]], P4.upper, P4.fore, pose.elbow || 1);
      o.push(polyM(v, [S, k.E, k.W], "s-ghost"));
      return { svg: o.join(""), head: [X(-0.15), hy + 0.115] };
    }
    // base
    o.push(polyM(v, [[X(-0.34), 0.07], [X(0.34), 0.07], [X(0.34), 0.29], [X(0.29), 0.34], [X(-0.29), 0.34], [X(-0.34), 0.29]], "p4-a p4-ol", true));
    o.push(rectM(v, X(-0.34), 0.24, 0.68, 0.035, "p4-dark"));
    o.push(rectM(v, X(-0.2), 0.13, 0.4, 0.075, "p4-ol-thin", 0.01));
    // wheels: omni wheels with turf-tread rollers round the rim
    [-0.22, 0.22].forEach((wx) => {
      const c = [X(wx), 0.1];
      o.push(circleM(v, c[0], c[1], 0.1, "p4-dark"));
      o.push(circleM(v, c[0], c[1], 0.05, "p4-b"));
      o.push(circleM(v, c[0], c[1], 0.018, "p4-dark"));
      if (v.s > 70) for (let i = 0; i < 10; i++) {
        const a = i / 10 * Math.PI * 2;
        o.push(lineM(v, c[0] + Math.cos(a) * 0.066, c[1] + Math.sin(a) * 0.066, c[0] + Math.cos(a) * 0.094, c[1] + Math.sin(a) * 0.094, "hair", { style: "stroke:var(--d-glass);stroke-width:1.4" }));
      }
    });
    const top = 1.52 + pose.mast;
    o.push(rectM(v, X(-0.08), 0.34, 0.16, 0.80, "p4-b p4-ol"));
    o.push(rectM(v, X(-0.056), 1.14, 0.112, top - 1.14, "p4-a p4-ol"));
    o.push(rectM(v, X(-0.088), 1.10, 0.176, 0.05, "p4-dark"));
    const hy = top + 0.02;
    o.push(rectM(v, X(-0.03), top - 0.01, 0.06, 0.04, "p4-dark"));
    o.push(rectM(v, X(-0.12), hy, 0.24, 0.24, "p4-a p4-ol", 0.05));
    o.push(rectM(v, X(-0.155), hy + 0.06, 0.07, 0.11, "p4-dark", 0.02));
    o.push(circleM(v, X(-0.15), hy + 0.115, 0.02, "f-glass", 1.2));
    // arm (shoulder on the near side of the mast)
    const S = [X(0.0), top - 0.24];
    const Wt = [S[0] + pose.wrist[0], S[1] + pose.wrist[1]];
    const k = ik(S, Wt, P4.upper, P4.fore, pose.elbow || 1);
    o.push(polyM(v, [S, k.E], "p4-ol", false, { style: `stroke-width:${f(Math.max(v.L(0.08), 3.5))};stroke:var(--d-p4-line)` }));
    o.push(polyM(v, [S, k.E], "p4-ol", false, { style: `stroke-width:${f(Math.max(v.L(0.08) - 3, 1))};stroke:var(--d-p4)` }));
    o.push(polyM(v, [k.E, k.W], "p4-ol", false, { style: `stroke-width:${f(Math.max(v.L(0.066), 3))};stroke:var(--d-p4-line)` }));
    o.push(polyM(v, [k.E, k.W], "p4-ol", false, { style: `stroke-width:${f(Math.max(v.L(0.066) - 3, 0.8))};stroke:var(--d-p4-2)` }));
    o.push(circleM(v, S[0], S[1], 0.065, "p4-b p4-ol"));
    o.push(circleM(v, k.E[0], k.E[1], 0.042, "p4-dark"));
    o.push(racket(v, k.W, pose.ang, { foreshorten: pose.face }));
    return { svg: o.join(""), head: [X(-0.15), hy + 0.115], shoulder: S, elbow: k.E, wrist: k.W, racketCentre: [k.W[0] + Math.cos(pose.ang * Math.PI / 180) * 0.3225, k.W[1] + Math.sin(pose.ang * Math.PI / 180) * 0.3225] };
  }

  // ---------- Cuarto P4 and a ball machine, plan view ----------
  function p4Plan(v, x, z, headingDeg) {
    // Plan view at true size: 0.68 m square base, mast, head with its visor
    // toward the net (up the page), arm out to the racket on its right.
    const a = (headingDeg || 0) * Math.PI / 180;
    const R = (px, pz) => [x + px * Math.cos(a) - pz * Math.sin(a), z + px * Math.sin(a) + pz * Math.cos(a)];
    const pt = (p) => `${f(v.X(p[0]))} ${f(v.Y(-p[1]))}`;
    const poly = (pts, cls, st) => `<path class="${cls}"${st ? ` style="${st}"` : ""} d="M${pts.map(pt).join(" L")} Z"/>`;
    const o = [];
    o.push(poly([R(-0.29, -0.34), R(0.29, -0.34), R(0.34, -0.29), R(0.34, 0.29), R(0.29, 0.34), R(-0.29, 0.34), R(-0.34, 0.29), R(-0.34, -0.29)], "p4-a p4-ol"));
    [[-0.27, -0.27], [0.27, -0.27], [0.27, 0.27], [-0.27, 0.27]].forEach((w) => o.push(poly([R(w[0] - 0.05, w[1] - 0.05), R(w[0] + 0.05, w[1] - 0.05), R(w[0] + 0.05, w[1] + 0.05), R(w[0] - 0.05, w[1] + 0.05)], "p4-dark")));
    o.push(poly([R(-0.19, -0.13), R(0.19, -0.13), R(0.19, 0.11), R(-0.19, 0.11)], "p4-b p4-ol-thin"));
    o.push(poly([R(-0.16, -0.16), R(0.16, -0.16), R(0.16, -0.11), R(-0.16, -0.11)], "p4-dark"));
    const s0 = R(0.19, 0), e = R(0.5, -0.12), w = R(0.62, -0.38);
    o.push(`<path class="p4-ol" style="stroke-width:${f(Math.max(v.L(0.08), 3))}" d="M${pt(s0)} L${pt(e)} L${pt(w)}"/>`);
    const rc = R(0.66, -0.66);
    o.push(el("ellipse", { cx: f(v.X(rc[0])), cy: f(v.Y(-rc[1])), rx: f(Math.max(v.L(0.13), 4)), ry: f(Math.max(v.L(0.025), 1.6)), transform: `rotate(${f((headingDeg || 0) - 75)} ${f(v.X(rc[0]))} ${f(v.Y(-rc[1]))})`, class: "f-accent" }));
    return o.join("");
  }
  function machinePlan(v, x, z) {
    const o = [];
    o.push(rectM(v, x - 0.25, -(z + 0.3), 0.5, 0.6, "p4-dark", 0.04));
    o.push(circleM(v, x, -(z + 0.06), 0.16, "ol-thin", 0, { style: "stroke:var(--d-glass)" }));
    o.push(rectM(v, x - 0.05, -(z - 0.24), 0.1, 0.1, "p4-dark"));
    return o.join("");
  }

  // ---------- paths ----------
  function sample(fn, n) { const p = []; for (let i = 0; i <= n; i++) p.push(fn(i / n)); return p; }
  function partial(pts, t) {
    if (t <= 0) return [pts[0]];
    if (t >= 1) return pts.slice();
    let L = 0; const seg = [];
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    let goal = L * t; const out = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      if (goal <= seg[i - 1]) { const r = goal / seg[i - 1]; out.push([pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * r, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * r]); return out; }
      goal -= seg[i - 1]; out.push(pts[i]);
    }
    return out;
  }
  const ease = (t) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);
  const easeIO = (t) => { t = Math.max(0, Math.min(1, t)); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  const clamp01 = (t) => Math.max(0, Math.min(1, t));
  const lerp = (a, b, t) => a + (b - a) * t;

  window.CuartoDraw = {
    COURT, P4, fitView, el, svgOpen, labelPx, rectM, lineM, circleM, polyM, textPx, dimH, dimV, defs,
    p4Front, p4Side, p4Plan, machinePlan, racket, sample, partial, ease, easeIO, clamp01, lerp, f,
  };
})();
