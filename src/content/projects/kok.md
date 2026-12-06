---
title: kok
desc: 本地优先的个人 AI Agent 工作台：Agent、我的作品、资料库三个区域，看、听、读、管理和创作都在一个应用里。
tech: ['TypeScript', 'C#', 'WebView2', 'SQLite', 'LangGraph']
year: 2026
link: https://github.com/ChenShoukang/kok/releases/tag/v0.16.2
repo: https://github.com/ChenShoukang/kok
draft: false
---

kok 是一个**本地优先的个人 AI Agent 工作台**：说出目标，让 Agent 帮你规划、整理、写作并生成可继续编辑的成果；在「我的作品」里继续草稿、项目与素材；也可以在「资料库」独立看视频、听音乐、阅读文档和电子书，保留进度与收藏。

> **完整操作手册：[kok 帮助中心](/docs/kok/)** · **当前公开下载：[v0.16.2 Preview](https://github.com/ChenShoukang/kok/releases/tag/v0.16.2)**（`v0.16.3-baseline` 已冻结，主分支正按 v0.17 → v1.0 路线图推进 Electron 新壳切换与多领域 TypeScript 执行器建设）

## 最新演进（v0.12 – v0.16）

- **v0.16.2 · 来源核对与章节验收**：新增 `review_claims`，将报告中的关键结论定位到当前来源原文、版本与实际阅读区间；强制核查用户要求的独立章节标题与非空正文。
- **v0.16.0 – v0.16.1 · TypeScript 运行时主体**：需求判断、工具选择、交付验收与来源检查迁入 TypeScript，C# 收敛为桌面、权限与本地文件宿主；新增 `review_sources`、`inspect_document`、`inspect_presentation` 及原生 PPT 对象级编辑。
- **v0.15.0 · 工作区代码与本地验证**：加入代码搜索、分段读取、SHA-256 保护补丁、Git 状态差异读取，以及受控的独立 WebView2 本地网页观察与验证会话。
- **v0.14.0 · 通用 Agent 协议**：建立版本化 TaskSpec 与资产能力协议、公开检查点恢复，以及逐项审批的后台命令作业管理。
- **v0.13.0 · 研究内核接入**：新任务接入 Deep Agents / LangGraph 模型与工具循环，Node 运行组件随包提供；审批、实际文件写入、成品回读与用量限制继续由原生宿主控制。
- **v0.12.x · 精确读取与交付验收**：长资料支持按字符区间精确分页读取并记录全文覆盖率；任务要求支持中途变更，完成验收绑定最终交付物 ID、版本、字数与页数。

## 能做什么

- **欣赏**：视频续播、倍速、无边框全屏与外挂字幕；音乐专辑、队列与后台播放；照片浏览与图层编辑；EPUB / PDF / TXT 阅读与书签。
- **整理**：类型识别、收藏、最近打开、全文与本地语义混合检索、智能集合、回顾、知识图谱与空间（网格 / 画布 / 时间线 / 图谱）。
- **创作**：新建与编辑 Markdown / DOCX / PPTX；剪辑音视频、整理 PDF 页面；成品导出后仍在资料库直接欣赏。
- **协作**：Agent 在选定范围内检索、阅读、整理、写笔记或创建文档 / 演示；修改先确认，支持执行、跳过或撤销，并支持长期记忆、计划任务、指令技能与 MCP 外部工具。
- **按需 AI**：纯净模式完全离线；智能模式启用 AI，可接 DeepSeek、Ollama、LM Studio 等兼容接口，密钥本地加密保存；私密文件夹全程禁用 AI 并加密应用内记录。

## 运行环境与数据边界

- **Windows 10 / 11 x64** 桌面应用，需 .NET Framework 4.8 与 WebView2 Runtime；研究内核所需的 Node.js 随包提供，无需单独安装开发环境。
- 索引、笔记和历史保存在本地 SQLite；**收录不搬动原件，移除记录不删除原件**。
- 默认数据目录为程序下的 `data/`，升级时保留该目录即可延续已有资料库；预览版升级前建议先备份。
- 完整说明见 [kok 帮助中心](/docs/kok/)，安装包与校验文件见 [v0.16.2 Release](https://github.com/ChenShoukang/kok/releases/tag/v0.16.2)。
