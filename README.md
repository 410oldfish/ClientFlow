# ClientFlow

ClientFlow 是一个面向自由职业者、小型工作室和服务型团队的客户、项目与任务协作管理系统。

这个仓库同时也是一个全栈学习项目。目标不是尽快堆出全部功能，而是完整经历需求分析、数据建模、API 设计、前端开发、测试、部署和维护。

## 当前进度

阶段 0 的基础需求已经归档。目前处于 **阶段 1：仓库与工程骨架**。

- [x] 明确目标用户与核心业务链路
- [x] 区分 Client、Project 和 Task
- [x] 起草首批用户故事与验收条件
- [ ] 补齐 10～15 条 MVP 用户故事
- [ ] 确认 MVP 范围和非目标
- [ ] 绘制页面线框图
- [ ] 评审 ER 图和删除策略
- [ ] 完成权限矩阵
- [x] 检查 Node.js、npm 和 Git 环境
- [x] 建立 npm workspaces 根配置
- [x] 创建 React + TypeScript Web 应用
- [x] 创建 Express + TypeScript API
- [ ] 完成前后端健康检查（API 已完成，Web 尚未连接）

阶段 0 的文档入口见 [`docs/phase-0/README.md`](docs/phase-0/README.md)。学习过程记录见 [`docs/learning-log.md`](docs/learning-log.md)，英文技术名词见 [`docs/glossary.md`](docs/glossary.md)。

## 核心业务链路

```text
创建客户 → 为客户创建项目 → 拆分项目任务 → 把任务分配给成员 → 评论并跟踪进度
```

## 计划中的主技术栈

- Web：React、TypeScript、Vite、React Router、TanStack Query
- API：Node.js、Express、TypeScript、Zod
- 数据库：PostgreSQL、Prisma
- 测试：Vitest、React Testing Library、Supertest、Playwright
- 工程化：ESLint、Prettier、GitHub Actions

Spring Boot 重写和 Vue 管理端属于后续阶段，不与 Express MVP 同时开发。
