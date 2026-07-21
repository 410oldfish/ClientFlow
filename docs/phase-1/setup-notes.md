# 阶段 1：环境与仓库骨架

## 本机环境检查

检查日期：2026-07-20

| 工具    |         检测版本 |            项目要求 | 结果 |
| ------- | ---------------: | ------------------: | ---- |
| Node.js |          22.18.0 | 22.12 以上、23 以下 | 通过 |
| npm     |           10.9.3 |             10 以上 | 通过 |
| Git     | 2.41.0.windows.1 |          可正常使用 | 通过 |

项目固定 Node.js 22 主版本，是为了让开发者和持续集成环境使用一致的运行时。当前 Vite 官方文档要求 Node.js 20.19+ 或 22.12+，本机版本满足要求。

## 为什么选择 npm workspaces

ClientFlow 最终包含 React Web、Express API、共享包，以及后期的 Spring Boot 和 Vue 应用。npm workspaces 允许根目录统一安装依赖和运行各子项目命令，同时每个应用仍保留自己的 `package.json`。

第一版不引入额外的 monorepo 编排工具。等实际遇到构建缓存或大型任务编排问题时，再判断是否需要增加工具。

## 根 package.json 的关键字段

- `private: true`：防止误把根项目发布到 npm 仓库。
- `workspaces`：告诉 npm 到哪些目录寻找子项目。
- `scripts`：把所有子项目的检查汇总成根命令。
- `engines`：声明项目期望的 Node.js 和 npm 版本。
- `packageManager`：记录创建项目时使用的 npm 版本。

## 本阶段的下一步

已使用官方 Vite React + TypeScript 模板创建 `apps/web`。

验证结果：

- 根目录 `npm install` 成功，并生成统一的 `package-lock.json`；
- `npm run check` 成功；
- 独立 TypeScript 类型检查和 Vite 生产构建成功；
- 开发服务器启动成功；
- 请求 `http://127.0.0.1:5173/` 返回 HTTP 200，并包含 React 挂载节点；
- 依赖审计未报告已知漏洞。

当前还没有安装测试框架，因此根 `test` 命令会跳过没有测试脚本的 workspace；测试将在页面骨架稳定后加入，不能把“没有失败”误认为“已经有测试覆盖”。

下一步先逐个理解 Vite 模板文件，再把默认演示页面改成 ClientFlow 的最小页面骨架。之后才创建 Express API。

## Express API 骨架

`apps/api` 使用 Express 5 和 TypeScript。应用创建与端口监听分为两个文件：

- `src/app.ts`：创建并配置 Express 应用，后续路由和中间件从这里接入；
- `src/server.ts`：读取端口并启动 HTTP 服务器。

开发环境由 Node.js 直接运行 TypeScript 源文件。直接运行不会执行完整类型检查，因此 `typecheck` 仍是独立且必要的命令；生产构建则由 TypeScript 编译器生成 `dist` 中的 JavaScript。

健康检查路由已经实现：`GET /api/v1/health` 返回 HTTP 200 和统一的 `data` JSON 结构。

## API 测试环境

API 使用 Vitest 运行测试，使用 Supertest 直接向 Express `app` 发出模拟 HTTP 请求。测试导入 `app.ts` 而不是 `server.ts`，因此不会占用固定端口，也不会在测试结束后留下运行中的服务器。

第一个集成测试需要保护健康检查的三个约定：状态码为 200、响应类型为 JSON、响应体包含既定的 `data` 结构。

该测试现已实现并通过。生产 TypeScript 配置排除了 `*.test.ts`，避免 Vitest 同时运行源测试和 `dist` 中的重复构建产物。

## React 测试环境

Web 使用 Vitest、React Testing Library、jest-dom 和 jsdom：

- Vitest 运行测试；
- jsdom 在 Node.js 中提供浏览器式 DOM；
- React Testing Library 按用户可见行为渲染和查询组件；
- jest-dom 提供 `toBeInTheDocument` 等 DOM 匹配器。

健康状态测试需要模拟 `fetch`，避免测试依赖真实 API 服务器是否正在运行。
