import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    category: z.string(),
    subtitle: z.string().optional(),
    period: z.string().optional(),
    accent: z.enum(['mist', 'sand', 'slate']).default('mist'),
    summary: z.string().optional(),
    cover: image(),
    coverAlt: z.string(),
    coverCaption: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().int().positive(),
    sections: z.array(z.object({
      heading: z.string(),
      paragraphs: z.array(z.string()).min(1),
    })).default([]),
    links: z.array(z.object({
      label: z.string(),
      url: z.union([
        z.url({ protocol: /^https?$/ }),
        z.string().regex(/^\/(?!\/)[^\s\\]+$/),
      ]),
    })).default([]),
  }),
});

export const collections = { projects };
