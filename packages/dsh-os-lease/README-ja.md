# dsh-os-lease

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **コミュニティプロジェクト。DeepSeek との提携・後援・公式承認はありません。** Apache-2.0、SLA なし・無保証。
> npm 最新公開版：`0.2.6`、リポジトリ現在版：`0.2.7`（未公開）。

並列 DSH エージェント向けのワークスペースパスリース、差し替え可能ロック、複数ファイル変更計画プラグインです。既定は dry-run、`apply: true` と `root` 指定時のみ原子的書き込みとジャーナルロールバックを行います。

## 背景：worktree は分離であり協調ではない

`git worktree` はビルド分離を担いますが、同一ワークスペースの同時編集は協調しません。リースによるパス排他とパッチセットの 2 フェーズ計画で補完します。

## インストール

npm 公開版（最新 `0.2.6`）をインストール：

```sh
dsh plugin --profile <name> add dsh-os-lease
```

リポジトリ版（`0.2.7`、未公開）をローカルからインストール：

```sh
npm install
node --test packages/dsh-os-lease/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-lease
```

設定キー：`apply`、`root`、`verifyBefore`、`lockProvider`、`lockTtlMs`、`lockOwner`。

## ツール

4 ツールを登録し `./apply` と `./lock` を公開します：

- `workspace_lease`：TTL 付きパスセグメント排他リースの取得・更新・解放。
- `workspace_apply`：複数ファイルパッチセットの準備・確定（既定 dry-run、`apply: true` + `root` で原子書込）。
- `workspace_rollback`：ジャーナルからべき等にロールバック。
- `workspace_status`：アクティブなリースとパッチセット状態を確認（ファイル本文は非出力）。

## 権限とデータ

- 既定モードではディスク I/O なし。実書込時は正規化 `root` と `<root>/.dsh-os-lease/` のみに限定しシンボリックリンクを拒否します。
- リースはメモリ保持、ジャーナルとロックはディスクに保持されます。

## 制限事項

- 既定は計画のみ。クロスホストロックの前提は [`docs/cross-host-locks.md`](docs/cross-host-locks.md) を参照。
- ファイル単位の原子性であり複数ファイル一括クラッシュ原子ではありません。ロールバック後のジャーナルは手動削除が必要です。

## 命名確認

2026-11-14 に npm と GitHub の命名確認を実施済みです。

## テスト

```sh
node --test packages/dsh-os-lease/test/*.test.js
```

## ライセンス

[Apache-2.0](./LICENSE)。独立コミュニティプロジェクトであり DeepSeek 公式製品ではありません。

## DSH 互換性

DeepSeek Harness `0.4.0-rc.1` 対応（`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`）。
