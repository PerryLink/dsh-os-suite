# dsh-os-lease — 市场展示文案（中文）

## 一句话定位

为并行运行的 DeepSeek Harness（DSH）Agent 提供工作区路径租约、可插拔文件锁与多文件事务规划，默认 dry-run，可选原子落盘与日志回滚。

## 核心能力

- **四个工具**：`workspace_lease`、`workspace_apply`、`workspace_rollback`、`workspace_status`。
- **写前规划与原子落盘**：默认仅返回写入计划不改文件；显式配置 `apply: true` 与 `root` 后才执行单文件原子写入并记录可回滚 journal，支持 `verifyBefore`、`lockProvider`、`lockTtlMs`、`lockOwner`。
- **保留跨机锁文档**：配套 `docs/cross-host-locks.md` 说明跨主机文件锁前提与栅栏语义。

## 边界说明

- 默认 dry-run；逐文件原子替换而非跨文件崩溃事务；拒绝符号链接；租约存内存，日志与锁存 `<root>/.dsh-os-lease/`。
- 社区独立开源项目（Apache-2.0），与 DeepSeek 无隶属关系；npm 最新已发布版本为 `0.2.7`，仓库当前版本为 `0.2.8`（尚未发布至 npm）。
