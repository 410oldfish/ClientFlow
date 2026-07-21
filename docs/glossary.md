# ClientFlow 技术术语表

这个文件记录学习过程中实际出现的英文技术名词和缩写。新术语第一次出现时，应在讲解中同时给出中文含义，并在这里补充它在 ClientFlow 中的用途。

| 术语                  | 英文全称                                   | 中文含义                         | 在 ClientFlow 中的用途                                                                                             |
| --------------------- | ------------------------------------------ | -------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| API                   | Application Programming Interface          | 应用程序编程接口                 | 约定前端如何请求后端数据和操作，例如创建客户。                                                                     |
| API contract          | Application Programming Interface Contract | API 契约                         | 约定请求方法、路径、状态码和 JSON 结构；前后端与测试都据此判断实现是否兼容。                                       |
| CI                    | Continuous Integration                     | 持续集成                         | 每次提交或拉取请求时自动运行检查、测试和构建。                                                                     |
| Build                 | —                                          | 构建                             | 把源代码检查、转换并生成可部署文件的过程。                                                                         |
| Browser DevTools      | Browser Developer Tools                    | 浏览器开发者工具                 | 查看页面结构、网络请求、控制台日志、存储和性能等浏览器运行信息。                                                   |
| Callback              | Callback Function                          | 回调函数                         | 作为参数传给另一个函数，并由对方在合适时机调用的函数。                                                             |
| Component             | —                                          | 组件                             | React 中封装一部分界面和行为的可复用函数，例如 `App`。                                                             |
| Component test        | —                                          | 组件测试                         | 在模拟浏览器环境中渲染组件并验证用户可见行为，不要求启动完整系统。                                                 |
| concurrently          | —                                          | 并行命令运行工具                 | 通过一个根 npm script 同时启动 ClientFlow 的 API 和 Web 开发服务器。                                               |
| CORS                  | Cross-Origin Resource Sharing              | 跨来源资源共享                   | 由 API 响应头声明哪些浏览器来源可以读取响应；开发时允许 `localhost:5173` 的 Web 页面访问 `localhost:3000` 的 API。 |
| CRUD                  | Create, Read, Update, Delete               | 创建、读取、更新、删除           | 描述客户、项目和任务等资源的基本操作。                                                                             |
| ER 图                 | Entity-Relationship Diagram                | 实体关系图                       | 表示 User、Workspace、Client、Project、Task 等实体及其关系。                                                       |
| E2E                   | End-to-End Test                            | 端到端测试                       | 启动真实前端和后端，从浏览器操作开始验证完整用户流程。                                                             |
| Express               | Express.js                                 | Node.js Web 应用框架             | 接收 HTTP 请求、匹配路由并返回 ClientFlow API 响应。                                                               |
| Fetch API             | —                                          | 浏览器网络请求接口               | React 页面用它向 ClientFlow API 发送 HTTP 请求。                                                                   |
| Git commit            | —                                          | Git 提交                         | 保存一组具有明确意图的已暂存变更，形成可追踪、可回退的项目历史节点。                                               |
| Git staging area      | —                                          | Git 暂存区                       | 在正式提交前选择本次准备纳入提交的文件和修改。                                                                     |
| GitHub Actions        | —                                          | GitHub 自动化工作流服务          | 在代码推送或 Pull Request 时自动安装依赖并运行 ClientFlow 检查。                                                   |
| `.git`                | —                                          | Git 内部数据目录                 | 保存提交对象、引用和仓库内部状态，不用于存放项目源码或 GitHub Actions workflow。                                   |
| `.github`             | —                                          | GitHub 项目配置目录              | 存放 GitHub Actions、Issue 模板等需要作为项目文件提交的 GitHub 配置。                                              |
| HTTP                  | Hypertext Transfer Protocol                | 超文本传输协议                   | 浏览器和 API 之间传输请求与响应所使用的协议。                                                                      |
| Hook                  | —                                          | React 钩子函数                   | 让函数组件使用状态和生命周期能力，例如 `useState` 和 `useEffect`。                                                 |
| Integration test      | —                                          | 集成测试                         | 同时验证多个组成部分的协作；API 测试会验证 Express 路由、状态码和响应结构。                                        |
| jsdom                 | —                                          | JavaScript DOM 模拟环境          | 在 Node.js 测试进程中提供类似浏览器的 `document`、元素和 DOM API。                                                 |
| DOM                   | Document Object Model                      | 文档对象模型                     | 浏览器把 HTML 表示成可由 JavaScript 读取和更新的树状结构。                                                         |
| JSON                  | JavaScript Object Notation                 | JavaScript 对象表示法            | 前端和后端交换结构化数据时使用的主要格式。                                                                         |
| Matcher               | —                                          | 匹配器                           | `toBe`、`toEqual`、`toContain` 等用于描述期望结果的测试函数。                                                      |
| Mock                  | —                                          | 模拟对象或模拟函数               | 在测试中代替真实外部依赖，例如用可控制的假 `fetch` 避免访问真实 API。                                              |
| Method chaining       | —                                          | 方法链式调用                     | 一个方法返回可继续调用方法的对象，例如 Supertest 的 `.get(...).set(...)`。                                         |
| Middleware            | —                                          | 中间件                           | 在请求到达路由前或响应返回前运行的 Express 处理函数，例如添加 CORS 响应头。                                        |
| JSX                   | JavaScript XML                             | JavaScript 的类 HTML 语法扩展    | 在 React 组件中描述希望显示的界面结构。                                                                            |
| JWT                   | JSON Web Token                             | JSON 网络令牌                    | 计划用于表示短期登录身份；具体安全方案在认证阶段确定。                                                             |
| monorepo              | Monolithic Repository                      | 单一仓库多项目结构               | 在一个 Git 仓库中管理 Web、API 和共享包。                                                                          |
| MVP                   | Minimum Viable Product                     | 最小可行产品                     | 第一版可以完整演示和上线的最小功能集合。                                                                           |
| Node.js               | —                                          | JavaScript 服务端运行时          | 运行 Express API、Vite 和项目开发工具。                                                                            |
| npm                   | Node Package Manager                       | Node 包管理器                    | 安装依赖、管理 workspaces 并运行项目脚本。                                                                         |
| `npm ci`              | npm Clean Install                          | npm 清洁安装                     | 严格按照 `package-lock.json` 安装依赖，适合 CI 中的可复现安装。                                                    |
| ORM                   | Object-Relational Mapping                  | 对象关系映射                     | Prisma 用它把 TypeScript 中的查询映射到关系型数据库。                                                              |
| Origin                | —                                          | 来源                             | URL 的协议、主机和端口组合；任一部分不同就是不同来源。                                                             |
| Prettier              | —                                          | 代码格式化工具                   | 自动统一缩进、空格、引号和换行；`--write` 修改文件，`--check` 只检查。                                             |
| RBAC                  | Role-Based Access Control                  | 基于角色的访问控制               | 根据 Owner、Manager、Member 角色决定允许执行的操作。                                                               |
| REST                  | Representational State Transfer            | 表述性状态转移                   | 用资源路径和 HTTP 方法组织 ClientFlow API 的设计风格。                                                             |
| Route                 | —                                          | 路由                             | HTTP 方法与 URL 路径的组合及其处理逻辑，例如 `GET /api/v1/health`。                                                |
| Runner                | GitHub Actions Runner                      | GitHub Actions 运行器            | 执行 workflow 中命令的临时虚拟环境，例如 `ubuntu-latest`。                                                         |
| Rules of Hooks        | —                                          | React Hook 使用规则              | Hook 只能在 React 函数组件或自定义 Hook 的顶层调用，并且每次渲染的调用顺序必须稳定。                               |
| React                 | —                                          | 前端用户界面库                   | 用组件构建 ClientFlow 的浏览器页面。                                                                               |
| React Testing Library | —                                          | React 组件测试工具库             | 从用户可见的文字、角色和交互角度渲染与查询 React 页面。                                                            |
| Render                | —                                          | 渲染                             | React 调用组件函数，根据返回的 JSX 计算当前界面应该是什么样子。                                                    |
| Re-render             | —                                          | 重新渲染                         | 状态或属性变化后，React 再次调用组件函数并把必要变化更新到浏览器 DOM。                                             |
| SQL                   | Structured Query Language                  | 结构化查询语言                   | 查询、修改和统计 PostgreSQL 中的数据。                                                                             |
| State                 | —                                          | 状态                             | 组件会随时间变化并影响页面显示的数据，例如 API 正在检查、正常或异常。                                              |
| Spy                   | Test Spy                                   | 测试监听                         | 记录某个函数如何被调用，并可临时指定返回结果；这里用于控制和检查 `fetch`。                                         |
| String literal        | —                                          | 字符串字面量                     | 用单引号或双引号直接写出的字符串；静态 `import ... from` 的模块路径必须使用这种形式。                              |
| Side effect           | —                                          | 副作用                           | 组件渲染之外与外部系统交互的操作，例如发送网络请求；React 中常通过 `useEffect` 管理。                              |
| StrictMode            | React Strict Mode                          | React 严格模式                   | 开发环境中帮助发现不安全副作用的检查模式，可能额外执行一次渲染和 Effect 检查；生产环境不会这样重复。               |
| `useEffect`           | —                                          | React 副作用钩子                 | 在渲染提交后让组件与网络、计时器或浏览器 API 等外部系统同步。                                                      |
| `useState`            | —                                          | React 状态钩子                   | 保存跨多次渲染仍需保留的组件状态，并提供更新状态的函数。                                                           |
| Supertest             | —                                          | Node.js HTTP 测试库              | 不手动启动固定端口，直接向 Express `app` 发送模拟请求并检查响应。                                                  |
| Test case             | —                                          | 测试用例                         | 一个可以独立通过或失败的场景，在 Vitest 中通常由 `it()` 或 `test()` 定义。                                         |
| Test isolation        | —                                          | 测试隔离                         | 每个测试从独立、干净的状态开始，不继承其他测试的 DOM、模拟函数或数据。                                             |
| Test suite            | —                                          | 测试套件                         | 一组相关测试用例，在 Vitest 中通常由 `describe()` 组织。                                                           |
| Template literal      | —                                          | 模板字符串                       | 使用反引号书写、可通过 `${...}` 插入表达式的字符串；适合动态文本，但不能作为静态 import 路径。                     |
| Assertion             | —                                          | 断言                             | 对实际结果提出可验证的期望，例如要求状态码等于 200。                                                               |
| Semantic HTML         | Semantic Hypertext Markup Language         | 语义化 HTML                      | 使用 `header`、`main`、`section`、`footer` 等元素表达内容结构，而不只依赖 `div` 或 `id`。                          |
| Transaction           | Database Transaction                       | 数据库事务                       | 把创建用户和默认工作区等多个写入视为一个整体，保证全部成功或全部失败。                                             |
| TypeScript            | —                                          | 带静态类型的 JavaScript 扩展语言 | 为前端和 Express API 提供编译前类型检查。                                                                          |
| UI                    | User Interface                             | 用户界面                         | 用户看到并操作的 React 页面、表单、列表和状态提示。                                                                |
| URL                   | Uniform Resource Locator                   | 统一资源定位符                   | 表示页面或 API 资源的访问地址。                                                                                    |
| Vite                  | —                                          | 前端开发与构建工具               | 创建并运行 React 开发环境，生成生产构建。                                                                          |
| Vitest                | —                                          | JavaScript/TypeScript 测试框架   | 组织、运行测试并提供断言函数。                                                                                     |
| Workflow              | —                                          | 工作流                           | GitHub Actions 中由触发条件、Job 和 Step 组成的自动化流程。                                                        |
| Workspace             | —                                          | 工作区                           | ClientFlow 中团队协作、角色权限和数据隔离的边界。                                                                  |
| npm workspace         | —                                          | npm 工作区                       | 根项目中由 npm 统一管理的子项目，例如 `apps/web`。                                                                 |
| `package.json`        | —                                          | Node 项目清单文件                | 记录项目名称、命令、依赖、运行时要求和 workspace 配置。                                                            |
| `package-lock.json`   | —                                          | npm 依赖锁定文件                 | 记录实际解析的依赖版本，让不同环境尽量安装同一依赖树。                                                             |
| YAML                  | YAML Ain't Markup Language                 | YAML 配置格式                    | 用缩进表达层级，GitHub Actions workflow 使用这种格式。                                                             |

## 维护规则

1. 只记录项目中已经实际出现的术语。
2. 缩写必须尽量给出英文全称，框架或产品名称可以不强行展开。
3. 中文含义之外，还要说明这个词在当前项目里解决什么问题。
4. 如果同一个词在不同上下文中含义不同，应分别解释。
5. 已有条目需要更新时直接修正，不新增重复行。
