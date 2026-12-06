[![best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Teachanjc/best-point-and-click-game-20261206-2000-bot/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Teachanjc/best-point-and-click-game-20261206-2000-bot/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

# SALTWIND LIGHT — 守塔人第一晚

原創 point-and-click 冒險遊戲。燈塔守塔人 Nora 接手燈塔第一晚，暴風雨將至，Meridian Star 號正駛向暗礁。燈熄咗三晚，Nora 要喺船撞礁之前重新點亮大燈：加油、開海員箱搵新燈芯、換芯點燈、讀潮汐圖、轉動光束對準礁石缺口。燈塔貓 Barnacle 會記得你做過乜。

## 玩法

- 滑鼠㩒場景任何位：Nora 行過去
- 滑鼠㩒 hotspot（大透鏡、海員箱、潮汐圖、貓）：行過去再用
- 滑鼠㩒 inventory 物品再㩒 hotspot：使用物品
- `I`：說明　`Esc`：重設　`M`：靜音　`Enter`：開始

## 本地運行

```sh
cd game
python3 -m http.server 8000
```

然後用桌面瀏覽器開 http://localhost:8000/ 。遊戲係純靜態檔案，離線玩得，唔需要任何外部資源。

## 檔案結構

- `game/index.html` — canvas 入口
- `game/style.css` — 頁面置中、深色背景
- `game/src/config.js` — 全部數值常數、對白文字、配色
- `game/src/random.js` — 可 seed 隨機數（截圖 staging 用）
- `game/src/input.js` — 滑鼠＋鍵盤狀態、游標
- `game/src/audio.js` — WebAudio 合成音效同音樂
- `game/src/world.js` — 場景佈局、hotspot 範圍、雨同閃電
- `game/src/dialogue.js` — 對白顯示
- `game/src/inventory.js` — inventory 物品狀態
- `game/src/puzzle.js` — 謎題狀態機
- `game/src/render.js` — 全部 canvas 畫圖
- `game/src/main.js` — game loop、狀態機（title／play／ending）
- `main.ts` — 將 `game/` 同 `screenshots/` 寫去 output，寫 `dossier.json`
- `screenshots/` — 四張真 render 截圖（1280x720）
