import type { SVGProps } from "react";
import { LOGO_PATHS } from "./logo-paths";
import { SOCIAL_PATHS, type SocialName } from "./social-paths";

type IconProps = SVGProps<SVGSVGElement>;

/** Monograma AS — herda a cor do texto (currentColor). */
export function Logo(props: IconProps) {
  return (
    <svg
      viewBox="0 0 1482 1440"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <g transform="translate(0,1440) scale(0.1,-0.1)">
        {LOGO_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}

export function SocialIcon({
  name,
  ...props
}: IconProps & { name: SocialName }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d={SOCIAL_PATHS[name]} />
    </svg>
  );
}
