import { BEAM_TARGET, LINES, SPOTS, VIEW_H, VIEW_W, WALK_SPEED } from "./config.js";
import { createAudio } from "./audio.js";
import { createDialogue } from "./dialogue.js";
import { createInput } from "./input.js";
import { createInventory } from "./inventory.js";
import { createPuzzle } from "./puzzle.js";
import { makeRandom } from "./random.js";
import { createRenderer } from "./render.js";
import { createWorld } from "./world.js";

const canvas = document.getElementById("game");
const params = new URLSearchParams(window.location.search);
const seed = parseInt(params.get("seed") || "7", 10) || 7;
const rnd = makeRandom(seed);

const input = createInput(canvas);
const audio = createAudio();
const dialogue = createDialogue();
const inventory = createInventory();
const puzzle = createPuzzle(dialogue, inventory, audio);
const world = createWorld(rnd);
const render = createRenderer(canvas);

const nora = {
  x: 620,
  y: 480,
  targetX: 620,
  targetY: 480,
  facing: 1,
  moving: false,
  walkPhase: 0,
  pending: null,
};

let mode = "title";
let showHelp = false;
let lastTime = performance.now();

function startGame() {
  mode = "play";
  audio.ensure();
  audio.startWind();
  audio.startMusic();
  dialogue.showSticky("Nora", LINES.opening);
  setTimeout(() => {
    if (dialogue.sticky && dialogue.text === LINES.opening) {
      dialogue.show("Nora", LINES.intro, 8);
    }
  }, 5000);
}

function resetGame() {
  puzzle.reset();
  dialogue.clear();
  nora.x = 620;
  nora.y = 480;
  nora.targetX = 620;
  nora.targetY = 480;
  nora.pending = null;
  nora.facing = 1;
  mode = "play";
  dialogue.showSticky("Nora", LINES.opening);
}

function walkTo(x, y, pending) {
  nora.targetX = Math.max(40, Math.min(VIEW_W - 40, x));
  nora.targetY = Math.max(430, Math.min(620, y));
  nora.pending = pending || null;
  if (Math.abs(nora.targetX - nora.x) > 4) nora.facing = nora.targetX > nora.x ? 1 : -1;
}

function arrive() {
  const pending = nora.pending;
  nora.pending = null;
  if (!pending) return;
  if (pending.type === "spot") {
    if (pending.spot === "lens") puzzle.useLens(inventory.selected);
    if (pending.spot === "chest") puzzle.useChest(inventory.selected);
    if (pending.spot === "chart") puzzle.useChart(inventory.selected);
    if (pending.spot === "cat") puzzle.useCat();
    inventory.selected = null;
  }
}

function handleClick(cx, cy) {
  audio.ensure();
  if (mode === "title") {
    audio.click();
    startGame();
    return;
  }
  if (puzzle.done) {
    const spot = world.spotAt(cx, cy);
    if (spot === "cat") {
      audio.click();
      const s = SPOTS.cat;
      walkTo(s.approach.x, s.approach.y, { type: "spot", spot: "cat" });
    } else {
      dialogue.dismiss();
    }
    return;
  }
  if (dialogue.visible() && !dialogue.sticky && cy < 528) {
    dialogue.dismiss();
  }
  const slot = inventory.slotAt(cx, cy);
  if (slot) {
    audio.click();
    inventory.toggle(slot);
    return;
  }
  const spot = world.spotAt(cx, cy);
  if (spot) {
    audio.click();
    const s = SPOTS[spot];
    walkTo(s.approach.x, s.approach.y, { type: "spot", spot });
    return;
  }
  if (cy < 640) {
    audio.click();
    walkTo(cx, cy, null);
  }
}

function handleKeys(pressed) {
  for (const k of pressed) {
    if (k === "enter" && mode === "title") {
      startGame();
    } else if (k === "escape") {
      if (mode !== "title") resetGame();
    } else if (k === "m") {
      const muted = audio.toggleMute();
      dialogue.show("系統", muted ? "已靜音。" : "聲音開返喇。", 2);
    } else if (k === "i") {
      showHelp = !showHelp;
    }
  }
}

