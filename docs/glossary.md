# ClientFlow 技术术语表

这个文件记录学习过程中实际出现的英文技术名词和缩写。新术语第一次出现时，应在讲解中同时给出中文含义，并在这里补充它在 ClientFlow 中的用途。

| 术语 | 英文全称 | 中文含义 | 在 ClientFlow 中的用途 |
|---|---|---|---|
| API | Application Programming Interface | 应用程序编程接口 | 约定前端如何请求后端数据和操作，例如创建客户。 |
| API contract | Application Programming Interface Contract | API 契约 | 约定请求方法、路径、状态码和 JSON 结构；前后端与测试都据此判断实现是否兼容。 |
| CI | Continuous Integration | 持续集成 | 每次提交或拉取请求时自动运行检查、测试和构建。 |
| Build | — | 构建 | 把源代码检查、转换并生成可部署文件的过程。 |
| Callback | Callback Function | 回调函数 | 作为参数传给另一个函数，并由对方在合适时机调用的函数。 |
| Component | — | 组件 | React 中封装一部分界面和行为的可复用函数，例如 `App`。 |
| CRUD | Create, Read, Update, Delete | 创建、读取、更新、删除 | 描述客户、项目和任务等资源的基本操作。 |
| ER 图 | Entity-Relationship Diagram | 实体关系图 | 表示 User、Workspace、Client、Project、Task 等实体及其关系。 |
| Express | Express.js | Node.js Web 应用框架 | 接收 HTTP 请求、匹配路由并返回 ClientFlow API 响应。 |
| Git commit | — | Git 提交 | 保存一组具有明确意图的已暂存变更，形成可追踪、可回退的项目历史节点。 |
| Git staging area | — | Git 暂存区 | 在正式提交前选择本次准备纳入提交的文件和修改。 |
| HTTP | Hypertext Transfer Protocol | 超文本传输协议 | 浏览器和 API 之间传输请求与响应所使用的协议。 |
| Integration test | — | 集成测试 | 同时验证多个组成部分的协作；API 测试会验证 Express 路由、状态码和响应结构。 |
| DOM | Document Object Model | 文档对象模型 | 浏览器把 HTML 表示成可由 JavaScript 读取和更新的树状结构。 |
| JSON | JavaScript Object Notation | JavaScript 对象表示法 | 前端和后端交换结构化数据时使用的主要格式。 |
| Matcher | — | 匹配器 | `toBe`、`toEqual`、`toContain` 等用于描述期望结果的测试函数。 |
| JSX | JavaScript XML | JavaScript 的类 HTML 语法扩展 | 在 React 组件中描述希望显示的界面结构。 |
| JWT | JSON Web Token | JSON 网络令牌 | 计划用于表示短期登录身份；具体安全方案在认证阶段确定。 |
| monorepo | Monolithic Repository | 单一仓库多项目结构 | 在一个 Git 仓库中管理 Web、API 和共享包。 |
| MVP | Minimum Viable Product | 最小可行产品 | 第一版可以完整演示和上线的最小功能集合。 |
| Node.js | — | JavaScript 服务端运行时 | 运行 Express API、Vite 和项目开发工具。 |
| npm | Node Package Manager | Node 包管理器 | 安装依赖、管理 workspaces 并运行项目脚本。 |
| ORM | Object-Relational Mapping | 对象关系映射 | Prisma 用它把 TypeScript 中的查询映射到关系型数据库。 |
| RBAC | Role-Based Access Control | 基于角色的访问控制 | 根据 Owner、Manager、Member 角色决定允许执行的操作。 |
| REST | Representational State Transfer | 表述性状态转移 | 用资源路径和 HTTP 方法组织 ClientFlow API 的设计风格。 |
| Route | — | 路由 | HTTP 方法与 URL 路径的组合及其处理逻辑，例如 `GET /api/v1/health`。 |
| React | — | 前端用户界面库 | 用组件构建 ClientFlow 的浏览器页面。 |
| SQL | Structured Query Language | 结构化查询语言 | 查询、修改和统计 PostgreSQL 中的数据。 |
| Supertest | — | Node.js HTTP 测试库 | 不手动启动固定端口，直接向 Express `app` 发送模拟请求并检查响应。 |
| Test case | — | 测试用例 | 一个可以独立通过或失败的场景，在 Vitest 中通常由 `it()` 或 `test()` 定义。 |
| Test suite | — | 测试套件 | 一组相关测试用例，在 Vitest 中通常由 `describe()` 组织。 |
| Assertion | — | 断言 | 对实际结果提出可验证的期望，例如要求状态码等于 200。 |
| Semantic HTML | Semantic Hypertext Markup Language | 语义化 HTML | 使用 `header`、`main`、`section`、`footer` 等元素表达内容结构，而不只依赖 `div` 或 `id`。 |
| Transaction | Database Transaction | 数据库事务 | 把创建用户和默认工作区等多个写入视为一个整体，保证全部成功或全部失败。 |
| TypeScript | — | 带静态类型的 JavaScript 扩展语言 | 为前端和 Express API 提供编译前类型检查。 |
| UI | User Interface | 用户界面 | 用户看到并操作的 React 页面、表单、列表和状态提示。 |
| URL | Uniform Resource Locator | 统一资源定位符 | 表示页面或 API 资源的访问地址。 |
| Vite | — | 前端开发与构建工具 | 创建并运行 React 开发环境，生成生产构建。 |
| Vitest | — | JavaScript/TypeScript 测试框架 | 组织、运行测试并提供断言函数。 |
| Workspace | — | 工作区 | ClientFlow 中团队协作、角色权限和数据隔离的边界。 |
| npm workspace | — | npm 工作区 | 根项目中由 npm 统一管理的子项目，例如 `apps/web`。 |
| `package.json` | — | Node 项目清单文件 | 记录项目名称、命令、依赖、运行时要求和 workspace 配置。 |
| `package-lock.json` | — | npm 依赖锁定文件 | 记录实际解析的依赖版本，让不同环境尽量安装同一依赖树。 |

## 维护规则

1. 只记录项目中已经实际出现的术语。
2. 缩写必须尽量给出英文全称，框架或产品名称可以不强行展开。
3. 中文含义之外，还要说明这个词在当前项目里解决什么问题。
4. 如果同一个词在不同上下文中含义不同，应分别解释。
5. 已有条目需要更新时直接修正，不新增重复行。
