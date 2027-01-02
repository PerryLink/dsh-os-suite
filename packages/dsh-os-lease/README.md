# dsh-os-lease

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **社区项目。与 DeepSeek 无隶属、赞助或背书关系。**
> Apache-2.0，无 SLA、无担保。早期 MVP；npm 最新已发布版本为 `0.2.6`，仓库当前版本为 `0.2.7`（尚未发布至 npm）。

**面向并行 DSH Agent 的工作区路径租约、可插拔文件锁与多文件事务规划。**

`dsh-os-lease` 让多个 Agent 在同一工作区协作而不会静默覆盖彼此改动：先按路径段边界申请带 TTL 的租约，再将多文件改动暂存为 patchset，作为单一逻辑单元提交或回滚。默认处于 **dry-run（仅规划）** 模式，提交仅返回写入计划而不改动磁盘；只有显式配置 `apply: true` 与 `root` 后，才会逐文件原子写入并记录可恢复 journal。

## 为什么：worktree 负责隔离，不负责协调

`git worktree` 解决的是构建隔离，而非共享工作区协调：

- 大仓库、共享构建产物或不支持 worktree 的工具往往需要多个 Agent 共享同一工作区；
- worktree 无法声明「谁正在修改 `src/api/routes.ts`」，冲突只能拖到合并阶段才暴露；
- 多文件改动在意图层不是原子的，Agent 崩溃也不会自动释放未过期占用。

租约补上路径段互斥与 TTL 自动过期，patchset 补上两阶段提交与回滚日志，与 worktree 互补。

## 安装

从 npm 安装已发布版本（最新 `0.2.6`）：

```sh
dsh plugin --profile <name> add dsh-os-lease
```

或从本仓库检出目录安装（仓库当前版本 `0.2.7`，尚未发布至 npm）：

```sh
npm install
node --test packages/dsh-os-lease/test/*.test.js
dsh plugin --profile <name> add ./packages/dsh-os-lease
```

要求：Node `^24.22.3 || >=26.13.1`、DSH `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`（纯 ESM + JSDoc，无构建步骤）。

配置项支持：`apply`（默认 `false`）、`root`（显式允许写入的根目录）、`verifyBefore`（是否校验调用方传入的 pre-image）、`lockProvider`（可插拔锁实现）、`lockTtlMs`（锁租期毫秒）、`lockOwner`（锁持有者标识）。

## 工具

插件通过 `defineTool` 注册四个工具，并额外导出 `./apply` 与 `./lock` 子路径：

- `workspace_lease`：申请、续期或释放工作区相对路径的段边界互斥租约。
- `workspace_apply`：准备（prepare）并提交（commit）多文件 patchset；默认仅返回排序后的写入计划，配置 `apply: true` 与 `root` 后执行单文件原子写入并写入 journal。
- `workspace_rollback`：按 journal 恢复被修改文件的备份并删除新建文件，支持幂等重跑。
- `workspace_status`：查看当前活跃租约、已暂存 patchset 与提交状态（不回显文件正文）。

## 权限与数据

- 默认模式下不读不写磁盘；开启 `apply: true` 与 `root` 后，仅写入规范化 `root` 内的目标路径与 `<root>/.dsh-os-lease/`（存放备份、journal 与锁文件，建议加入 `.gitignore`），并拒绝目标路径链上的任何符号链接。
- 租约与 patchset 位于进程内存，重启即失；磁盘上的 journal 与锁文件跨进程留存，可由后续进程回滚或检查。
- 内置实现不含凭据、遥测或外部存储；自定义 `lockProvider` 由宿主代码提供，应按普通依赖审计。

## 限制

- **默认仅规划**：缺少 `apply: true` 与 `root` 时不写文件，无单次调用覆盖参数。
- **跨主机锁为可选且非强分布式锁**：默认文件锁面向同机同文件系统；跨机仅在满足原子 `O_EXCL` 与低时钟漂移的 NFSv4/SMB 3.x 下可用，不支持 FUSE/云同步盘，详见 [`docs/cross-host-locks.md`](docs/cross-host-locks.md)。
- **逐文件原子，非跨文件崩溃原子**：每文件采用临时文件 + `fsync` + `rename`，若文件间崩溃需运行 `rollback(journal)` 尽力恢复。
- **拒绝符号链接、区分大小写、无通配符/重命名语义**：路径为工作区相对字面量，禁止 `..` 与绝对路径。
- **journal 不自动删除**：回滚后保留以保证幂等性，需手动清理 `rolledBack` 目录。

## 命名核验

2026-11-14 核验：`npm view dsh-os-lease version` 返回 404，GitHub 精确名搜索 `total_count: 0`；后续发布前应再次复核。

## 测试

```sh
node --test packages/dsh-os-lease/test/*.test.js
```

63 项离线单测覆盖租约互斥/过期、patchset 两阶段规划、文件/内存锁与单调 fencing token，以及原子落盘、路径逃逸拒绝、符号链接拒绝与幂等回滚。

## 许可

[Apache-2.0](./LICENSE)。社区独立项目，非 DeepSeek 官方产品，按现状提供，无 SLA 或支持保证。

## DSH 兼容性

- 已适配 **DeepSeek Harness `0.4.0-rc.1`**（Cordis 4.x 生命周期与插件契约，`engines.dsh`: `>=0.2.2-rc.3 <0.5.0-0 || >=0.3.0-0 <0.5.0-0`）。
