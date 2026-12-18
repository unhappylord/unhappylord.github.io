import type { APIRoute } from 'astro';
import { site } from '../config';
import { getPosts, postUrl, escapeXml } from '../lib/posts';
export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const items = posts.map((post) => {
    const url = new URL(postUrl(post), site.url).href;
    return `<item><title>${escapeXml(post.data.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><description>${escapeXml(post.data.description)}</description><pubDate>${post.data.date.toUTCString()}</pubDate>${post.data.tags.map(tag => `<category>${escapeXml(tag)}</category>`).join('')}</item>`;
  }).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${escapeXml(site.title)}</title><link>${escapeXml(site.url)}</link><description>${escapeXml(site.description)}</description><language>zh-CN</language><atom:link href="${escapeXml(site.url)}/rss.xml" rel="self" type="application/rss+xml"/>${items}</channel></rss>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
