# dsh-os-trace

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **社群專案。與 DeepSeek 無隸屬、贊助或背書關係。** Apache-2.0，無 SLA、無擔保。
> npm 最新已發布版本：`0.2.7`；倉庫當前版本：`0.2.8`（尚未發布至 npm）。

為 DSH Agent 執行提供因果稽核與防竄改證據包：沿 `parentId` 串接父子鏈、寫入 SHA-256 雜湊鏈，並支援匯出、脫敏、HMAC-SHA256 簽章與校驗。

## 為什麼

平鋪的 session 日誌難以回答跨 tool/subagent/job 的因果關係與防竄改證明。`dsh-os-trace` 在日誌之上提供可解釋、可驗證的證據層，並附帶離線 OTLP/JSON 與 W3C `traceparent` 互操作。

## 安裝

需求：Node.js `^24.22.3 || >=26.13.1`、DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`。

從 npm 安裝已發布版本（最新 `0.2.7`）：

```sh
dsh plugin --profile <name> add dsh-os-trace
```

或從本倉庫本地安裝（倉庫當前版本 `0.2.8`，尚未發布）：

```sh
dsh plugin --profile <name> add ./packages/dsh-os-trace
```

外掛設定支援 `ingest`（預設 `true`）、`dataFile`、`spans` 與 `secret`（缺省讀取 `TESTATUM_KEY`）。

## 五個工具

- `trace_query`：依 session、kind、status、agentPath 或時間篩選 span。
- `trace_why`：沿 `parentId` 回溯目標 span 的因果鏈。
- `trace_export`：匯出 v1 雜湊鏈證據包，支援 `redact` 脫敏與 `sign: true` 簽章。
- `trace_verify`：校驗雜湊鏈與簽章完整性，指出首個損壞 span。
- `trace_live_status`：回報即時採集狀態、已入鏈數量與執行中 span。

## OTLP/JSON 與 W3C `traceparent` 互操作（離線）

透過 `./otlp`、`./w3c` 與 `dsh-os-trace` CLI 支援 v1 證據包、OTLP/JSON 與 `traceparent` 行格式的離線轉換，不含 OTLP/gRPC、protobuf 或自動上報。

## 證據格式

每條已完成 span 依接入順序以 `sha256(prevHash + canonicalJson(spanWithoutHash))` 封鏈；開啟 `sign: true` 時以共享密鑰產生 HMAC-SHA256 `signature`。

## 權限與資料

- 唯讀訂閱事件（`ingest`），僅於啟動時選擇性讀取 `dataFile` 或 `spans`。
- 外掛工具不寫檔、不連網、不啟子程序；CLI 僅在指定 `--out` 時寫入檔案。
- `secret` / `TESTATUM_KEY` 不寫入日誌或證據包。

## 限制

- 僅提供離線 OTLP/JSON 與 `traceparent` 字串互操作，不接 OTel 執行期。
- 執行中的 span 須待結束後才進入雜湊鏈；單一程序記憶體態且無容量淘汰策略。
- HMAC 為共享密鑰 MAC，並非公開透明日誌。

## 命名核驗

初次發布前已完成 npm 與 GitHub 命名核驗。

## 開發

```sh
node --test packages/dsh-os-trace/test/*.test.js
node --check packages/dsh-os-trace/src/*.js
```

## 授權

Apache-2.0，詳見 [LICENSE](./LICENSE)。獨立社群專案，非 DeepSeek 官方產品。

## DSH 相容性

已適配 DeepSeek Harness `0.4.0-rc.1`（`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`）。
