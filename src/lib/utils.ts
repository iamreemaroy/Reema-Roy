import { existsSync } from 'node:fs';
import type { CollectionEntry } from 'astro:content';

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });

/** Approximate reading time at ~220 words per minute. */
export const readingTime = (text = '') => {
  const words = text.replace(/[#>*_`\[\]()!-]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
};

export const sortPosts = (posts: CollectionEntry<'blog'>[]) =>
  posts.filter((p) => !p.data.draft && p.data.date.valueOf() <= Date.now()).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

export const slugify = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Build a srcset string from our "<base>-<width>.webp" naming convention. */
export const srcset = (base: string, widths: number[]) => widths.map((w) => `${base}-${w}.webp ${w}w`).join(', ');

/** srcset for blog images that have generated variants in /assets/blog/img/sized/. */
export const blogSrcset = (src?: string) => {
  if (!src || !src.startsWith('/assets/blog/img/') || !src.endsWith('.webp')) return undefined;
  const base = src.replace('/assets/blog/img/', '/assets/blog/img/sized/').replace(/\.webp$/, '');
  // Images uploaded through the CMS have no generated sizes: use the original then.
  if (!existsSync(`public${base}-480.webp`) || !existsSync(`public${base}-960.webp`)) return undefined;
  return `${base}-480.webp 480w, ${base}-960.webp 960w`;
};
