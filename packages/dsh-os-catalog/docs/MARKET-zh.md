# dsh-os-catalog — 市场展示文案（中文）

## 一句话定位

给 DeepSeek Harness（DSH）Agent 提供按「意图」检索工具、插件、MCP、Skill 与命令的本地能力目录，并在调用前执行权限、健康度与成本预检。

## 核心能力

- **`capability_search`**：基于意图关键词、输入/输出类型与标签打分排序，返回匹配原因与成本等级。
- **`capability_preflight`**：在调用前核验能力是否已注册、健康状态是否可用以及权限集合是否满足。
- **`capability_register`**：支持运行时动态登记能力 manifest，或通过 `capabilities` 配置项预加载。

## 边界说明

- 纯内存离线索引，不替代工具 schema，不自动执行工具，不联网、不落盘。
- 社区独立开源项目（Apache-2.0），与 DeepSeek 无隶属关系；npm 最新已发布版本为 `0.2.6`，仓库当前版本为 `0.2.7`（尚未发布至 npm）。
