import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Content collections. Each Markdown file in src/content/<collection>/ becomes
 * one entry; its file name becomes the URL slug. Optional fields are hidden on
 * the page when left empty, so nothing unverified ever needs a placeholder.
 */

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      // Filter categories used on /research
      categories: z.array(
        z.enum(['Climate', 'Public Health', 'Geospatial', 'Machine Learning', 'Civic Technology', 'AI Infrastructure']),
      ),
      // Display labels on the card (e.g. "Explainable AI")
      labels: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      // Honest status. Never write "Published" unless the work is published.
      status: z.string().optional(),
      statusKind: z.enum(['review', 'presented', 'supported', 'listed', 'published', 'ongoing']).optional(),
      published: z.boolean().default(false),
      featured: z.boolean().default(false),
      order: z.number().default(99),
      year: z.number().optional(),
      visual: z.string().default('network'),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      // Attribution for third-party cover photos (required by CC BY / BY-SA licences)
      coverCredit: z.string().optional(),
      figures: z.array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() })).default([]),
      authors: z.array(z.string()).default([]),
      venue: z.string().optional(),
      studyArea: z.string().optional(),
      abstract: z.string().optional(),
      motivation: z.string().optional(),
      dataset: z.string().optional(),
      methodology: z.string().optional(),
      keyFindings: z.array(z.string()).default([]),
      numbers: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
      presentations: z.array(z.object({ event: z.string(), date: z.string().optional(), url: z.string().optional() })).default([]),
      links: z
        .object({
          paper: z.string().optional(),
          repo: z.string().optional(),
          slides: z.string().optional(),
          poster: z.string().optional(),
          brief: z.string().optional(),
          scholar: z.string().optional(),
        })
        .default({}),
      citation: z.string().optional(),
      bibtex: z.string().optional(),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tagline: z.string(),
      summary: z.string(),
      categories: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      status: z.string().optional(),
      role: z.string().optional(),
      organisation: z.string().optional(),
      featured: z.boolean().default(false),
      era: z.enum(['current', 'earlier']).default('current'),
      order: z.number().default(99),
      // Illustrative device mockup used when no real screenshot exists
      mockup: z
        .object({
          device: z.enum(['phone', 'monitor', 'laptop']).default('monitor'),
          screen: z.enum(['chat', 'dashboard', 'map', 'list', 'voice']).default('dashboard'),
        })
        .default({ device: 'monitor', screen: 'dashboard' }),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      screenshots: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      links: z
        .object({ live: z.string().optional(), repo: z.string().optional(), more: z.string().optional() })
        .default({}),
      problem: z.string().optional(),
      solution: z.string().optional(),
      users: z.string().optional(),
      contribution: z.string().optional(),
      architecture: z.string().optional(),
      stack: z.array(z.string()).default([]),
      process: z.string().optional(),
      features: z.array(z.string()).default([]),
      impact: z.string().optional(),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum([
      'Artificial Intelligence',
      'Scientific Research',
      'Climate Informatics',
      'Public Health',
      'Geospatial Intelligence',
      'Civic Technology',
      'Technical Tutorials',
      'Responsible AI',
    ]),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    math: z.boolean().default(false),
    references: z.array(z.string()).default([]),
  }),
});

export const collections = { research, projects, blog };
