export function createInput(canvas) {
  const input = {
    mouseX: 0,
    mouseY: 0,
    hover: null,
    clicks: [],
    keys: new Set(),
    pressed: new Set(),
  };
  function toGame(e) {
    const r = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * 1280,
      y: ((e.clientY - r.top) / r.height) * 720,
    };
  }
  canvas.addEventListener("mousemove", (e) => {
    const p = toGame(e);
    input.mouseX = p.x;
    input.mouseY = p.y;
  });
  canvas.addEventListener("mousedown", (e) => {
    const p = toGame(e);
    input.mouseX = p.x;
    input.mouseY = p.y;
    input.clicks.push({ x: p.x, y: p.y });
  });
  window.addEventListener("keydown", (e) => {
    if (!e.repeat) input.pressed.add(e.key.toLowerCase());
    input.keys.add(e.key.toLowerCase());
    if (e.key === " ") e.preventDefault();
  });
  window.addEventListener("keyup", (e) => {
    input.keys.delete(e.key.toLowerCase());
  });
  input.consumeClicks = function () {
    const out = input.clicks;
    input.clicks = [];
    return out;
  };
  input.consumePressed = function () {
    const out = input.pressed;
    input.pressed = new Set();
    return out;
  };
  input.setCursor = function (kind) {
    canvas.style.cursor = kind;
  };
  return input;
}
