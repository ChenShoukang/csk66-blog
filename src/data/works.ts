// WORK 分类：按媒介分为 MOTION / VISUAL / SOUND / TEXT
// 路径对应 src/content/works/<category>/<kind>/*.md
export type WorkKind = { slug: string; name: string; desc?: string };
export type WorkCategory = {
  slug: 'motion' | 'visual' | 'sound' | 'text';
  name: string;
  layout: 'rows' | 'gallery' | 'list';
  kinds: WorkKind[];
};

export const WORK_CATEGORIES: WorkCategory[] = [
  {
    slug: 'motion',
    name: 'MOTION',
    layout: 'rows',
    kinds: [
      { slug: 'reel', name: 'REEL' },
      { slug: 'film', name: 'FILM' },
      { slug: 'animation', name: 'ANIMATION' },
    ],
  },
  {
    slug: 'visual',
    name: 'VISUAL',
    layout: 'gallery',
    kinds: [
      { slug: '3d', name: '3D' },
      { slug: 'photo', name: 'PHOTO' },
      { slug: 'design', name: 'DESIGN' },
    ],
  },
  {
    slug: 'sound',
    name: 'SOUND',
    layout: 'rows',
    kinds: [
      { slug: 'album', name: 'ALBUM' },
      { slug: 'single', name: 'SINGLE' },
    ],
  },
  {
    slug: 'text',
    name: 'TEXT',
    layout: 'list',
    kinds: [
      { slug: 'fiction', name: 'FICTION' },
      { slug: 'translation', name: 'TRANSLATION' },
      { slug: 'essay', name: 'ESSAY' },
    ],
  },
];

export const findCategory = (slug: string) => WORK_CATEGORIES.find((c) => c.slug === slug);
