# dsh-os-eval — 市场展示文案（中文）

## 一句话定位

面向 DeepSeek Harness（DSH）Agent 的回归评测门禁：通过用例定义、录制/实时会话回放、基线对比与单次 CI 裁决（`PASS` / `WARN` / `FAIL`）防止能力与成本静默回归。

## 核心能力

- **四个工具**：`eval_run`、`eval_watch`、`eval_gate`、`eval_report`，配套 `./session`、`./live`、`./watch` 子路径 API。
- **确定性评分与基线对比**：基于 `cases` 与 `baselines` 配置检查输出包含、深度相等、步数与 token 上限，并在 token 相对 p50 基线回归超过 20% 时触发 `WARN`。
- **精确读取与显式订阅**：支持单文件 JSONL、宿主 `ctx.sessionQuery.readSession` 与显式 `eval_watch` 订阅，不自动遍历目录、不调用模型。

## 边界说明

- 纯内存门禁，不联网、不触发新模型生成、不持久化历史；同步 runner 限定。
- 社区独立开源项目（Apache-2.0），与 DeepSeek 无隶属关系；npm 最新已发布版本为 `0.2.7`，仓库当前版本为 `0.2.8`（尚未发布至 npm）。
