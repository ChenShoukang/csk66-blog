import { getCollection } from 'astro:content';
import { getPosts, formatDate } from '../utils';
import { findCategory } from '../data/works';

export async function GET() {
  const projects = (await getCollection('projects', ({ data }) => !data.draft))
    .sort((a, b) => (b.data.year ?? 0) - (a.data.year ?? 0))
    .map((p) => ({
      title: p.data.title,
      url: `/projects/${p.id}/`,
      type: 'PROJECT',
      tags: p.data.tech,
      summary: p.data.desc,
      date: p.data.year ? String(p.data.year) : '',
    }));

  const works = (await getCollection('works', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
    .map((w) => {
      const [category] = w.id.split('/');
      const cat = findCategory(category);
      const trackNames = w.data.tracks.map((t) => t.title);
      return {
        title: w.data.title,
        url: `/works/${w.id}/`,
        type: 'WORK',
        tags: [...(cat ? [cat.name] : []), ...w.data.tags, ...trackNames],
        summary: w.data.summary ?? '',
        date: formatDate(w.data.date),
      };
    });

  const posts = (await getPosts()).map((p) => ({
    title: p.data.title,
    url: `/posts/${p.id}`,
    type: 'WRITING',
    tags: p.data.tags,
    summary: p.data.summary ?? '',
    date: formatDate(p.data.date),
  }));

  const docs = (await getCollection('docs', ({ data }) => !data.draft)).map((entry) => {
    const book = entry.id.startsWith('blok') ? 'blok' : 'kok';
    const isHome = entry.id === book;
    const slug = isHome ? '' : entry.id.slice(book.length + 1);
    return {
      title: entry.data.title,
      url: isHome ? `/docs/${book}/` : `/docs/${book}/${slug}/`,
      type: 'DOC',
      tags: book === 'blok' ? ['blok', 'Obsidian', '使用手册'] : ['kok', '帮助中心'],
      summary: entry.data.description ?? '',
      date: '',
    };
  });

  return new Response(JSON.stringify([...projects, ...works, ...posts, ...docs]), {
    headers: { 'Content-Type': 'application/json' },
  });
}
