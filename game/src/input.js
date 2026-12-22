export function keyboard(action, unlock) {
  const held = new Set();
  const commands = { Enter: "start", KeyM: "mute", KeyR: "reset", KeyE: "use" };
  window.addEventListener("keydown", event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const code = event.code;
    if (code.startsWith("Arrow") || code === "Space") event.preventDefault();
    if (event.repeat) return;
    unlock();
    held.add(code);
    if (commands[code]) action(commands[code]);
  });
  window.addEventListener("keyup", event => held.delete(event.code));
  window.addEventListener("blur", () => held.clear());
  const down = (a, b) => held.has(a) || held.has(b);
  return () => ({
    gas: down("KeyW", "ArrowUp") - down("KeyS", "ArrowDown"),
    turn: down("KeyD", "ArrowRight") - down("KeyA", "ArrowLeft"),
    drift: down("ShiftLeft", "ShiftRight") || held.has("Space")
  });
}