function applyShot(shot) {
  mode = "play";
  if (shot === "scene") {
    dialogue.showSticky("Nora", LINES.opening);
    nora.x = 640;
    nora.y = 470;
    nora.targetX = 640;
    nora.targetY = 470;
    return;
  }
  if (shot === "chest") {
    puzzle.examined = true;
    puzzle.oiled = true;
    puzzle.chestOpen = true;
    puzzle.hasWick = true;
    inventory.add("wick");
    nora.x = 415;
    nora.y = 505;
    nora.targetX = 415;
    nora.targetY = 505;
    dialogue.show("Nora", LINES.chestOpen, 9999);
    return;
  }
  if (shot === "lamp") {
    puzzle.examined = true;
    puzzle.oiled = true;
    puzzle.chestOpen = true;
    puzzle.hasWick = true;
    puzzle.wickFitted = true;
    puzzle.lit = true;
    puzzle.beamIndex = 2;
    nora.x = 660;
    nora.y = 470;
    nora.targetX = 660;
    nora.targetY = 470;
    dialogue.show("Nora", LINES.lensWickFit, 9999);
    return;
  }
  if (shot === "ending") {
    puzzle.examined = true;
    puzzle.oiled = true;
    puzzle.chestOpen = true;
    puzzle.hasWick = true;
    puzzle.wickFitted = true;
    puzzle.lit = true;
    puzzle.chartRead = true;
    puzzle.beamIndex = BEAM_TARGET;
    puzzle.done = true;
    nora.x = 660;
    nora.y = 470;
    nora.targetX = 660;
    nora.targetY = 470;
    dialogue.showSticky("Nora", LINES.ending);
    return;
  }
}

function update(dt) {
  world.update(dt);
  const dx = nora.targetX - nora.x;
  const dy = nora.targetY - nora.y;
  const dist = Math.hypot(dx, dy);
  nora.moving = dist > 4;
  if (nora.moving) {
    const step = Math.min(dist, WALK_SPEED * dt);
    nora.x += (dx / dist) * step;
    nora.y += (dy / dist) * step;
    nora.walkPhase += dt * 12;
    const ndx = nora.targetX - nora.x;
    const ndy = nora.targetY - nora.y;
    if (Math.hypot(ndx, ndy) <= 4) {
      nora.x = nora.targetX;
      nora.y = nora.targetY;
      nora.moving = false;
    }
  }
  if (!nora.moving && nora.pending) {
    arrive();
  }
  const hover = world.spotAt(input.mouseX, input.mouseY);
  input.hover = hover;
  if (mode === "play") {
    if (hover) {
      input.setCursor("pointer");
    } else if (world.inInventory(input.mouseX, input.mouseY)) {
      input.setCursor("pointer");
    } else {
      input.setCursor("crosshair");
    }
  } else {
    input.setCursor("pointer");
  }
}

function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  handleKeys(input.consumePressed());
  for (const c of input.consumeClicks()) handleClick(c.x, c.y);
  if (mode !== "title") update(dt);
  render.drawScene(world, puzzle, nora, input.hover, now / 1000);
  if (mode !== "title") render.drawHUD(inventory, dialogue, audio.muted, showHelp);
  if (mode === "title") render.drawTitle();
  if (puzzle.done) render.drawEnding();
  requestAnimationFrame(frame);
}

const shot = params.get("shot");
if (shot) {
  audio.ensure();
  applyShot(shot);
} else {
  dialogue.showSticky("Nora", LINES.opening);
}

window.SALTWIND = {
  puzzle,
  inventory,
  nora,
  dialogue,
  mode: () => mode,
  reset: resetGame,
  rndSeed: seed,
};

requestAnimationFrame(frame);
