# 阶段 0：需求、页面与项目规则

## 阶段目标

在写代码前明确产品边界，使陌生人能够说清楚：ClientFlow 为谁服务、解决什么问题、MVP 包含什么。

## 文档索引

- [`product-scope.md`](product-scope.md)：目标用户、核心价值、MVP 和非目标
- [`user-stories.md`](user-stories.md)：用户故事及可测试验收条件
- [`domain-and-permissions.md`](domain-and-permissions.md)：领域概念、关系草案和权限矩阵
- [`../learning-log.md`](../learning-log.md)：每次学习的结论和待复习内容
- [`../glossary.md`](../glossary.md)：项目中出现的英文技术名词和缩写

## 完成条件

- [ ] 有 10～15 条互不重复的 MVP 用户故事
- [ ] 每条故事至少覆盖成功路径和一个失败或权限场景
- [ ] MVP 与增强版边界明确
- [ ] 登录、仪表盘、客户、项目、任务看板、设置页面有草图
- [ ] 第一版 ER 图经过关系、约束和删除策略评审
- [ ] Owner、Manager、Member 的权限没有明显冲突
- [ ] 已整理前 10 个小型开发 Issue

## 当前下一步

补充“注册与登录”用户故事，并练习区分：身份认证失败（401）和权限不足（403）。
