import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export async function getPosts() {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai' }).format(new Date());
  return (await getCollection('posts', ({ data }) =>
    !data.draft && data.date.toISOString().slice(0, 10) <= today
  )).sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id));
}
export const postUrl = (post: Post) => `/posts/${post.id.split('/').map(encodeURIComponent).join('/')}/`;
export const isShuoshuo = (post: Post) => post.data.type === 'shuoshuo';
export const postSection = (post: Post) => isShuoshuo(post) ? { label: '说说', url: '/shuoshuo/' } : { label: '归档', url: '/archive/' };
export const formatDate = (date: Date) => new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Asia/Shanghai',
}).format(date).replaceAll('/', '.');
export const readingTime = (body: string = '') => Math.max(1, Math.ceil(body.replace(/\s/g, '').length / 400));
export const escapeXml = (value: string) => value.replace(/[<>&"']/g, (char) => ({
  '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;',
}[char]!));
