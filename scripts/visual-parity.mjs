#!/usr/bin/env node
/**
 * Teste de regressão visual entre duas versões do site (ex.: produção × preview no
 * workers.dev). Foi a ferramenta usada para validar a migração Next → Astro.
 *
 * Tira screenshots de página inteira de todas as rotas em 1440, 768 e 390 px nas duas
 * URLs, gera um diff pixel a pixel e escreve um relatório em Markdown.
 *
 * Uso:
 *   pnpm test:visual <url-antes> <url-depois> [pasta-de-saída]
 *   pnpm test:visual https://allansomensi.com.br http://localhost:8787
 *
 * Na primeira vez, instale o navegador: `pnpm exec playwright install chromium`.
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const [before, after, outDir = "parity-report"] = process.argv.slice(2);
if (!before || !after) {
  console.error("Uso: pnpm test:visual <url-antes> <url-depois> [saída]");
  process.exit(1);
}

const ROUTES = [
  "/",
  "/loja",
  "/loja/tablaturas",
  "/loja/backing-tracks",
  "/loja/presets",
  "/politica-de-privacidade",
  "/termos-de-uso",
  "/pagina-inexistente",
];

const VIEWPORTS = [
  { name: "1440", width: 1440, height: 900 },
  { name: "768", width: 768, height: 1024 },
  { name: "390", width: 390, height: 844 },
];

/** Abaixo disso a diferença é considerada ruído de rasterização/codificação. */
const TOLERANCE = 0.5; // % de pixels

async function capture(browser, baseUrl, route, viewport) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
    reducedMotion: "reduce", // congela reveal, ken-burns, equalizer etc.
  });
  const page = await context.newPage();
  await page.goto(baseUrl + route, { waitUntil: "networkidle" });

  // Pausa o carrossel do hero (ele pausa com o mouse em cima).
  await page.mouse.move(
    viewport.width - 10,
    Math.round(viewport.height * 0.35),
  );

  // Força o carregamento das imagens lazy e espera fontes + imagens decodificadas.
  await page.evaluate(() => {
    for (const img of document.querySelectorAll("img")) img.loading = "eager";
  });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(
    () =>
      [...document.images].every((img) => img.complete && img.naturalWidth > 0),
    undefined,
    { timeout: 30_000 },
  );
  // `complete` não garante a decodificação (AVIF/`decoding="async"`); `decode()` sim.
  await page.evaluate(() =>
    Promise.all([...document.images].map((img) => img.decode())),
  );
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(300);

  const buffer = await page.screenshot({
    fullPage: true,
    animations: "disabled",
  });
  await context.close();
  return PNG.sync.read(buffer);
}

/** Copia `png` para uma tela de `width`×`height` (área extra em magenta). */
function pad(png, width, height) {
  if (png.width === width && png.height === height) return png;
  const out = new PNG({ width, height });
  out.data.fill(0);
  for (let i = 0; i < out.data.length; i += 4)
    out.data.set([255, 0, 255, 255], i);
  PNG.bitblt(
    png,
    out,
    0,
    0,
    Math.min(png.width, width),
    Math.min(png.height, height),
    0,
    0,
  );
  return out;
}

const browser = await chromium.launch();
await mkdir(outDir, { recursive: true });
const rows = [];

for (const route of ROUTES) {
  for (const viewport of VIEWPORTS) {
    const [a, b] = await Promise.all([
      capture(browser, before, route, viewport),
      capture(browser, after, route, viewport),
    ]);
    const width = Math.max(a.width, b.width);
    const height = Math.max(a.height, b.height);
    const diff = new PNG({ width, height });
    const changed = pixelmatch(
      pad(a, width, height).data,
      pad(b, width, height).data,
      diff.data,
      width,
      height,
      {
        threshold: 0.1,
        includeAA: false,
      },
    );
    const percent = (changed / (width * height)) * 100;

    const slug = `${route === "/" ? "home" : route.slice(1).replaceAll("/", "_")}@${viewport.name}`;
    await Promise.all([
      writeFile(path.join(outDir, `${slug}.before.png`), PNG.sync.write(a)),
      writeFile(path.join(outDir, `${slug}.after.png`), PNG.sync.write(b)),
      writeFile(path.join(outDir, `${slug}.diff.png`), PNG.sync.write(diff)),
    ]);

    const row = {
      route,
      viewport: viewport.name,
      heightBefore: a.height,
      heightAfter: b.height,
      percent,
      slug,
    };
    rows.push(row);
    console.log(
      `${route.padEnd(26)} ${viewport.name.padStart(4)}px  ${percent.toFixed(3).padStart(7)}%  altura ${a.height} → ${b.height}`,
    );
  }
}
await browser.close();

const lines = [
  "# Relatório de paridade visual",
  "",
  `Antes: \`${before}\` · Depois: \`${after}\` · Tolerância: ${TOLERANCE}% dos pixels`,
  "",
  "| Rota | Viewport | Pixels diferentes | Altura (antes → depois) | Status |",
  "| --- | --- | ---: | --- | --- |",
  ...rows.map(
    (r) =>
      `| \`${r.route}\` | ${r.viewport}px | ${r.percent.toFixed(3)}% | ${r.heightBefore} → ${r.heightAfter} | ${r.percent <= TOLERANCE && r.heightBefore === r.heightAfter ? "✅" : "⚠️"} |`,
  ),
  "",
];
await writeFile(path.join(outDir, "REPORT.md"), lines.join("\n"));
console.log(`\nRelatório: ${path.join(outDir, "REPORT.md")}`);
