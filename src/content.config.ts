import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const platform = z.enum(["app-store", "google-play", "web"]);

const apps = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/apps" }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    name: z.string().min(1),
  }),
});

const works = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/works" }),
  schema: z
    .object({
      appSlug: z.string(),
      name: z.string().min(1),
      summary: z.string().min(1),
      platforms: z.array(platform).min(1),
      storeLinks: z.object({
        "app-store": z.url().optional(),
        "google-play": z.url().optional(),
        web: z.url().optional(),
      }),
      screenshots: z.array(z.string().min(1)).min(1),
    })
    .superRefine((work, context) => {
      for (const item of work.platforms) {
        if (!work.storeLinks[item]) {
          context.addIssue({
            code: "custom",
            message: `Missing store link for ${item}`,
            path: ["storeLinks", item],
          });
        }
      }
    }),
});

const posts = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    category: z.string().min(1),
    publishedAt: z.coerce.date(),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/legal" }),
  schema: z.object({
    appSlug: z.string(),
    locale: z.enum(["en", "zh"]),
    kind: z.enum(["privacy", "terms"]),
    updatedAt: z.coerce.date(),
  }),
});

export const collections = { apps, works, posts, legal };
