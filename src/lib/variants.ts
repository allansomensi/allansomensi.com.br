import { cva, type VariantProps } from "class-variance-authority";

/** Botões e links com aparência de botão — compartilhado entre Astro e React. */
export const actionVariants = cva(
  "group/action inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-all duration-300 ease-out-expo select-none disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-[0_8px_30px_-8px_oklch(0.8_0.145_74/0.55)] hover:bg-primary-hover hover:shadow-[0_12px_40px_-8px_oklch(0.8_0.145_74/0.7)] active:scale-[0.98]",
        secondary:
          "border border-line-strong bg-white/[0.04] text-foreground backdrop-blur-md hover:border-white/30 hover:bg-white/[0.08] active:scale-[0.98]",
        ghost: "text-foreground/80 hover:text-primary",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-13 px-7 text-[0.95rem]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ActionVariantProps = VariantProps<typeof actionVariants>;
