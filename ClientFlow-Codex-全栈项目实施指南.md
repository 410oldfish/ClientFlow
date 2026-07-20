# ClientFlow 全栈项目实施指南

> 一份面向全栈初学者、可直接交给 Codex 分阶段执行的中型作品集项目路线图。

## 1. 项目定位

### 1.1 项目名称

**ClientFlow——客户与项目协作管理系统**

它面向自由职业者、小型工作室和服务型团队，用于管理客户、项目、任务、成员、工时、文件与经营数据。

### 1.2 为什么适合作为作品集

这个项目不是简单的 Todo List。它可以完整展示：

- 现代响应式前端界面；
- 登录、权限与多用户协作；
- REST API 设计；
- 关系型数据库建模与 SQL；
- 表单验证、筛选、分页、搜索与统计；
- 文件上传、邮件通知、日志与安全；
- 自动化测试、持续集成和云端部署；
- 从需求分析到上线维护的完整工程流程。

完成后，访客可以注册演示账户，创建客户和项目，分配任务，记录工时，并在仪表盘查看统计结果。

### 1.3 学习策略

不要一次写完整个系统。每个阶段都遵循：

1. 先理解本阶段的用户故事；
2. 让 Codex 解释方案并拆分小任务；
3. 自己先尝试实现；
4. 再让 Codex检查、提示或补全；
5. 运行测试并手动验证；
6. 提交 Git commit，记录学到了什么；
7. 完成验收条件后再进入下一阶段。

---

## 2. 最终功能范围

### 2.1 MVP：必须完成

MVP 是第一个可以公开演示的版本。

- 用户注册、登录、退出和刷新登录状态；
- 个人资料修改；
- 工作区创建与成员管理；
- 角色权限：Owner、Manager、Member；
- 客户的新增、查看、编辑、归档；
- 项目的新增、查看、编辑、状态管理；
- 任务的增删改查、负责人、优先级、截止日期；
- 看板视图：待办、进行中、已完成；
- 评论功能；
- 搜索、筛选、排序和分页；
- 仪表盘数据统计；
- 响应式布局、加载状态、空状态和错误提示；
- 基本单元测试、API 集成测试和端到端测试；
- 前后端与数据库在线部署。

### 2.2 第二版：增强作品集表现力

- 拖放任务卡片；
- 工时记录；
- 文件或附件上传；
- 邮件邀请成员和重置密码；
- 站内通知；
- CSV 导出；
- 操作审计日志；
- 深色模式；
- 国际化（中文/英文）；
- 无障碍优化；
- WebSocket 实时更新。

### 2.3 第三版：使用 Spring Boot 重写后端

先把 Node.js + Express 版本完整上线，再新增独立的 `api-spring`，使用 Java + Spring Boot 重写核心后端。React 前端不重写，而是通过环境变量在 Express API 与 Spring Boot API 之间切换。

- 保持相同的 `/api/v1` 路径、请求字段、响应格式和错误语义；
- 优先重写认证、权限、客户、项目、任务和仪表盘接口；
- 使用 Spring Web、Spring Security、Spring Data JPA、Hibernate 和 Bean Validation；
- 使用 PostgreSQL，但为两个后端准备独立的开发/测试数据库和各自的迁移记录；
- 用同一套 OpenAPI 契约和前端端到端测试验证兼容性；
- 对比 Express/Prisma 与 Spring Boot/JPA 的开发方式、性能和工程结构；
- Spring Boot 版本通过验收后再单独部署，保留 Express 版本作为可演示实现。

这不是把两个后端同时拆成微服务。两个后端是同一业务 API 的两种独立实现，运行演示时前端只连接其中一个。

### 2.4 第四版：学习 Vue 的独立扩展

不要在同一个前端中混用 React 和 Vue。主应用完成后，另建一个 `admin-web`：

- 使用 Vue 3、TypeScript、Vue Router 和 Pinia；
- 复用同一套后端 API；
- 展示平台用户、工作区、审计日志和系统统计；
- 只允许系统管理员访问。

这样能在作品集中展示 React、Vue、Node.js 和 Java/Spring Boot，又保持清晰的工程边界。

---

## 3. 推荐技术栈

### 3.1 主应用

| 层次 | 技术 | 用途与学习重点 |
|---|---|---|
| 前端 | React + TypeScript + Vite | 组件、状态、类型、构建工具 |
| 路由 | React Router | 页面路由、嵌套路由、受保护页面 |
| 样式 | Tailwind CSS | 响应式设计、设计系统、快速实现 UI |
| 服务端状态 | TanStack Query | 请求、缓存、重新获取、乐观更新 |
| 表单 | React Hook Form + Zod | 表单状态和前端数据验证 |
| 后端 | Node.js + Express + TypeScript | HTTP、路由、中间件、分层架构 |
| 数据库 | PostgreSQL | 表、关系、约束、索引、事务、聚合查询 |
| ORM | Prisma | Schema、迁移、类型安全查询 |
| 验证 | Zod | API 输入验证和共享类型思维 |
| 认证 | JWT + HttpOnly Cookie | 身份认证、刷新令牌和浏览器安全 |
| 测试 | Vitest + React Testing Library + Supertest + Playwright | 单元、集成、端到端测试 |
| 文档 | OpenAPI/Swagger | API 契约与可交互文档 |
| 工程化 | ESLint + Prettier + Husky | 代码规范和提交前检查 |
| CI | GitHub Actions | 自动检查、测试与构建 |
| 部署 | Vercel/Netlify + Render/Railway + 托管 PostgreSQL | 环境变量、构建、发布和日志 |

> 部署平台会变化，实际部署时应让 Codex根据当时的官方文档选择仍然可用的免费或低成本方案。

### 3.2 Spring Boot 重写版技术栈

