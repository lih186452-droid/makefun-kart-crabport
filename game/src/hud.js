import { palette as p, clamp } from "./config.js";
import { points, bridgePoint } from "./track.js";
import { rect, label, dot, line } from "./render.js";
import { icon } from "./karts.js";
import { items } from "./items.js";
import { muted } from "./audio.js";

function clock(seconds) {
  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  return minutes + ":" + (seconds % 60).toFixed(2).padStart(5, "0");
}

function panel(c, x, y, width, height) {
  rect(c, x + 5, y + 6, width, height, "#10213480");
  rect(c, x, y, width, height, p.ink);
  rect(c, x, y, 5, height, p.gold);
}

function dashboard(c, game) {
  const player = game.karts[0];
  panel(c, 18, 15, 271, 58);
  label(c, "POS", 60, 46, 17, p.gold);
  label(c, game.order.indexOf(player) + 1 + "/6", 114, 45, 30);
  label(c, "LAP", 182, 46, 17, p.gold);
  label(c, player.lap + "/3", 239, 45, 30);
  panel(c, 534, 15, 212, 58);
  label(c, clock(game.elapsed), 640, 45, 33);
  panel(c, 1028, 15, 232, 58);
  const item = player.roll ? items[Math.floor(player.roll * 18) % 4] : player.item;
  if (item) icon(c, item, 1063, 44);
  label(c, item || "ITEM   —", 1152, 45, 19, p.gold);
  panel(c, 18, 676, 183, 108);
  c.save();
  c.translate(24, 677);
  c.scale(0.132, 0.132);
  line(c, [...points, points[0]], 38, "#8696a8");
  line(c, [bridgePoint(0), bridgePoint(1)], 23, p.ice);
  for (const k of game.karts.slice().reverse()) dot(c, k.x, k.y, k.id ? 25 : 40, k.id ? k.color : p.gold);
  c.restore();
  panel(c, 1040, 721, 219, 60);
  label(c, Math.round(Math.abs(player.speed) * 0.6) + " KM/H", 1150, 748, 26);
  rect(c, 1055, 769, 188 * clamp(player.charge, 0, 1), 5, player.charge >= 1 ? p.gold : p.ice);
  label(c, muted ? "M  SOUND OFF" : "M  SOUND ON", 638, 776, 14);
}

function title(c) {
  rect(c, 0, 0, 1280, 800, "#08153244");
  panel(c, 350, 212, 580, 359);
  for (let i = 0; i < 29; i++) {
    rect(c, 350 + i * 20, 212, 20, 12, i % 2 ? p.curb : p.cream);
  }
  label(c, "CRABPORT", 640, 292, 87);
  label(c, "GRAND PRIX", 640, 368, 74, p.gold);
  rect(c, 452, 424, 376, 56, p.curb);
  label(c, "ENTER   ▶   START", 640, 454, 29);
  label(c, "WASD / ARROWS   DRIVE      SPACE / SHIFT   DRIFT", 640, 512, 17);
  label(c, "E   ITEM       M   SOUND       R   RESTART", 640, 543, 16, p.ice);
}

function results(c, game) {
  rect(c, 0, 0, 1280, 800, "#09172588");
  panel(c, 360, 94, 560, 610);
  label(c, "FINAL CATCH", 640, 150, 56, p.gold);
  for (const [slot, place] of [1, 0, 2].entries()) {
    const k = game.order[place];
    const x = 490 + slot * 150;
    const h = 106 - place * 24;
    rect(c, x - 70, 327 - h, 140, h, k.color);
    label(c, k.name, x, 310 - h, 19);
    label(c, place + 1, x, 327 - h / 2, 35, p.ink);
  }
  game.order.forEach((k, i) => {
    const y = 368 + i * 43;
    dot(c, 485, y, 10, k.color);
    label(c, i + 1, 431, y, 22, p.gold);
    label(c, k.name, 580, y, 21, k.id ? p.cream : p.gold);
    label(c, k.time === null ? "LAP " + k.lap : clock(k.time), 764, y, 21);
  });
  label(c, "ENTER   /   R     RACE AGAIN", 640, 654, 22, p.gold);
}

export function hud(c, game) {
  if (game.phase === "menu") return title(c);
  if (game.phase === "finish") return results(c, game);
  dashboard(c, game);
  if (game.phase === "countdown" || game.elapsed < 0.65) {
    dot(c, 640, 405, 76, p.ink);
    label(c, game.count > 0 ? Math.ceil(game.count) : "GO!", 640, 409, 68, p.gold);
  }
}
