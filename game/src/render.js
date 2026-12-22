import { WIDTH, HEIGHT, palette as p, randomizer, tau } from "./config.js";
import { points, point, bridgePoint, ROAD_WIDTH, bridge } from "./track.js";

export function rect(c, x, y, w, h, color) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}

export function dot(c, x, y, radius, color) {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, radius, 0, tau);
  c.fill();
}

export function label(c, value, x, y, size, color = p.cream) {
  c.fillStyle = color;
  c.font = "italic 1000 " + size + "px Arial, sans-serif";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(value, x, y);
}

export function line(c, path, width, color) {
  c.beginPath();
  c.moveTo(path[0].x, path[0].y);
  for (const v of path) c.lineTo(v.x, v.y);
  c.lineWidth = width;
  c.strokeStyle = color;
  c.stroke();
}

function boat(c, x, y, angle) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  for (const [width, color] of [[44, p.ink], [38, p.cream], [29, p.curb]]) {
    c.beginPath();
    c.ellipse(0, 0, width, width * 0.48, 0, 0, tau);
    c.fillStyle = color;
    c.fill();
  }
  rect(c, -13, -11, 23, 22, p.cream);
  rect(c, 2, -8, 5, 16, p.ink);
  dot(c, -23, 0, 6, p.gold);
  c.restore();
}

function harbor(c, random) {
  rect(c, 0, 0, WIDTH, HEIGHT, p.sea);
  for (let i = 0; i < 1500; i++) {
    const x = random() * WIDTH;
    const y = random() * HEIGHT;
    rect(c, x, y, 4 + random() * 25, 2, i % 3 ? "#349bb0" : "#197e97");
    if (!(i % 9)) rect(c, x + 6, y + 4, 9, 2, p.foam);
  }
  for (let i = 0; i < 19; i++) {
    rect(c, 207 + i * 14, 292, 14, 211, p.ink);
    rect(c, 208 + i * 14, 293, 12, 201, i % 2 ? "#cb8656" : "#da9965");
  }
  for (const x of [215, 461]) {
    for (const y of [300, 486]) {
      dot(c, x, y, 10, p.ink);
      dot(c, x, y, 6, p.sand);
    }
  }
  rect(c, 256, 327, 166, 113, p.ink);
  rect(c, 262, 333, 154, 49, p.cream);
  label(c, "FISH·08", 339, 359, 32, p.ink);
  for (let i = 0; i < 10; i++) {
    const x = 259 + i * 16;
    const color = i % 2 ? p.cream : p.curb;
    rect(c, x, 385, 16, 28, color);
    dot(c, x + 8, 413, 8, color);
  }
  boat(c, 335, 546, -0.18);
  boat(c, 504, 410, 1.45);
  boat(c, 1030, 457, -0.91);
  boat(c, 820, 354, 0.63);
  for (const [r, color] of [[60, p.foam], [54, p.sand], [39, p.ink], [34, p.cream], [27, p.curb], [19, p.ink], [12, p.gold]]) {
    dot(c, 934, 403 - (60 - r) * 0.65, r, color);
  }
  rect(c, 930, 309, 6, 53, p.ink);
  rect(c, 936, 310, 25, 14, p.curb);
  for (const y of [237, 537]) {
    rect(c, 867, y, 154, 38, p.ink);
    for (let i = 0; i < 36; i++) {
      dot(c, 876 + i % 18 * 8, y + 11 + Math.floor(i / 18) * 14, 4, [p.gold, p.curb, p.cream, p.ice][Math.floor(random() * 4)]);
    }
    for (let i = 0; i < 9; i++) {
      const x = 868 + i * 17;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + 8, y + 15);
      c.lineTo(x + 16, y);
      c.fillStyle = [p.curb, p.gold, p.foam][i % 3];
      c.fill();
    }
  }
}

export function scenery() {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const c = canvas.getContext("2d");
  const random = randomizer(808);
  harbor(c, random);
  const route = [...points, points[0]];
  c.lineJoin = "round";
  for (const [w, color] of [[144, p.ink], [137, "#91a4af"], [130, p.ink], [124, p.cream]]) {
    line(c, route, w, color);
  }
  c.setLineDash([21, 21]);
  line(c, route, 124, p.curb);
  c.setLineDash([]);
  line(c, route, ROAD_WIDTH, p.asphalt);
  c.setLineDash([16, 18]);
  line(c, route, 3, "#acb5b5");
  c.setLineDash([]);
  const ice = [bridgePoint(0), bridgePoint(1)];
  line(c, ice, bridge.width + 5, p.foam);
  line(c, ice, bridge.width, p.ice);
  for (let i = 1; i < 16; i++) {
    line(c, [bridgePoint(i / 16, -31), bridgePoint(i / 16 - 0.04, 31)], 3, p.foam);
  }
  label(c, "❯  ❯  ❯", 640, 146, 25, p.ink);
  for (let i = 0; i < 12; i++) {
    for (let j = 0; j < 2; j++) {
      rect(c, 56 + i * 9, 391 + j * 9, 9, 9, (i + j) % 2 ? p.cream : p.ink);
    }
  }
  for (let i = 0; i < 6; i++) {
    const v = point(-4 - Math.floor(i / 2) * 13, i % 2 ? 23 : -23);
    c.save();
    c.translate(v.x, v.y);
    c.rotate(v.angle);
    c.strokeStyle = p.cream;
    c.lineWidth = 2;
    c.strokeRect(-19, -18, 38, 36);
    c.restore();
  }
  c.save();
  c.translate(28, 400);
  c.rotate(-Math.PI / 2);
  rect(c, -98, -18, 196, 36, p.ink);
  label(c, "CRABPORT", 0, 1, 26, p.gold);
  c.restore();
  for (let i = 0; i < 90000; i++) {
    rect(c, random() * WIDTH, random() * HEIGHT, 1.5, 1.5, i % 2 ? "#ffffff17" : "#1013211c");
  }
  return canvas;
}
