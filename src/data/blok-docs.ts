export interface BlokDocLink {
  label: string;
  href: string;
}

export interface BlokDocSection {
  title: string;
  pages: BlokDocLink[];
}

export const BLOK_DOCS: BlokDocSection[] = [
  {
    title: '开始使用',
    pages: [
      { label: '安装与多端同步', href: '/docs/blok/getting-started/install/' },
      { label: '认识界面与快速上手', href: '/docs/blok/getting-started/quick-start/' },
    ],
  },
  {
    title: '核心模块',
    pages: [
      { label: '主页与积木布局', href: '/docs/blok/modules/home/' },
      { label: '宠物、种树与 3D 光环', href: '/docs/blok/modules/companion/' },
      { label: '笔记与月度卷册', href: '/docs/blok/modules/notes/' },
      { label: '影音与海报渲染', href: '/docs/blok/modules/shelf/' },
      { label: '阅读与 RSS 订阅', href: '/docs/blok/modules/reading/' },
      { label: '复习与 FSRS 间隔重复', href: '/docs/blok/modules/review/' },
      { label: '密码本与端到端加密', href: '/docs/blok/modules/vault/' },
      { label: 'AI 助手与模型配置', href: '/docs/blok/modules/assistant/' },
    ],
  },
  {
    title: '数据与参考',
    pages: [
      { label: '命令面板与快捷键', href: '/docs/blok/reference/shortcuts/' },
      { label: '文件结构、备份与隐私', href: '/docs/blok/reference/data-and-sync/' },
      { label: '常见问题与版本记录', href: '/docs/blok/reference/faq/' },
    ],
  },
];

export const BLOK_DOC_FLAT: BlokDocLink[] = [
  { label: 'blok 使用手册', href: '/docs/blok/' },
  ...BLOK_DOCS.flatMap((section) => section.pages),
];
