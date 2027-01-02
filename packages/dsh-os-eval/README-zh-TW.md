# dsh-os-eval

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> 面向 DSH Agent 的回歸評測門禁：用例定義、基線對比與 CI 裁決。
> 倉庫當前版本 `0.2.8`（尚未發布至 npm）；npm 最新已發布版本 `0.2.7` · Apache-2.0 · 社群獨立專案，與 DeepSeek 無隸屬關係。

## 為什麼需要它

提示詞或工具變更可能導致靜默回歸。`dsh-os-eval` 提供宣告式用例、錄製與即時會話回放、p50 token 基線對比（>20% 觸發 `WARN`）以及 `PASS`/`WARN`/`FAIL` 門禁裁決。

## 安裝

從 npm 安裝已發布版本（最新 `0.2.7`）：

```sh
dsh plugin --profile <name> add dsh-os-eval
```

或從本倉庫本地安裝（`0.2.8`，尚未發布）：

```sh
npm install
node --test packages/dsh-os-eval/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-eval
```

外掛設定鍵：`cases` 與 `baselines`。

## 工具

註冊四個工具：`eval_run`、`eval_watch`、`eval_gate`、`eval_report`。

## 錄製會話 API（`dsh-os-eval/session`）

匯出 `evaluate`、`parseSessionJsonl`、`readSessionFile`、`replay`、`trajectoryOf`，支援離線 JSONL 解析與工具軌跡配對。

## 即時會話 API（`dsh-os-eval/live`）

匯出 `attach`、`evaluateLive`、`readLiveSession`、`snapshotToJsonl`，透過 `ctx.sessionQuery.readSession(sessionId)` 精確讀取單一會話。

## 即時監聽 API（`dsh-os-eval/watch`）

匯出 `createWatcher({ ctx, sessionId })`，於顯式 `attach()` 後監聽單一會話的 `session/event`，資料僅存於記憶體。

## 評分規則

`expect` 支援 `contains`、`equals`、`maxSteps`、`maxTokens`，任一不符或 runner 拋錯均判 `FAIL`。

## 權限與資料

無模型呼叫、無網路、無 shell；所有狀態存於記憶體，報告僅輸出摘要。

## 限制（0.2.8）

不支援 `.jsonl.zstd`、目錄掃描或非同步 runner；每用例僅保留最新一次結果，無持久化。

## 命名核驗（2026-11-14）

初次實作前已完成 npm 與 GitHub 命名核驗。

## 開發

```sh
node --test packages/dsh-os-eval/test/*.test.js
node --check packages/dsh-os-eval/src/*.js
```

## 授權

Apache-2.0，見 [LICENSE](./LICENSE)。獨立社群專案，非 DeepSeek 官方產品。

## DSH 相容性

已適配 DeepSeek Harness `0.4.0-rc.1`（`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`）。
