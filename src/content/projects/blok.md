---
title: blok
desc: 融合极简黑白排版与生成式 ASCII 艺术的 Obsidian 一站式个人生活与知识工作台插件。
tech: ['TypeScript', 'React', 'Obsidian API', 'dnd-kit', 'Motion', 'WebCrypto']
year: 2026
link: https://github.com/ChenShoukang/obsidian-blok/releases/tag/1.0.1
repo: https://github.com/ChenShoukang/obsidian-blok
cover: /docs/blok/preview-dark.png
draft: false
---

blok 是一个运行在 **Obsidian** 内部的个人生活与知识工作台插件：把日常速记、书影音游记录、文章与 RSS 阅读、FSRS 间隔重复复习、端到端加密密码本和自定义 AI 助手放进同一个极简纯黑白界面，全部数据以标准 Markdown 与密文 JSON 落在本地仓库，随你现有的 iCloud / Obsidian Sync 在电脑与 iPhone 之间同步。

> **完整使用文档：[blok 使用手册](/docs/blok/)** · **当前公开发布：[v1.0.1 Release](https://github.com/ChenShoukang/obsidian-blok/releases/tag/1.0.1)** · **源码仓库：[ChenShoukang/obsidian-blok](https://github.com/ChenShoukang/obsidian-blok)**

## 核心模块（7 合 1）

- **01 主页（Bento 积木网格）**：12 列自由拖拽排布，支持对时钟速记、宠物与种树、数据概览、52 周活跃矩阵、今日待办、近期笔记、近期影音、AI 助手 8 个积木自由拖动排序、切换 `1/3 · 1/2 · 2/3 · 全宽` 比例及显隐。
  - **可拖动像素宠物**：`小黑猫 / 柴犬 / 小狐狸 / 小机甲` 4 种角色随时切换，支持画布内拎起拖拽、重力回弹，以及放出到全局底部的悬浮漫步。
  - **6 阶段成长盆景**：`樱花 / 青松 / 银杏` 3 种树种，随每日笔记、待办、阅读、复习、专注与浇水从种子一路生长至盛花古树。
  - **3D ASCII 光环**：实时光照渲染，支持鼠标拖动惯性旋转。
- **02 笔记**：一天多条速记、4 种心情符号与 `#标签` 检索，自动按月写入 `Blok/日记卷/YYYY-MM.md`，并支持从 Obsidian 库反向读取同步。
- **03 影音**：管理读书、观影与游戏记录；内置 Open Library 与 iTunes 零密钥在线搜索填表与封面拉取，Canvas 实时支持 `字符画 / 4×4 Bayer 点阵 / 原图` 三模式切换、Steam 时长条与复古分享卡片。
- **04 阅读**：网页文章收藏与真实 RSS / Atom 订阅拉取（在 Obsidian 内通过 `requestUrl` 绕过跨域），支持批量刷新、未读筛选与一键转为复习卡。
- **05 复习**：内置 **FSRS-4.5** 间隔重复算法，支持 `Space` 翻面与 `1 / 2 / 3 / 4` 键盘评分，支持从最新笔记或阅读摘录直接制卡。
- **06 密码本**：基于浏览器与 Obsidian 原生 WebCrypto（`PBKDF2 120,000 次 + AES-256-GCM`）本地加密，首次自行设定主密码，5 分钟无操作自动锁定，库内只保存密文 `Blok/.vault.enc.json`。
- **07 助手**：内置离线本地复盘引擎，并可接入任意 OpenAI 兼容接口（OpenAI / DeepSeek / Ollama / OpenRouter 等）实现流式对话与五模块实时上下文检索；支持自由置入主页或独立页面使用。

## 界面预览

![blok 纯白主题](/docs/blok/preview-light.png)

## 平台、安装与数据边界

- **跨平台支持**：`isDesktopOnly: false`，兼容 Windows / macOS / Linux 桌面端以及 iPhone / iPad / Android 移动端 Obsidian。
- **默认空白启动**：v1.0.1 起默认不预置任何示例记录，安装即可从零开始记录。
- **安装方式**：在 [GitHub Releases](https://github.com/ChenShoukang/obsidian-blok/releases) 下载 `main.js`、`manifest.json`、`styles.css` 放入 `<你的库>/.obsidian/plugins/blok/`，或通过 **BRAT** 插件添加 `ChenShoukang/obsidian-blok`。
- **数据落盘**：插件状态保存在 `.obsidian/plugins/blok/data.json`，人类可读的归档文件与密文默认写入库内 `Blok/` 目录（可在插件设置修改目录名）。详细用法见 [blok 使用手册](/docs/blok/)。
