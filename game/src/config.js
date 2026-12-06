export const VIEW_W = 1280;
export const VIEW_H = 720;
export const FLOOR_Y = 640;
export const WALK_SPEED = 300;
export const BEAM_STEPS = [-1.05, -0.62, -0.18, 0.3, 0.82];
export const BEAM_TARGET = 1;

export const COLORS = {
  wall: "#2b2f45",
  wallDark: "#1d2133",
  floor: "#5a4128",
  floorDark: "#43301d",
  gold: "#f2c14e",
  goldBright: "#ffe08a",
  brass: "#c9973f",
  copper: "#b87333",
  sea: "#0e2a3f",
  seaDark: "#081826",
  storm: "#9fb6cc",
  paper: "#e8d9a8",
  ink: "#3a2f1d",
  cat: "#141414",
  coat: "#31404f",
  skin: "#e8b98a",
  beam: "rgba(255, 214, 110, 0.55)",
  beamCore: "rgba(255, 236, 170, 0.85)",
};

export const SPOTS = {
  lens: { x: 880, y: 300, rx: 150, ry: 170, approach: { x: 700, y: 470 } },
  chest: { x: 205, y: 470, rx: 130, ry: 70, approach: { x: 330, y: 500 } },
  chart: { x: 1130, y: 170, rx: 95, ry: 110, approach: { x: 1010, y: 420 } },
  cat: { x: 330, y: 500, rx: 55, ry: 40, approach: { x: 420, y: 490 } },
};

export const LINES = {
  opening: "熄咗三晚，啲船仲係照樣嚟。",
  intro: "今晚係我接手燈塔嘅第一晚。風愈嚟愈大，Meridian Star 號正穿過霧海駛向暗礁——我一定要喺佢撞礁之前點返盞燈。",
  lensDark: "透鏡積滿塵，燈芯浸壞晒，舊油變晒質。淨係加油唔夠，要換條新燈芯先點得着。",
  lensNeedOil: "燈芯乾晒，要先加油，之後先換芯。",
  lensNeedWick: "油加咗，但舊燈芯爛晒，點唔着。要搵條新燈芯。",
  lensOiled: "油加滿喇。依家要搵條新燈芯。",
  lensWickFit: "新燈芯裝好，燈點着喇！但係光束照住懸崖，唔係海面。",
  lensTurn: "我轉動透鏡，光束慢慢移向另一邊。",
  lensAligned: "光束對準咗礁石之間嘅缺口！",
  lensLitHint: "燈着咗。光束方向唔啱——睇下牆上面嗰張潮汐圖先。",
  chestLocked: "海員箱鎖住咗。銅鎖閃閃發光，應該要用鑰匙開。",
  chestOpen: "開咗！入面有一條新燈芯，仲有一張舊守塔人留低嘅字條：「換芯先，唔好心急；記住餵貓。」",
  chestEmpty: "箱入面得返啲舊繩同海圖碎，冇其他嘢喇。",
  chestNeedKey: "鎖住咗。要搵條鑰匙先開到。",
  chartUnread: "潮汐圖上面畫住暗礁同安全水道。光束要對準礁石之間嘅缺口，先至引到船入安全水道。",
  chartRead: "記住喇：光束對準礁石之間嘅缺口。",
  chartHint: "海圖話：光束要對準礁石之間嘅缺口。轉動透鏡試下。",
  catEarly: "喵。",
  catLit: "喵——光返嚟喇，守塔人。",
  catDone: "Barnacle 踡喺我腳邊，呼呼大睡。",
  wrongItem: "呢樣嘢唔啱用喺呢度。",
  oilWrong: "油唔係倒喺呢度嘅。",
  keyWrong: "呢度冇鎖要開。",
  wickNeedOil: "新燈芯裝咗落去都係乾嘅——要先加油。",
  ending: "Meridian Star 安全通過。燈塔亮返喇。",
  endingSub: "Nora 守住咗第一晚。㩒 Esc 重新開始。",
  walkHint: "㩒場景任何位行路，㩒 hotspot 用嘢。",
};

export const ITEM_NAMES = {
  key: "黃銅鑰匙",
  oil: "油罐",
  wick: "新燈芯",
};
