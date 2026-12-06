import { SPOTS } from "./config.js";

export function createWorld(rnd) {
  const world = {
    rain: [],
    flash: 0,
    flashTimer: 4,
    time: 0,
  };
  const rand = rnd || Math.random;
  for (let i = 0; i < 90; i++) {
    world.rain.push({
      x: Math.floor(rand() * 1280),
      y: Math.floor(rand() * 640),
      speed: 520 + Math.floor(rand() * 260),
      len: 14 + Math.floor(rand() * 16),
    });
  }
  world.update = function (dt) {
    world.time += dt;
    for (const drop of world.rain) {
      drop.y += drop.speed * dt;
      drop.x -= drop.speed * 0.22 * dt;
      if (drop.y > 640) {
        drop.y = -20;
        drop.x = (drop.x + 900) % 1280;
      }
    }
    world.flashTimer -= dt;
    if (world.flashTimer <= 0) {
      world.flash = 0.55;
      world.flashTimer = 5 + Math.random() * 7;
    }
    if (world.flash > 0) world.flash = Math.max(0, world.flash - dt * 1.6);
  };
  world.spotAt = function (x, y) {
    for (const name of ["lens", "chest", "chart", "cat"]) {
      const s = SPOTS[name];
      const dx = (x - s.x) / s.rx;
      const dy = (y - s.y) / s.ry;
      if (dx * dx + dy * dy <= 1) return name;
    }
    return null;
  };
  world.inInventory = function (x, y) {
    return y >= 648 && y <= 712;
  };
  return world;
}
