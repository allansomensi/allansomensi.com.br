import { storeCategories, type StoreCategory } from "./site";

export const PRODUCTS_PER_PAGE = 9;

interface CategoryCopy {
  /** Título do H1: texto normal + trecho em destaque (serifa itálica). */
  heading: { lead?: string; accent: string };
  headerDescription: string;
  metaDescription: string;
}

const CATEGORY_COPY: Record<StoreCategory["slug"], CategoryCopy> = {
  tablatura: {
    heading: { accent: "Tablaturas" },
    headerDescription:
      "Transcrições, arranjos e exercícios em PDF e Guitar Pro.",
    metaDescription:
      "Transcrições, arranjos e exercícios de guitarra e violão em PDF e Guitar Pro.",
  },
  "backing-track": {
    heading: { lead: "Backing ", accent: "Tracks" },
    headerDescription:
      "Faixas em alta qualidade para tocar junto e treinar o seu som.",
    metaDescription:
      "Backing tracks em alta qualidade (MP3 e WAV) para tocar junto e treinar improvisação.",
  },
  preset: {
    heading: { accent: "Presets" },
    headerDescription: "Timbres prontos para usar na sua pedaleira digital.",
    metaDescription: "Timbres prontos para usar na sua pedaleira digital.",
  },
};

/** Conteúdo das páginas de categoria da loja (/loja/[categoria]). */
export const categoryPages = storeCategories.map((category) => ({
  ...category,
  /** Segmento da URL, ex.: "tablaturas". */
  param: category.href.replace("/loja/", ""),
  ...CATEGORY_COPY[category.slug],
}));

export type CategoryPage = (typeof categoryPages)[number];
