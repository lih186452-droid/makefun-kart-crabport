import { distance } from "./config.js";
import { point } from "./track.js";
import { hit } from "./physics.js";

export const items = ["FISHING NET", "PUFFER", "SODA", "OCTOPUS"];

export function makeBoxes() {
  return [68, 245, 420, 615].flatMap(i =>
    [-32, 0, 32].map(lane => ({ ...point(i, lane), cooldown: 0 }))
  );
}

export function inventory(game, k, use, dt) {
  if (k.time !== null) return;
  if (k.roll) {
    k.roll = Math.max(0, k.roll - dt);
    if (!k.roll) {
      const rank = game.order.indexOf(k);
      const odds = 0.02 + rank * rank * 0.014;
      k.item = game.random() < odds ? items[3] : items[Math.floor(game.random() * 3)];
    }
  } else if (!k.item) {
    const box = game.boxes.find(b => !b.cooldown && distance(k, b) < 23);
    if (box) {
      box.cooldown = 3;
      k.roll = 0.85;
      if (!k.id) game.sound("pickup");
    }
  } else if (use && !k.spin) {
    const type = k.item;
    k.item = null;
    game.sound(type === items[2] ? "boost" : "fire");
    if (type === items[2]) {
      k.boost = 1.65;
      return;
    }
    const target = game.order.find(other => other !== k && other.time === null);
    const offset = type === items[1] ? -25 : 22;
    game.effects.push({
      type, owner: k, target, angle: k.angle,
      x: k.x + Math.cos(k.angle) * offset,
      y: k.y + Math.sin(k.angle) * offset,
      life: type === items[1] ? 10 : type === items[0] ? 0.85 : 4
    });
  }
}

export function updateItems(game, dt) {
  for (const box of game.boxes) box.cooldown = Math.max(0, box.cooldown - dt);
  for (const effect of game.effects) {
    effect.life -= dt;
    const octopus = effect.type === items[3];
    if (octopus && effect.target) {
      effect.angle = Math.atan2(effect.target.y - effect.y, effect.target.x - effect.x);
    }
    const speed = effect.type === items[1] ? 0 : 485;
    effect.x += Math.cos(effect.angle) * speed * dt;
    effect.y += Math.sin(effect.angle) * speed * dt;
    for (const k of game.karts) {
      if (k === effect.owner || k.immune || k.time !== null) continue;
      if (octopus && k !== effect.target) continue;
      if (distance(k, effect) < 28) {
        hit(k, game.sound);
        effect.life = 0;
        break;
      }
    }
  }
  game.effects = game.effects.filter(effect => effect.life > 0);
}
