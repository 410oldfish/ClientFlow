# 领域模型与权限草案

## 领域语言

- **Workspace**：团队的数据边界，也是权限和租户隔离的边界。
- **Client**：接受服务的客户或公司，不承载具体交付任务。
- **Project**：为某个客户交付的一组工作，可以具有目标、预算和日期。
- **Task**：项目中的具体工作，可以分配负责人、优先级和截止日期。
- **Comment**：围绕任务进行的协作记录。

不要把“客户需求”“项目交付”和“成员任务”都存放在 Client 中。它们的关系是：一个客户可以有多个项目，一个项目可以有多个任务。

## 第一版关系草图

```mermaid
erDiagram
    USER ||--o{ MEMBERSHIP : has
    WORKSPACE ||--o{ MEMBERSHIP : contains
    WORKSPACE ||--o{ CLIENT : owns
    WORKSPACE ||--o{ PROJECT : owns
    CLIENT ||--o{ PROJECT : commissions
    PROJECT ||--o{ TASK : contains
    USER o|--o{ TASK : assigned_to
    TASK ||--o{ COMMENT : has
    USER ||--o{ COMMENT : writes
```

## 权限矩阵草案

| 操作 | Owner | Manager | Member |
|---|---:|---:|---:|
| 修改工作区设置 | 允许 | 禁止 | 禁止 |
| 管理成员和角色 | 允许 | 受限 | 禁止 |
| 创建和编辑客户 | 允许 | 允许 | 禁止 |
| 归档客户 | 允许 | 允许 | 禁止 |
| 创建和编辑项目 | 允许 | 允许 | 只读 |
| 删除项目 | 允许 | 禁止 | 禁止 |
| 创建和编辑任务 | 允许 | 允许 | 受限 |
| 更新分配给自己的任务状态 | 允许 | 允许 | 允许 |
| 发表评论 | 允许 | 允许 | 允许 |
| 查看整体统计 | 允许 | 允许 | 仅个人或受限 |

“受限”的具体规则仍需在进入对应功能前确认，不能直接交给开发实现。

## 安全规则

角色权限不能替代工作区隔离。即使某人是 Owner，也只能管理自己所属工作区中的资源。后端查询业务资源时必须同时验证资源标识和 `workspaceId`。

身份认证与权限错误需要区分：

- `401 Unauthorized`：没有有效登录身份。
- `403 Forbidden`：身份有效，但没有执行该操作的权限。
- 某些跨工作区资源可以返回 `404 Not Found`，避免泄露资源是否存在；具体策略将在 API 契约阶段统一。

