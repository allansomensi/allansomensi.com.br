import { site } from "./site";

export const DEFAULT_TITLE =
  "Allan Somensi - Guitarrista e professor de guitarra e violão";

export const DEFAULT_DESCRIPTION =
  "Site oficial de Allan Somensi. Aulas de guitarra e violão presenciais em Bento Gonçalves (RS) e online, tablaturas, backing tracks e presets.";

export const KEYWORDS = [
  "Allan Somensi",
  "Professor de Guitarra",
  "Professor de Violão",
  "Aulas de Música",
  "Aulas de Guitarra",
  "Músico",
  "Guitarrista",
  "Bento Gonçalves",
  "Tablaturas",
  "Backing Tracks",
  "Presets",
];

/** Imagem padrão de compartilhamento (Open Graph / Twitter), em `public/`. */
export const SOCIAL_IMAGE = {
  path: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "Allan Somensi — Aulas de guitarra e violão, presenciais e online",
} as const;

/** Textos de compartilhamento da home (Open Graph / Twitter). */
export const SOCIAL_DEFAULTS = {
  title: "Allan Somensi - Guitarrista",
  ogDescription:
    "Aulas de guitarra e violão, presenciais e online, e produtos digitais para guitarristas.",
  twitterDescription:
    "Aulas de guitarra e violão, materiais de estudo e contato.",
};

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  telephone: `+${site.whatsapp.number}`,
  sameAs: Object.values(site.socials),
  jobTitle: ["Guitarrista", "Professor de Música", "Músico"],
  knowsAbout: ["Guitarra", "Violão", "Música", "Teoria Musical"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bento Gonçalves",
    addressRegion: "RS",
    addressCountry: "BR",
  },
};
