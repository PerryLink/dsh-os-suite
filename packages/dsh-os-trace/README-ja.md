# dsh-os-trace

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **コミュニティプロジェクト。DeepSeek との提携・後援・公式承認はありません。** Apache-2.0、SLA なし・無保証。
> npm 最新公開版：`0.2.7`、リポジトリ現在版：`0.2.8`（未公開）。

DSH エージェント実行向けの因果監査と改ざん検知エビデンスバンドル：span を親子因果グラフとして記録し、SHA-256 ハッシュチェーンで封緘・マスキング・署名・検証します。

## 背景

時系列のセッションログだけではツール・サブエージェント・ジョブ間の因果関係や改ざん有無を証明できません。本パッケージはオフライン OTLP/JSON と W3C `traceparent` 相互運用も含めた検証可能ビューを提供します。

## インストール

要件：Node.js `^24.22.3 || >=26.13.1`、DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`。

npm 公開版（最新 `0.2.7`）をインストール：

```sh
dsh plugin --profile <name> add dsh-os-trace
```

リポジトリ版（`0.2.8`、未公開）をローカルからインストール：

```sh
dsh plugin --profile <name> add ./packages/dsh-os-trace
```

設定キーは `ingest`（既定 `true`）、`dataFile`、`spans`、`secret`（未指定時は `TESTATUM_KEY`）をサポートします。

## 5 つのツール

- `trace_query`：session・kind・status・agentPath・時間範囲で span を検索。
- `trace_why`：`parentId` を辿って対象 span の因果経路を説明。
- `trace_export`：v1 ハッシュチェーンバンドルを出力（`redact` マスキング・`sign: true` HMAC 署名対応）。
- `trace_verify`：ハッシュチェーンと署名を検証し、破損した最初の span を報告。
- `trace_live_status`：ライブ収集状態・取り込み件数・実行中 span を確認。

## OTLP/JSON と W3C `traceparent` 相互運用（オフライン）

`./otlp`、`./w3c` および `dsh-os-trace` CLI でオフライン変換を提供します。OTLP/gRPC・protobuf・OTel Collector は対象外です。

## エビデンス形式

完了した span は取り込み順に `sha256(prevHash + canonicalJson(spanWithoutHash))` で連鎖します。`sign: true` では HMAC-SHA256 署名を付与します。

## 権限とデータ

- イベント購読（`ingest`）と起動時の `dataFile` / `spans` 読み取りのみ。
- プラグインツールはファイル書込・通信・子プロセス起動を行いません（CLI は `--out` 指定時のみ書込）。
- `secret` / `TESTATUM_KEY` は出力やログに含まれません。

## 制限事項

- オフライン OTLP/JSON および `traceparent` 文字列変換のみで OTel ランタイム非接続。
- 実行中 span は完了後にのみチェーンへ入り、単一プロセス・メモリ保持のみです。
- 共有鍵 HMAC は公開透明性ログではありません。

## 命名確認

初回公開前に npm・GitHub の命名確認を実施済みです。

## 開発

```sh
node --test packages/dsh-os-trace/test/*.test.js
node --check packages/dsh-os-trace/src/*.js
```

## ライセンス

Apache-2.0（[LICENSE](./LICENSE) 参照）。コミュニティプロジェクトであり、DeepSeek 公式製品ではありません。

## DSH 互換性

DeepSeek Harness `0.4.0-rc.1` 対応（`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`）。
