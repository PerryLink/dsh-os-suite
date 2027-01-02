# dsh-os-catalog

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **コミュニティプロジェクト。DeepSeek との提携・後援・公式承認はありません。** Apache-2.0、SLA なし・無保証。
> npm 最新公開版：`0.2.7`、リポジトリ現在版：`0.2.8`（未公開）。

`dsh-os-catalog` は DSH エージェント向けのインテント型ローカル能力カタログです。ツール・プラグイン・MCP・Skill・コマンドを意図で検索し、権限・コスト・健全性・一致理由を返します。

## 背景

多数のプラグインを読み込むと、エージェントはどの機能が目的に合うか判断しにくくなります。本プラグインは各機能をマニフェスト（`id`, `intents`, `inputs`, `outputs`, `permissions`, `cost`, `health`）として索引化し、呼び出し前の検索とプリフライト確認を提供します。

## インストール

npm 公開版（最新 `0.2.7`）をインストール：

```sh
dsh plugin --profile <name> add dsh-os-catalog
```

リポジトリ版（`0.2.8`、未公開）をローカルから検証：

```sh
npm install
node --test packages/dsh-os-catalog/test/*.test.js
dsh plugin --profile dev add ./packages/dsh-os-catalog
```

要件：Node `^24.22.3 || >=26.13.1`、DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`。実行時の `capability_register` または設定キー `capabilities` で登録します。

## 3 つのツール

- `capability_search`：意図クエリとフィルタで能力を検索し、スコア順と一致理由を返します。
- `capability_preflight`：実行前に登録有無・健全性・必要権限を確認します。
- `capability_register`：実行時に能力マニフェストを登録・更新します。

## 権限とデータ

- 純メモリ内インデックス（`src/core.js` は `@deepseek-ai/*` 非依存）。通信・ファイル書込・シークレット参照なし。
- 再起動で動的登録は消去され、起動時に `capabilities` 設定が再読み込みされます。

## 制限事項

- 決定論的キーワード／インテント採点であり、埋め込み検索ではありません。
- プリフライトは助言用途のみで、ツール実行やホスト権限制御は代替しません。
- 単一プロセスのメモリ内保持のみで永続化はありません。

## 命名確認

初回公開前に npm および GitHub の命名確認を実施済みです。

## License

Apache-2.0（[LICENSE](./LICENSE) 参照）。

## コミュニティプロジェクト

独立したコミュニティプロジェクトであり、DeepSeek 公式製品ではありません。無保証・SLA なし。

## DSH 互換性

DeepSeek Harness `0.4.0-rc.1` に対応（`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`）。