| 层次 | 技术 | 用途与学习重点 |
|---|---|---|
| 语言 | Java（使用项目创建时的稳定 LTS 版本） | 面向对象、泛型、异常、注解、类型系统 |
| 应用框架 | Spring Boot | 自动配置、应用启动、配置管理和生产支持 |
| Web | Spring Web / Spring MVC | REST Controller、请求映射和 JSON 响应 |
| 安全 | Spring Security | 认证、授权、过滤器链、密码哈希和 CORS |
| 数据访问 | Spring Data JPA + Hibernate | Entity、Repository、关系映射、事务和查询 |
| 数据迁移 | Flyway | SQL 迁移、版本管理和可重复部署 |
| 数据验证 | Jakarta Bean Validation | DTO 字段验证和自定义校验 |
| 映射 | 手写 Mapper，必要时再使用 MapStruct | Entity 与 DTO 分离，避免泄露数据库结构 |
| 构建 | Maven 或 Gradle（二选一，建议先用 Maven） | 依赖、测试、打包和生命周期 |
| 测试 | JUnit 5 + Mockito + Spring Boot Test + Testcontainers | 单元、切片和真实 PostgreSQL 集成测试 |
| 文档 | springdoc-openapi | 生成并校验 OpenAPI 文档 |
| 运行 | Docker（完成基本功能后加入） | 一致的 Java/API/PostgreSQL 运行环境 |

Spring Boot 版本不能简单逐行翻译 Express 代码。它应保留同样的业务规则和 API 契约，同时使用 Java/Spring 的惯用分层、依赖注入、事务与测试方法。

### 3.3 暂时不要加入

第一版不建议加入 Spring Boot、微服务、Kubernetes、GraphQL、Redux、消息队列和复杂领域驱动设计。它们不是不好，而是会让学习目标分散。先把一个结构清楚、测试可靠、能够上线的 Express 单体应用做好；Spring Boot 重写必须等到阶段 11 验收完成后开始。

---

## 4. 系统架构

### 4.1 总体结构

```text
                       ┌── Express API（第一套正式实现）──────┐
React Web ── HTTPS ────┤                                      ├── PostgreSQL
                       └── Spring Boot API（后续独立重写）────┘

前端每次只连接一个 API；两套 API 遵守同一份 OpenAPI 契约。
对象存储和邮件服务由当前启用的 API 访问。
```

### 4.2 推荐仓库结构

采用 monorepo，让前后端位于同一个 GitHub 仓库中：

```text
clientflow/
├─ apps/
│  ├─ web/                 # React 用户端
│  ├─ api/                 # 第一版 Express API
│  ├─ api-spring/          # 后续 Spring Boot API 重写版
│  └─ admin-web/           # 最后实现的 Vue 管理端
├─ packages/
│  ├─ shared/              # 可共享的类型、常量和 Schema
│  └─ config/              # 可选：共享代码规范配置
├─ docs/                   # ER 图、API 说明、截图和决策记录
├─ .github/workflows/      # CI
├─ .env.example
├─ README.md
└─ package.json
```

### 4.3 Express 后端分层

```text
route → middleware → controller → service → repository/Prisma → database
```

- `route`：定义 URL 和 HTTP 方法；
- `middleware`：认证、权限、验证、错误处理；
- `controller`：读取请求并组织响应，不堆放业务规则；
- `service`：实现业务规则和事务；
- `repository/Prisma`：访问数据库；
- 统一错误处理中间件：返回一致的错误格式。

### 4.4 Spring Boot 后端分层

```text
Controller → Service → Repository/Spring Data JPA → PostgreSQL
      │          │
      ├── DTO + Bean Validation
      └── Spring Security + 全局异常处理
```

- `Controller`：处理 HTTP 输入输出，只接收和返回 DTO；
- `Service`：业务规则、权限编排和 `@Transactional` 事务边界；
- `Repository`：通过 Spring Data JPA 访问数据；
- `Entity`：数据库映射，不直接作为公共 API 响应；
- `Security`：认证过滤器链、当前用户和方法/资源权限；
- `@ControllerAdvice`：统一异常与错误响应。

### 4.5 双后端 API 契约原则

- `docs/openapi.yaml` 是两种实现的共同接口契约；
- React 不根据后端类型编写特殊业务分支，只通过 `API_BASE_URL` 切换地址；
- 同一个请求在两套后端中应返回相同状态码和主要 JSON 结构；
- 数据库表的语义保持一致，但 Prisma Migrate 与 Flyway 各自管理自己的数据库；
- 不让 Prisma 和 Flyway 同时修改同一个生产数据库；
- 建立契约测试：同一批请求分别运行在两个 API 上并比较结果；
- 认证 Cookie 名称、CORS、分页、日期和金额格式必须明确记录。

### 4.6 API 约定

- 基础路径：`/api/v1`；
- 使用资源名复数，例如 `/projects`；
- 正确使用 GET、POST、PATCH、DELETE；
- 状态码清晰：200、201、204、400、401、403、404、409、422、500；
- 列表接口支持 `page`、`limit`、`search`、`sort` 和筛选参数；
- 成功与错误响应格式保持一致；
- 所有输入在服务端验证，绝不只依赖前端验证。

示例：

```json
{
  "data": [],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 0,
    "totalPages": 0
  }
}
```

---

## 5. 数据模型初稿

### 5.1 核心实体

| 实体 | 关键字段 | 主要关系 |
|---|---|---|
| User | id, name, email, passwordHash, avatarUrl | 拥有多个成员身份 |
| Workspace | id, name, ownerId | 有成员、客户、项目 |
| Membership | userId, workspaceId, role | 连接用户与工作区 |
| Client | id, workspaceId, name, email, company, status | 有多个项目 |
| Project | id, workspaceId, clientId, name, status, budget, dates | 有多个任务 |
| Task | id, projectId, assigneeId, title, status, priority, dueDate | 有评论和工时 |
| Comment | id, taskId, authorId, content | 属于任务和用户 |
| TimeEntry | id, taskId, userId, minutes, date, note | 属于任务和用户 |
| RefreshToken | id, userId, tokenHash, expiresAt | 支持安全续期 |
| AuditLog | id, workspaceId, actorId, action, entityType, entityId | 记录敏感操作 |

