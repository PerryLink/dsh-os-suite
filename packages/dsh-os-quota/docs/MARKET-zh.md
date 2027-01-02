# dsh-os-quota — 市场展示文案（中文）

## 一句话定位

面向 DeepSeek Harness（DSH）Agent 的资源配额治理插件：按作用域管理 token、后台任务与磁盘预算，提供准入判定、可选执行前拦截、自动会话计量与上下文压力门禁。

## 核心能力

- **七个工具**：`quota_status`、`quota_set`、`quota_admit`、`quota_consume`、`quota_enforce_status`、`quota_meter_status`、`quota_pressure_status`。
- **完整可配项**：支持 `limits`、`softRatio`、`windowMs`、`scopes`、`enforce`、`autoMeter`、`scopeOf`、`pressureLimit`、`killJobs`。
- **渐进式管控**：默认仅作建议性准入；开启 `enforce`、`autoMeter` 或 `pressureLimit` 后可联动宿主 `tools/pre-execute`、`session/event` 与 `ctx.tokenMeter`。

## 边界说明

- 默认不拦截真实调用；即使开启硬拦截，也仅面向工具调用预算门禁，不替代沙箱或鉴权，也不会中断正在进行的 LLM 请求。
- 社区独立开源项目（Apache-2.0），与 DeepSeek 无隶属关系；npm 最新已发布版本为 `0.2.6`，仓库当前版本为 `0.2.7`（尚未发布至 npm）。
