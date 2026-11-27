# F1 觀賽

給 iPhone 加到主畫面用的 F1 觀賽 PWA 試跑版（Muse 第二版：主畫面／22 位車手／Jolpica 賽程與積分）。

## 試用

GitHub Pages 網址（部署完成後）：

https://reallycan395-art.github.io/f1-pwa/

在 iPhone 的 Safari 開啟後，用「加入主畫面」安裝。若之前加過舊版，請先刪掉舊圖示再加一次，Service Worker 才會換成這一版。

## 說明

- 靜態檔都以相對路徑引用，可跑在 GitHub Pages 的子路徑（`/f1-pwa/`）下。
- `manifest.webmanifest` 與主畫面圖示是 v2 原文沒重貼的部分，依第一版補上；圖示依 Muse 提供的 SVG 匯出 180／192／512 PNG。
- 車手中文譯名為常用譯名，非正式官方譯名。賽程與積分來自 [Jolpica](https://api.jolpi.ca/)，失敗時改顯示本機快取。