### 5.2 必须思考的数据库知识

- 一对多与多对多关系；
- 主键、外键、唯一约束和非空约束；
- 删除策略：级联删除、限制删除或软删除；
- `createdAt`、`updatedAt` 与可选的 `archivedAt`；
- 为什么金额应使用 Decimal 或最小货币单位，而不是普通浮点数；
- 常用查询字段为什么需要索引；
- 聚合函数、分组、连接查询和事务；
- 租户隔离：任何业务查询都必须限定 `workspaceId`。

### 5.3 权限矩阵初稿

| 操作 | Owner | Manager | Member |
|---|---:|---:|---:|
| 修改工作区 | ✅ | ❌ | ❌ |
| 邀请/移除成员 | ✅ | ✅ | ❌ |
| 管理客户和项目 | ✅ | ✅ | 只读或受限 |
| 创建和编辑任务 | ✅ | ✅ | ✅ |
| 删除项目 | ✅ | ❌ | ❌ |
| 查看统计 | ✅ | ✅ | 仅个人数据 |

后端必须执行权限检查。隐藏前端按钮只能改善体验，不能提供安全保障。

---

## 6. 分阶段实施路线

每个阶段都包含目标、任务、知识点和验收标准。Express 正式版预计用 12～18 周业余时间，Spring Boot 重写与 Vue 扩展再预留 8～12 周；速度不是重点，每阶段真正理解并留下可靠提交更重要。

### 阶段 0：需求、页面与项目规则

**目标：** 在写代码前定义产品边界。

任务：

1. 写 10～15 条用户故事，例如“作为 Manager，我希望把任务分配给成员”；
2. 定义 MVP 与非 MVP，防止需求无限增长；
3. 绘制页面草图：登录、仪表盘、客户列表、项目详情、任务看板、设置；
4. 绘制第一版 ER 图；
5. 写权限矩阵；
6. 在 `docs/decisions` 记录重要技术选择；
7. 建 GitHub Project 看板：Backlog、Ready、In Progress、Review、Done。

学习内容：用户故事、验收条件、范围控制、数据建模、GitHub Issues。

验收：陌生人阅读 README 的项目介绍后，能说清用户是谁、解决什么问题、第一版有什么功能。

### 阶段 1：仓库与工程骨架

**目标：** 建立可运行、可检查、可持续扩展的前后端项目。

任务：

1. 初始化 Git 仓库和 monorepo；
2. 创建 React/Vite/TypeScript 前端；
3. 创建 Express/TypeScript 后端；
4. 配置开发、构建、lint、format 和 test 命令；
5. 创建 `/api/v1/health` 健康检查接口；
6. 前端调用健康检查并显示服务状态；
7. 添加 `.gitignore`、`.env.example` 和基础 README；
8. 配置 GitHub Actions，在每次提交时运行检查和测试。

学习内容：npm scripts、环境变量、模块系统、HTTP 请求、CORS、代码规范、CI。

验收：新开发者只看 README 就能安装依赖并同时启动前后端；CI 全部通过。

### 阶段 2：数据库与 Prisma

**目标：** 建立可靠的数据层。

任务：

1. 启动本地 PostgreSQL；
2. 连接 Prisma；
3. 先实现 User、Workspace、Membership、Client、Project、Task；
4. 创建并检查迁移文件；
5. 编写 seed，生成演示工作区、成员、客户、项目和任务；
6. 在数据库工具中手写 SELECT、JOIN、GROUP BY 查询；
7. 为 email、外键和常用筛选字段设计约束或索引。

学习内容：SQL、关系模型、ORM、迁移、种子数据、索引。

验收：空数据库能通过迁移和 seed 一键生成可演示数据；关系和删除策略均有说明。

### 阶段 3：注册、登录与安全基础

**目标：** 用户可以安全登录并保持会话。

任务：

1. 实现注册、登录、退出、当前用户和刷新令牌接口；
2. 密码使用成熟算法哈希，绝不保存明文；
3. Access Token 短期有效，Refresh Token 使用 HttpOnly、Secure、SameSite Cookie；
4. 数据库只保存刷新令牌哈希；
5. 加入登录频率限制；
6. 建统一身份认证中间件；
7. 前端建立登录/注册页和受保护路由；
8. 覆盖错误场景：重复邮箱、密码错误、令牌失效、退出后访问；
9. 不把密钥、数据库密码或生产令牌提交到 Git。

学习内容：哈希、Cookie、JWT、401 与 403、XSS、CSRF、速率限制。

验收：认证测试通过；浏览器刷新后状态正确；退出后受保护 API 无法访问。

### 阶段 4：工作区与 RBAC 权限

**目标：** 实现真实多用户、多工作区隔离。

任务：

1. 新用户创建默认工作区；
2. 实现成员列表、添加成员和角色修改；
3. 写 `requireWorkspaceRole()` 一类权限中间件；
4. 所有查询都以当前工作区为范围；
5. 防止用户通过修改 URL 访问其他工作区数据；
6. 前端按权限显示操作，但以服务端结果为最终依据；
7. 为越权场景写集成测试。

学习内容：RBAC、资源所有权、多租户隔离、横向越权风险。

验收：A 工作区成员无法读取或修改 B 工作区任何资源；权限矩阵测试通过。

### 阶段 5：客户管理完整闭环

**目标：** 完成第一个端到端业务模块。

任务：

