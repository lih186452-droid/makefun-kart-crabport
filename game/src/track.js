import { clamp, distance } from "./config.js";

export const ROAD_WIDTH = 108;
const STEPS = 48;
const controls = [
  [110, 400],
  [145, 222],
  [305, 120],
  [455, 146],
  [640, 295],
  [825, 146],
  [975, 120],
  [1135, 222],
  [1170, 400],
  [1120, 585],
  [955, 682],
  [805, 648],
  [640, 520],
  [475, 648],
  [325, 682],
  [160, 585]
];

export function wrap(index, count = controls.length * STEPS) {
  return ((index % count) + count) % count;
}

function catmullRom(a, b, c, d, t) {
  const linear = c - a;
  const quadratic = 2 * a - 5 * b + 4 * c - d;
  const cubic = -a + 3 * b - 3 * c + d;
  return b + 0.5 * t * (linear + t * (quadratic + t * cubic));
}

function sample(index) {
  const segment = Math.floor(index / STEPS);
  const t = (index % STEPS) / STEPS;
  const a = controls[wrap(segment - 1, controls.length)];
  const b = controls[segment];
  const c = controls[wrap(segment + 1, controls.length)];
  const d = controls[wrap(segment + 2, controls.length)];
  return {
    x: catmullRom(a[0], b[0], c[0], d[0], t),
    y: catmullRom(a[1], b[1], c[1], d[1], t)
  };
}

export const points = Array.from({ length: controls.length * STEPS }, (_, i) => sample(i));

function interpolate(a, b, t, laneOffset) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const length = Math.hypot(dx, dy);
  return {
    x: a.x + dx * t - laneOffset * dy / length,
    y: a.y + dy * t + laneOffset * dx / length,
    angle: Math.atan2(dy, dx)
  };
}

// Progress uses fractional sample indices. Positive offsets go right.
export function point(i, laneOffset = 0) {
  const index = wrap(i);
  const start = Math.floor(index);
  return interpolate(points[start], points[wrap(start + 1)], index - start, laneOffset);
}

// Signed progress across the finish line, assuming less than half a lap per update.
export function advance(previous, current) {
  const half = points.length / 2;
  return wrap(current - previous + half) - half;
}

// The ice bridge cuts straight across the northern bend.
export const bridge = {
  start: 3 * STEPS,
  end: 5 * STEPS,
  width: 68
};

const entrance = points[bridge.start];
const exit = points[bridge.end];
bridge.length = distance(entrance, exit);

export function bridgeProgress(t) {
  return bridge.start + clamp(t, 0, 1) * (bridge.end - bridge.start);
}

export function bridgePoint(t, laneOffset = 0) {
  return interpolate(entrance, exit, clamp(t, 0, 1), laneOffset);
}

function project(x, y, a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dot = (x - a.x) * dx + (y - a.y) * dy;
  return clamp(dot / (dx * dx + dy * dy), 0, 1);
}

function location(x, y, center, i, onBridge) {
  const dx = x - center.x;
  const dy = y - center.y;
  return {
    ...center,
    i,
    onBridge,
    distance: Math.hypot(dx, dy),
    laneOffset: dy * Math.cos(center.angle) - dx * Math.sin(center.angle)
  };
}

export function locateBridge(x, y) {
  const t = project(x, y, entrance, exit);
  return { ...location(x, y, bridgePoint(t), bridgeProgress(t), true), t };
}

// Keep the main route available separately for AI that skips the shortcut.
export function locate(x, y, includeBridge = false) {
  let bestSquared = Infinity;
  let bestIndex = 0;
  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    const b = points[wrap(i + 1)];
    const t = project(x, y, a, b);
    const dx = x - a.x - t * (b.x - a.x);
    const dy = y - a.y - t * (b.y - a.y);
    const squared = dx * dx + dy * dy;
    if (squared < bestSquared) {
      bestSquared = squared;
      bestIndex = wrap(i + t);
    }
  }
  if (includeBridge) {
    const ice = locateBridge(x, y);
    if (ice.distance <= bridge.width / 2 && ice.distance ** 2 < bestSquared) {
      return ice;
    }
  }
  return location(x, y, point(bestIndex), bestIndex, false);
}
