// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';

// "Last updated" dates for the sitemap: each article's own date (or `updated` date) from its front matter.
const blogDir = './src/content/blog';
const lastmods = {};
for (const f of fs.readdirSync(blogDir)) {
  if (!f.endsWith('.md')) continue;
  const t = fs.readFileSync(path.join(blogDir, f), 'utf8');
  const m = t.match(/^updated:\s*"?([0-9T:.\-Z]+)/m) || t.match(/^date:\s*"?([0-9T:.\-Z]+)/m);
  if (m) lastmods[`/blog/${f.replace(/\.md$/, '')}/`] = new Date(m[1]).toISOString();
}

// Old URLs from the previous site that must keep working.
const legacyProjects = [
  'hpbl-news-data-migration',
  'mystic-mansion-realty-real-estate-website-development',
  'the-oorza-ecommerce-website-development',
];
const redirects = {
  '/projects': '/portfolio/',
  // Merged duplicate article: the shorter one now points to the full guide
  '/blog/wordpress-vs-others-leading-cms-core-web-vitals-2025': '/blog/wordpress-vs-other-cms-core-web-vitals/',
  ...Object.fromEntries(legacyProjects.map((s) => [`/projects/${s}`, `/portfolio/${s}/`])),
};
const redirectPaths = new Set(Object.keys(redirects).map((p) => p.replace(/\/?$/, '/')));

export default defineConfig({
  site: 'https://www.reemaroy.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  redirects,
  integrations: [
    sitemap({
      serialize(item) {
        const lm = lastmods[new URL(item.url).pathname];
        if (lm) item.lastmod = lm;
        return item;
      },
      filter: (page) => {
        const path = new URL(page).pathname;
        return !redirectPaths.has(path) && !path.startsWith('/404') && !path.startsWith('/search');
      },
    }),
  ],
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
