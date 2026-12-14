const WHATSAPP_NUMBER = "5554981187806";

/** Link do WhatsApp, opcionalmente com uma mensagem já preenchida. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const site = {
  name: "Allan Somensi",
  url: "https://allansomensi.com.br",
  role: "Guitarrista & professor",
  location: "Bento Gonçalves, RS",
  email: "allansomensimusico@proton.me",
  whatsapp: {
    number: WHATSAPP_NUMBER,
    display: "(54) 98118-7806",
    href: whatsappLink(),
  },
  /** Agendamento de aulas: sempre pelo WhatsApp. */
  booking: {
    general: whatsappLink("Olá, Allan! Gostaria de agendar uma aula."),
    presencial: whatsappLink(
      "Olá, Allan! Gostaria de agendar uma aula presencial.",
    ),
    online: whatsappLink("Olá, Allan! Gostaria de agendar uma aula online."),
  },
  socials: {
    instagram: "https://instagram.com/allansomensi",
    youtube: "https://youtube.com/allansomensi",
    spotify: "https://spotify.com/allansomensi",
    facebook: "https://facebook.com/allansomensi",
  },
} as const;

export const mainNav = [
  { href: "/#aulas", label: "Aulas", section: "aulas" },
  { href: "/loja", label: "Loja", section: "loja" },
  { href: "/#sobre", label: "Sobre", section: "sobre" },
  { href: "/#contato", label: "Contato", section: "contato" },
] as const;

export type NavItem = (typeof mainNav)[number];

export const storeCategories = [
  {
    href: "/loja/tablaturas",
    slug: "tablatura",
    /** Nome de um item da categoria (etiqueta dos cards de produto). */
    singular: "Tablatura",
    label: "Tablaturas",
    description:
      "Transcrições, arranjos e exercícios para acelerar seu estudo.",
  },
  {
    href: "/loja/backing-tracks",
    slug: "backing-track",
    singular: "Backing Track",
    label: "Backing Tracks",
    description:
      "Faixas em alta qualidade para tocar junto e treinar o seu som.",
  },
  {
    href: "/loja/presets",
    slug: "preset",
    singular: "Preset",
    label: "Presets",
    description: "Timbres prontos para usar na sua pedaleira digital.",
  },
] as const;

export type StoreCategory = (typeof storeCategories)[number];

export function isExternal(href: string) {
  return /^(https?:|mailto:|tel:)/.test(href);
}

/** Atributos de abertura em nova aba para links http(s). */
export function externalAttrs(href: string) {
  return href.startsWith("http")
    ? ({ target: "_blank", rel: "noopener noreferrer" } as const)
    : {};
}
