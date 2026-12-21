import { buildPoint } from './point.js';
import { readTheme, makeCam, lerpView, drawElevation } from './draw.js';

const point = buildPoint();
const T = point.times;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
// one easing family, matching --ease in style.css
const ease = (k) => 1 - Math.pow(1 - clamp(k), 3);
const easeInOut = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

function fitCanvas(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = canvas.clientWidth, H = canvas.clientHeight;
  if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, W, H };
}

/* ---------------- navigation: solid ground after the first screen ---------------- */

const nav = document.getElementById('nav');
const hero = document.getElementById('top');
new IntersectionObserver(([e]) => nav.classList.toggle('is-solid', !e.isIntersecting), {
  rootMargin: `-${64}px 0px 0px 0px`,
}).observe(hero.querySelector('.hero__copy'));

/* ---------------- first screen: one 800 ms scene, then still ---------------- */

const heroCanvas = document.getElementById('hero-canvas');
let heroTheme;
let heroU = reduced.matches ? 1 : 0;

function heroScene(u) {
  const ballK = clamp(u / 0.78);
  // two sideways steps to the place it will meet the ball
  const step1 = easeInOut(clamp((u - 0.3) / 0.22));
  const step2 = easeInOut(clamp((u - 0.55) / 0.22));
  const move = 0.5 * step1 + 0.5 * step2;
  const p4x = lerp(point.p4Start, point.p4Strike, move);
  return {
    point,
    tBall: ballK * T.contact,
    p4x,
    roll: (p4x - point.p4Start) / 0.085,
    swing: ease((u - 0.62) / 0.16),
    returnDash: ease((u - 0.78) / 0.22),
    freeHeight: true,
    dims: 'hero',
    predict: 0,
    ghost: 0,
    reach: 0,
    sight: 0,
  };
}

function drawHero() {
  const { ctx, W, H } = fitCanvas(heroCanvas);
  const narrow = W < 700;
  const view = narrow ? { x0: 9.75, x1: 20.7, yTop: 4.4 } : { x0: 2.0, x1: 21.7, yTop: 4.4 };
  const cam = makeCam(W, H, view, H - (narrow ? 46 : 60), 14);
  drawElevation(ctx, cam, heroTheme, heroScene(heroU));
}

