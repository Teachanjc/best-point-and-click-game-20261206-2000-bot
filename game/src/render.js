import { COLORS, FLOOR_Y, ITEM_NAMES, SPOTS, VIEW_H, VIEW_W } from "./config.js";

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxW) {
  const words = text.split("");
  const lines = [];
  let line = "";
  for (const ch of words) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = ch;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext("2d");
  const R = {};

  R.drawScene = function (world, puzzle, nora, hover, time) {
    ctx.clearRect(0, 0, VIEW_W, VIEW_H);
    R.drawRoom(world, puzzle, time);
    R.drawChart(puzzle, hover);
    R.drawChest(puzzle, hover);
    R.drawLens(puzzle, hover, time);
    R.drawCat(puzzle, time);
    R.drawNora(nora, puzzle);
    if (puzzle.lit) R.drawBeam(puzzle);
    R.drawRain(world);
    if (world.flash > 0) {
      ctx.fillStyle = "rgba(220, 235, 255, " + world.flash * 0.5 + ")";
      ctx.fillRect(0, 0, VIEW_W, FLOOR_Y);
    }
  };

  R.drawRoom = function (world, puzzle, time) {
    const wallGrad = ctx.createLinearGradient(0, 0, 0, FLOOR_Y);
    wallGrad.addColorStop(0, COLORS.wall);
    wallGrad.addColorStop(1, COLORS.wallDark);
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, 0, VIEW_W, FLOOR_Y);
    ctx.fillStyle = "#232742";
    ctx.beginPath();
    ctx.ellipse(640, 330, 620, 330, 0, Math.PI, 0);
    ctx.fill();
    const floorGrad = ctx.createLinearGradient(0, 470, 0, FLOOR_Y);
    floorGrad.addColorStop(0, COLORS.floor);
    floorGrad.addColorStop(1, COLORS.floorDark);
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, 470, VIEW_W, FLOOR_Y - 470);
    ctx.strokeStyle = "rgba(0,0,0,0.35)";
    ctx.lineWidth = 2;
    for (let y = 490; y < FLOOR_Y; y += 26) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(VIEW_W, y);
      ctx.stroke();
    }
    ctx.fillStyle = "#6e2f2f";
    ctx.beginPath();
    ctx.ellipse(640, 505, 260, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#c9973f";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(640, 505, 260, 30, 0, 0, Math.PI * 2);
    ctx.stroke();
    R.drawWindow(60, 90, 210, 300, world, time, "left");
    R.drawWindow(1010, 90, 210, 300, world, time, "right");
    ctx.fillStyle = "#1a1d2e";
    ctx.fillRect(28, 380, 130, 110);
    ctx.fillStyle = "#0c0e18";
    for (let i = 0; i < 5; i++) {
      ctx.fillRect(40 + i * 22, 470 - i * 18, 90, 16);
    }
    ctx.fillStyle = "#c9973f";
    ctx.font = "bold 20px serif";
    ctx.fillText("樓梯", 52, 440);
    ctx.fillStyle = "#3a2f1d";
    ctx.fillRect(430, 120, 90, 120);
    ctx.strokeStyle = COLORS.brass;
    ctx.lineWidth = 4;
    ctx.strokeRect(430, 120, 90, 120);
    ctx.fillStyle = "#d9c9a0";
    ctx.beginPath();
    ctx.arc(475, 165, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#3a2f1d";
    ctx.fillRect(450, 195, 50, 38);
    ctx.fillStyle = "#8a7a55";
    ctx.font = "13px serif";
    ctx.fillText("舊守塔人", 437, 258);
    if (puzzle.lit) {
      const glow = ctx.createRadialGradient(880, 300, 40, 880, 300, 320);
      glow.addColorStop(0, "rgba(255, 214, 110, 0.35)");
      glow.addColorStop(1, "rgba(255, 214, 110, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(520, 0, 720, FLOOR_Y);
    }
  };

  R.drawWindow = function (x, y, w, h, world, time, side) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + 60);
    ctx.quadraticCurveTo(x + w / 2, y - 40, x + w, y + 60);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
    ctx.clip();
    const seaGrad = ctx.createLinearGradient(0, y, 0, y + h);
    seaGrad.addColorStop(0, "#16283c");
    seaGrad.addColorStop(0.55, COLORS.sea);
    seaGrad.addColorStop(1, COLORS.seaDark);
    ctx.fillStyle = seaGrad;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "rgba(159, 182, 204, 0.5)";
    for (let i = 0; i < 5; i++) {
      const wy = y + 150 + i * 28 + Math.sin(time * 1.4 + i * 2) * 5;
      ctx.beginPath();
      ctx.moveTo(x + 10, wy);
      ctx.quadraticCurveTo(x + w / 2, wy - 12, x + w - 10, wy);
      ctx.lineWidth = 3;
      ctx.strokeStyle = "rgba(200, 220, 240, 0.45)";
      ctx.stroke();
    }
    ctx.fillStyle = "#0a0f16";
    ctx.beginPath();
    ctx.moveTo(x + w * 0.62, y + h);
    ctx.lineTo(x + w * 0.72, y + 120);
    ctx.lineTo(x + w * 0.78, y + 120);
    ctx.lineTo(x + w * 0.9, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#0a0f16";
    ctx.beginPath();
    ctx.moveTo(x + w * 0.15, y + h);
    ctx.lineTo(x + w * 0.3, y + 190);
    ctx.lineTo(x + w * 0.38, y + 190);
    ctx.lineTo(x + w * 0.45, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(220, 235, 255, 0.12)";
    ctx.fillRect(x, y, w, 60);
    ctx.restore();
    ctx.strokeStyle = COLORS.brass;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + 60);
    ctx.quadraticCurveTo(x + w / 2, y - 40, x + w, y + 60);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y);
    ctx.lineTo(x + w / 2, y + h);
    ctx.moveTo(x, y + h / 2);
    ctx.lineTo(x + w, y + h / 2);
    ctx.lineWidth = 4;
    ctx.stroke();
    if (side === "right") {
      ctx.fillStyle = "rgba(255, 220, 130, 0.9)";
      ctx.font = "bold 15px sans-serif";
      ctx.fillText("▼ 礁石缺口", x + 18, y + h - 12);
    }
  };

  R.drawLens = function (puzzle, hover, time) {
    const cx = SPOTS.lens.x;
    const cy = SPOTS.lens.y;
    ctx.save();
    if (hover === "lens") {
      ctx.shadowColor = COLORS.gold;
      ctx.shadowBlur = 30;
    }
    ctx.fillStyle = "#1c1c26";
    ctx.beginPath();
    ctx.ellipse(cx, cy + 150, 150, 26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#2e2e3a";
    ctx.fillRect(cx - 150, cy + 130, 300, 26);
    ctx.fillStyle = COLORS.brass;
    ctx.fillRect(cx - 150, cy + 128, 300, 6);
    const glass = ctx.createRadialGradient(cx - 40, cy - 50, 20, cx, cy, 150);
    if (puzzle.lit) {
      glass.addColorStop(0, "#fff3c4");
      glass.addColorStop(0.5, COLORS.goldBright);
      glass.addColorStop(1, "#d99a1f");
    } else {
      glass.addColorStop(0, "#5a5a68");
      glass.addColorStop(0.6, "#3c3c4c");
      glass.addColorStop(1, "#23232e");
    }
    ctx.fillStyle = glass;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 120, 150, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = puzzle.lit ? "#8a6414" : "#191920";
    ctx.lineWidth = 3;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.ellipse(cx, cy, 120 - Math.abs(i) * 8, 150, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(cx - 120, cy - 60);
    ctx.lineTo(cx + 120, cy - 60);
    ctx.moveTo(cx - 120, cy);
    ctx.lineTo(cx + 120, cy);
    ctx.moveTo(cx - 120, cy + 60);
    ctx.lineTo(cx + 120, cy + 60);
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.beginPath();
    ctx.ellipse(cx - 45, cy - 70, 26, 40, -0.5, 0, Math.PI * 2);
    ctx.fill();
    if (!puzzle.lit) {
      ctx.fillStyle = "#ffd94e";
      ctx.font = "bold 24px sans-serif";
      ctx.fillText("熄咗", cx - 32, cy + 8);
    } else {
      ctx.fillStyle = "#fff8dc";
      ctx.beginPath();
      ctx.arc(cx, cy, 16 + Math.sin(time * 5) * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = COLORS.brass;
    ctx.beginPath();
    ctx.ellipse(cx, cy - 158, 34, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(cx - 6, cy - 175, 12, 22);
    ctx.restore();
    R.drawSpotLabel("大透鏡", cx, cy - 185, hover === "lens");
  };

  R.drawBeam = function (puzzle) {
    const cx = SPOTS.lens.x;
    const cy = SPOTS.lens.y;
    const ang = puzzle.beamAngle();
    const len = 900;
    const ux = Math.sin(ang);
    const uy = -Math.cos(ang);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    const px = cx + ux * len;
    const py = cy + uy * len;
    const nx = Math.cos(ang) * 1;
    const ny = Math.sin(ang) * 1;
    ctx.lineTo(px + nx * 130, py + ny * 130);
    ctx.lineTo(px - nx * 130, py - ny * 130);
    ctx.closePath();
    const g = ctx.createLinearGradient(cx, cy, px, py);
    g.addColorStop(0, COLORS.beamCore);
    g.addColorStop(1, "rgba(255, 214, 110, 0.05)");
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();
  };

  R.drawChest = function (puzzle, hover) {
    const cx = SPOTS.chest.x;
    const cy = SPOTS.chest.y;
    ctx.save();
    if (hover === "chest") {
      ctx.shadowColor = COLORS.gold;
      ctx.shadowBlur = 24;
    }
    ctx.fillStyle = "#4a2f18";
    roundRect(ctx, cx - 110, cy - 45, 220, 95, 10);
    ctx.fill();
    ctx.fillStyle = "#5d3a1e";
    roundRect(ctx, cx - 110, cy - 45, 220, 40, 10);
    ctx.fill();
    ctx.fillStyle = "#3a2412";
    ctx.fillRect(cx - 110, cy - 8, 220, 8);
    ctx.strokeStyle = COLORS.brass;
    ctx.lineWidth = 4;
    ctx.strokeRect(cx - 110, cy - 45, 220, 95);
    ctx.beginPath();
    ctx.moveTo(cx - 40, cy - 45);
    ctx.lineTo(cx - 40, cy + 50);
    ctx.moveTo(cx + 40, cy - 45);
    ctx.lineTo(cx + 40, cy + 50);
    ctx.stroke();
    if (puzzle.chestOpen) {
      ctx.fillStyle = "#2c1c0c";
      ctx.fillRect(cx - 100, cy - 78, 200, 36);
      ctx.fillStyle = "#f2e3b8";
      ctx.beginPath();
      ctx.ellipse(cx - 30, cy - 62, 42, 12, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff8dc";
      ctx.fillRect(cx + 25, cy - 72, 55, 24);
      ctx.strokeStyle = COLORS.ink;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx + 30, cy - 64);
      ctx.lineTo(cx + 75, cy - 64);
      ctx.moveTo(cx + 30, cy - 56);
      ctx.lineTo(cx + 70, cy - 56);
      ctx.stroke();
    } else {
      ctx.fillStyle = COLORS.gold;
      ctx.beginPath();
      ctx.arc(cx, cy - 8, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#7a5a10";
      ctx.beginPath();
      ctx.arc(cx, cy - 8, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffe08a";
      ctx.beginPath();
      ctx.arc(cx - 5, cy - 13, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    R.drawSpotLabel("海員箱", cx, cy - 70, hover === "chest");
  };

  R.drawChart = function (puzzle, hover) {
    const cx = SPOTS.chart.x;
    const cy = SPOTS.chart.y;
    ctx.save();
    if (hover === "chart") {
      ctx.shadowColor = COLORS.gold;
      ctx.shadowBlur = 24;
    }
    ctx.fillStyle = COLORS.paper;
    ctx.fillRect(cx - 78, cy - 92, 156, 184);
    ctx.strokeStyle = "#6b5a2e";
    ctx.lineWidth = 4;
    ctx.strokeRect(cx - 78, cy - 92, 156, 184);
    ctx.strokeStyle = COLORS.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 62, cy + 40);
    ctx.quadraticCurveTo(cx - 20, cy - 10, cx + 10, cy - 40);
    ctx.quadraticCurveTo(cx + 40, cy - 60, cx + 62, cy - 70);
    ctx.stroke();
    ctx.fillStyle = "#22405a";
    ctx.beginPath();
    ctx.moveTo(cx - 55, cy + 55);
    ctx.quadraticCurveTo(cx - 10, cy + 10, cx + 55, cy - 30);
    ctx.quadraticCurveTo(cx + 30, cy + 10, cx - 20, cy + 70);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#101418";
    ctx.beginPath();
    ctx.moveTo(cx + 5, cy - 10);
    ctx.lineTo(cx + 22, cy - 52);
    ctx.lineTo(cx + 34, cy - 12);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx + 30, cy + 8);
    ctx.lineTo(cx + 52, cy - 30);
    ctx.lineTo(cx + 58, cy + 6);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#c0392b";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 60, cy - 55);
    ctx.lineTo(cx + 20, cy + 15);
    ctx.stroke();
    ctx.fillStyle = COLORS.ink;
    ctx.font = "bold 17px serif";
    ctx.fillText("潮汐圖", cx - 32, cy - 72);
    ctx.font = "13px serif";
    ctx.fillText("缺口", cx + 28, cy + 42);
    ctx.restore();
    R.drawSpotLabel("潮汐圖", cx, cy - 108, hover === "chart");
  };

  R.drawCat = function (puzzle, time) {
    const cx = SPOTS.cat.x;
    const cy = SPOTS.cat.y;
    ctx.save();
    ctx.fillStyle = COLORS.cat;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 42, 26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx - 30, cy - 14, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - 44, cy - 28);
    ctx.lineTo(cx - 38, cy - 44);
    ctx.lineTo(cx - 30, cy - 30);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - 24, cy - 30);
    ctx.lineTo(cx - 18, cy - 44);
    ctx.lineTo(cx - 12, cy - 28);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx + 34, cy + 8);
    ctx.quadraticCurveTo(cx + 62, cy - 6, cx + 56, cy - 34 + Math.sin(time * 2) * 4);
    ctx.lineWidth = 8;
    ctx.strokeStyle = COLORS.cat;
    ctx.stroke();
    ctx.fillStyle = "#ffd94e";
    ctx.beginPath();
    ctx.arc(cx - 34, cy - 16, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,0.9)";
    ctx.beginPath();
    ctx.arc(cx - 34, cy - 16, 2, 0, Math.PI * 2);
    ctx.fill();
    if (puzzle.done) {
      ctx.fillStyle = "#9fb6cc";
      ctx.font = "bold 18px sans-serif";
      ctx.fillText("Z z z", cx + 30, cy - 40);
    }
    ctx.restore();
    ctx.fillStyle = "#d9c9a0";
    ctx.font = "bold 15px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Barnacle", cx, cy - 52);
    ctx.textAlign = "left";
  };

  R.drawNora = function (nora, puzzle) {
    const x = nora.x;
    const y = nora.y;
    const bob = nora.moving ? Math.sin(nora.walkPhase) * 3 : 0;
    const dir = nora.facing;
    ctx.save();
    ctx.translate(x, y + bob);
    ctx.fillStyle = "rgba(0,0,0,0.4)";
    ctx.beginPath();
    ctx.ellipse(0, 4, 34, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = COLORS.coat;
    ctx.beginPath();
    ctx.moveTo(-16, -78);
    ctx.quadraticCurveTo(-26, -20, -24, 0);
    ctx.lineTo(24, 0);
    ctx.quadraticCurveTo(26, -20, 16, -78);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#24303d";
    ctx.fillRect(-26, -52, 52, 8);
    ctx.fillStyle = COLORS.brass;
    ctx.fillRect(-4, -52, 8, 8);
    ctx.fillStyle = COLORS.skin;
    ctx.beginPath();
    ctx.arc(0, -92, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#2a1f14";
    ctx.beginPath();
    ctx.arc(0, -96, 13, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = "#1e2a38";
    ctx.beginPath();
    ctx.ellipse(0, -102, 30, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -106, 14, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = COLORS.gold;
    ctx.beginPath();
    ctx.arc(dir * 26, -40, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#8a6414";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(dir * 26, -40, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#fff3c4";
    ctx.beginPath();
    ctx.arc(dir * 26, -40, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = "#d9c9a0";
    ctx.font = "bold 16px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Nora", x, y - 128);
    ctx.textAlign = "left";
  };

  R.drawRain = function (world) {
    ctx.strokeStyle = "rgba(180, 200, 230, 0.35)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (const drop of world.rain) {
      ctx.moveTo(drop.x, drop.y);
      ctx.lineTo(drop.x - 4, drop.y + drop.len);
    }
    ctx.stroke();
  };

  R.drawSpotLabel = function (text, x, y, active) {
    if (!active) return;
    ctx.save();
    ctx.font = "bold 18px sans-serif";
    const w = ctx.measureText(text).width + 20;
    ctx.fillStyle = "rgba(10, 12, 20, 0.85)";
    roundRect(ctx, x - w / 2, y - 16, w, 28, 6);
    ctx.fill();
    ctx.strokeStyle = COLORS.gold;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = COLORS.goldBright;
    ctx.textAlign = "center";
    ctx.fillText(text, x, y + 4);
    ctx.restore();
  };

  R.drawHUD = function (inventory, dialogue, muted, showHelp) {
    ctx.fillStyle = "#14161f";
    ctx.fillRect(0, FLOOR_Y, VIEW_W, VIEW_H - FLOOR_Y);
    ctx.fillStyle = COLORS.brass;
    ctx.fillRect(0, FLOOR_Y, VIEW_W, 3);
    ctx.fillStyle = "#d9c9a0";
    ctx.font = "bold 17px sans-serif";
    ctx.fillText("物品", 24, FLOOR_Y + 46);
    for (let i = 0; i < inventory.items.length; i++) {
      const id = inventory.items[i];
      const sx = 470 + i * 110;
      const sy = FLOOR_Y + 8;
      ctx.fillStyle = inventory.selected === id ? "#3a2f1d" : "#232742";
      roundRect(ctx, sx, sy, 96, 64, 8);
      ctx.fill();
      ctx.strokeStyle = inventory.selected === id ? COLORS.gold : "#5a5a68";
      ctx.lineWidth = inventory.selected === id ? 3 : 2;
      ctx.stroke();
      R.drawItemIcon(id, sx + 48, sy + 28);
      ctx.fillStyle = "#e8d9a8";
      ctx.font = "15px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(ITEM_NAMES[id], sx + 48, sy + 58);
      ctx.textAlign = "left";
    }
    ctx.fillStyle = "#9fb6cc";
    ctx.font = "15px sans-serif";
    ctx.fillText(muted ? "M：已靜音" : "M：靜音", 1060, FLOOR_Y + 26);
    ctx.fillText("Esc：重設", 1060, FLOOR_Y + 46);
    ctx.fillText("I：說明", 1060, FLOOR_Y + 66);
    if (showHelp) {
      ctx.fillStyle = "rgba(10, 12, 20, 0.92)";
      roundRect(ctx, 340, 180, 600, 220, 12);
      ctx.fill();
      ctx.strokeStyle = COLORS.gold;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = COLORS.goldBright;
      ctx.font = "bold 26px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("玩法", 640, 224);
      ctx.fillStyle = "#e8d9a8";
      ctx.font = "19px sans-serif";
      ctx.fillText("㩒場景任何位：Nora 行過去", 640, 268);
      ctx.fillText("㩒 hotspot：行過去再用", 640, 300);
      ctx.fillText("㩒物品再㩒 hotspot：使用物品", 640, 332);
      ctx.fillText("目標：點着大燈，對準礁石缺口", 640, 364);
      ctx.textAlign = "left";
    }
    if (dialogue.visible()) {
      ctx.fillStyle = "rgba(8, 10, 18, 0.92)";
      roundRect(ctx, 90, 528, 1100, 106, 12);
      ctx.fill();
      ctx.strokeStyle = COLORS.gold;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = COLORS.goldBright;
      ctx.font = "bold 20px sans-serif";
      ctx.fillText(dialogue.name, 120, 560);
      ctx.fillStyle = "#ffffff";
      ctx.font = "24px sans-serif";
      const lines = wrapText(ctx, dialogue.text, 1030);
      lines.forEach((ln, i) => {
        ctx.fillText(ln, 120, 592 + i * 30);
      });
    }
  };

  R.drawItemIcon = function (id, x, y) {
    ctx.save();
    ctx.translate(x, y);
    if (id === "key") {
      ctx.strokeStyle = COLORS.copper;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(-12, 0, 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-3, 0);
      ctx.lineTo(20, 0);
      ctx.moveTo(14, 0);
      ctx.lineTo(14, 8);
      ctx.moveTo(20, 0);
      ctx.lineTo(20, 8);
      ctx.stroke();
    } else if (id === "oil") {
      ctx.fillStyle = COLORS.brass;
      ctx.beginPath();
      ctx.moveTo(-16, -8);
      ctx.lineTo(10, -8);
      ctx.lineTo(16, 4);
      ctx.lineTo(16, 14);
      ctx.lineTo(-16, 14);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#8a6414";
      ctx.fillRect(-6, -16, 12, 8);
      ctx.fillStyle = "#fff3c4";
      ctx.beginPath();
      ctx.arc(-8, 2, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (id === "wick") {
      ctx.strokeStyle = "#f2e3b8";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-18, 12);
      ctx.quadraticCurveTo(0, -16, 18, 8);
      ctx.stroke();
      ctx.fillStyle = "#d99a1f";
      ctx.beginPath();
      ctx.arc(18, 8, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  R.drawTitle = function () {
    ctx.fillStyle = "rgba(8, 12, 24, 0.88)";
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    ctx.fillStyle = COLORS.goldBright;
    ctx.font = "bold 72px serif";
    ctx.textAlign = "center";
    ctx.fillText("SALTWIND LIGHT", 640, 220);
    ctx.fillStyle = "#e8d9a8";
    ctx.font = "30px serif";
    ctx.fillText("守塔人第一晚", 640, 280);
    ctx.fillStyle = "#ffffff";
    ctx.font = "22px sans-serif";
    ctx.fillText("暴風雨將至，Meridian Star 號正駛向暗礁。", 640, 350);
    ctx.fillText("㩒場景行路，㩒 hotspot 用嘢，點返盞燈。", 640, 388);
    ctx.fillStyle = COLORS.gold;
    ctx.font = "bold 26px sans-serif";
    ctx.fillText("㩒 Enter 或者點擊開始", 640, 470);
    ctx.textAlign = "left";
  };

  R.drawEnding = function () {
    ctx.fillStyle = "rgba(8, 12, 24, 0.72)";
    ctx.fillRect(0, 0, VIEW_W, 300);
    ctx.fillStyle = COLORS.goldBright;
    ctx.font = "bold 40px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Meridian Star 安全通過。燈塔亮返喇。", 640, 130);
    ctx.fillStyle = "#ffffff";
    ctx.font = "24px sans-serif";
    ctx.fillText("Nora 守住咗第一晚。㩒 Esc 重新開始。", 640, 185);
    ctx.textAlign = "left";
  };

  return R;
}
