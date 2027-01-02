<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-os-suite-hero-zh-dark.webp">
  <img src="docs/assets/dsh-os-suite-hero-zh-light.webp" width="100%" alt="dsh-os-suite 配圖：為 DSH 補上神經系統的六個治理外掛——637 條真實 span 校驗成 SHA-256 雜湊鏈">
</picture>

# dsh-os-suite

**DSH（DeepSeek Harness）缺少的那一層，由六個治理外掛補上：因果稽核、工作區租約、建議性配額、評測門禁、能力目錄與服務登記。**

*誰在執行、消耗了什麼、為何發生、當機後如何續作、誰能做 X、一次改動是否讓情況變差 —— 六個 `defineTool` 套件共 26 個工具，核心邏輯離線可測，另有 5 項宿主服務整合測試，倉庫當前版本 `0.2.8`。*

最近一次核驗：DeepSeek Harness `dsh-v0.4.1-alpha.1`（2027-01-02，6 套件 26 工具已對齊 PTC 預設模式 `output.schema` / 唯讀 `isConcurrencySafe` 與 Node `^24.22.3 || >=26.13.1`）。

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[安全](SECURITY.md) · [貢獻](CONTRIBUTING.md) · [變更日誌](CHANGELOG.md) · [授權條款](LICENSE)

</div>

> **社群專案。與 DeepSeek 無隸屬關係，也未獲其贊助或背書。**
> Apache-2.0，無 SLA、無擔保。早期 MVP；npm 最新已發布版本為 `0.2.7`（2026-12-29），倉庫當前版本為 `0.2.8`（待發布）。

DSH 已具備 Agent OS 的器官 —— session、工具、agent 迴圈、沙箱、審批、job、team、worktree、MCP。它缺少的是**神經系統**：誰在執行、消耗了什麼、為何發生、當機後如何續作、誰能做 X、一次改動是否讓情況變差。這六個套件專注補上這一層。

## 包含的套件

| 套件 | 補上的缺口 | 工具 |
|---|---|---|
| [`dsh-os-trace`](packages/dsh-os-trace/) | 因果稽核與防竄改證據包 | `trace_query`、`trace_why`、`trace_export`、`trace_verify`、`trace_live_status` |
| [`dsh-os-lease`](packages/dsh-os-lease/) | 工作區租約意圖與多檔事務計畫 | `workspace_lease`、`workspace_apply`、`workspace_rollback`、`workspace_status` |
| [`dsh-os-quota`](packages/dsh-os-quota/) | 建議性 token/job/磁碟預算與准入決策 | `quota_status`、`quota_set`、`quota_admit`、`quota_consume`、`quota_enforce_status`、`quota_meter_status`、`quota_pressure_status` |
| [`dsh-os-eval`](packages/dsh-os-eval/) | 回歸評測門禁：用例、基線、CI 判定 | `eval_run`、`eval_watch`、`eval_gate`、`eval_report` |
| [`dsh-os-catalog`](packages/dsh-os-catalog/) | 面向工具/外掛/MCP 的意圖型能力目錄 | `capability_search`、`capability_preflight`、`capability_register` |
| [`dsh-os-registry`](packages/dsh-os-registry/) | 面向開發伺服器的本地服務與連接埠登記 | `service_register`、`service_list`、`service_stop` |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-os-suite-flow-v5-dark.svg">
  <img src="docs/assets/dsh-os-suite-flow-v5-light.svg" width="100%" alt="dsh-os-suite 架構圖：六個套件透過 defineTool 註冊 26 個工具">
</picture>

*架構：六個套件 → 26 個工具 → 統一唯讀視圖；所有語系共用同一張結構圖。*

## 狀態（2027-01-02）

- **288/288 項測試通過**（`npm test`；六個套件）。
- **分支保護**：`main` 要求 PR、CI/CodeQL 檢查通過、分支為最新；禁止強推與刪除。
- **發布來源證明**：已發布的 GitHub release 附帶 `.intoto.jsonl` 資產，由 npm attestation 生成。
- **發布鑑權**：npm Trusted Publishing（OIDC），`v0.2.7` 已驗證；詳見 [`docs/trusted-publishing.md`](docs/trusted-publishing.md)。
- **宿主服務整合**：5 項測試掛載真實 DSH `0.3.0-rc.4` 服務套件，執行 `npm run test:integration`。
- **覆蓋率門禁**：行 85% / 函式 80% / 分支 70%（`npm run test:coverage`）。
- **26 個工具**透過 `defineTool` 註冊；六個入口均可於 fake Cordis context 下 import 並 `apply()`。
- **命名已核驗**：見 [NAME-CHECK.md](NAME-CHECK.md)。
- **發布前稽核**：[AUDIT.md](AUDIT.md)（歷史記錄，三項發現已於 `0.2.x` 修復）。
- **版本狀態**：npm 最新已發布版本為 `0.2.7`（2026-12-29）；倉庫當前版本 `0.2.8` 已完成相容準備、尚未發布。

## 安裝

```sh
dsh plugin --profile web add dsh-os-trace
dsh plugin --profile web add dsh-os-lease
dsh plugin --profile web add dsh-os-quota
dsh plugin --profile web add dsh-os-eval
dsh plugin --profile web add dsh-os-catalog
dsh plugin --profile web add dsh-os-registry
```

## 快速上手

![dsh-os-suite 測試執行示範](docs/assets/dsh-os-suite-demo.gif)

```sh
npm install
npm test

# 不發布，只查看單一套件 tarball 內容
cd packages/dsh-os-trace && npm pack --dry-run
```

每個套件均包含 `src/`、`cordis.patch.yml`、11 份標準 README、`DESIGN.md`、`LICENSE`，並宣告 `dsh.bundle.patch` 與 `engines.dsh`。

## 設計規則

- 核心邏輯（`src/core.js`）**不** import 任何 `@deepseek-ai/*`；測試離線執行。
- 外掛入口只註冊工具並呼叫 core。
- 每個工具均明確宣告 `parameters` 與 `output` schema。
- 文件僅描述實際實作的功能；mock 與限制明列於各套件 README。
- core 不連網、不寫檔、不含金鑰。

## 授權

Apache-2.0。各套件的 `LICENSE` 見套件目錄。
