import { point, points, bridgePoint, bridgeProgress, wrap } from "./track.js";
import { finish } from "./physics.js";
import { items } from "./items.js";

export function stageShot(game, shot) {
  if (!["hero", "grid", "shortcut", "finish"].includes(shot)) return;
  game.frozen = true;
  game.phase = "countdown";
  if (shot === "grid") return;
  game.phase = "race";
  game.elapsed = 24.85;
  game.count = 0;
  const player = game.karts[0];
  const shortcut = shot === "shortcut";
  const positions = shortcut ? [192, 213, 178, 161, 134, 105] : [369, 396, 360, 345, 321, 288];
  game.karts.forEach((k, i) => {
    k.progress = points.length + positions[i];
    Object.assign(k, point(k.progress, i % 2 ? 23 : -19));
    k.speed = 208;
    k.lap = 2;
  });
  player.item = items[0];
  player.boost = 0.8;
  player.speed = 304;
  if (shortcut) {
    Object.assign(player, bridgePoint(0.52));
    player.progress = points.length + bridgeProgress(0.52);
  } else {
    player.drifting = true;
    player.charge = 1.1;
    player.angle += 0.32;
    for (let i = 1; i < 30; i++) {
      player.trail.push({ ...point(player.progress - i * 0.6, -19), life: (30 - i) / 60 });
    }
    game.effects.push({ ...point(332, 15), type: items[1] });
    game.effects.push({ ...point(384, -6), type: items[3] });
  }
  if (shot === "finish") {
    game.phase = "finish";
    game.elapsed = 50.32;
    game.effects = [];
    game.karts.forEach((k, i) => {
      k.progress = finish;
      k.lap = 3;
      k.time = game.elapsed + i * 1.23;
      k.speed = 0;
      k.boost = 0;
      k.drifting = false;
      k.trail = [];
      Object.assign(k, point(wrap(finish + 5 + Math.floor(i / 2) * 14), i % 2 ? 23 : -23));
    });
  }
  game.order.sort((a, b) => b.progress - a.progress);
}
