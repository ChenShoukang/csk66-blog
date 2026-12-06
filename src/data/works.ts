// 作品分区：FILM / MUSIC / TEXT
// 栏目对应 src/content/works/<分区>/<栏目>/*.md
export type WorkKind = { slug: string; name: string; desc: string; unit?: string };
export type WorkCategory = { slug: string; name: string; unit: string; kinds: WorkKind[] };

export const WORK_CATEGORIES: WorkCategory[] = [
  {
    slug: 'films',
    name: 'FILM',
    unit: '',
    kinds: [{ slug: 'mine', name: 'STILL', desc: '' }],
  },
  {
    slug: 'music',
    name: 'MUSIC',
    unit: '',
    kinds: [{ slug: 'creation', name: 'ALBUM', desc: '' }],
  },
  {
    slug: 'books',
    name: 'TEXT',
    unit: '',
    kinds: [
      { slug: 'translation', name: 'TRANSLATION', desc: '' },
      { slug: 'novel', name: 'FICTION', desc: '' },
      { slug: 'essay', name: 'ESSAY', desc: '' },
    ],
  },
];

export const findCategory = (slug: string) => WORK_CATEGORIES.find((c) => c.slug === slug);
