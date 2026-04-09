import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const chapters = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/chapters' }),
  schema: z.object({
    num: z.string(),
    title: z.string(),
    titleHtml: z.string(),
    description: z.string(),
    subtitle: z.string(),
    level: z.string(),
    order: z.number(),
  }),
});

export const collections = { chapters };
