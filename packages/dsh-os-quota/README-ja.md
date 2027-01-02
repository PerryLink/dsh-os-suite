# dsh-os-quota

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> コミュニティプロジェクト（DeepSeek とは無関係）。Apache-2.0、SLA なし。
> リポジトリ現在版 `0.2.7`（未公開）、npm 最新公開版 `0.2.6`。

DSH エージェント向けの token・ジョブ・ディスク予算ガバナンスプラグインです。アドミッション判定、オプトイン強制ゲート、自動セッション計測、コンテキスト圧ゲートを提供します。

## 背景

スコープ単位の予算台帳と `ok`/`soft`/`hard` 判定を補完します。既定は助言モードで、設定を有効にした場合のみホストフックへ接続します。

## インストール

npm 公開版（最新 `0.2.6`）をインストール：

```sh
dsh plugin --profile <name> add dsh-os-quota
```

リポジトリ版（`0.2.7`、未公開）をローカルからインストール：

```sh
npm install
node --test packages/dsh-os-quota/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-quota
```

設定キー：`limits`、`softRatio`、`windowMs`、`scopes`、`enforce`、`autoMeter`、`scopeOf`、`pressureLimit`、`killJobs`。

## ツール

7 ツールを登録：`quota_status`、`quota_set`、`quota_admit`、`quota_consume`、`quota_enforce_status`、`quota_meter_status`、`quota_pressure_status`。

## 実行前強制（オプトイン）

`enforce: true`（任意で `scopeOf`）で `tools/pre-execute` ゲートを有効化します。

## 自動セッション計測（オプトイン）

`autoMeter: true` でセッションイベントのトークン使用量を重複排除して自動計上します。

## コンテキスト圧ゲート（オプトイン）

`pressureLimit` 超過時にツール呼び出しを拒否し、`killJobs: true` で実行中ジョブ停止を要求します（LLM リクエストは中断しません）。

## 権限とデータ

純メモリ台帳。通信・ファイル書込・シークレット保持なし。

## 制限事項（MVP）

既定は助言のみ。サンドボックスや認可の代替ではなく、単一プロセス・メモリ保持のみです。

## 命名確認（2026-11-14）

初回公開前に npm・GitHub の命名確認を実施済みです。

## 開発

```sh
node --test packages/dsh-os-quota/test/*.test.js
node --check packages/dsh-os-quota/src/*.js
```

## ライセンス

Apache-2.0（[LICENSE](./LICENSE) 参照）。コミュニティプロジェクトであり DeepSeek 公式製品ではありません。

## DSH 互換性

DeepSeek Harness `0.4.0-rc.1` 対応（`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`）。
