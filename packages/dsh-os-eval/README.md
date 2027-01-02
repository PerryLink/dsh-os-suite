# dsh-os-eval

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> 面向 DSH Agent 的回归评测门禁：用例定义、基线对比与 CI 裁决。

**仓库当前版本 `0.2.8`（尚未发布至 npm）；npm 最新已发布版本 `0.2.7` · 纯 ESM + JSDoc · Node `^24.22.3 || >=26.13.1` · Apache-2.0**

社区独立项目，与 DeepSeek 无隶属关系，无 SLA、无担保。

## 为什么需要它

当 Agent 提示词或工具变更时，表面对话「看起来正常」并不代表没有回归：token 成本可能静默上涨，工具改名可能悄然破坏指令。`dsh-os-eval` 补上最小可用的评测门禁层：

- **用例即数据**：每条用例包含 `id`、`input`、`expect` 与 `tags`，无需外部测试框架。
- **可回放评测**：支持通过宿主 `ctx.sessionQuery.readSession(sessionId)` 读取实时会话、读取导出的单份 JSONL 文件、或显式 `eval_watch` 订阅，也保留宿主 runner 与 mock。
- **显式基线**：对比存储的 p50 token 基线，超过 20% 回归即给出 `WARN`。
- **单一 CI 裁决**：输出 `PASS`、`WARN` 或 `FAIL`，附带原因与受影响用例 ID。

## 安装

从 npm 安装已发布版本（最新 `0.2.7`）：

```sh
dsh plugin --profile <name> add dsh-os-eval
```

或从本仓库检出目录安装（仓库当前版本 `0.2.8`，尚未发布至 npm）：

```sh
npm install
node --test packages/dsh-os-eval/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-eval
```

要求 DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`。在 profile 配置中可通过 `cases` 与 `baselines` 预加载评测用例与基线。

## 工具

插件通过 `defineTool` 注册四个工具：

- `eval_run`：运行指定用例（支持 `sessionFile`、`liveSessionId`、注入 runner 或 mock），记录最新结果与紧凑轨迹摘要。
- `eval_watch`：显式挂载/卸载单个会话的 `session/event` 监听器并返回计数与工具名摘要。
- `eval_gate`：按 `tags` 过滤并对照 `baselines` 输出 `PASS` / `WARN` / `FAIL` 门禁裁决。
- `eval_report`：输出不含原始输出与工具参数的汇总报告。

## 录制会话 API（`dsh-os-eval/session`）

导出 `evaluate`、`parseSessionJsonl`、`readSessionFile`、`replay`、`trajectoryOf`，支持离线解析 JSONL 会话并按 `callId` 配对工具调用轨迹。

## 实时会话 API（`dsh-os-eval/live`）

导出 `attach`、`evaluateLive`、`readLiveSession`、`snapshotToJsonl`，通过可选的 `ctx.sessionQuery.readSession(sessionId)` 执行单次精确读取，不订阅事件流。错误码包括 `INVALID_SESSION_ID`、`SESSION_QUERY_UNAVAILABLE`、`SESSION_QUERY_READ_FAILED`、`INVALID_SESSION_SNAPSHOT`。

## 实时监听 API（`dsh-os-eval/watch`）

导出 `createWatcher({ ctx, sessionId })`，返回 `{ attach, detach, snapshot, trajectory }`，仅在显式 `attach()` 后订阅 `ctx.on('session/event')`，原始事件仅驻留内存不落盘。

## 评分规则

`expect` 中所有条件必须同时满足，任一失败即判定 `FAIL`：`contains`（区分大小写子串数组）、`equals`（深度相等）、`maxSteps`（`steps <= maxSteps`）、`maxTokens`（`tokens <= maxTokens`）。runner 抛错会记录为 `FAIL` 而不会击穿门禁。

## 权限与数据

- 核心逻辑无模型调用、无网络、无 shell；仅在显式传入 `sessionFile` 时读单文件，传入 `liveSessionId` 时读单会话，显式 `eval_watch` 时监听单会话。
- `eval_report` 仅输出摘要，不输出正文与原始工具参数；所有状态驻留内存，重启清空。

## 限制（0.2.8）

- 不支持 `.jsonl.zstd`、目录扫描或 ZIP 压缩包；不重新调用模型生成新回复。
- 仅支持同步 runner（返回 Promise 抛出 `ASYNC_RUNNER_UNSUPPORTED`）；每用例只保留最新一次运行结果。
- 门禁基于已运行证据计算失败率，未运行用例标记为 `NOT_RUN`；无持久化与可视化面板。

## 命名核验（2026-11-14）

`npm view dsh-os-eval version`（E404）与 GitHub 精确名搜索（`total_count: 0`）已在首次实现前核验。

## 开发

```sh
node --test packages/dsh-os-eval/test/*.test.js
node --check packages/dsh-os-eval/src/*.js
```

## 许可

Apache-2.0，见 [LICENSE](./LICENSE)。社区独立项目，非 DeepSeek 官方产品，无 SLA、无担保。

## DSH 兼容性

- 已适配 **DeepSeek Harness `0.4.0-rc.1`**（Cordis 4.x 生命周期与插件契约，`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`）。