1. 客户列表：分页、搜索、状态筛选和排序；
2. 新建、编辑、详情和归档客户；
3. 服务端和前端共用或对应 Zod Schema；
4. 前端加入表单错误、提交中状态、Toast、空状态和删除确认；
5. URL 保存列表筛选条件，页面刷新后仍可恢复；
6. 使用 TanStack Query 管理缓存与失效；
7. 编写 API 测试和关键组件测试。

学习内容：CRUD、REST、受控表单、缓存、分页、查询参数、用户体验状态。

验收：用户能无刷新地完成客户管理；直接访问详情 URL 正常；错误提示清楚。

### 阶段 6：项目与任务管理

**目标：** 实现项目核心价值。

任务：

1. 创建项目并关联客户；
2. 设置项目状态、预算、开始与结束日期；
3. 创建任务并设置负责人、优先级、截止日期和状态；
4. 实现列表视图和看板视图；
5. 第二步再加入拖放，拖放失败时恢复原状态；
6. 使用事务处理需要同时更新多条记录的操作；
7. 加入逾期标识和项目进度；
8. 检查并优化 N+1 查询或不必要的请求。

学习内容：复杂关系、派生数据、事务、乐观更新、拖放、性能分析。

验收：可以从客户创建项目，再分配和移动任务；刷新后数据不丢失；失败时 UI 能恢复。

### 阶段 7：评论、工时与通知

**目标：** 增加协作深度。

任务：

1. 为任务添加评论；
2. 实现评论编辑和删除权限；
3. 记录每项任务花费的分钟数；
4. 按用户、项目、日期查询工时；
5. 添加站内通知表和未读数量；
6. 可选：通过 WebSocket 推送新评论或任务变化；
7. 对评论内容进行安全输出，避免 XSS。

学习内容：时间数据、权限细化、实时通信、内容安全。

验收：成员可以协作讨论并记录工时；统计结果与原始工时记录一致。

### 阶段 8：仪表盘与 SQL 统计

**目标：** 用真实查询展示数据分析能力。

任务：

1. 统计进行中项目数、逾期任务数、已完成任务比例和本月工时；
2. 展示最近活动；
3. 按项目或成员绘制任务/工时图表；
4. 后端使用聚合查询，不把所有记录下载到前端再计算；
5. 给统计接口增加日期范围；
6. 检查查询计划，为高频过滤字段添加合理索引；
7. 对空数据和大数据量分别测试。

学习内容：COUNT、SUM、GROUP BY、日期范围、索引、数据可视化。

验收：仪表盘数据能通过 SQL 或测试夹具独立核对；无数据时页面仍然完整。

### 阶段 9：附件、邮件和审计日志

**目标：** 补充生产系统常见能力。

任务：

1. 文件上传到对象存储，不直接塞入数据库；
2. 限制文件大小和 MIME 类型，并使用随机文件名；
3. 邮件邀请使用一次性、有期限的令牌；
4. 实现忘记密码与重置密码；
5. 对成员、权限、客户和项目的敏感操作记录 AuditLog；
6. 第三方服务失败时返回友好错误并记录服务端日志；
7. 测试无效、过期、重复使用令牌等边界情况。

学习内容：对象存储、邮件、一次性令牌、审计、第三方服务容错。

验收：上传和邮件流程可演示；敏感操作可追踪；日志中不泄露密码和令牌。

### 阶段 10：质量、安全和性能

**目标：** 从“能运行”提升到“可信赖”。

任务：

1. 单元测试业务函数和工具函数；
2. 用 Supertest 测试认证、权限和核心 CRUD；
3. 用 React Testing Library 测试表单、列表和错误状态；
4. 用 Playwright 覆盖“登录→创建客户→创建项目→完成任务”的主流程；
5. 统一错误响应和日志；
6. 配置安全响应头、CORS 白名单、请求体大小限制和速率限制；
7. 检查依赖漏洞；
8. 加入数据库分页和前端路由懒加载；
9. 检查键盘操作、标签、颜色对比度和焦点状态；
10. 使用浏览器性能和无障碍工具记录改进前后结果。

学习内容：测试金字塔、威胁建模、日志、可访问性、性能指标。

验收：CI 自动运行全部关键检查；核心用户流程测试通过；没有已知严重安全问题。

### 阶段 11：部署与可观测性

**目标：** 让招聘者或客户通过链接直接体验。

任务：

1. 创建生产数据库并执行迁移；
2. 部署 API 与前端；
3. 设置生产环境变量、HTTPS、Cookie 和 CORS；
4. 配置健康检查、结构化日志和错误监控；
5. 准备演示账户与可重置的演示数据；
6. 测试生产环境注册、登录、刷新、上传和关键流程；
7. 写备份和恢复说明；
8. 为部署打版本标签并写 Release Notes。

学习内容：生产环境、域名、HTTPS、迁移、日志、监控、备份、版本发布。

验收：从全新浏览器访问公开地址能完成主流程；API 错误可定位；README 中有演示入口。

### 阶段 12：Spring Boot 后端重写

**目标：** 在 Express 正式版已经上线、API 契约稳定后，用 Java + Spring Boot 独立实现同一套核心业务 API。

不要一次重写全部代码。按下面的 12A～12F 逐步完成，每一步都让 React 前端和自动化测试验证兼容性。

#### 12A：Java 与 Spring Boot 骨架

1. 安装并确认 JDK、Maven/Gradle 环境；
2. 在 `apps/api-spring` 创建 Spring Boot 项目；
3. 加入 Spring Web、Validation、Actuator 和测试依赖；
4. 配置 `application.yml` 与 dev/test/prod profiles；
5. 实现 `/api/v1/health`；
6. 统一 JSON 命名、日期格式和基础错误格式；
7. 在 CI 中加入 Java 构建与测试，但不影响 Express 现有流水线。

