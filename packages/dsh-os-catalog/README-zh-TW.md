# dsh-os-catalog

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **社群專案。與 DeepSeek 無隸屬、贊助或背書關係。** Apache-2.0，無 SLA、無擔保。
> npm 最新已發布版本：`0.2.7`；倉庫當前版本：`0.2.8`（尚未發布至 npm）。

`dsh-os-catalog` 是一個 DSH 外掛，為 Agent 提供按「意圖」檢索的本地能力目錄，回傳工具、外掛、MCP、Skill 與命令的排序清單、權限、成本、健康狀態與命中理由。

## 為什麼

當 profile 載入數十個外掛後，Agent 的瓶頸在於不知道哪個能力符合任務意圖。`dsh-os-catalog` 將能力壓縮為 manifest（`id`、`intents`、`inputs`、`outputs`、`permissions`、`cost`、`health`），在呼叫前完成意圖檢索與預檢，但不取代工具 schema，也不直接執行工具。

## 安裝

從 npm 安裝已發布版本（最新 `0.2.7`）：

```sh
dsh plugin --profile <name> add dsh-os-catalog
```

或從本倉庫檢出目錄安裝（倉庫當前版本 `0.2.8`，尚未發布）：

```sh
npm install
node --test packages/dsh-os-catalog/test/*.test.js
dsh plugin --profile dev add ./packages/dsh-os-catalog
```

需求：Node `^24.22.3 || >=26.13.1`、DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`。可於執行期呼叫 `capability_register` 或在設定檔透過 `capabilities` 預先載入。

## 三個工具

- `capability_search`：依意圖關鍵字與條件檢索能力並回傳排序與命中理由。
- `capability_preflight`：呼叫前檢查能力是否已登記、健康度是否正常與權限是否滿足。
- `capability_register`：於執行期新增或更新能力 manifest。

## 權限與資料

- 純記憶體離線索引（`src/core.js` 無 `@deepseek-ai/*` 相依），不連網、不寫檔、不讀取密鑰。
- 重啟後動態登記項目清空，啟動時重新載入 `capabilities` 設定。

## 限制

- 採用確定性關鍵字與意圖評分，非向量語意搜尋。
- 僅提供建議性預檢，不執行工具亦不替代宿主權限策略。
- 單一程序記憶體態，無持久化儲存。

## 命名核驗

初次發布前已完成 npm 與 GitHub 命名核驗，詳見套件與根目錄核驗記錄。

## License

Apache-2.0，詳見 [LICENSE](./LICENSE)。

## 社群專案

獨立社群專案，與 DeepSeek 無隸屬關係，按現狀提供，無 SLA 或擔保。

## DSH 相容性

已適配 DeepSeek Harness `0.4.0-rc.1`（`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`）。
