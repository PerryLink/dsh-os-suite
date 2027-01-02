# dsh-os-registry

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **コミュニティプロジェクト。DeepSeek との提携・後援・公式承認はありません。** Apache-2.0、SLA なし・無保証。
> npm 最新公開版：`0.2.7`、リポジトリ現在版：`0.2.8`（未公開）。

DSH エージェントが起動する開発サーバー向けのローカルサービス・ポート登録レジストリです。ポート割り当て、TTL リース登録、期限切れ自動回収を提供します。

## 背景

エージェントが複数の開発サーバーを同時に起動すると、ポート競合や終了忘れが発生します。`dsh-os-registry` は起動前に `service_register` でポートを確保し、終了時に `service_stop` で解放、障害時は TTL で回収するローカル台帳を提供します。

## インストール

要件：Node.js `^24.22.3 || >=26.13.1`、DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`（純 ESM + JSDoc、ビルド不要）。

npm 公開版（最新 `0.2.7`）をインストール：

```sh
dsh plugin --profile <name> add dsh-os-registry
```

リポジトリ版（`0.2.8`、未公開）をローカルからインストール：

```sh
dsh plugin --profile <name> add ./packages/dsh-os-registry
```

## 3 つのツール

- `service_register`：指定ポートまたはデフォルト `4100-4199` プールから空きポートを確保し、`name`・`owner`・`ttlMs`（既定 `1800000`）・任意 `pid` を登録します。
- `service_list`：期限切れを回収したうえでアクティブなサービス一覧を返します。
- `service_stop`：`id` または `port` でリースを解放します。

## 権限とデータ

- 純メモリ内レジストリ（`src/core.js` は `@deepseek-ai/*` 非依存）。プロセス制御・通信・ファイル書込・シークレット参照なし。
- DSH 再起動でメモリ上のリースは消去されます。

## 制限事項

- 助言的レジストリのみであり、ソケットのバインドや OS プロセスの起動／停止は行いません。
- 単一プロセスのメモリ保持のみで、複数 DSH プロセス間では共有されません。
- TTL はローカルクロック基準で、ハートビート監視はありません。

## 命名確認

初回公開前に npm と GitHub の命名確認を実施済みです。

## ライセンス

Apache-2.0（[LICENSE](./LICENSE) 参照）。独立コミュニティプロジェクトであり、DeepSeek 公式製品ではありません。

## DSH 互換性

DeepSeek Harness `0.4.0-rc.1` 対応（`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`）。
