import { clamp, tau, CAR_NAMES, CAR_COLORS } from "./config.js";
import { point, locate, advance, points, ROAD_WIDTH } from "./track.js";

export const finish = points.length * 3;

export function createKart(id) {
  const progress = -4 - Math.floor(id / 2) * 13;
  return {
    ...point(progress, id % 2 ? 23 : -23),
    id, progress, name: CAR_NAMES[id], color: CAR_COLORS[id],
    speed: 0, lap: 1, charge: 0, boost: 0, spin: 0, immune: 0,
    roll: 0, item: null, trail: [], time: null, drifting: false
  };
}

export function hit(k, sound) {
  if (k.immune || k.time !== null) return;
  k.spin = 0.75;
  k.immune = 2;
  k.speed *= 0.28;
  k.boost = 0;
  k.charge = 0;
  sound("hit");
}

export function spinAngle(k) {
  return k.spin ? tau * (1 - k.spin / 0.75) : 0;
}

export function drive(k, input, dt, sound) {
  if (k.time !== null) return;
  const before = locate(k.x, k.y, true);
  k.immune = Math.max(0, k.immune - dt);
  k.boost = Math.max(0, k.boost - dt);
  const spinning = k.spin > 0;
  k.spin = Math.max(0, k.spin - dt);
  k.drifting = !spinning && input.drift && k.speed > 80;
  if (k.drifting) {
    k.charge = Math.min(2, k.charge + dt * Math.abs(input.turn));
  } else {
    if (k.charge >= 0.42) {
      k.boost = k.charge >= 1 ? 1.25 : 0.62;
      sound("boost");
    }
    k.charge = 0;
  }
  const off = before.distance > ROAD_WIDTH / 2;
  const grip = before.onBridge ? 0.71 : 1;
  const limit = (k.boost ? 340 : 225) * (input.pace ?? 1) * (off ? 0.42 : before.onBridge ? 0.84 : 1);
  const power = spinning ? 0 : input.gas;
  const acceleration = power < 0 ? -325 : k.boost ? 460 : power * 176;
  k.speed += acceleration * dt;
  if (!power && !k.boost) k.speed -= clamp(k.speed, -85 * dt, 85 * dt);
  if (k.speed > limit) k.speed = Math.max(limit, k.speed - 520 * dt);
  k.speed = Math.max(-70, k.speed);
  if (!spinning) {
    k.angle += input.turn * grip * (k.drifting ? 4 : 2.85) * clamp(k.speed / 65, -1, 1) * dt;
  }
  const heading = k.angle - (k.drifting ? input.turn * 0.28 : 0);
  k.x += Math.cos(heading) * k.speed * dt;
  k.y += Math.sin(heading) * k.speed * dt;
  const next = locate(k.x, k.y, true);
  if (next.distance > 65) {
    const scale = 63 / next.distance;
    k.x = next.x + (k.x - next.x) * scale;
    k.y = next.y + (k.y - next.y) * scale;
    k.speed *= 0.58;
    k.angle = next.angle;
    sound("bump");
  }
  k.progress += advance(before.i, next.i);
  k.lap = clamp(1 + Math.floor(k.progress / points.length), 1, 3);
  for (const mark of k.trail) mark.life -= dt;
  k.trail = k.trail.filter(mark => mark.life > 0);
  if (k.drifting) k.trail.push({ x: k.x, y: k.y, angle: heading, life: 0.48 });
}
