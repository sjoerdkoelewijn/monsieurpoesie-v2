import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const seo = z.object({
  metaTitle: z.string(),
  metaDescription: z.string(),
  ogImage: z.string().optional(),
});

const gedichten = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/gedichten' }),
  schema: z.object({
    titel: z.string().optional(),
    volgorde: z.number().default(0),
    foto: z.string(),
    fotoAlt: z.string().default(''),
    layout: z.enum(['fullbleed-center', 'split', 'panorama']).optional(),
    paneelPositie: z.enum(['links', 'rechts']).default('links'),
    paneelKleur: z.enum(['licht', 'donker']).default('licht'),
    focuspunt: z.string().default('center'),
    photoDimOverride: z.number().optional(),
    scrimStrengthOverride: z.number().optional(),
    tekst: z.string(),
  }),
});

const over = defineCollection({
  loader: glob({ pattern: 'index.md', base: './content/over' }),
  schema: z.object({
    titel: z.string(),
    seo,
  }),
});

const contact = defineCollection({
  loader: glob({ pattern: 'index.md', base: './content/contact' }),
  schema: z.object({
    titel: z.string(),
    intro: z.string().optional(),
    emailadres: z.string().optional(),
    seo,
  }),
});

export const collections = { gedichten, over, contact };
