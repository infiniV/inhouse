// The one point the page hangs off, computed from the court's real geometry.
// World units are metres. x runs along the court: far back glass at 0,
// net at 10, P4's back glass at 20. y is height above the playing surface.

export const COURT = {
  length: 20,
  net: 10,
  netCentre: 0.88,
  netPost: 0.92,
  serviceFromNet: 6.95,
  glass: 3,
  fence: 1,
  freeHeight: 6,
};

export const P4 = {
  height: 1.78,
  footprint: 0.68,
  reachLow: 0.15,
  reachHigh: 2.7,
};

const G = 9.81;
// Restitution from the FIP drop test: dropped from 2.54 m, a new ball
// bounces 1.35 to 1.45 m. sqrt(1.40 / 2.54) = 0.74.
const E_FLOOR = Math.sqrt(1.4 / 2.54);
const TURF_GRIP = 0.82; // horizontal speed kept through the bounce (drawing value)
const E_GLASS = 0.58; // horizontal speed kept off the glass (drawing value)

function ballistic(p0, v0, t) {
  return { x: p0.x + v0.x * t, y: p0.y + v0.y * t - 0.5 * G * t * t };
}

function solveThrough(p0, p1, T) {
  return { x: (p1.x - p0.x) / T, y: (p1.y - p0.y + 0.5 * G * T * T) / T };
}

export function buildPoint() {
  const A = { x: 5.6, y: 1.0 }; // opponent's contact, far half
  const B = { x: 17.1, y: 0 }; // bounce on P4's half, behind the service line
  const T1 = 1.12;
  const v1 = solveThrough(A, B, T1);

  // after the bounce
  const vbIn = { x: v1.x, y: v1.y - G * T1 };
  const v2 = { x: vbIn.x * TURF_GRIP, y: -vbIn.y * E_FLOOR };
  const T2 = (COURT.length - B.x) / v2.x;
  const W = ballistic(B, v2, T2);

  // off the glass
  const vwIn = { x: v2.x, y: v2.y - G * T2 };
  const v3 = { x: -vwIn.x * E_GLASS, y: vwIn.y };
  // P4 meets it on the way down at a comfortable groundstroke height
  const meet = 0.95;
  // solve W.y + v3.y t - G/2 t^2 = meet, descending root
  const a = 0.5 * G, b = -v3.y, c = meet - W.y;
  const T3 = (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a);
  const C = ballistic(W, v3, T3);

  // the return, deep into the far half
  const D = { x: 1.8, y: 0 };
  const T4 = 0.8;
  const v4 = solveThrough(C, D, T4);

  const segs = [
    { p0: A, v: v1, T: T1, kind: 'in' },
    { p0: B, v: v2, T: T2, kind: 'in' },
    { p0: W, v: v3, T: T3, kind: 'in' },
    { p0: C, v: v4, T: T4, kind: 'out' },
  ];
  const tIn = T1 + T2 + T3;
  const tNet = (COURT.net - A.x) / v1.x;
  const netY = ballistic(A, v1, tNet).y;
  const tNetOut = (C.x - COURT.net) / -v4.x;
  const netOutY = ballistic(C, v4, tNetOut).y;

  return {
    A, B, W, C, D, segs,
    times: { bounce: T1, glass: T1 + T2, contact: tIn, end: tIn + T4, net: tNet, netOut: tIn + tNetOut },
    netY, netOutY,
    // where P4 waits before the ball is struck, and where it strikes from.
    // It meets the ball beside its body: racket centre ahead of the mast.
    p4Start: 16.95 + 0.45,
    p4Strike: C.x + 0.42,
  };
}

// Position of the ball at time t along the whole point (0 .. times.end).
export function ballAt(pt, t) {
  let acc = 0;
  for (const s of pt.segs) {
    if (t <= acc + s.T) return ballistic(s.p0, s.v, Math.max(0, t - acc));
    acc += s.T;
  }
  const s = pt.segs[pt.segs.length - 1];
  return ballistic(s.p0, s.v, s.T);
}

// Sampled path between two times, for drawing traces.
export function pathBetween(pt, t0, t1, step = 0.012) {
  const out = [];
  if (t1 <= t0) return out;
  // include the exact event times so corners (bounce, glass) stay sharp
  const events = [pt.times.bounce, pt.times.glass, pt.times.contact].filter((e) => e > t0 && e < t1);
  const ts = [];
  for (let t = t0; t < t1; t += step) ts.push(t);
  ts.push(...events, t1);
  ts.sort((a, b) => a - b);
  for (const t of ts) out.push(ballAt(pt, t));
  return out;
}