学习内容：JVM、JDK、Maven/Gradle、Bean、依赖注入、自动配置、Profile。

验收：Spring Boot 能独立启动；健康检查和错误格式符合 OpenAPI 契约；CI 通过。

#### 12B：JPA 数据模型与迁移

1. 为 Spring Boot 创建独立的本地和测试 PostgreSQL 数据库；
2. 使用 Flyway 从第一条 SQL 迁移开始建立表；
3. 编写 User、Workspace、Membership、Client、Project、Task Entity；
4. 正确配置一对多和多对多关系，避免随意双向关联；
5. 建立 DTO 和 Mapper，不把 Entity 直接返回给前端；
6. 使用 Repository 查询并检查生成的 SQL；
7. 使用 Testcontainers 在真实 PostgreSQL 上测试迁移与 Repository。

学习内容：Entity 生命周期、JPA 关系、懒加载、N+1、Flyway、Repository、Testcontainers。

验收：全新数据库可自动迁移并写入演示数据；没有依赖 Prisma 迁移；关键关系查询有集成测试。

#### 12C：认证、Spring Security 与权限

1. 实现注册、登录、刷新、退出和当前用户接口；
2. 使用 PasswordEncoder 哈希密码；
3. 配置 SecurityFilterChain、认证过滤器、CORS 和无状态访问策略；
4. 保持与 Express 版一致的 Cookie 和令牌行为，或在契约中明确差异；
5. 实现工作区角色和资源归属检查；
6. 防止跨工作区访问；
7. 为 401、403、令牌过期和越权写安全测试。

学习内容：Spring Security 过滤器链、SecurityContext、认证与授权、方法安全。

验收：React 可以改用 Spring API 完成登录；Express 版的核心认证/权限场景在 Spring 版同样通过。

#### 12D：核心业务接口

按纵向功能逐个迁移，而不是按技术层一次铺开：

1. 客户：列表、分页、搜索、新增、编辑、归档；
2. 项目：关联客户、状态、预算和日期；
3. 任务：负责人、状态、优先级、截止日期；
4. 评论和工时；
5. 仪表盘聚合查询；
6. 使用 `@Transactional` 保护多步骤写入；
7. 使用 Bean Validation 和 `@ControllerAdvice` 返回一致错误；
8. 对分页、排序字段建立白名单，避免不受控查询。

学习内容：Controller、DTO、Service、Repository、自定义查询、事务、异常映射。

验收：React 的主要页面不改业务代码即可切换到 Spring API；关键 API 集成测试全部通过。

#### 12E：契约测试与前端切换

1. 整理并冻结 `docs/openapi.yaml`；
2. 为 Express 和 Spring Boot 分别运行相同的 API 场景；
3. 比较状态码、必要响应字段、分页结构、日期、金额和错误码；
4. 让 Playwright 主流程分别指向两套后端运行；
5. 在 React 中只用环境变量切换 `API_BASE_URL`；
6. 记录允许存在的实现差异，不比较数据库内部 ID 或时间戳等随机值；
7. 修复契约偏差，不在前端堆积 `if (spring)` 一类判断。

学习内容：API-first、契约测试、兼容性、黑盒测试、环境配置。

验收：同一份 React 构建可以连接任一后端；两套后端均通过核心端到端流程。

#### 12F：部署、对比和作品集说明

1. 将 Spring Boot 打包为可部署应用，必要时制作 Docker 镜像；
2. 使用独立生产数据库部署 Spring API；
3. 配置 Actuator 健康检查、结构化日志和错误监控；
4. 对两套后端执行相同的小型性能基准，不夸大结果；
5. 写一份 `docs/backend-comparison.md`；
6. 对比路由、依赖注入、认证、ORM、迁移、测试、错误处理和部署；
7. 在 README 提供 Express 与 Spring Boot 两个后端的运行方式和架构图；
8. 准备面试讲解：为什么先实现 Express、如何保证重写兼容、从比较中学到了什么。

学习内容：JAR、容器、JVM 配置、可观测性、技术权衡、渐进式重写。

验收：Spring API 有独立在线地址和数据库；核心流程可演示；对比文档基于实际代码和测试结果。

### 阶段 13：Vue 管理端

**目标：** 在不破坏主应用的前提下学习第二个前端框架。

任务：

1. 创建 Vue 3 + TypeScript 应用；
2. 使用 Vue Router、Pinia 和 Composition API；
3. 实现管理员登录与路由守卫；
4. 展示用户、工作区、审计日志和系统概览；
5. 封装 API 请求与统一错误处理；
6. 比较 React Hook 与 Vue Composition API；
7. 为核心组件和页面添加测试。

学习内容：Vue 响应式系统、组合式 API、状态管理、框架对比。

验收：普通用户无法访问管理 API；Vue 管理端可独立构建和部署。

---

## 7. 前端页面清单

| 页面 | 核心内容 |
|---|---|
| 登录/注册 | 表单验证、错误反馈、密码可见性 |
| 仪表盘 | 指标卡、图表、最近活动、快捷操作 |
| 客户列表 | 搜索、筛选、分页、新建客户 |
| 客户详情 | 基本资料、相关项目、编辑/归档 |
| 项目列表 | 状态筛选、进度、客户信息 |
| 项目详情 | 概览、任务、工时、成员、活动 |
| 任务看板 | 状态列、拖放、任务详情抽屉 |
| 成员管理 | 邀请、角色、移除成员 |
| 个人设置 | 姓名、头像、密码 |
| 工作区设置 | 名称、危险操作、审计日志 |
| 404/错误页 | 返回入口、重试或联系信息 |

每个页面都要考虑至少六种状态：加载中、成功、有数据、空数据、用户输入错误、服务端错误，以及无权限状态。

---

## 8. API 初稿

