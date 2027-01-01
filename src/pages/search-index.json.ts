import { getCollection } from 'astro:content';
import { sortPosts } from '../lib/utils';
import services from '../data/services.json';
import recs from '../data/recommendations.json';

export async function GET() {
  const posts = sortPosts(await getCollection('blog'));
  const projects = await getCollection('projects');
  const items = [
    ...posts.map((p) => ({ type: 'Article', title: p.data.title, url: `/blog/${p.id}/`, text: p.data.description, meta: p.data.category, keywords: p.data.tags.join(' ') })),
    ...projects.map((p) => ({ type: 'Project', title: p.data.title, url: `/portfolio/${p.id}/`, text: p.data.summary, meta: p.data.category, keywords: [p.data.client, ...p.data.technologies, ...p.data.scope].join(' ') })),
    ...services.map((s) => ({ type: 'Service', title: s.name, url: `/services/#${s.id}`, text: s.short, meta: 'Services', keywords: s.deliverables.join(' ') })),
    ...(recs as any[]).filter((r) => !r.hidden).map((r) => ({ type: 'Recommendation', title: r.title, url: '/recommendations/', text: r.reason, meta: r.category, keywords: r.check })),
  ];
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json' } });
}
