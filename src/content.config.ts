import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Short posts. One markdown file per note in src/content/notes/. See WRITING.md.
const notes = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    dek: z.string(),
    spark: z.object({ where: z.string().optional(), story: z.array(z.string()) }).optional(),
    related: z.string().optional(),   // investigation slug this note connects to
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes };
