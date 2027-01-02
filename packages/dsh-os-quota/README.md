# dsh-os-quota

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**面向 DSH Agent 的建议性 token、后台任务与磁盘预算治理插件：支持准入判定、可选执行前拦截、自动会话计量与上下文压力门禁。**

> 社区项目。**与 DeepSeek 无隶属、背书或维护关系。** 按现状提供，无 SLA，采用 Apache-2.0 许可。

- 状态：**仓库当前版本为 `0.2.8`（尚未发布至 npm）；npm 最新已发布版本为 `0.2.7`**。
- 运行时：纯 ESM JavaScript，Node `^24.22.3 || >=26.13.1`，无构建步骤；`src/core.js`、`src/enforce.js`、`src/meter.js`、`src/pressure.js` 均无 `@deepseek-ai/*` 依赖。

## 为什么

DSH 自带的 `@deepseek-ai/dsh-token-meter` 是计量服务，只观测不决策；后台任务与磁盘也没有统一预算原语。`dsh-os-quota` 按作用域维护账本，在任务启动前回答「是否允许继续」，并支持平滑降级（`soft`）与拒绝（`hard`）。默认处于建议模式，仅在显式开启选项后挂载宿主钩子。

## 安装

从 npm 安装已发布版本（最新 `0.2.7`）：

```sh
dsh plugin --profile <name> add dsh-os-quota
```

或从本仓库检出目录安装（仓库当前版本 `0.2.8`，尚未发布至 npm）：

```sh
npm install
node --test packages/dsh-os-quota/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-quota
```

要求 DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`。配置键包括：`limits`、`softRatio`、`windowMs`、`scopes`、`enforce`、`autoMeter`、`scopeOf`、`pressureLimit`、`killJobs`。

## 工具

插件通过 `defineTool` 注册七个工具：

- `quota_status`：查看指定作用域的已用量、限额、窗口起点与超额字段。
- `quota_set`：动态更新作用域的 `limits`、`softRatio` 与 `windowMs`。
- `quota_admit`：在不记账的前提下预判本次开销为 `ok`、`soft` 或 `hard`。
- `quota_consume`：记录真实消耗并如实暴露超额量（`overBy`）。
- `quota_enforce_status`、`quota_meter_status`、`quota_pressure_status`：分别查看执行前拦截、自动计量与上下文压力门禁的运行状态。

## 执行前拦截（可选）

配置 `enforce: true`（可配合 `scopeOf` 映射作用域）后，挂接 `tools/pre-execute` 瀑布流门禁：达到硬阈值拒绝工具调用，达到软阈值标记降级，并记录返回结果上报的消耗。默认关闭。

## 自动会话计量（可选）

配置 `autoMeter: true` 后，订阅 `session/event` 中 `assistant/message` 与 `assistant/attempt` 的 token 用量并按 `sessionId + turn + step + type` 去重入账。

## 上下文压力门禁（可选）

配置 `pressureLimit` 后，在工具调用前检查 `ctx.tokenMeter.contextPressure(session).pressureTokens`；超限时拒绝调用。开启 `killJobs: true` 会额外请求 `ctx.jobs` 停止该会话的运行中任务，但绝不中断正在进行的 LLM 请求。

## 权限与数据

- 进程内内存账本，不联网、不写文件、不含凭据；仅在显式开启对应选项时订阅宿主事件或读取 `ctx.tokenMeter` / `ctx.jobs`。

## 限制（MVP）

- 默认仅作建议性准入；即使开启 `enforce`，也只是工具调用预算门禁，不替代沙箱或鉴权边界。
- 无法主动拦截 LLM 请求或直接阻断磁盘写入；单进程内存态，重启后清零。

## 命名核验（2026-11-14）

初次实现前已完成 npm（E404）与 GitHub 精确名核验。

## 开发

```sh
node --test packages/dsh-os-quota/test/*.test.js
node --check packages/dsh-os-quota/src/*.js
```

## 许可

Apache-2.0（见 `package.json` 与 [LICENSE](./LICENSE)）。社区项目，非 DeepSeek 官方产品。

## DSH 兼容性

- 已适配 **DeepSeek Harness `0.4.0-rc.1`**（Cordis 4.x 生命周期与插件契约，`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`）。
