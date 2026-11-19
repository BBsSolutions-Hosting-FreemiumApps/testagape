# Agape — Acupunctuur & holistische zorg

Website voor acupunctuurpraktijk **Agape** (Amsterdam). Gebouwd met Vite + React 18 + Tailwind CSS v4.
Live via GitHub Pages: **https://bbssolutions-hosting-freemiumapps.github.io/testagape/**

> De repo is privé; de Pages-site is daarmee zichtbaar voor ingelogde org-leden.

## Lokaal draaien

```bash
pnpm install --frozen-lockfile
pnpm dev
```

## Productie-build (GitHub Pages)

```bash
pnpm install --frozen-lockfile
FIGMA_PUBLIC_URL=/testagape/ pnpm build   # → dist/
```

De inhoud van `dist/` staat op de `gh-pages`-branch; de broncode staat op `main`.
GitHub Pages is geconfigureerd als **Deploy from a branch → `gh-pages` → / (root)**: elke push naar `gh-pages` wordt automatisch live gezet.

## SEO / GEO / LLM

- `index.html`: canonical, hreflang (nl + x-default), Open Graph, Twitter Cards, JSON-LD (`WebSite`, `HealthAndBeautyBusiness`, `ItemList`, `FAQPage`), `robots: index, follow`
- `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`
- `.figma/make/site.json` → `robots.index: true`
- Semantische HTML (`header/nav/main/section/footer`, één `h1`, skip-link), `details/summary` FAQ (content zonder JS leesbaar), `prefers-reduced-motion` gerespecteerd

## Placeholders vervangen

Zoek op `Voorbeeldstraat`, `020 – 123 4567`, `hallo@agape.nl`, `Sanne de Vries`, `12345678` in:

- `src/data/content.ts` (alle teksten en contactgegevens)
- `index.html` (meta + JSON-LD)
- `public/llms.txt`

## Structuur

```
index.html            # SEO-head + JSON-LD + noscript-fallback
public/               # robots.txt, sitemap.xml, llms.txt, favicon, og-image
src/
  data/content.ts     # alle copy op één plek
  components/         # Nav, Hero, Marquee, Approach, Services, ...
  theme.css           # design tokens (kleuren, fonts, animaties)
  tailwind.css        # Tailwind v4 import
  fonts.css           # Google Fonts (Fraunces + Instrument Sans)
```
