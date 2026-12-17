---
title: blok
desc: 融合极简黑白排版与生成式 ASCII 艺术的 Obsidian 一站式个人生活与知识工作台插件。
tech: ['TypeScript', 'React', 'Obsidian API', 'dnd-kit', 'Motion', 'WebCrypto']
year: 2026
link: https://github.com/ChenShoukang/obsidian-blok/releases/tag/3.2.1
repo: https://github.com/ChenShoukang/obsidian-blok
cover: /docs/blok/preview-dark.png
draft: false
---

blok 是一个运行在 **Obsidian** 内部的个人生活与知识工作台插件：把日常速记、书影音游记录、文章与 RSS 阅读、FSRS 间隔重复复习、端到端加密密码本和自定义 AI 助手放进同一个极简纯黑白界面，全部数据以标准 Markdown 与密文 JSON 落在本地仓库，随你现有的 iCloud / Obsidian Sync 在电脑与 iPhone 之间同步。

> **完整使用文档：[blok 使用手册](/docs/blok/)** · **当前公开发布：[v3.2.1 Release](https://github.com/ChenShoukang/obsidian-blok/releases/tag/3.2.1)** · **源码仓库：[ChenShoukang/obsidian-blok](https://github.com/ChenShoukang/obsidian-blok)**

## 最新演进（v3.0 – v3.2.1）

- **v3.2.1 · 暖墨炭黑深色版**：深色主题升级为暖墨炭黑（Warm Sumi-Charcoal）基调，加入零 CPU 开销的哑光微颗粒纹理、真实投影层次与机械键帽激活态，与浅色典藏纸面形成克制对偶。
- **v3.2.0 · 材质层次与低频动效**：引入机械黑曜石深色质感与典藏纸张立体层次（Archival Paper Elevation），将全局动效收敛为沉稳低频节律。
- **v3.1.0 · 真彩字符渲染引擎与编辑线排版**：重制字符画管线，支持 **Atkinson 误差扩散 2×4 Unicode 盲文真彩点阵**、**Chafa 1×2 半块（`▀`）双 RGB 色块** 与 **几何宽高比精确校正 ASCII**（彻底消除人像拉伸），配合极细编辑线（Editorial Hairline）界面。
- **v3.0.0 · 全景页头与全局 ASCII 氛围场**：融合明朝体大时钟、无边框速记与全景二次元字符画页头，底层叠加鼠标响应的轻柔流动 ASCII 氛围场。

## 核心模块（7 合 1 · 全景黑白 ASCII 美学 × Obsidian 深度联动）

- **01 主页（全景 ASCII 页头 + 全局流动氛围场 + 10 大积木）**：参考 `ertdfgcvb/play.core`、`anime-colorscripts`、`WebTUI` 与 `btop`，彻底去除拼贴感，将二次元 ASCII 艺术融入整套黑白界面的骨架与留白：
  - **全景真彩 ASCII / 盲文 / 色块页头**：全宽画幅将明朝体大时钟、无边框速记输入行与几何宽高比精确校正的 2×4 Atkinson 盲文 / ASCII 字符 / Chafa 1×2 半块色块二次元少女画面融为一体；内置 **银月少女 / 星眸特写 / 雨夜少女 / 幻梦棱镜** 4 套画面与多种克制字符色调，支持切换 **盆景 / 像素宠物 / 3D 光环**，也支持在全屏艺廊上传任意二次元图片实时转为真彩字符画并保存至 `Blok/字符艺廊/`。
  - **全局流动 ASCII 氛围场（`氛围场` 开关）**：极轻柔的鼠标响应等宽字符波纹铺底于半透明黑白卡片之后，让整个工作台像一整幅呼吸的字符画卷。
  - **库内文档（`VAULT`）**：直连当前 Obsidian 库，实时显示最近修改与置顶 `.md` 文档，支持文件名筛选、1 键在原生编辑器打开及原地新建笔记。
  - **待办与库任务（`TASKS`）**：在「快捷待办」与「全库 `- [ ]` 任务」间切换，直接勾选即可把 `- [x]` 写回对应 `.md` 原文件。
  - **习惯打卡（`HABITS`）**：7 日黑白 ASCII 打卡矩阵（`[×]` / `[·]`）、连续天数统计与完成度进度条，打卡实时点亮 52 周热力图。
  - **可拖动像素宠物 / 6 阶段成长盆景 / 3D ASCII 光环**：`小黑猫 / 柴犬 / 小狐狸 / 小机甲` 自由拖拽与全局悬浮，`樱花 / 青松 / 银杏` 6 阶段成长，3D 光环惯性旋转。
- **02 笔记**：一天多条速记、快捷模板（日终复盘 / 灵感 / 摘录）、一键转待办 / 转复习卡、自动按月写入 `Blok/日记卷/YYYY-MM.md` 并支持直接「在库中打开」与「从库读取」双向同步。
- **03 影音**：管理读书、观影与游戏记录；内置 Open Library 与 iTunes 零密钥在线搜索填表与封面拉取，Canvas 实时支持 `字符画 / 4×4 Bayer 点阵 / 原图` 三模式切换、ASCII 游戏时长条、复古分享卡片，以及一键生成单部作品专属 Markdown 笔记。
- **04 阅读**：**一键网页剪藏**（粘贴链接自动提取正文并保存为库内 `.md`）、无跨域 RSS / Atom 订阅拉取，以及**内置 ASCII 框线纯净阅读器**（点击任意段落即可转为 FSRS 复习卡）。
- **05 复习**：内置 **FSRS-4.5** 间隔重复算法，支持一键**从 Obsidian 库扫描 `问题 :: 答案` 与 `==挖空==` 卡片**并跳回原笔记，支持 `Space` + `1/2/3/4` 全键盘盲操。
- **06 密码本**：原生 WebCrypto（`PBKDF2 120,000 次 + AES-256-GCM`）本地端到端加密，首次自设主密码，5 分钟自动锁定，库内仅落盘密文 `Blok/.vault.enc.json`。
- **07 助手**：自动检索当前 Obsidian 库真实 `.md` 笔记作为上下文（支持离线本地检索与任意 OpenAI 兼容接口流式输出），引用 `[[笔记名]]` 可直接点开原笔记，回答可一键「存为笔记」。

## 界面预览

![blok 纯白主题](/docs/blok/preview-light.png)

## 平台、安装与数据边界

- **跨平台支持**：`isDesktopOnly: false`，兼容 Windows / macOS / Linux 桌面端以及 iPhone / iPad / Android 移动端 Obsidian。
- **默认空白启动**：v1.0.1 起默认不预置任何示例记录，安装即可从零开始记录。
- **安装方式**：在 [GitHub Releases](https://github.com/ChenShoukang/obsidian-blok/releases) 下载 `main.js`、`manifest.json`、`styles.css` 放入 `<你的库>/.obsidian/plugins/blok/`，或通过 **BRAT** 插件添加 `ChenShoukang/obsidian-blok`。
- **数据落盘**：插件状态保存在 `.obsidian/plugins/blok/data.json`，人类可读的归档文件与密文默认写入库内 `Blok/` 目录（可在插件设置修改目录名）。详细用法见 [blok 使用手册](/docs/blok/)。
