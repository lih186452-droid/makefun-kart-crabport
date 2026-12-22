import { palette as p, tau } from "./config.js";
import { spinAngle } from "./physics.js";
import { items } from "./items.js";
import { rect, dot, label, line } from "./render.js";

export function icon(c, type, x, y) {
  c.save();
  c.translate(x, y);
  dot(c, 0, 0, 15, p.ink);
  if (type === items[0]) {
    dot(c, 0, 0, 12, p.cream);
    dot(c, 0, 0, 10, p.sea);
    c.rotate(0.7);
    for (const n of [-5, 0, 5]) {
      rect(c, n, -9, 1, 18, p.cream);
      rect(c, -9, n, 18, 1, p.cream);
    }
  } else if (type === items[2]) {
    c.rotate(0.3);
    rect(c, -7, -11, 14, 22, p.cream);
    rect(c, -7, -8, 14, 16, p.curb);
    label(c, "S", 0, 1, 14);
  } else {
    const fish = type === items[1];
    const color = fish ? p.gold : "#da82ff";
    if (fish) {
      for (let i = 0; i < 8; i++) {
        c.rotate(tau / 8);
        rect(c, -1, -13, 3, 6, color);
      }
    } else {
      for (const n of [-9, -3, 3, 9]) dot(c, n, 8, 3, color);
    }
    dot(c, 0, -1, 10, color);
    for (const n of [-4, 4]) dot(c, n, -2, 2, p.ink);
  }
  c.restore();
}

function kart(c, k, t) {
  c.save();
  c.translate(k.x, k.y);
  dot(c, 2, 4, 19, "#10203270");
  if (k.immune && !k.spin && Math.floor(t * 12) % 2) c.globalAlpha = 0.48;
  c.rotate(k.angle + spinAngle(k));
  for (const s of [-1, 1]) {
    if (k.boost) {
      const length = 24 + 7 * Math.sin(t * 45 + s);
      rect(c, -16 - length, s * 7 - 4, length, 8, "#ff7029");
      rect(c, -30, s * 7 - 2, 16, 4, p.gold);
    }
    for (const x of [-16, 6]) {
      rect(c, x, s * 13 - 4, 12, 8, p.ink);
      rect(c, x + 3, s * 13 - 2, 5, 4, "#657487");
    }
    if (k.drifting) {
      for (let i = 0; i < 5; i++) {
        const d = (i * 5 + t * 80) % 25;
        dot(c, -14 - d, s * (13 + d * 0.45), 2, k.charge >= 1 ? "#ff642c" : k.charge >= 0.42 ? p.ice : p.gold);
      }
    }
  }
  rect(c, -19, -12, 38, 24, p.ink);
  rect(c, -17, -10, 34, 20, k.color);
  dot(c, 1, 0, 13, p.ink);
  dot(c, 1, 0, 11, k.color);
  for (const s of [-1, 1]) {
    rect(c, 5, s * 9 - 2, 10, 4, p.ink);
    dot(c, 14, s * 14, 8, p.ink);
    dot(c, 14, s * 14, 6, k.color);
    dot(c, 20, s * 13, 3, p.ink);
    dot(c, 12, s * 16, 1.8, p.cream);
    rect(c, 4, s * 5 - 2, 9, 4, p.ink);
    dot(c, 12, s * 5, 5, p.ink);
    dot(c, 12, s * 5, 3.7, "white");
    dot(c, 14, s * 5, 2, p.ink);
  }
  rect(c, -18, -9, 10, 18, "#8f502d");
  rect(c, -16, -7, 6, 14, p.sand);
  label(c, "🐟", -13, 0, 10);
  c.restore();
  label(c, k.id + 1, k.x, k.y, 12, p.ink);
  if (!k.id) {
    const y = k.y - 28 + 2 * Math.sin(t * 6);
    line(c, [{x:k.x-9,y:y-10}, {x:k.x,y}, {x:k.x+9,y:y-10}], 6, p.ink);
    c.fillStyle = p.gold;
    c.fill();
  }
}

export function racers(c, game) {
  for (const box of game.boxes) {
    if (box.cooldown) continue;
    c.save();
    c.translate(box.x, box.y);
    c.rotate(0.78 + 0.1 * Math.sin(game.elapsed * 4));
    rect(c, -11, -11, 22, 22, p.ink);
    rect(c, -9, -9, 18, 18, p.gold);
    c.restore();
    label(c, "?", box.x, box.y, 18, p.ink);
  }
  for (const k of game.karts) {
    for (const m of k.trail) {
      c.save();
      c.translate(m.x, m.y);
      c.rotate(m.angle);
      c.globalAlpha = m.life;
      for (const y of [-13, 13]) rect(c, -14, y, 6, 4, p.ink);
      c.restore();
    }
  }
  for (const e of game.effects) icon(c, e.type, e.x, e.y);
  for (const k of game.karts.slice().reverse()) kart(c, k, game.elapsed);
}
