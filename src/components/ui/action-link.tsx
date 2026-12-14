import type { ComponentProps } from "react";
import { externalAttrs } from "@/lib/site";
import { cn } from "@/lib/utils";
import { actionVariants, type ActionVariantProps } from "@/lib/variants";

type ActionLinkProps = ActionVariantProps &
  Omit<ComponentProps<"a">, "href"> & { href: string };

/** Versão React do `ActionLink.astro`, para uso dentro de ilhas. */
export function ActionLink({
  href,
  variant,
  size,
  className,
  ...props
}: ActionLinkProps) {
  return (
    <a
      href={href}
      {...externalAttrs(href)}
      className={cn(actionVariants({ variant, size }), className)}
      {...props}
    />
  );
}
