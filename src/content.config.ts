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
    audience: z.string().optional(),
    depth: z.number().optional(),
    order: z.number(),
    transition: z.number().optional(),
    sections: z.array(z.object({
      title: z.string(),
      type: z.enum(['exercise', 'theory', 'reflection']).optional(),
      tool: z.string().optional(),
    })).optional(),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    heroLabel: z.string(),
    heroTitle: z.string(),
    heroTitleHtml: z.string(),
    heroSubtitle: z.string(),
    heroMeta: z.array(z.string()),
    introLabel: z.string().optional(),
    introTitle: z.string().optional(),
    introBody: z.array(z.string()).optional(),
    transitionsLabel: z.string(),
    transitionsTitle: z.string(),
    transitionsIntro: z.string(),
    transitions: z.array(z.object({
      num: z.number(),
      name: z.string(),
      question: z.string(),
      chapters: z.string(),
      color: z.string(),
      audienceTag: z.string().optional(),
      depthLabel: z.string().optional(),
    })),
    maturityLabel: z.string(),
    maturityTitle: z.string(),
    maturityIntro: z.string(),
    maturityLevels: z.array(z.object({
      level: z.string(),
      name: z.string(),
      description: z.string(),
    })),
    tracksLabel: z.string(),
    tracksTitle: z.string(),
    tracks: z.array(z.object({
      num: z.string(),
      name: z.string(),
      description: z.string(),
      color: z.string(),
    })),
    chaptersLabel: z.string(),
    chaptersTitle: z.string(),
    aboutLabel: z.string(),
    aboutTitle: z.string(),
    contactEmail: z.string(),
    contactUrl: z.string(),
    contactUrlLabel: z.string(),
  }),
});

export const collections = { chapters, pages };
