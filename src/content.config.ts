import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const gallery = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './photo_articles' }),
  schema: z.object({
    title: z.string(),
    image: z.string(),
    description: z.string().optional(),
  }),
});

export const collections = { gallery };
