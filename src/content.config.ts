import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const provinceSchema = z.object({
  title: z.string(),
  description: z.string(),
  reviewed: z.boolean().default(false),
  reviewedBy: z.string().default(''),
  reviewedDate: z.string().default(''),
  indexable: z.boolean().default(false),
  buyerLandscape: z.string(),
  localRealities: z.string(),
  howToBid: z.array(z.string()).length(5),
  faq: z.array(z.object({ question: z.string(), answer: z.string() })).min(4).max(6),
  dataPoints: z.array(z.string()).default([]),
  needsHumanInput: z.array(z.string()).default([]),
});

const provinces = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/provinces' }),
  schema: provinceSchema,
});

export const collections = { provinces };
