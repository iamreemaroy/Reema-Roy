import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Content collections. Everything editable lives in src/content and is
 * exposed to Pages CMS through .pages.yml — no code changes needed to
 * add articles, projects, testimonials, resources or deals.
 */

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    seoTitle: z.string().optional(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string().default('Reema Roy'),
    // Old category names still work, so articles written with them are filed under the new ones.
    category: z.preprocess(
      (v) => ({ 'Website Development': 'Websites & SEO', 'Digital Strategy': 'Websites & SEO', Technology: 'Websites & SEO', 'Product Building': 'Project Management' } as Record<string, string>)[v as string] ?? v,
      z.enum(['Project Management', 'Websites & SEO', 'AI & Automation', 'Career & Learning']),
    ),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    summary: z.string(),
    client: z.string(),
    category: z.enum(['Websites', 'Digital Platforms', 'CMS & Migration', 'E-commerce', 'Technical Consulting', 'AI & Automation']),
    /** "independent" = Reema's own consulting work, "employment" = work done as an employee */
    engagement: z.enum(['independent', 'employment']),
    year: z.string(),
    url: z.string().url().optional(),
    role: z.string(),
    scope: z.array(z.string()),
    technologies: z.array(z.string()).default([]),
    challenges: z.array(z.string()).default([]),
    approach: z.array(z.string()).default([]),
    outcomes: z.array(z.string()).default([]),
    cover: z.string(),
    coverAlt: z.string(),
    coverFit: z.enum(['cover', 'contain']).default('cover'),
    gallery: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    accent: z.enum(['violet', 'magenta', 'plum', 'indigo']).default('violet'),
    featured: z.boolean().default(false),
    order: z.number().default(10),
  }),
});

const testimonials = defineCollection({
  loader: file('./src/content/testimonials.json'),
  schema: z.object({
    id: z.string(),
    quote: z.string(),
    name: z.string(),
    role: z.string(),
    source: z.enum(['LinkedIn recommendation', 'Client testimonial']),
    link: z.string().url().optional(),
    note: z.string().optional(),
    featured: z.boolean().default(true),
  }),
});

const resources = defineCollection({
  loader: file('./src/content/resources.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    description: z.string(),
    category: z.enum(['Project Delivery', 'Websites & CMS', 'Cloud & Infrastructure', 'Learning', 'AI Tools', 'Templates']),
    context: z.string(),
    url: z.string().url(),
    icon: z.string().default('spark'),
    affiliate: z.boolean().default(false),
    /** Your own affiliate/referral link for this tool. When set, the toolkit card uses it and is marked as an affiliate link. */
    affiliateUrl: z.string().url().optional(),
    offer: z.string().optional(),
  }),
});

const deals = defineCollection({
  loader: file('./src/content/deals.json', {
    parser: (text) =>
      JSON.parse(text).map((d: Record<string, unknown>, i: number) => ({ id: `deal-${i + 1}`, ...d })),
  }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    price: z.number().optional(),
    platform: z.string(),
    link: z.string().url(),
    image: z.string(),
    category: z.string(),
    description: z.string().optional(),
    createdAt: z.coerce.date().optional(),
  }),
});

export const collections = { blog, projects, testimonials, resources, deals };
