import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const notes = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/notes" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      publicationDate: z.date(),
      updatedDate: z.date().optional(),
      summary: z.string().optional(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      imageCaption: z.string().optional(),
      tags: z.array(z.string()).optional(),
      featured: z.boolean().optional(),
      takeaways: z.array(z.string()).optional(),
      faq: z
        .array(
          z.object({
            question: z.string(),
            answer: z.string(),
          }),
        )
        .optional(),
      references: z
        .array(
          z.object({
            label: z.string(),
            href: z.string().url(),
          }),
        )
        .optional(),
      relatedProjects: z.array(z.string()).optional(),
    }),
});

const projects = defineCollection({
  loader: glob({
    pattern: "**/index.{md,mdx}",
    base: "./src/content/projects",
  }),
  schema: () =>
    z.object({
      title: z.string(),
      description: z.string(),
      summary: z.string().optional(),
      publicationDate: z.date().optional(),
      updatedDate: z.date().optional(),
      rank: z.number().int().optional(),
      href: z.string().url().optional(),
      repo: z.string().url().optional(),
      demo: z.string().url().optional(),
      showcase: z.string().url().optional(),
      status: z.string().optional(),
      role: z.string().optional(),
      stack: z.array(z.string()).optional(),
      highlights: z.array(z.string()).optional(),
      featured: z.boolean().optional(),
      year: z.string().optional(),
    }),
});

const work = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/work",
  }),
  schema: () =>
    z.object({
      company: z.string(),
      role: z.string(),
      start: z.string(),
      end: z.string(),
      href: z.string().optional(),
      description: z.string(),
      highlights: z.array(z.string()).optional(),
    }),
});

export const collections = { notes, projects, work };
