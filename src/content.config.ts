import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const blog = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/blog' }),
  schema: z.object({
    date: z.coerce.date(),
    title: z.string().optional(),
    hidden: z.boolean().default(false),
  }),
})

const misc = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/misc' }),
  schema: z.object({
    title: z.string().optional(),
    hidden: z.boolean().default(false),
  }),
})

export const collections = { blog, misc }
