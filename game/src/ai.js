import { clamp } from "./config.js";
import { locate, point } from "./track.js";

export function pilot(k, player, random, dt) {
  const here = locate(k.x, k.y);
  const lane = (k.id - 3) * 11 + 4 * Math.sin(k.progress / 37);
  const target = point(here.i + 12, lane);
  const ahead = point(here.i + 24);
  const delta = Math.atan2(target.y - k.y, target.x - k.x) - k.angle;
  const turn = Math.atan2(Math.sin(delta), Math.cos(delta));
  const bend = Math.acos(clamp(Math.cos(ahead.angle - here.angle), -1, 1));
  const catchup = clamp((player.progress - k.progress) / 650, -0.12, 0.13);
  const pace = 0.88 + k.id * 0.016 + catchup - Math.min(0.32, bend * 0.26);
  return {
    gas: 1,
    pace,
    turn: clamp(turn * 3, -1, 1),
    drift: false,
    use: Boolean(k.item) && random() < dt * 0.65
  };
}
