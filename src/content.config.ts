import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const about = defineCollection({
  loader: glob({ pattern: 'about.md', base: './src/content' }),
  schema: z.object({
    nameJa: z.string(),
    nameEn: z.string(),
    tagline: z.string(),
    intro: z.string(),
    footSize: z.string(),
    sexuality: z.string(),
    likes: z.array(z.string()),
    storyTitle: z.string(),
    story: z.string(),
    philosophyTitle: z.string(),
    philosophyHeadline: z.string(),
    philosophy: z.string(),
    styleTitle: z.string(),
    style: z.string(),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    draft: z.boolean().default(false),
  }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/gallery' }),
  schema: z.object({
    title: z.string(),
    image: z.string(),
    order: z.number().default(0),
  }),
});

export const collections = { about, news, gallery };
