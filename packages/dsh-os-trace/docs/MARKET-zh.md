# dsh-os-trace — 市场展示文案（中文）

## 一句话定位

为 DeepSeek Harness（DSH）Agent 运行提供因果审计图、SHA-256 防篡改证据包、字段脱敏、HMAC-SHA256 签名以及离线 OTLP/JSON 与 W3C `traceparent` 互操作。

## 核心能力

- **五个工具**：`trace_query`、`trace_why`、`trace_export`、`trace_verify`、`trace_live_status`，覆盖查询、根因回溯、导出脱敏签名与链校验。
- **实时采集 + 种子输入**：支持 `ingest`（默认开启）、`dataFile`、`spans` 与 `secret`（或 `TESTATUM_KEY`）配置。
- **离线互操作 CLI**：提供 `dsh-os-trace` CLI 与 `./otlp`、`./w3c` 子路径导入/导出。

## 边界说明

- 进程内内存存储，工具本身不写文件、不联网、不接 OTel Collector；HMAC 为共享密钥签名，非透明日志。
- 社区独立开源项目（Apache-2.0），与 DeepSeek 无隶属关系；npm 最新已发布版本为 `0.2.6`，仓库当前版本为 `0.2.7`（尚未发布至 npm）。
