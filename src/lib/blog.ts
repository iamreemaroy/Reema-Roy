import type { CollectionEntry } from 'astro:content';
import { slugify } from './utils';

export const PER_PAGE = 9;
const order = ['Technology', 'AI & Automation', 'Project Management', 'Digital Strategy', 'Website Development', 'Product Building', 'Career & Learning'];

/** Topic list (only topics that have articles), with a link to each topic page. */
export const blogTopics = (posts: CollectionEntry<'blog'>[]) =>
  order
    .map((label) => ({ label, slug: slugify(label), count: posts.filter((p) => p.data.category === label).length }))
    .filter((t) => t.count > 0)
    .map((t) => ({ ...t, href: `/blog/topic/${t.slug}/` }));
