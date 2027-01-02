# dsh-os-eval

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> DSH エージェント向け回帰評価ゲート：ケース定義、ベースライン比較、CI 判定。
> リポジトリ現在版 `0.2.7`（未公開）、npm 最新公開版 `0.2.6` · Apache-2.0 · DeepSeek とは無関係のコミュニティプロジェクト。

## 背景

プロンプトやツールの変更によるトークン増加や指示破損を検知するため、宣言的ケース・録音／ライブセッション採点・p50 ベースライン比較・単一 `PASS`/`WARN`/`FAIL` 判定を提供します。

## インストール

npm 公開版（最新 `0.2.6`）をインストール：

```sh
dsh plugin --profile <name> add dsh-os-eval
```

リポジトリ版（`0.2.7`、未公開）をローカルからインストール：

```sh
npm install
node --test packages/dsh-os-eval/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-eval
```

設定キー：`cases`、`baselines`。

## ツール

`eval_run`、`eval_watch`、`eval_gate`、`eval_report` の 4 ツールを登録します。

## 録音セッション API（`dsh-os-eval/session`）

`evaluate`、`parseSessionJsonl`、`readSessionFile`、`replay`、`trajectoryOf` を提供します。

## ライブセッション API（`dsh-os-eval/live`）

`attach`、`evaluateLive`、`readLiveSession`、`snapshotToJsonl` により `ctx.sessionQuery.readSession(sessionId)` を単発読み取りします。

## ライブウォッチャー API（`dsh-os-eval/watch`）

`createWatcher({ ctx, sessionId })` は明示的な `attach()` 後のみ `session/event` をメモリ上で購読します。

## 採点ルール

`expect` の `contains`・`equals`・`maxSteps`・`maxTokens` をすべて満たす必要があり、例外は `FAIL` として記録されます。

## 権限とデータ

モデル呼び出し・ネットワーク通信・シェル実行なし。レポートはサマリーのみで、状態はメモリ保持のみです。

## 制限事項（0.2.7）

`.jsonl.zstd`・ディレクトリ探索・非同期ランナー非対応。ケースごとに最新 1 件のみ保持し永続化はありません。

## 命名確認（2026-11-14）

初回実装前に npm および GitHub の命名確認を実施済みです。

## 開発

```sh
node --test packages/dsh-os-eval/test/*.test.js
node --check packages/dsh-os-eval/src/*.js
```

## ライセンス

Apache-2.0（[LICENSE](./LICENSE) 参照）。独立コミュニティプロジェクトであり DeepSeek 公式製品ではありません。

## DSH 互換性

DeepSeek Harness `0.4.0-rc.1` 対応（`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`）。
