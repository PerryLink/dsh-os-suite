# dsh-os-quota

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> 社群專案，與 DeepSeek 無隸屬關係；Apache-2.0，無 SLA。
> 倉庫當前版本 `0.2.8`（尚未發布至 npm）；npm 最新已發布版本 `0.2.7`。

面向 DSH Agent 的 token、任務與磁碟預算治理外掛：提供准入判定、可選執行前攔截、自動會話計量與上下文壓力門禁。

## 為什麼

補上按作用域的預算帳本與准入決策（`ok`/`soft`/`hard`），預設為建議模式，僅於顯式設定後掛接宿主鉤子。

## 安裝

從 npm 安裝已發布版本（最新 `0.2.7`）：

```sh
dsh plugin --profile <name> add dsh-os-quota
```

或從本倉庫本地安裝（`0.2.8`，尚未發布）：

```sh
npm install
node --test packages/dsh-os-quota/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-quota
```

設定鍵：`limits`、`softRatio`、`windowMs`、`scopes`、`enforce`、`autoMeter`、`scopeOf`、`pressureLimit`、`killJobs`。

## 工具

註冊七個工具：`quota_status`、`quota_set`、`quota_admit`、`quota_consume`、`quota_enforce_status`、`quota_meter_status`、`quota_pressure_status`。

## 執行前攔截（可選）

開啟 `enforce: true`（可配 `scopeOf`）後掛接 `tools/pre-execute` 拒絕超額工具呼叫。

## 自動會話計量（可選）

開啟 `autoMeter: true` 後依 `sessionId + turn + step + type` 去重記錄會話 token 用量。

## 上下文壓力門禁（可選）

設定 `pressureLimit` 後於工具呼叫前檢查 `ctx.tokenMeter.contextPressure`，開啟 `killJobs: true` 可請求停止執行中任務。

## 權限與資料

純記憶體帳本，不連網、不寫檔、不含密鑰。

## 限制（MVP）

預設僅建議性准入；不替代沙箱或鑑權，亦不中斷 LLM 請求；重啟即清零。

## 命名核驗（2026-11-14）

初次實作前已完成 npm 與 GitHub 命名核驗。

## 開發

```sh
node --test packages/dsh-os-quota/test/*.test.js
node --check packages/dsh-os-quota/src/*.js
```

## 授權

Apache-2.0（見 [LICENSE](./LICENSE)）。獨立社群專案，非 DeepSeek 官方產品。

## DSH 相容性

已適配 DeepSeek Harness `0.4.0-rc.1`（`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`）。
