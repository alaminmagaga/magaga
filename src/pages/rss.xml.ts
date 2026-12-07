import type { APIRoute } from 'astro';
import { getPosts } from '@/lib/content';
import site from '@/data/site.json';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** RSS feed of published blog posts (drafts are never included). */
export const GET: APIRoute = async ({ site: base }) => {
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  const home = new URL('/', base).toString();
  const items = posts
    .map((p) => {
      const url = new URL(`/blog/${p.id}/`, base).toString();
      return `<item><title>${esc(p.data.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${p.data.date.toUTCString()}</pubDate><category>${esc(p.data.category)}</category><description>${esc(p.data.description)}</description></item>`;
    })
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(site.name)} — Research Notes &amp; Insights</title><link>${home}</link><description>${esc(site.seo.description)}</description><language>en</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
