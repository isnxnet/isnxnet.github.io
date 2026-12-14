import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    category: z.string(),
    period: z.string(),
    status: z.string().optional(),
    summary: z.string(),
    tools: z.array(z.string()).min(1),
    order: z.number().int().positive(),
    visual: z.enum(['screen','spectrum','storage','route','study']).default('screen'),
    tint: z.enum(['sky','iris']).default('sky'),
    images: z.array(z.object({
      src: image(),
      alt: z.string(),
      caption: z.string(),
    })).default([]),
    sections: z.array(z.object({
      heading: z.string(),
      body: z.string(),
    })).min(1),
    links: z.array(z.object({
      label: z.string(),
      url: z.union([
        z.url({ protocol: /^https?$/ }),
        z.string().regex(/^\/(?!\/)[^\s\\]+$/),
      ]),
    })).default([]),
  }).refine(item => item.visual !== 'screen' || item.images.length > 0,
    {message: 'Supply a screenshot or choose another visual.'}),
});

export const collections = { projects };
