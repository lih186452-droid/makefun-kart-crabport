import assert from "node:assert/strict";
import { distance, randomizer, tau } from "./game/src/config.js";
import { point, points, advance, bridgePoint } from "./game/src/track.js";
import { createKart, drive, finish, hit, spinAngle } from "./game/src/physics.js";
import { inventory } from "./game/src/items.js";
import { pilot } from "./game/src/ai.js";

const silent = () => {};
const dt = 1 / 120;
const gas = { gas: 1, turn: 0 };
let passed = 0;
let failed = 0;

function check(name, run) {
  try {
    run();
    passed++;
    console.log("PASS", name);
  } catch (error) {
    failed++;
    console.error("FAIL", name, error);
  }
}

check("closed spline", () => {
  assert.deepEqual(point(points.length), point(0));
  assert.ok(distance(point(-0.001), point(0)) < 0.01);
  assert.ok(Math.cos(point(-1).angle - point(0).angle) > 0.99);
});

check("signed progress and laps", () => {
  assert.equal(advance(points.length - 1, 1), 2);
  assert.equal(advance(1, points.length - 1), -2);
  for (const lap of [1, 2, 3]) {
    const k = Object.assign(createKart(0), point(-0.1), { progress: lap * points.length - 0.1, speed: 150 });
    drive(k, gas, dt, silent);
    assert.ok(k.progress >= lap * points.length);
    assert.equal(k.lap, Math.min(3, lap + 1));
  }
});

check("two drift levels", () => {
  for (const [frames, duration] of [[72, 0.62], [144, 1.25]]) {
    const k = Object.assign(createKart(0), { speed: 120 });
    for (let i = 0; i < frames; i++) {
      Object.assign(k, point(0));
      drive(k, { gas: 1, turn: 1, drift: true }, dt, silent);
    }
    drive(k, gas, dt, silent);
    assert.equal(k.boost, duration);
    assert.equal(k.charge, 0);
  }
});

check("ice speed penalty", () => {
  const ice = Object.assign(createKart(0), bridgePoint(0.5), { speed: 225 });
  const road = Object.assign(createKart(0), point(0), { speed: 225 });
  drive(ice, gas, dt, silent);
  drive(road, gas, dt, silent);
  assert.ok(ice.speed < road.speed);
});

check("octopus comeback odds", () => {
  const order = Array.from({ length: 6 }, (_, i) => createKart(i));
  const game = { order, random: () => 0 };
  const counts = order.map(k => {
    let total = 0;
    for (let i = 0; i < 1000; i++) {
      game.random = () => (i + 0.5) / 1000;
      k.roll = dt;
      inventory(game, k, false, dt);
      if (k.item === "OCTOPUS") total++;
    }
    return total;
  });
  assert.deepEqual(counts, [20, 34, 76, 146, 244, 370]);
});

check("one spin and two seconds immunity", () => {
  const k = createKart(0);
  hit(k, silent);
  let rotation = 0;
  for (let i = 0; i < 240; i++) {
    const before = spinAngle(k);
    drive(k, { gas: 0, turn: 0 }, dt, silent);
    const delta = spinAngle(k) - before;
    rotation += delta < 0 ? delta + tau : delta;
    if (i === 119) {
      hit(k, silent);
      assert.equal(k.spin, 0);
      assert.ok(Math.abs(k.immune - 1) < 1e-9);
    }
  }
  assert.ok(Math.abs(rotation - tau) < 1e-9);
  assert.ok(k.immune < 1e-9);
  drive(k, gas, dt, silent);
  hit(k, silent);
  assert.equal(k.immune, 2);
});

for (let id = 1; id <= 5; id++) {
  check("AI finish " + id, () => {
    const k = createKart(id);
    const random = randomizer(id);
    const player = createKart(0);
    for (let frame = 0; frame < 120 * 120 && k.progress < finish; frame++) {
      drive(k, pilot(k, player, random, dt), dt, silent);
    }
    assert.ok(k.progress >= finish, "progress " + k.progress);
  });
}

console.log("PASS", passed, "FAIL", failed);
if (failed) process.exitCode = 1;