function playHero() {
  if (reduced.matches) { heroU = 1; drawHero(); return; }
  const start = performance.now();
  const tick = (now) => {
    heroU = clamp((now - start) / 800);
    drawHero();
    if (heroU < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ---------------- it plays back: draw the plans once, when they enter ---------------- */

const plans = document.getElementById('plans');
if (reduced.matches) plans.classList.add('is-drawn');
else {
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { plans.classList.add('is-drawn'); io.disconnect(); }
  }, { threshold: 0.35 });
  io.observe(plans);
}

/* ---------------- off the glass: the page's one scroll-driven idea ---------------- */

const glass = document.getElementById('off-the-glass');
const track = document.getElementById('glass-track');
const stage = document.getElementById('glass-stage');
const glassCanvas = document.getElementById('glass-canvas');
const steps = [...document.querySelectorAll('#glass-steps .step')];
let glassTheme;
let pinned = true;
// layout, recomputed on resize: band = the drawing, below it the caption lane
let L = 0, bandH = 0, stageH = 0, narrow = false;

const tStart2 = T.net + 0.12; // where the ball is when step two begins
const NAV = 64;

function glassState(p) {
  const k = clamp(p) * 4;
  const step = Math.min(3, Math.floor(k));
  const q = k - step;
  let tBall, camMix, predict, rollK, swing, reach, sight, glassEmphasis, returnDash;
  if (step === 0) {
    tBall = lerp(0, tStart2, q); camMix = 0; predict = 0; rollK = 0; swing = 0; reach = 0;
    sight = 1; glassEmphasis = 0; returnDash = 0;
  } else if (step === 1) {
    tBall = lerp(tStart2, T.bounce, q); camMix = easeInOut(clamp(q / 0.7)); predict = ease((q - 0.05) / 0.45);
    rollK = 0.4 * clamp((q - 0.5) / 0.5); swing = 0; reach = 0; sight = 1 - clamp(q / 0.3);
    glassEmphasis = 0; returnDash = 0;
  } else if (step === 2) {
    tBall = lerp(T.bounce, T.glass, q); camMix = 1; predict = 1; rollK = 0.4 + 0.6 * q; swing = 0; reach = 0;
    sight = 0; glassEmphasis = 1; returnDash = 0;
  } else {
    tBall = q < 0.5 ? lerp(T.glass, T.contact, q / 0.5) : lerp(T.contact, T.netOut + 0.12, (q - 0.5) / 0.5);
    camMix = 1; predict = 1; rollK = 1; swing = ease((q - 0.25) / 0.25); reach = ease((q - 0.05) / 0.3);
    sight = 0; glassEmphasis = 0; returnDash = ease((q - 0.42) / 0.12);
  }
  const p4x = lerp(point.p4Start, point.p4Strike, easeInOut(rollK));
  return {
    step,
    camMix,
    scene: {
      point, tBall, p4x, roll: (p4x - point.p4Start) / 0.085, swing, reach, sight, glassEmphasis, returnDash,
      predict, predictFrom: tStart2, ghost: step >= 1 ? clamp(predict) * (1 - easeInOut(rollK)) : 0,
      dims: 'glass', freeHeight: false,
    },
  };
}

// The whole point as one still: every moment marked with its step's name.
function staticState() {
  return {
    step: 3,
    camMix: 0,
    scene: {
      point, tBall: T.contact, p4x: point.p4Strike, roll: 0, swing: 1, reach: 0, sight: 0,
      glassEmphasis: 0, returnDash: 1, predict: 0, ghost: 0, dims: 'glass', freeHeight: false,
      showBall: true,
      moments: [
        { ...point.A, label: 'Contact', at: [12, -16] },
        { ...point.B, label: 'Bounce', at: [-12, -16] },
        { ...point.W, label: 'Glass', at: [-12, -18] },
        { ...point.C, label: 'Return', at: [-14, 18] },
      ],
    },
  };
}

// The moment each caption is pinned to, in metres.
const moments = [point.A, point.B, point.W, point.C];

const views = () => ({
  full: narrow ? { x0: 4.4, x1: 20.9, yTop: 4.4 } : { x0: -0.8, x1: 20.95, yTop: 4.4 },
  half: narrow ? { x0: 8.6, x1: 20.95, yTop: 4.4, ax: 1 } : { x0: 8.2, x1: 21.0, yTop: 4.4, ax: 1 },
});

function camFor(W, H, camMix) {
  const v = views();
  const floorY = pinned ? bandH - (narrow ? 46 : 60) : H - (narrow ? 46 : 60);
  const view = lerpView(v.full, v.half, camMix);
  return makeCam(W, H, view, floorY, narrow ? 16 : 28, view.ax);
}

function layoutGlass() {
  narrow = window.innerWidth < 760;
  if (!pinned) {
    track.style.height = '';
    steps.forEach((el) => { el.style.left = ''; el.style.top = ''; el.style.opacity = ''; });
    return;
  }
  const vh = window.innerHeight;
  stageH = vh - NAV;
  bandH = Math.round(stageH * (narrow ? 0.52 : 0.6));
  L = Math.round(vh * 0.28);
  track.style.height = `${stageH + 4 * L}px`;
  const Z = stageH - bandH;
  const W = glassCanvas.clientWidth;
  const pad = Math.max(20, Math.min(112, W * 0.04));
  steps.forEach((el, i) => {
    el.style.top = `${Math.round(bandH + 0.1 * Z + (i + 0.95) * L)}px`;
    if (narrow) { el.style.left = ''; return; }
    // under its own moment, as the camera frames it during that step
    const mix = glassState((i + 0.5) / 4).camMix;
    const cam = camFor(W, stageH, mix);
    const w = el.offsetWidth;
    const ax = cam.X(moments[i].x);
    el.style.left = `${Math.round(clamp(ax - 14, pad, W - pad - w))}px`;
  });
}

function glassProgress() {
  const r = track.getBoundingClientRect();
  return clamp((NAV - r.top) / (4 * L));
}

function drawGlass() {
  const { ctx, W, H } = fitCanvas(glassCanvas);
  const st = pinned ? glassState(glassProgress()) : staticState();
  const cam = camFor(W, H, st.camMix);
  drawElevation(ctx, cam, glassTheme, st.scene);
  if (!pinned) return;

  // captions scroll up through the lane under the drawing; each one is
  // tied to its moment by a leader, and fades as it reaches the drawing
  const sr = stage.getBoundingClientRect();
  steps.forEach((el, i) => {
    const r = el.getBoundingClientRect();
    const top = r.top - sr.top;
    const fade = clamp((top - (bandH - 24)) / 48);
    el.style.opacity = fade.toFixed(3);
    if (fade <= 0 || top > H) return;
    const m = moments[i];
    const ax = cam.X(m.x), ay = cam.Y(m.y);
    if (ax < -4 || ax > W + 4) return;
    const ex = clamp(ax, r.left - sr.left, r.right - sr.left);
    const ey = top - 10;
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.strokeStyle = glassTheme.ink2;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(ax, ay + 5);
    ctx.lineTo(ax, ey);
    if (Math.abs(ex - ax) > 1) ctx.lineTo(ex, ey);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(ax, ay, 4, 0, Math.PI * 2);
    ctx.strokeStyle = glassTheme.ink;
    ctx.stroke();
    ctx.restore();
  });
}

function setMode() {
  pinned = !reduced.matches && window.innerHeight >= 560;
  glass.classList.toggle('is-static', !pinned);
  layoutGlass();
}

/* ---------------- wiring ---------------- */

let queued = false;
function frame() {
  queued = false;
  drawGlass();
}
function request() {
  if (!queued) { queued = true; requestAnimationFrame(frame); }
}

function init() {
  heroTheme = readTheme('day');
  glassTheme = readTheme('night');
  setMode();
  drawHero();
  drawGlass();
  playHero();
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', () => { setMode(); drawHero(); request(); });
  reduced.addEventListener?.('change', () => { setMode(); heroU = 1; drawHero(); request(); });
}

// Canvas labels use the mono face: wait for it so the first frame is right.
(document.fonts ? document.fonts.ready : Promise.resolve()).then(init);
