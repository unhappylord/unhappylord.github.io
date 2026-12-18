import type { APIRoute } from 'astro';
import { albums, navigation, site } from '../config';
import { getPosts, postUrl, escapeXml } from '../lib/posts';
export const GET: APIRoute = async () => {
  const pages = [...navigation.map(item => item.href), ...albums.map(album => `/album/${album.slug}/`), ...(await getPosts()).map(postUrl)];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((path) => `<url><loc>${escapeXml(new URL(path, site.url).href)}</loc></url>`).join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
