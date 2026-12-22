let context;
let master;
export let muted = false;

export function unlock() {
  if (!window.AudioContext) return;
  if (!context) {
    context = new AudioContext();
    master = context.createGain();
    master.connect(context.destination);
  }
  if (context.state === "suspended") context.resume();
}

export function toggleMute() {
  muted = !muted;
  if (master) master.gain.value = muted ? 0 : 1;
}

const tones = {
  count: [440, 440, 0.12],
  go: [660, 1320, 0.4],
  pickup: [550, 1300, 0.18],
  boost: [95, 820, 0.42],
  hit: [360, 42, 0.38],
  bump: [90, 34, 0.1],
  fire: [700, 185, 0.2],
  finish: [392, 1568, 0.85]
};

export function sound(name) {
  if (!context || muted) return;
  const [from, to, duration] = tones[name];
  const now = context.currentTime;
  const wave = context.createOscillator();
  const envelope = context.createGain();
  wave.type = name === "hit" ? "sawtooth" : "triangle";
  wave.frequency.setValueAtTime(from, now);
  wave.frequency.exponentialRampToValueAtTime(to, now + duration);
  envelope.gain.setValueAtTime(0.13, now);
  envelope.gain.exponentialRampToValueAtTime(0.001, now + duration);
  wave.connect(envelope).connect(master);
  wave.start(now);
  wave.stop(now + duration);
}