```text
POST   /api/v1/auth/register
POST   /api/v1/auth/login
POST   /api/v1/auth/refresh
POST   /api/v1/auth/logout
GET    /api/v1/auth/me

GET    /api/v1/workspaces
POST   /api/v1/workspaces
GET    /api/v1/workspaces/:workspaceId/members
POST   /api/v1/workspaces/:workspaceId/invitations
PATCH  /api/v1/workspaces/:workspaceId/members/:memberId
DELETE /api/v1/workspaces/:workspaceId/members/:memberId

GET    /api/v1/clients
POST   /api/v1/clients
GET    /api/v1/clients/:clientId
PATCH  /api/v1/clients/:clientId
DELETE /api/v1/clients/:clientId

GET    /api/v1/projects
POST   /api/v1/projects
GET    /api/v1/projects/:projectId
PATCH  /api/v1/projects/:projectId
DELETE /api/v1/projects/:projectId

GET    /api/v1/projects/:projectId/tasks
POST   /api/v1/projects/:projectId/tasks
GET    /api/v1/tasks/:taskId
PATCH  /api/v1/tasks/:taskId
DELETE /api/v1/tasks/:taskId

GET    /api/v1/tasks/:taskId/comments
POST   /api/v1/tasks/:taskId/comments
GET    /api/v1/tasks/:taskId/time-entries
POST   /api/v1/tasks/:taskId/time-entries

GET    /api/v1/dashboard/summary
GET    /api/v1/audit-logs
```

在实现前逐个补充：谁能访问、请求 Schema、响应示例、错误码、分页方式和测试案例。

Express 版本首先实现这些接口并形成稳定的 OpenAPI 契约。Spring Boot 重写时以该契约为目标，而不是根据 Express 内部代码逐行翻译。

---

## 9. 测试计划

### 9.1 优先级

1. 认证和权限；
2. 跨工作区数据隔离；
3. 创建客户、项目、任务的主路径；
4. 数据验证和错误响应；
5. 统计结果；
6. 常用 UI 交互；
7. 次要展示组件。

### 9.2 关键测试案例

- 重复邮箱无法注册；
- 错误密码无法登录；
- 无令牌请求返回 401；
- 角色不足返回 403；
- 用户不能访问其他工作区客户；
- 删除有关联项目的客户时符合既定策略；
- 任务截止日期早于项目开始日期时得到明确提示；
- 分页最后一页和空结果正确；
- 两次快速拖动失败时 UI 不产生错误状态；
- 图表统计等于数据库记录；
- 生产式构建能够成功启动。
- 同一组契约测试分别指向 Express 与 Spring Boot 时得到等价结果；
- React 只修改 API 地址即可使用 Spring Boot 后端；
- Flyway 能在空的 Spring 测试数据库中完整执行，且不会调用 Prisma 迁移。

测试不是为了追求漂亮的覆盖率数字。优先保护金额、权限、身份和关键用户流程。

---

## 10. Git 与 GitHub 工作方式

### 10.1 分支和提交

- `main` 始终保持可运行；
- 每个 Issue 使用短生命周期分支，例如 `feat/client-create-form`；
- 一次提交只表达一个完整意图；
- 推荐提交格式：`feat: add client creation API`、`fix: prevent cross-workspace access`；
- PR 说明包含：完成内容、测试方式、截图、风险和后续任务。

### 10.2 Issue 模板

```markdown
## 用户故事
作为……我希望……从而……

## 验收条件
- [ ] ……
- [ ] ……

## 技术任务
- [ ] 数据库/API
- [ ] 前端
- [ ] 测试
- [ ] 文档

## 完成定义
- [ ] lint、测试和构建通过
- [ ] 已手动验证
- [ ] 无敏感信息
```

### 10.3 每阶段完成定义（Definition of Done）

- 功能满足验收条件；
- 有合理的错误、加载和空状态；
- 权限在后端验证；
- 有与风险匹配的测试；
- lint、类型检查、测试和构建全部通过；
- README/API 文档同步更新；
- 没有密钥、调试日志和无关生成文件；
- 已提交清晰 commit，并能解释关键代码。

---

## 11. 如何让 Codex 一步步带你完成

### 11.1 总原则

- 一次只让 Codex 完成一个小目标，不要一句话生成整个项目；
- 要求 Codex 先读取现有文件和项目规则；
- 要求它说明即将修改哪些文件以及原因；
- 每次修改后必须运行相关 lint、类型检查和测试；
- 遇到错误时先诊断根因，不要盲目更换依赖；
- 要求 Codex 不覆盖你已有的未提交修改；
- 对认证、安全、数据库迁移和删除操作要求额外检查；
- 让 Codex 讲解关键概念，但自己重新写一小部分以确认理解；
- 不要复制不理解的代码进入 main 分支。

### 11.2 项目根目录中的 `AGENTS.md` 建议内容

可以把下面内容保存到项目根目录的 `AGENTS.md`，让 Codex 每次工作时遵守：

```markdown
# ClientFlow 开发规则

- 使用 TypeScript，避免无理由使用 `any`。
- 保持现有目录结构和命名风格。
- 后端按 route/controller/service/data access 分层。
- 所有外部输入都必须经过 Zod 验证。
- 所有工作区资源查询必须限定 workspaceId 并检查权限。
- 前端页面必须处理 loading、empty、error 和 forbidden 状态。
- 新功能需要补充与风险匹配的测试。
- 修改后运行 lint、typecheck、test 和 build 中相关的命令。
- 不提交 `.env`、密钥、令牌、真实个人数据或构建产物。
- 不在未经确认时进行破坏性数据库操作。
- 优先完成当前 Issue，不顺便进行大规模重构。
- 完成后总结修改文件、验证结果、已知限制和建议的下一步。

## Spring Boot 重写阶段附加规则

- 只有 Express 正式版和 OpenAPI 契约稳定后才修改 apps/api-spring。
- Java 代码遵循 Controller/DTO/Service/Repository 分层，Entity 不直接作为 API 响应。
- 使用 Bean Validation 验证输入，使用 ControllerAdvice 统一错误响应。
- 使用 Spring Security 在服务端验证身份、角色和 workspaceId 资源归属。
- 使用 Flyway 管理 Spring 数据库迁移；不要让 Flyway 与 Prisma 管理同一数据库。
- 使用 JUnit、Spring Boot Test 和 Testcontainers 覆盖核心业务与权限。
- React 只能通过 API_BASE_URL 切换后端，不添加后端专属业务分支。
- 修改接口前先核对 docs/openapi.yaml，并对两套实现运行契约测试。
```

