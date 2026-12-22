import { randomizer } from "./config.js";
import { createKart, drive, finish } from "./physics.js";
import { pilot } from "./ai.js";
import { inventory, makeBoxes, updateItems } from "./items.js";
import { keyboard } from "./input.js";
import { sound, toggleMute, unlock } from "./audio.js";
import { scenery } from "./render.js";
import { racers } from "./karts.js";
import { hud } from "./hud.js";
import { stageShot } from "./shots.js";

const canvas = document.getElementById("game");
const context = canvas.getContext("2d");
const background = scenery();

function newRace(phase) {
  const karts = Array.from({ length: 6 }, (_, i) => createKart(i));
  return {
    phase, karts, sound,
    order: [...karts],
    random: randomizer(808),
    boxes: makeBoxes(),
    effects: [],
    elapsed: 0,
    count: 3,
    use: false,
    frozen: false
  };
}

let game = newRace("menu");
stageShot(game, new URLSearchParams(location.search).get("shot"));

function action(command) {
  if (command === "mute") toggleMute();
  if (command === "use" && game.phase === "race") game.use = true;
  const ready = game.frozen || game.phase === "menu" || game.phase === "finish";
  if (command === "reset" || (command === "start" && ready)) {
    game = newRace("countdown");
    sound("count");
  }
}

const controls = keyboard(action, unlock);

function compareKarts(a, b) {
  if (a.time !== null && b.time !== null) return a.time - b.time;
  if (a.time !== null) return -1;
  if (b.time !== null) return 1;
  return b.progress - a.progress;
}

function update(dt) {
  if (game.frozen || game.phase === "menu" || game.phase === "finish") return;
  if (game.phase === "countdown") {
    const previous = Math.ceil(game.count);
    game.count = Math.max(0, game.count - dt);
    if (!game.count) {
      game.phase = "race";
      sound("go");
    } else if (Math.ceil(game.count) !== previous) {
      sound("count");
    }
    return;
  }
  game.elapsed += dt;
  const player = game.karts[0];
  for (const k of game.karts) {
    if (k.time !== null) continue;
    const input = k.id ? pilot(k, player, game.random, dt) : controls();
    inventory(game, k, k.id ? input.use : game.use, dt);
    const previous = k.progress;
    drive(k, input, dt, sound);
    if (k.progress >= finish) {
      k.time = game.elapsed - dt * (k.progress - finish) / (k.progress - previous);
      k.speed = 0;
      k.boost = 0;
      k.drifting = false;
      k.trail = [];
    }
  }
  game.use = false;
  updateItems(game, dt);
  game.order.sort(compareKarts);
  if (player.time !== null) {
    game.phase = "finish";
    sound("finish");
  }
}

const step = 1 / 120;
let last = performance.now();
let remainder = 0;

function frame(now) {
  remainder += Math.min(0.1, (now - last) / 1000);
  last = now;
  while (remainder >= step) {
    update(step);
    remainder -= step;
  }
  context.drawImage(background, 0, 0);
  racers(context, game);
  hud(context, game);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
