// One-off migration of the original Jekyll posts into src/content/blog.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import YAML from 'yaml';
const SRC = '_recovered/original-repo/blog/_posts';
const categoryFor = (slug) => {
  if (/interview/.test(slug)) return 'Career & Learning';
  if (/core-web-vitals|blinkcms|social-posting|seo-optimized|web-development|google-analytics/.test(slug)) return 'Website Development';
  if (/domain|hostinger/.test(slug)) return 'Digital Strategy';
  if (/amazon|flipkart/.test(slug)) return 'Technology';
  return 'Technology';
};
for (const f of readdirSync(SRC).filter((f) => f.endsWith('.md'))) {
  const raw = readFileSync(`${SRC}/${f}`, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const fm = YAML.parse(m[1]);
  const slug = String(fm.slug || f.replace(/^\d{4}-\d\d-\d\d-/, '').replace(/\.md$/, '')).replace(/^\/+|\/+$/g, '');
  const out = {
    title: String(fm.title).replace(/\s+/g, ' ').trim(),
    seoTitle: fm.meta_title ? String(fm.meta_title).replace(/\s+/g, ' ').trim() : undefined,
    description: String(fm.meta_description || '').replace(/\s+/g, ' ').trim(),
    date: new Date(fm.date).toISOString(),
    author: fm.author || 'Reema Roy',
    category: categoryFor(slug),
    tags: fm.meta_keywords || [],
    image: fm.thumbnail || undefined,
    imageAlt: `Cover image for “${String(fm.title).replace(/\s+/g, ' ').trim()}”`,
    featured: slug === 'how-to-use-ai-to-prep-for-job-interviews',
  };
  Object.keys(out).forEach((k) => out[k] === undefined && delete out[k]);
  writeFileSync(`src/content/blog/${slug}.md`, `---\n${YAML.stringify(out)}---\n${m[2].trimStart()}`);
  console.log(slug, '|', out.category, '|', out.image ? 'img' : 'NO IMG');
}
