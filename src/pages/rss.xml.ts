import { getCollection } from 'astro:content';
import { sortPosts } from '../lib/utils';
import site from '../data/site.json';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET() {
  const posts = sortPosts(await getCollection('blog'));
  const items = posts.map((p) => `
    <item>
      <title>${esc(p.data.title)}</title>
      <link>${site.url}/blog/${p.id}/</link>
      <guid isPermaLink="true">${site.url}/blog/${p.id}/</guid>
      <pubDate>${p.data.date.toUTCString()}</pubDate>
      <category>${esc(p.data.category)}</category>
      <description>${esc(p.data.description)}</description>
    </item>`).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Reema Roy — Insights</title>
    <link>${site.url}/blog/</link>
    <atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Articles on websites, CMS platforms, digital strategy and AI by Reema Roy.</description>
    <language>en-in</language>${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
