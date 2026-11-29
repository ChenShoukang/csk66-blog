// 作品分区：书 / 影 / 音。
// 这里的栏目全部是「我自己的创作」：想加/改栏目名字、顺序、计数单位，改这里即可。
// 栏目对应 src/content/works/<分区>/<栏目>/*.md。
export type WorkKind = { slug: string; name: string; desc: string; unit?: string };
export type WorkCategory = { slug: string; name: string; unit: string; kinds: WorkKind[] };

export const WORK_CATEGORIES: WorkCategory[] = [
  {
    slug: 'books',
    name: '书',
    unit: '篇',
    kinds: [
      { slug: 'translation', name: '译作', desc: '把别的语言里的东西搬过来。' },
      { slug: 'novel', name: '小说', desc: '编出来的故事和人物。' },
      { slug: 'essay', name: '杂文', desc: '想到什么写什么。' },
    ],
  },
  {
    slug: 'films',
    name: '影',
    unit: '部',
    kinds: [{ slug: 'mine', name: '我的作品', desc: '自己拍的东西。' }],
  },
  {
    slug: 'music',
    name: '音',
    unit: '张',
    kinds: [{ slug: 'creation', name: '我的创作', desc: '自己写、自己录的声音。' }],
  },
];

export const findCategory = (slug: string) => WORK_CATEGORIES.find((c) => c.slug === slug);
