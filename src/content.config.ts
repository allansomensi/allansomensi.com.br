import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import { storeCategories } from "@/lib/site";

const categorySlugs = storeCategories.map((category) => category.slug);

/** Slides do carrossel da home (`src/content/hero-banners.yaml`). */
const heroBanners = defineCollection({
  loader: file("src/content/hero-banners.yaml"),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      image: image(),
      alt: z.string(),
      buttonText: z.string().optional(),
      link: z.string().optional(),
    }),
});

/** Cards da seção "Loja" da home (`src/content/store-highlights.yaml`). */
const storeHighlights = defineCollection({
  loader: file("src/content/store-highlights.yaml"),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      image: image(),
      alt: z.string(),
      href: z.string(),
      tags: z.array(z.string()).default([]),
    }),
});

/**
 * Produtos da loja: um arquivo Markdown por produto em `src/content/products/`.
 * O frontmatter traz os dados do card; o corpo vira a descrição completa do modal.
 */
const products = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "src/content/products" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      category: z.enum(categorySlugs),
      image: image(),
      imageAlt: z.string(),
      badges: z.array(z.string()).default([]),
      purchaseOptions: z
        .array(
          z.object({
            name: z.string(),
            description: z.string().optional(),
            price: z.number().nonnegative(),
            checkoutLink: z.url(),
          }),
        )
        .default([]),
      /** Define a ordem na loja (mais recentes primeiro). */
      publishedAt: z.coerce.date(),
      /** Rascunhos não são publicados. */
      draft: z.boolean().default(false),
    }),
});

export const collections = { heroBanners, storeHighlights, products };
