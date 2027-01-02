<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-os-suite-hero-en-dark.webp">
  <img src="docs/assets/dsh-os-suite-hero-en-light.webp" width="100%" alt="dsh-os-suite: six governance plugins for DSH — 637-span fixture verified as a SHA-256 chain">
</picture>

# dsh-os-suite

**DeepSeek Harness（DSH）に欠けているガバナンス層を補う 6 つのプラグイン：因果トレース、ワークスペースリース、推奨クォータ、評価ゲート、ケイパビリティカタログ、サービスレジストリ。**

*誰が実行し、何を消費し、なぜ起き、障害後にどう再開し、何が X を実行でき、変更で悪化していないか —— 6 つの `defineTool` パッケージで計 26 ツールを提供。コアロジックはオフライン検証可能、ホスト統合テスト 5 件付き。リポジトリ現在版 `0.2.7`。*

最終検証：DeepSeek Harness `dsh-v0.4.1-alpha.1`（2026-12-29、Node `^24.22.3 || >=26.13.1`）。

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[セキュリティ](SECURITY.md) · [コントリビュート](CONTRIBUTING.md) · [変更履歴](CHANGELOG.md) · [ライセンス](LICENSE)

</div>

> **コミュニティプロジェクトです。DeepSeek とは一切の提携・後援・公式承認関係がありません。**
> Apache-2.0、SLA なし・無保証。初期 MVP：npm 最新公開版は `0.2.6`（2026-12-19）、リポジトリ現在版は `0.2.7`（未公開）。

DSH にはセッション、ツール、エージェントループ、サンドボックス、承認、ジョブ、チーム、ワークツリー、MCP が備わっています。不足しているのは**神経系**です。本スイートの 6 パッケージはそのガバナンス層を担います。

## 収録パッケージ

| パッケージ | 補完する領域 | ツール |
|---|---|---|
| [`dsh-os-trace`](packages/dsh-os-trace/) | 因果監査と改ざん検知エビデンスバンドル | `trace_query`, `trace_why`, `trace_export`, `trace_verify`, `trace_live_status` |
| [`dsh-os-lease`](packages/dsh-os-lease/) | ワークスペースリースと複数ファイル変更計画 | `workspace_lease`, `workspace_apply`, `workspace_rollback`, `workspace_status` |
| [`dsh-os-quota`](packages/dsh-os-quota/) | 推奨 token/job/disk 予算とアドミッション判定 | `quota_status`, `quota_set`, `quota_admit`, `quota_consume`, `quota_enforce_status`, `quota_meter_status`, `quota_pressure_status` |
| [`dsh-os-eval`](packages/dsh-os-eval/) | 回帰評価ゲート：ケース、ベースライン、CI 判定 | `eval_run`, `eval_watch`, `eval_gate`, `eval_report` |
| [`dsh-os-catalog`](packages/dsh-os-catalog/) | ツール・プラグイン・MCP 向けインテント型能力カタログ | `capability_search`, `capability_preflight`, `capability_register` |
| [`dsh-os-registry`](packages/dsh-os-registry/) | 開発サーバー向けローカルサービス・ポート登録 | `service_register`, `service_list`, `service_stop` |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-os-suite-flow-v5-dark.svg">
  <img src="docs/assets/dsh-os-suite-flow-v5-light.svg" width="100%" alt="dsh-os-suite アーキテクチャ図：6 パッケージ 26 ツール">
</picture>

*構成：6 パッケージ → 26 ツール → 単一の読み取り専用ガバナンス層。*

## ステータス（2026-12-29）

- **288/288 テスト合格**（`npm test`；全 6 パッケージ）。
- **ブランチ保護**：`main` は PR・CI/CodeQL 通過を必須とし、強制プッシュを禁止。
- **来歴証明**：公開済み GitHub release に npm attestation 生成の `.intoto.jsonl` を添付。
- **公開認証**：npm Trusted Publishing（OIDC）、`v0.2.6` で検証済み（[`docs/trusted-publishing.md`](docs/trusted-publishing.md)）。
- **ホスト統合テスト**：実 DSH `0.3.0-rc.4` サービスに対する 5 件の統合テスト（`npm run test:integration`）。
- **カバレッジゲート**：行 85% / 関数 80% / 分岐 70%（`npm run test:coverage`）。
- **26 ツール**を `defineTool` で登録。全 6 エントリが fake Cordis context で `apply()` 可能。
- **命名確認**：[NAME-CHECK.md](NAME-CHECK.md) を参照。
- **公開前監査**：[AUDIT.md](AUDIT.md)（履歴；3 件の指摘は `0.2.x` で解消済み）。
- **バージョン状況**：npm 最新公開版は `0.2.6`（2026-12-19）；リポジトリ現在版 `0.2.7` は互換準備済み・未公開。

## インストール

```sh
dsh plugin --profile web add dsh-os-trace
dsh plugin --profile web add dsh-os-lease
dsh plugin --profile web add dsh-os-quota
dsh plugin --profile web add dsh-os-eval
dsh plugin --profile web add dsh-os-catalog
dsh plugin --profile web add dsh-os-registry
```

## クイックスタート

![dsh-os-suite テスト実行デモ](docs/assets/dsh-os-suite-demo.gif)

```sh
npm install
npm test

# 公開せずにパッケージ内容を確認
cd packages/dsh-os-trace && npm pack --dry-run
```

各パッケージは `src/`、`cordis.patch.yml`、11 言語 README、`DESIGN.md`、`LICENSE` を含み、`dsh.bundle.patch` と `engines.dsh` を宣言します。

## 設計ルール

- コアロジック（`src/core.js`）は `@deepseek-ai/*` をインポートせず、オフラインで単体テスト可能。
- プラグインエントリはツール登録とコア呼び出しのみを担当。
- すべてのツールが `parameters` と `output` schema を明示。
- 実装済み機能のみを記述し、制限事項は各パッケージの README に明記。
- コアはネットワーク接続・ファイル書き込み・機密保持を行いません。

## ライセンス

Apache-2.0。各パッケージの `LICENSE` を参照してください。
