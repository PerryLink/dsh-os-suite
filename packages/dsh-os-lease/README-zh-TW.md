# dsh-os-lease

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **社群專案。與 DeepSeek 無隸屬、贊助或背書關係。** Apache-2.0，無 SLA、無擔保。
> npm 最新已發布版本：`0.2.7`；倉庫當前版本：`0.2.8`（尚未發布至 npm）。

面向並行 DSH Agent 的工作區路徑租約、可插拔檔案鎖與多檔事務規劃，預設 dry-run，開啟 `apply: true` 與 `root` 後支援單檔原子寫入與 journal 回滾。

## 為什麼：worktree 負責隔離，不負責協調

`git worktree` 解決建置隔離，但不協調共享工作區中的並行編輯。租約提供路徑段邊界互斥與 TTL 過期，patchset 提供兩階段提交與可恢復日誌，兩者互補。

## 安裝

從 npm 安裝已發布版本（最新 `0.2.7`）：

```sh
dsh plugin --profile <name> add dsh-os-lease
```

或從本倉庫檢出目錄安裝（`0.2.8`，尚未發布）：

```sh
npm install
node --test packages/dsh-os-lease/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-lease
```

設定鍵支援：`apply`、`root`、`verifyBefore`、`lockProvider`、`lockTtlMs`、`lockOwner`。

## 工具

註冊四個工具並匯出 `./apply` 與 `./lock`：

- `workspace_lease`：申請、續期或釋放路徑段互斥租約。
- `workspace_apply`：暫存並提交多檔 patchset（預設僅回傳計畫，開啟 `apply: true` 與 `root` 後原子寫入並寫 journal）。
- `workspace_rollback`：依 journal 冪等還原備份並刪除新建檔案。
- `workspace_status`：查詢活躍租約與 patchset 狀態（不回顯檔案內容）。

## 權限與資料

- 預設模式無磁碟讀寫；開啟落盤後僅限規範 `root` 與 `<root>/.dsh-os-lease/`，拒絕符號連結。
- 租約存於記憶體，journal 與鎖留存於磁碟。

## 限制

- 預設僅規劃；跨主機鎖非強分散式鎖，詳見 [`docs/cross-host-locks.md`](docs/cross-host-locks.md)。
- 逐檔原子而非跨檔當機原子；拒絕符號連結與 `..`；回滾後 journal 須手動清理。

## 命名核驗

2026-11-14 已完成 npm 與 GitHub 命名核驗。

## 測試

```sh
node --test packages/dsh-os-lease/test/*.test.js
```

## 授權

[Apache-2.0](./LICENSE)。獨立社群專案，非 DeepSeek 官方產品。

## DSH 相容性

已適配 DeepSeek Harness `0.4.0-rc.1`（`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`）。
