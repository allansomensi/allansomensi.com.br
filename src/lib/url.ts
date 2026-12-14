/**
 * Caminho "limpo" da rota atual. Com `build.format: "file"` o Astro expõe
 * `/loja.html` no build e `/loja` no dev; aqui ambos viram `/loja`.
 */
export function routePath(url: URL) {
  const path = url.pathname
    .replace(/(?:\/index)?\.html$/, "")
    .replace(/\/+$/, "");
  return path || "/";
}
