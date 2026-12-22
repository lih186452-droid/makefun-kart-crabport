export const WIDTH = 1280;
export const HEIGHT = 800;
export const tau = Math.PI * 2;

export const CAR_NAMES = ["CHILLI", "COBALT", "GINGER", "MINT", "PLUM", "PEACH"];
export const CAR_COLORS = [
  "#ef4149",
  "#3876ed",
  "#ff9e24",
  "#32d6a1",
  "#aa61dc",
  "#ff98a6"
];

export const palette = {
  ink: "#182439",
  cream: "#fff2d1",
  gold: "#ffd04b",
  sea: "#228ba4",
  foam: "#b9f4e8",
  ice: "#8edfff",
  asphalt: "#536075",
  curb: "#e34b42",
  sand: "#ebbf81"
};

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function distance(a, b) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

// Mulberry32 returns a repeatable sequence in [0, 1).
export function randomizer(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = Math.imul(state ^ (state >>> 15), state | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}
