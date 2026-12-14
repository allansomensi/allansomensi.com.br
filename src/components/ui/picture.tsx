import type { ComponentProps } from "react";
import type { ResponsiveImage } from "@/lib/images";

type PictureProps = Omit<
  ComponentProps<"img">,
  "src" | "srcSet" | "sizes" | "width" | "height" | "alt"
> & { image: ResponsiveImage };

/** `<picture>` com AVIF e fallback WebP, gerado por `responsiveImage()`. */
export function Picture({ image, ...props }: PictureProps) {
  return (
    <picture>
      <source type="image/avif" srcSet={image.avifSrcSet} sizes={image.sizes} />
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={image.sizes}
        width={image.width}
        height={image.height}
        alt={image.alt}
        {...props}
      />
    </picture>
  );
}
