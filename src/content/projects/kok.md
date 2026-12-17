---
title: kok
desc: 本地优先的 Windows 个人 AI Agent 工作台：Agent、我的作品、资料库三个区域，看、听、读、管理与跨文件协同创作都在一个应用里。
tech: ['TypeScript', 'Electron', 'C#', 'SQLite', 'LangGraph']
year: 2026
link: https://github.com/ChenShoukang/kok/releases/tag/v0.18.0
repo: https://github.com/ChenShoukang/kok
cover: /docs/kok/v018-agent-zh.png
draft: false
---

kok 是一个**本地优先的个人 AI Agent 工作台**：用一句话交代任务，查看 Agent 读取了哪些资料，再逐项决定是否保存修改；在「我的作品」里持续推进草稿、项目与多格式交付；也可以在「资料库」独立看视频、听音乐、阅读文档和电子书，保留进度与收藏。

> **完整操作手册：[kok 帮助中心](/docs/kok/)** · **当前公开下载：[v0.18.0 Preview](https://github.com/ChenShoukang/kok/releases/tag/v0.18.0)** · **源码仓库：[ChenShoukang/kok](https://github.com/ChenShoukang/kok)**

## 最新演进（v0.12 – v0.18）

- **v0.18.0 · 联合修订、个人档案与单运行时轻量化**：
  - **DOCX + XLSX 同任务联合修订**：在同一项目任务里先只读核查受影响的资料，再对关联的 Word 文档与表格分别展示正文与单元格前后差异预览；支持「只调整这份」局部纠偏、重启续做与独立撤销，外部改动源文件时自动失效旧预览。
  - **Agent 常驻「个人档案」**：顶栏一键打开，统一配置「协作风格」「个人画像」与「默认交付约定」，内置 **简明执行 / 严谨审校 / 汇报演示 / 技术开发** 4 套预设与快捷规则，经 Windows DPAPI 加密保存在本机、跨会话生效，随时可暂停或清空。
  - **单运行时瘦身与零拷贝沙箱**：直接复用随包 Electron 作为唯一 Node 运行时（移除独立 `node.exe` 与冗余 `.NET` 依赖），由常驻 TypeScript 内核懒加载共享分词器；Windows AppContainer 沙箱改为原地只读授权，0 字节临时运行库复制并默认阻断网络。
- **v0.17.0 · Electron 桌面入口、周报联动与多媒体工程**：切换至 Electron 新壳；客户周报支持表格联动生成、跨期换表、差异预览、旧稿保留与整批撤销；支持通过单元格标记沿用已有 Word / PowerPoint 模板；配套浏览器扩展与桌面版 Excel 选区预览取表；新增多尺寸海报批量改稿与视频字幕翻译、分段渲染及 SRT / 烧录 MP4 导出。
- **v0.16.x · TypeScript 运行时主体与来源核对**：需求判断、工具选择、交付验收与来源核查迁入 TypeScript，新增 `review_claims` / `review_sources` / `inspect_document` / `inspect_presentation` 与原生 PPT 对象级编辑。
- **v0.12 – v0.15 · 精确阅读、研究内核与工作区验证**：引入按字符区间精确分页读取与全文覆盖率追踪、接入 Deep Agents / LangGraph 模型与工具循环、建立版本化 TaskSpec 与检查点恢复，并加入受控工作区代码补丁与本地网页验证会话。

## 界面一览（v0.18.0）

![kok v0.18.0 个人档案面板](/docs/kok/v018-profile-zh.png)

![kok v0.18.0 我的作品](/docs/kok/works-zh.png)

![kok v0.18.0 本地资料库](/docs/kok/v018-library-zh.png)

## 能做什么

- **协作**：选定资料范围并配置「个人档案」，让 Agent 检索、阅读、整理、写笔记或在同任务中联合修订 DOCX / XLSX 与演示文稿；修改先展示差异预览并逐项确认，支持执行、跳过或撤销，并支持长期记忆、计划任务、个人技能与 MCP 外部工具。
- **创作**：管理持续演进的创作项目，新建与编辑 Markdown / DOCX / PPTX / XLSX；支持多尺寸海报定点改稿、剪辑音视频、制作字幕工程与整理 PDF 页面；导出副本带记录追踪，成品可直接在资料库欣赏。
- **欣赏**：视频续播、倍速、无边框全屏与外挂字幕；音乐专辑、队列与后台播放；照片浏览与图层编辑；EPUB / PDF / TXT 阅读与书签。
- **整理**：类型识别、收藏、最近打开、全文与本地语义混合检索、智能集合、回顾、知识图谱与多视图空间（网格 / 画布 / 时间线 / 图谱）。
- **按需 AI**：纯净模式完全离线；智能模式启用 AI，可接 DeepSeek、Ollama、LM Studio 等兼容接口，密钥与个人档案本地加密保存；私密文件夹全程禁用 AI 并加密应用内记录。

## 运行环境与数据边界

- **Windows 10 / 11 x64** 桌面应用，需 .NET Framework 4.8；Electron 桌面与 TypeScript 运行环境随包提供，无需单独安装 Node.js 或开发环境。提供便携压缩包（`kok-0.18.0-win-x64.zip` + `.sha256`）与可选当前用户安装脚本。
- 索引、笔记、个人档案与任务日志默认保存在本机 SQLite 与加密存储；**收录不搬动原件，移除记录不删除原件**。
- 升级前建议先备份原有 `data/` 数据目录。完整操作说明见 [kok 帮助中心](/docs/kok/)，安装包与校验文件见 [v0.18.0 Release](https://github.com/ChenShoukang/kok/releases/tag/v0.18.0)。
