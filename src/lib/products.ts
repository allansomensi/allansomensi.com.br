import { getCollection, type CollectionEntry } from "astro:content";
import type { ProductCardData } from "@/components/store/ProductGrid";
import { responsiveImage } from "@/lib/images";
import { storeCategories, type StoreCategory } from "@/lib/site";

type ProductEntry = CollectionEntry<"products">;

/** Produtos publicados (sem rascunhos), dos mais recentes aos mais antigos. */
export async function getProducts(
  category?: StoreCategory["slug"],
): Promise<ProductEntry[]> {
  const entries = await getCollection(
    "products",
    ({ data }) => !data.draft && (!category || data.category === category),
  );
  return entries.sort(
    (a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf(),
  );
}

/** Prepara os produtos para a ilha da grade: imagens e descrição resolvidas no build. */
export async function toProductCards(
  entries: ProductEntry[],
): Promise<ProductCardData[]> {
  return Promise.all(
    entries.map(async ({ id, data, rendered }) => {
      const category = storeCategories.find((c) => c.slug === data.category);
      return {
        id,
        title: data.title,
        description: data.description,
        category: data.category,
        categoryLabel: category?.singular ?? data.category,
        badges: data.badges,
        purchaseOptions: data.purchaseOptions,
        bodyHtml: rendered?.html || undefined,
        thumb: await responsiveImage(data.image, {
          alt: data.imageAlt,
          widths: [256, 384, 640, 800],
          sizes: "(max-width: 640px) 112px, (max-width: 1024px) 50vw, 33vw",
          aspectRatio: 16 / 10,
        }),
        cover: await responsiveImage(data.image, {
          alt: data.imageAlt,
          widths: [640, 960, 1280],
          sizes: "(max-width: 1024px) 100vw, 450px",
          aspectRatio: 16 / 10,
        }),
      };
    }),
  );
}
