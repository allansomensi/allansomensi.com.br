import { getImage } from "astro:assets";
import type { ImageMetadata, UnresolvedImageTransform } from "astro";

/** Uma imagem responsiva pronta para `<picture>` (AVIF com fallback WebP). */
export interface ResponsiveImage {
  avifSrcSet: string;
  src: string;
  srcSet: string;
  sizes: string;
  width: number;
  height: number;
  alt: string;
}

interface Options {
  alt: string;
  widths: number[];
  sizes: string;
  /** Proporção final (largura / altura). Sem ela, mantém a da imagem original. */
  aspectRatio?: number;
  quality?: number;
}

/**
 * Gera no build as variantes AVIF e WebP de uma imagem local, para ilhas React
 * (componentes `.astro` usam `<Picture>` de `astro:assets` diretamente).
 * Nunca amplia a imagem: larguras maiores que a original são descartadas.
 */
export async function responsiveImage(
  src: ImageMetadata,
  { alt, widths, sizes, aspectRatio, quality = 75 }: Options,
): Promise<ResponsiveImage> {
  const ratio = aspectRatio ?? src.width / src.height;
  const width = Math.min(
    Math.max(...widths),
    src.width,
    Math.round(src.height * ratio),
  );
  const height = Math.round(width / ratio);
  const options: UnresolvedImageTransform = {
    src,
    width,
    height,
    widths: [...new Set([...widths.filter((w) => w < width), width])],
    sizes,
    quality,
    fit: "cover",
  };

  const [avif, webp] = await Promise.all([
    getImage({ ...options, format: "avif" }),
    getImage({ ...options, format: "webp" }),
  ]);

  return {
    avifSrcSet: avif.srcSet.attribute,
    src: webp.src,
    srcSet: webp.srcSet.attribute,
    sizes,
    width,
    height,
    alt,
  };
}
