<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-os-suite-hero-zh-dark.webp">
  <img src="docs/assets/dsh-os-suite-hero-zh-light.webp" width="100%" alt="dsh-os-suite 配图：给 DSH 补上神经系统的六个治理插件——637 条真实 span 的 fixture 校验成一条 SHA-256 哈希链（637 条全部核对，无坏 span），trace_why 对记录里的 error turn 给出 36 条边、37 个 span">
</picture>

# dsh-os-suite

**DSH（[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)）缺的那一层，由六个治理插件补上：因果审计、工作区租约、建议性配额、评测门禁、能力目录与服务登记。**

*谁在跑、消耗了什么、为什么发生、崩了怎么续、谁能做 X、一次改动有没有让事情变糟 —— 六个 `defineTool` 包共 26 个工具，核心逻辑离线可测，另有 5 项宿主服务集成测试，当前版本 `0.2.7`。*

最近一次核验：DeepSeek Harness `dsh-v0.4.1-alpha.1`（2026-12-29，6 包 26 工具已对齐 PTC 默认模式 `output.schema` / 只读 `isConcurrencySafe` 与 Node `^24.22.3 || >=26.13.1`）。

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![CI](https://github.com/PerryLink/dsh-os-suite/actions/workflows/ci.yml/badge.svg)](https://github.com/PerryLink/dsh-os-suite/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[安全](SECURITY.md) · [贡献](CONTRIBUTING.md) · [变更日志](CHANGELOG.md)

</div>

> **社区项目。与 DeepSeek 无隶属关系，也未获其赞助或背书。**
> Apache-2.0，无 SLA、无担保。早期 MVP；npm 最新为 `0.2.6`（2026-12-19），当前版本 `0.2.7`（2026-12-29）。

DSH 已经具备 Agent OS 的器官 —— session、工具、agent 循环、沙箱、审批、job、team、worktree、MCP。它缺的是**神经系统**：谁在跑、消耗了什么、为什么发生、崩了怎么续、谁能做 X、一次改动有没有让事情变糟。这六个包就补这一层，而不是又一个 UI 皮肤或文件检索。

---

## 包含的包

| 包 | 补的缺口 | 工具 |
|---|---|---|
| [`dsh-os-trace`](packages/dsh-os-trace/) | 因果审计与防篡改证据包 | `trace_query`、`trace_why`、`trace_export`、`trace_verify` |
| [`dsh-os-lease`](packages/dsh-os-lease/) | 工作区租约意图与多文件事务计划 | `workspace_lease`、`workspace_apply`、`workspace_rollback`、`workspace_status` |
| [`dsh-os-quota`](packages/dsh-os-quota/) | 建议性 token/job/磁盘预算与准入决策 | `quota_status`、`quota_set`、`quota_admit`、`quota_consume` |
| [`dsh-os-eval`](packages/dsh-os-eval/) | 回归评测门禁：用例、基线、CI 判定 | `eval_run`、`eval_gate`、`eval_report` |
| [`dsh-os-catalog`](packages/dsh-os-catalog/) | 面向工具/插件/MCP 的意图型能力目录 | `capability_search`、`capability_preflight`、`capability_register` |
| [`dsh-os-registry`](packages/dsh-os-registry/) | 面向开发服务器的本地服务与端口登记 | `service_register`、`service_list`、`service_stop` |


<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/dsh-os-suite-flow-v5-dark.svg">
  <img src="docs/assets/dsh-os-suite-flow-v5-light.svg" width="100%" alt="dsh-os-suite 结构图：六个包通过 defineTool 注册 26 个工具，DSH 事件变成 SHA-256 链上的 span，配额、租约、评测、目录与登记决策都走同一条只读路径">
</picture>

*结构：六个包 → 26 个工具 → 一层只读视图；`trace_*` 记录因果链，`workspace_*` 规划并应用多文件改动，`quota_*` 决定准入，`eval_*` 对照基线做门禁，`capability_*` 回答谁能做 X，`service_*` 追踪本地端口。图内只有真实的工具名与包名，五语共用同一张结构图。*

## 状态（2026-12-29）

- **288/288 项测试通过**（`npm test`；六个包）。
- **分支保护**：`main` 要求 PR、CI/CodeQL 检查通过、分支为最新；禁止强推与删除。
- **发布来源证明**：已发布的 GitHub release 带 `.intoto.jsonl` 资产，由 npm attestation 生成（`v0.2.4`+ 为手工，之后由 `.github/workflows/release-provenance.yml` 自动）。
- **发布鉴权**：npm Trusted Publishing（OIDC），`v0.2.6` release 已验证；旧的 `NPM_TOKEN` secret 已移除。步骤与历史见 [`docs/trusted-publishing.md`](docs/trusted-publishing.md)。
- **宿主服务集成**：五项测试挂载真实 DSH `0.3.0-rc.4` 服务包（Cordis 4.2.1 Context、ToolRuntime、NativeToolRegistry、SessionData、SessionStore、SessionProjectionRegistry、SQLite SessionQuery 引擎、TokenMeter），验证配额拒绝、trace span、eval 实时读取与 token-meter 压力；运行 `npm run test:integration`。
- **覆盖率门禁**：行 85% / 函数 80% / 分支 70%（`npm run test:coverage`）。
- **26 个工具**通过 `defineTool` 注册；六个入口都能在 fake Cordis context 下 import 并 `apply()`。
- **命名已核验**：`npm view <name>` → E404；GitHub 精确名搜索 → 0（2026-11-15）。见 [NAME-CHECK.md](NAME-CHECK.md)。
- **发布前审计**：[AUDIT.md](AUDIT.md)（历史，0.1.x）；三项发现在 0.2.x 已修复。
- **真实安装已验证**：在隔离的 `DSH_HOME` 中，六个 tarball 都可通过 `dsh plugin --profile web add` 安装，`--dump-config` 列出全部六个条目（最近一次为 `0.2.6` 复核；`0.2.7` 的 profile 冒烟待做）。
- **已发布**：npm 最新为 `0.2.6`（2026-12-19）；`0.2.7` 兼容版本已准备、待发布（2026-12-29）。

## 安装

```sh
dsh plugin --profile web add dsh-os-trace
dsh plugin --profile web add dsh-os-lease
dsh plugin --profile web add dsh-os-quota
dsh plugin --profile web add dsh-os-eval
dsh plugin --profile web add dsh-os-catalog
dsh plugin --profile web add dsh-os-registry
```

## 快速上手

![dsh-os-suite 测试运行：六个包上真实执行的 `node --test --test-reporter=tap`（288 项测试、288 通过、0 失败，含 637-span 真实运行 fixture 与 trace_why），随后是 5 项宿主服务集成测试与 `npm run check:docs`](docs/assets/dsh-os-suite-demo.gif)

*动图是 2026-11-21 在本检出里真实运行的终端输出：`node --test --test-reporter=tap` 跑完六个包的测试（288 项，即 `npm test` 所跑的那套）、集成测试（5 项）与 `npm run check:docs`。状态一节反映 2026-12-29 的兼容性更新。*


```sh
npm install
npm test

# 不发布，只查看某个包的 tarball 内容
cd packages/dsh-os-trace && npm pack --dry-run
```

每个包都带 `src/`、`cordis.patch.yml`、`README.md`、`DESIGN.md`、`LICENSE`，并声明 `dsh.bundle.patch` 与 `engines.dsh`。

## 设计规则

- 核心逻辑（`src/core.js`）**不** import 任何 `@deepseek-ai/*`；测试离线运行。
- 插件入口只注册工具并调用 core。
- 每个工具都显式声明 `parameters` 与 `output` schema。
- 描述只写 MVP 真正做的事；mock 与限制写在各自的 README 里。
- core 不联网、不写文件；不含密钥。

## 许可

Apache-2.0。各包的 `LICENSE` 见包目录。
