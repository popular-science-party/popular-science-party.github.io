# popular-science-party（PSP 教具網站）

給國中小師生用的互動科學教具網站，用 GitHub Pages 發佈：https://popular-science-party.github.io/
一律用繁體中文回應與撰寫說明；程式碼、指令、檔名維持原文。

## 結構

- `index.html`：首頁，教具清單來自 `psp.js` 的 `PSP.TOOLS`
- `sun-observer/`、`mohs-hardness/`、`em-accelerator/`：各教具，單一 HTML 內含全部程式
- `config.js`：全站設定（收資料後台網址、老師登入用的 Google OAuth 用戶端 ID）
- `psp.js`：教具清單與呼叫收資料後台的共用程式
- `teacher/`：老師專區（登入、開課、看學生資料）；`privacy/`：隱私權政策
- `_tests/`：驗收測試（底線開頭，不會被發佈）

## 上線方式（最重要）

**`main` 一有變動，網站就立刻更新，學生和老師馬上看到。**

- 只在自己的工作分支（`claude/...`）上改，不要直接 commit 或 push 到 `main`。
- 不要 `git push --force`、不要刪除任何遠端分支、不要改寫已推送的歷史。
- 不要合併 PR、不要改 GitHub 設定（分支保護、Pages、Actions、Secrets）。合併由使用者決定。

## 收工前一定要做

1. 跑 `node --test _tests/site.test.mjs`，全部通過才算完成。雲端工作階段的 Stop hook 會自動擋下沒過的情況。
2. 不准為了讓測試通過而刪除、跳過或放寬測試；測試本身有錯，就在回報中說明，讓使用者決定。
3. 最後回報要寫：改了什麼、測試結果、哪些沒辦法驗證（例如 3D 畫面、手機操作、真的送出資料）、需要使用者做的事。

## 禁區與不能復原的操作

- **學生個資**：不要讀取、產生或摘要真實學生資料。遇到疑似學生資料只標出位置。
- **收資料後台**：`config.js` 的 `uploadUrl` 是正式的課堂資料後台。測試時不要對它送出任何資料（不按「送出」「開課」，不呼叫 `PSP.api`），否則假資料會混進學生資料。
- **`config.js`**：不要改 `uploadUrl`、`googleClientId` 的值；改了會讓全站收不到資料、老師無法登入。需要改就先問。
- **`teacher/`、`privacy/`**：牽涉登入與隱私權說明，改動前先問使用者。
- **3D 模型與授權**：不要刪除或覆蓋 `.glb` 檔；`mohs-hardness/mineral-refs.js` 和頁面上的 CC BY 來源標示要保留。
- **新教具要上傳資料**：`psp.js` 的 `upload: true` 需要後台 `Code.gs` 有同一個 id；後台不在這個 repo，請在回報中提醒使用者自己處理。

## 寫法

- 優先用原生的現代網頁寫法（如 `<dialog>`、Popover、Container Queries、View Transitions），依目標瀏覽器加備援；不要引入可用原生功能取代的第三方套件，也不要加建置流程或 package.json。
- 路徑一律用相對路徑（例如 `../config.js`），不要寫死網域或本機路徑。
- 介面文字用繁體中文，對象是國中小學生，用語要淺白。
