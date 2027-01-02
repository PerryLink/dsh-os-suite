# dsh-os-registry

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **社群專案。與 DeepSeek 無隸屬、贊助或背書關係。** Apache-2.0，無 SLA、無擔保。
> npm 最新已發布版本：`0.2.6`；倉庫當前版本：`0.2.7`（尚未發布至 npm）。

給 DSH Agent 啟動的 dev server 分配連接埠、登記租約、到期自動回收的本地服務註冊表。

## 為什麼

Agent 驗證改動時常同時啟動多個 dev server，容易造成連接埠衝突或遺留背景程序。`dsh-os-registry` 將連接埠歸屬與租約到期時間轉為可查詢的本地記錄：啟動前呼叫 `service_register`，結束時呼叫 `service_stop`，當機則由 TTL 自動回收。

## 安裝

需求：Node.js `^24.22.3 || >=26.13.1`、DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`（純 ESM + JSDoc，無建置步驟）。

從 npm 安裝已發布版本（最新 `0.2.6`）：

```sh
dsh plugin --profile <name> add dsh-os-registry
```

或從本倉庫本地安裝（倉庫當前版本 `0.2.7`，尚未發布）：

```sh
dsh plugin --profile <name> add ./packages/dsh-os-registry
```

## 三個工具

- `service_register`：預留指定連接埠或從預設 `4100-4199` 池分配最小可用連接埠，登記 `name`、`owner`、`ttlMs`（預設 `1800000`）與可選 `pid`。
- `service_list`：列出目前活躍服務並自動清理過期租約。
- `service_stop`：依 `id` 或 `port` 主動釋放服務租約。

## 權限與資料

- 純記憶體註冊表（`src/core.js` 無 `@deepseek-ai/*` 相依），不操作系統程序、不連網、不寫檔、不含金鑰。
- 重啟 DSH 後記憶體租約清空。

## 限制

- 僅提供建議性登記，不綁定 socket、不偵測系統實際佔用、也不終止行程。
- 單一程序記憶體態，不跨程序共享。
- TTL 依本機時鐘計算，無心跳檢測。

## 命名核驗

初次發布前已完成 npm 與 GitHub 命名核驗。

## 授權

Apache-2.0，詳見 [LICENSE](./LICENSE)。社群專案，非 DeepSeek 官方產品。

## DSH 相容性

已適配 DeepSeek Harness `0.4.0-rc.1`（`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`）。