### 11.3 每个阶段通用提示词

```text
你是我的结对编程导师。请先阅读仓库中的 README、AGENTS.md、package.json、相关源码和测试。

当前阶段：<阶段名称>
当前 Issue：<一个小目标>
验收条件：
1. <条件一>
2. <条件二>

请按以下方式工作：
1. 先用中文解释现状、涉及的知识和最小实现方案；
2. 列出会修改的文件，不要扩大 Issue 范围；
3. 分小步实现，并为重要逻辑添加测试；
4. 不覆盖我的无关修改，不提交秘密信息，不执行破坏性数据库操作；
5. 运行相关的 lint、typecheck、test 和 build；
6. 最后说明改了什么、验证结果、我应该亲自复习的知识、下一项最小任务。

如果信息不足，先检查仓库；只有会明显改变方案的关键选择才询问我。
```

### 11.4 学习模式提示词

```text
暂时不要直接写代码。请像导师一样，用中文解释这个 Issue 需要的知识，画出数据流，给我 3 个由浅到深的小练习，并给出验收方法。等我完成第一个练习后再检查我的代码，只给提示，不立即给完整答案。
```

### 11.5 代码审查提示词

```text
请审查我为 <Issue> 写的改动。重点寻找真实 bug、权限漏洞、跨工作区数据泄漏、验证缺失、错误处理、并发问题和缺少的关键测试。先报告问题，按严重程度排序，并给出文件和行号；不要先重写整个实现。若没有问题，也请说明检查了哪些风险以及仍未覆盖的测试。
```

### 11.6 调试提示词

```text
运行 <操作> 时出现以下错误：<错误信息>。
请先复现并定位根因，解释请求从前端到数据库经过了哪些环节。一次只验证一个假设。找到根因后做最小修复，加入能防止回归的测试，并运行相关检查。不要通过删除锁文件、降级依赖或关闭类型检查来掩盖问题。
```

### 11.7 阶段结束复盘提示词

```text
请对阶段 <编号> 做一次发布前检查：
- 对照验收条件逐项验证；
- 运行 lint、typecheck、test、build；
- 检查安全、权限、迁移和环境变量；
- 检查 README 与 API 文档；
- 给出仍存在的问题，区分“必须修复”和“可以以后改”；
- 根据实际代码出 5 道问题测试我是否真正理解。
不要自动开始下一阶段。
```

### 11.8 Spring Boot 重写启动提示词

```text
Express 版 ClientFlow 已完成并上线。现在进入阶段 12，目标是用 Java + Spring Boot 独立重写同一套 API，而不是创建微服务。

本次只完成子阶段 <12A/12B/12C/12D/12E/12F> 的一个小 Issue。
请先阅读 AGENTS.md、docs/openapi.yaml、Express 对应接口及其测试，提取必须兼容的行为。然后：
1. 用中文解释该行为在 Express/Prisma 与 Spring Boot/JPA 中分别如何实现；
2. 使用 Spring 的惯用写法，不逐行翻译 JavaScript；
3. 保持状态码、JSON 结构、分页、日期、金额和错误码兼容；
4. 使用独立 Spring 测试数据库和 Flyway，不修改 Express 数据库；
5. 添加 JUnit/Spring Boot Test/Testcontainers 测试；
6. 运行 Java 测试、契约测试以及相关前端端到端测试；
7. 最后列出实际差异、验证结果和我需要复习的 Java/Spring 知识。

不要在本 Issue 中重写无关模块，也不要为了兼容而在 React 中加入后端类型判断。
```

---

## 12. 建议的前 20 个 GitHub Issues

按顺序完成，每个 Issue 尽量控制在半天到两天：

1. 撰写产品简介、用户故事与 MVP；
2. 绘制页面草图和 ER 图；
3. 初始化 monorepo 和开发命令；
4. 创建 React 页面骨架和导航；
5. 创建 Express API 与健康检查；
6. 配置 lint、format、typecheck 和 CI；
7. 连接 PostgreSQL 与 Prisma；
8. 创建核心 Schema、迁移和 seed；
9. 实现用户注册 API 与测试；
10. 实现登录、刷新和退出 API；
11. 实现登录/注册页面；
12. 实现受保护路由与当前用户状态；
13. 实现工作区选择与数据隔离；
14. 实现角色权限中间件与越权测试；
15. 实现客户列表 API；
16. 实现客户创建与编辑 API；
17. 实现客户列表页面；
18. 实现客户表单与详情页；
19. 加入客户搜索、筛选与分页；
20. 完成客户模块端到端测试和阶段复盘。

之后再为项目、任务、工时和仪表盘按同样粒度创建 Issues。

---

## 13. 作品集交付标准

### 13.1 GitHub README 必须包含

- 一句话项目价值；
- 在线演示地址和演示账户；
- 3～6 张真实截图或短 GIF；
- 核心功能；
- 技术栈及选择理由；
- 架构图和 ER 图；
- 本地运行步骤；
- 环境变量说明；
- 测试命令与测试策略；
- API 文档链接；
- 关键技术挑战与解决方案；
- 已知限制和未来路线图；
- 许可证。

