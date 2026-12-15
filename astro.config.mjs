// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import react from "@astrojs/react";
import sitemap, { ChangeFreqEnum } from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

/** Prioridade e frequência de atualização de cada rota no sitemap. */
const SITEMAP_RULES = [
  { match: /^\/$/, priority: 1, changefreq: ChangeFreqEnum.WEEKLY },
  { match: /^\/loja$/, priority: 0.8, changefreq: ChangeFreqEnum.WEEKLY },
  { match: /^\/loja\//, priority: 0.7, changefreq: ChangeFreqEnum.WEEKLY },
];

export default defineConfig({
  site: "https://allansomensi.com.br",
  output: "static",
  trailingSlash: "never",
  build: { format: "file" },

  prefetch: { prefetchAll: true, defaultStrategy: "viewport" },

  // O site não usa Markdown com blocos de código; o Shiki não é compatível com CSP.
  markdown: { syntaxHighlight: false },

  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self' https://cloudflareinsights.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "upgrade-insecure-requests",
      ],
      // Scripts: arquivos do site + hashes gerados pelo Astro + o beacon do
      // Cloudflare Web Analytics, que a Cloudflare injeta e que envia as métricas
      // para cloudflareinsights.com (ver connect-src).
      scriptDirective: {
        resources: ["'self'", "https://static.cloudflareinsights.com"],
      },
      // Estilos inline (atributos `style` do React/Radix) são permitidos.
      styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
    },
  },

  fonts: [
    {
      provider: fontProviders.google(),
      name: "Geist",
      cssVariable: "--font-geist-sans",
      weights: ["100 900"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Geist Mono",
      cssVariable: "--font-geist-mono",
      weights: ["100 900"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["monospace"],
    },
    {
      provider: fontProviders.google(),
      name: "Instrument Serif",
      cssVariable: "--font-instrument-serif",
      weights: [400],
      styles: ["italic"],
      subsets: ["latin"],
      fallbacks: ["serif"],
    },
  ],

  integrations: [
    react(),
    sitemap({
      // Páginas 2+ das categorias ficam fora do sitemap.
      filter: (page) => !/\/\d+$/.test(new URL(page).pathname),
      serialize(item) {
        const { pathname } = new URL(item.url);
        const rule = SITEMAP_RULES.find(({ match }) => match.test(pathname));
        return {
          ...item,
          changefreq: rule?.changefreq ?? ChangeFreqEnum.YEARLY,
          priority: rule?.priority ?? 0.2,
        };
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
