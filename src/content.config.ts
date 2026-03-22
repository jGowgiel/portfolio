import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const coreSchema = z.object({
    title: z.string(),
    author: z.string(),
    date: z.iso.date(),
    image: z.object({ src: z.url(), alt: z.string() }).optional(),
});

const blogCollection = defineCollection({
    loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/blog" }),
    schema: coreSchema,
});

const travelCollection = defineCollection({
    loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/travel" }),
    schema: coreSchema,
});

export const collections = { blog: blogCollection, travel: travelCollection };