### 13.2 面试或客户演示顺序

控制在 5～8 分钟：

1. 30 秒说明用户与问题；
2. 登录演示账户；
3. 创建客户和项目；
4. 创建、分配并移动任务；
5. 添加评论或工时；
6. 展示仪表盘变化；
7. 快速展示响应式界面；
8. 打开 GitHub，说明架构、测试和 CI；
9. 讲一个真实难题，例如权限隔离或乐观更新失败回滚。

### 13.3 能证明“这是你会的”

你应该能不用照稿解释：

- 浏览器发出请求后，数据如何到达数据库再返回；
- JWT、Cookie、密码哈希分别解决什么问题；
- 为什么前端隐藏按钮不等于权限控制；
- 如何防止跨工作区数据泄漏；
- 数据表之间有哪些关系；
- 一次数据库迁移如何安全上线；
- 为什么选择某种测试，以及它保护了什么；
- 遇到线上错误时从哪里开始排查。

---

## 14. 学习成果对照表

| 技术 | 在项目中的实际应用 |
|---|---|
| HTML | 语义结构、表单、无障碍标签 |
| CSS | 响应式布局、主题、状态和组件样式 |
| JavaScript | 数组处理、异步请求、事件、数据转换 |
| TypeScript | DTO、组件 Props、服务返回值、类型收窄 |
| React | 组件、Hooks、路由、表单、服务端状态 |
| Node.js | 运行时、包管理、环境变量、异步 I/O |
| Express | 路由、中间件、认证、错误处理、REST API |
| Java | 面向对象、泛型、异常、注解、构建与 JVM 基础 |
| Spring Boot | 依赖注入、REST API、配置、事务和生产运行 |
| Spring Security | 过滤器链、认证、RBAC 和资源权限 |
| Spring Data JPA/Hibernate | Entity、Repository、关系映射和查询性能 |
| Flyway | Java 后端的 SQL 迁移和数据库版本管理 |
| JUnit/Testcontainers | Java 单元测试和真实数据库集成测试 |
| SQL/PostgreSQL | 表关系、JOIN、聚合、事务和索引 |
| Prisma | Schema、迁移、查询与类型安全 |
| Vue | 独立管理端、Composition API、Pinia |
| Git/GitHub | 分支、提交、PR、Issue、CI、Release |
| Testing | 单元、集成、组件和端到端测试 |
| DevOps | 构建、部署、迁移、日志、监控和备份 |

---

## 15. 常见陷阱

- 一开始追求所有功能，导致项目永远不能上线；
- 让 Codex 一次生成几十个文件，自己无法解释；
- 只做漂亮 UI，不做权限、错误处理和测试；
- 把 JWT 放在容易被脚本读取的位置却不了解风险；
- 只在前端验证权限；
- 查询资源时忘记限定 `workspaceId`；
- 数据库字段随意修改，不创建迁移；
- 为追求 DRY 过早抽象；
- 测试只覆盖成功路径；
- 把 `.env` 或真实客户数据提交到 GitHub；
- 使用大量依赖却不能说明选择理由；
- 到最后才部署，导致环境问题集中爆发；
- Express 还未稳定就同时开发 Spring Boot，导致两个版本都无法完成；
- 让 Prisma 和 Flyway 同时修改同一个数据库；
- 把 Express 代码逐行翻译成 Java，而不使用 Spring 的惯用设计；
- 两个 API 返回不同格式，最后靠前端条件判断掩盖不兼容。

---

## 16. 推荐里程碑

| 里程碑 | 可演示成果 |
|---|---|
| M0 设计完成 | 用户故事、线框图、ER 图、Issue 看板 |
| M1 骨架完成 | 前后端启动、数据库连接、CI 通过 |
| M2 认证完成 | 注册、登录、退出、受保护页面 |
| M3 客户模块完成 | 第一个完整 CRUD 闭环 |
| M4 项目任务完成 | 看板与分配流程可用 |
| M5 协作统计完成 | 评论、工时、仪表盘 |
| M6 Express 正式版上线 | 测试、部署、监控、演示账户 |
| M7 Spring 骨架与认证 | Spring Boot、JPA、Flyway、Security 可运行 |
| M8 Spring 核心业务完成 | React 可切换后端，契约测试通过 |
| M9 双后端公开展示 | 两个 API 独立部署并有对比文档 |
| M10 Vue 扩展完成 | 独立管理员控制台 |

每到一个里程碑都录制 30～90 秒演示、创建 Git tag，并在 README 更新截图。即使后续暂停，你也始终有一个可展示版本。

---

## 17. 现在就开始

第一周只做阶段 0 和阶段 1，不急着实现全部业务。你的第一个任务可以这样交给 Codex：

```text
我要创建一个名为 ClientFlow 的全栈作品集项目。它是面向自由职业者和小团队的客户、项目与任务管理系统。

本次只完成阶段 0，不写业务代码：
1. 根据本指南整理 MVP 用户故事；
2. 给每条故事写可测试的验收条件；
3. 生成页面清单、权限矩阵和 Mermaid ER 图草案；
4. 把内容组织到 README.md 和 docs/ 中；
5. 给出前 10 个小型 GitHub Issues。

请先展示你建议的文件结构和内容提纲，确保范围不超过阶段 0。使用中文解释每项设计，让我能够自己复述。完成后检查文档内部是否一致，并告诉我下一步应该手工完成的小练习。
```

项目的真正目标不是“让 AI 生成一个系统”，而是让你通过一个真实、可上线的系统掌握完整开发流程。把 Codex 当作结对伙伴、审查者和导师；每个里程碑都亲自演示、解释和验证，最终作品才会真正代表你的能力。
