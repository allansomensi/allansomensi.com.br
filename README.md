# allansomensi.com.br

Site oficial de Allan Somensi: aulas de guitarra e violão e loja de materiais digitais
(tablaturas, backing tracks e presets).

## Stack

| Camada     | Tecnologia                                                                   |
| ---------- | ---------------------------------------------------------------------------- |
| Framework  | [Astro](https://astro.build) (saída 100% estática) + ilhas React             |
| Estilo     | Tailwind CSS v4 (`@tailwindcss/vite`)                                        |
| Conteúdo   | Content collections do Astro (YAML e Markdown versionados no repositório)    |
| Imagens    | `astro:assets` (sharp): AVIF + WebP responsivos gerados no build             |
| Fontes     | Astro Fonts API (Geist, Geist Mono, Instrument Serif), servidas pelo domínio |
| Hospedagem | Cloudflare Workers (static assets)                                           |
| CI/CD      | GitHub Actions + Wrangler                                                    |
| Pacotes    | pnpm (versão fixada em `packageManager`)                                     |

O site é gerado inteiro no build: as páginas são HTML puro, servidas como arquivos
estáticos, sem servidor, banco de dados nem serviços externos. Só os componentes
interativos (carrossel do hero, menu mobile, FAQ e grade de produtos) carregam
JavaScript.

## Desenvolvimento local

Pré-requisitos: Node.js 22 (ver `.node-version`) e pnpm. O jeito mais simples de ter
a versão certa do pnpm é o Corepack:

```bash
corepack enable
```

```bash
pnpm install
```

```bash
pnpm dev
```

O site sobe em http://localhost:4321. Não há variáveis de ambiente para configurar.

### Scripts

| Comando            | O que faz                                                                    |
| ------------------ | ---------------------------------------------------------------------------- |
| `pnpm dev`         | Servidor de desenvolvimento                                                  |
| `pnpm build`       | Checagem de tipos (`astro check`) + build de produção em `dist/`             |
| `pnpm preview`     | Serve `dist/` com o runtime da Cloudflare (`wrangler dev`), igual à produção |
| `pnpm check`       | Só a checagem de tipos                                                       |
| `pnpm lint`        | Verifica a formatação (Prettier)                                             |
| `pnpm format`      | Formata o projeto                                                            |
| `pnpm deploy`      | Build + deploy manual com Wrangler                                           |
| `pnpm test:visual` | Regressão visual entre duas URLs (ver abaixo)                                |

### Estrutura

```
src/
├── assets/images/   # Imagens originais (otimizadas no build)
├── components/
│   ├── icons/       # Logo e ícones sociais (SVG)
│   ├── layout/      # Header, Footer, menu mobile
│   ├── sections/    # Seções da home
│   ├── store/       # Componentes da loja
│   └── ui/          # Primitivos (botões, dialog, accordion…)
├── content/         # Conteúdo editável (banners, destaques, produtos)
├── layouts/         # BaseLayout (head/SEO) e SiteLayout (header + footer)
├── lib/             # Dados do site, SEO, imagens, utilitários
├── pages/           # Rotas
├── styles/          # CSS global e tokens de design
└── content.config.ts  # Schemas do conteúdo
public/              # Arquivos servidos como estão (_headers, _redirects, favicon…)
```

## Editando o conteúdo

Todo o conteúdo fica no repositório. Edite, faça commit e dê push na `main`: o deploy
é automático. Os campos são validados no build (`src/content.config.ts`), então um
campo faltando ou errado aparece como erro antes de ir para o ar.

| O quê                             | Onde                                     |
| --------------------------------- | ---------------------------------------- |
| Contatos, WhatsApp, redes sociais | `src/lib/site.ts`                        |
| Slides do carrossel da home       | `src/content/hero-banners.yaml`          |
| Cards da seção "Loja" da home     | `src/content/store-highlights.yaml`      |
| Produtos da loja                  | `src/content/products/*.md`              |
| Textos das seções, FAQ, páginas   | `src/components/sections/`, `src/pages/` |

**Imagens.** Coloque o arquivo original em `src/assets/images/` (PNG, JPG ou WebP, na
maior resolução que tiver) e aponte para ele com um caminho relativo. O build gera
as versões em AVIF e WebP em vários tamanhos. Os slides do carrossel são 16:9 e as
capas de produto 16:10: recorte antes, se a imagem tiver outra proporção.

**Produtos.** Cada produto é um arquivo Markdown em `src/content/products/`. O nome
do arquivo vira o id. Use `exemplo.md` como modelo: ele é um rascunho
(`draft: true`) e não aparece no site. O frontmatter traz título, categoria, capa,
preços e links de checkout; o corpo do arquivo é a descrição completa que aparece no
modal de compra. A loja mostra os produtos do mais recente para o mais antigo
(`publishedAt`) e pagina as categorias de 9 em 9.

## Deploy

O deploy é feito pela integração Git da própria Cloudflare (**Workers Builds**),
ligada a este repositório:

- **push na `main`**: build e deploy em produção (`allansomensi.com.br`);
- **push em outra branch**: build e uma versão de preview, com URL própria, sem
  mexer na produção. A URL aparece no painel e no commit/PR do GitHub.

Os logs ficam em _Workers & Pages_ → _allansomensi_ → _Deployments_. O workflow
`.github/workflows/ci.yml` continua rodando lint e build em pull requests e nas
outras branches.

O site não tem segredos: nenhuma credencial fica no código nem no GitHub.

### Configuração do Workers Builds (uma vez só)

Em _Workers & Pages_ → _allansomensi_ → _Settings_ → _Build_ → _Connect_, escolha
o repositório e preencha:

| Campo                                | Valor                                |
| ------------------------------------ | ------------------------------------ |
| Branch de produção                   | `main`                               |
| Comando da build                     | `pnpm run build`                     |
| Comando de implantação               | `pnpm exec wrangler deploy`          |
| Builds de branches não produtivas    | ativado                              |
| Comando de preview (outras branches) | `pnpm exec wrangler versions upload` |
| Diretório raiz                       | `/`                                  |

O nome do Worker no painel precisa ser o mesmo do campo `name` do `wrangler.jsonc`
(`allansomensi`). O Node segue o `.node-version`. Se o log do build mostrar uma
versão do pnpm diferente da do campo `packageManager` do `package.json`, fixe-a com a
variável de build `PNPM_VERSION` (_Settings_ → _Build_ → _Variables and secrets_).

Para publicar pela sua máquina, sem passar pelo Git:

```bash
pnpm exec wrangler login
```

```bash
pnpm deploy
```

### Domínio e DNS

O DNS de `allansomensi.com.br` fica na Cloudflare (nameservers configurados no
Registro.br). O domínio é ligado ao Worker pelo próprio deploy: ele está declarado em
`routes` no `wrangler.jsonc`, e a Cloudflare cria o registro DNS e o certificado.

- **`www`**: registro `AAAA www → 100::` com proxy e uma _Redirect Rule_ da zona
  (modelo _Redirect from WWW to root_) que manda `www` para o domínio raiz com 301.
- **E-mail (Proton Mail)**: registros MX, SPF, DKIM (`protonmail*._domainkey`, sempre
  _DNS only_) e DMARC. Não ative o proxy nesses registros.

## Segurança e cache

- **CSP** gerada pelo Astro no build (`security.csp` em `astro.config.mjs`), com hash
  de cada script. Tudo é servido pelo próprio domínio; a única origem externa
  liberada é o script do Cloudflare Web Analytics (`static.cloudflareinsights.com`),
  que a Cloudflare injeta nas páginas. As métricas são enviadas para o próprio
  domínio (`/cdn-cgi/rum`).
- **Cabeçalhos** em `public/_headers`: HSTS, `X-Frame-Options`, `nosniff`,
  `Referrer-Policy` e `Permissions-Policy`. Arquivos em `/_astro/*` têm nome com hash
  e cache imutável de 1 ano.
- **Redirecionamentos** em `public/_redirects`.
- **`security.txt`** em `public/.well-known/security.txt` diz como relatar uma falha
  no site. O campo `Expires` vale por no máximo 1 ano: **atualize a data todo
  dezembro** (a próxima vence em 15/12/2027). Se o e-mail de contato mudar em
  `src/lib/site.ts`, mude aqui também.
- **Dependências**: o pnpm só instala versões publicadas há mais de 24 h
  (`minimumReleaseAge`) e só roda scripts de instalação dos pacotes listados em
  `pnpm-workspace.yaml`.

## Regressão visual

`scripts/visual-parity.mjs` tira screenshots de todas as rotas em 1440, 768 e 390 px
de duas URLs e gera um relatório com o diff pixel a pixel em `parity-report/`. Serve,
por exemplo, para comparar a produção com uma mudança visual antes de publicá-la:

```bash
pnpm exec playwright install chromium
```

```bash
pnpm build && pnpm preview
```

```bash
pnpm test:visual https://allansomensi.com.br http://localhost:8787
```
