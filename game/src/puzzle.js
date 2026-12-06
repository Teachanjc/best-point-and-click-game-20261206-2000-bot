import { BEAM_STEPS, BEAM_TARGET, LINES } from "./config.js";

export function createPuzzle(dialogue, inventory, audio) {
  const p = {
    examined: false,
    oiled: false,
    chestOpen: false,
    hasWick: false,
    wickFitted: false,
    lit: false,
    chartRead: false,
    beamIndex: 2,
    done: false,
  };
  p.stage = function () {
    if (p.done) return 6;
    if (p.lit) return p.chartRead ? 5 : 4;
    if (p.wickFitted) return 3;
    if (p.hasWick) return 3;
    if (p.oiled) return 2;
    if (p.examined) return 1;
    return 0;
  };
  function say(text) {
    dialogue.show("Nora", text, 6);
  }
  p.useLens = function (item) {
    if (p.done) {
      say(LINES.lensAligned);
      return;
    }
    if (item === "oil") return p.useOil();
    if (item === "wick") return p.useWick();
    if (item) {
      say(LINES.wrongItem);
      return;
    }
    if (!p.lit) {
      if (!p.examined) {
        p.examined = true;
        say(LINES.lensDark);
        return;
      }
      if (!p.oiled) {
        say(LINES.lensNeedOil);
        return;
      }
      if (!p.wickFitted) {
        say(LINES.lensNeedWick);
        return;
      }
      return;
    }
    p.rotateBeam();
  };
  p.useOil = function () {
    if (p.lit) {
      say(LINES.lensLitHint);
      return;
    }
    if (p.oiled) {
      say(LINES.lensOiled);
      return;
    }
    p.oiled = true;
    p.examined = true;
    audio.pickup();
    say(LINES.lensOiled);
  };
  p.useWick = function () {
    if (p.lit) {
      say(LINES.lensLitHint);
      return;
    }
    if (!p.oiled) {
      say(LINES.wickNeedOil);
      return;
    }
    p.wickFitted = true;
    p.lit = true;
    inventory.remove("wick");
    audio.ignite();
    say(LINES.lensWickFit);
  };
  p.useChest = function (item) {
    if (p.chestOpen) {
      say(LINES.chestEmpty);
      return;
    }
    if (item === "key") {
      p.chestOpen = true;
      p.hasWick = true;
      inventory.add("wick");
      audio.unlock();
      say(LINES.chestOpen);
      return;
    }
    if (item) {
      say(LINES.wrongItem);
      return;
    }
    say(LINES.chestLocked);
  };
  p.useChart = function (item) {
    if (item) {
      say(LINES.wrongItem);
      return;
    }
    if (!p.chartRead) {
      p.chartRead = true;
      say(LINES.chartUnread);
      return;
    }
    say(LINES.chartRead);
  };
  p.useCat = function () {
    audio.meow();
    if (p.done) {
      dialogue.show("Barnacle", LINES.catDone, 6);
    } else if (p.lit) {
      dialogue.show("Barnacle", LINES.catLit, 6);
    } else {
      dialogue.show("Barnacle", LINES.catEarly, 4);
    }
  };
  p.rotateBeam = function () {
    p.beamIndex = (p.beamIndex + 1) % BEAM_STEPS.length;
    audio.turn();
    if (p.beamIndex === BEAM_TARGET) {
      if (!p.chartRead) {
        say(LINES.chartHint);
        return;
      }
      p.done = true;
      audio.horn();
      dialogue.showSticky("Nora", LINES.ending);
      return;
    }
    say(LINES.lensTurn);
  };
  p.beamAngle = function () {
    return BEAM_STEPS[p.beamIndex];
  };
  p.reset = function () {
    p.examined = false;
    p.oiled = false;
    p.chestOpen = false;
    p.hasWick = false;
    p.wickFitted = false;
    p.lit = false;
    p.chartRead = false;
    p.beamIndex = 2;
    p.done = false;
    inventory.items = ["key", "oil"];
    inventory.selected = null;
  };
  return p;
}
