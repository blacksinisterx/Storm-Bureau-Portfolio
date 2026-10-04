# SEO Implementation Report

Branch: `seo/foundation`. Nothing is deployed until this branch is merged to `main`.

## What was built

| Area | Change |
|---|---|
| Data | `src/data/content.js` — single source of truth for experience, projects, research, skills, site metadata (and an `ARTICLES` array for future write-ups). `src/js/entries.js` renders it into the existing panel markup. |
| Prerender | `scripts/seo/plugin.mjs` + `pages.mjs` — a Vite plugin that, at build, injects head metadata into `index.html` and emits 21 static pages, `sitemap.xml`, `robots.txt` and a hashed stylesheet. No new runtime dependencies. |
| Pages | `/about`, `/projects`, 12 × `/projects/<slug>`, `/research`, 5 × `/research/<slug>` (styles in `src/styles/static-pages.css`, built from the existing design tokens). |
| Metadata | Unique title + description, absolute canonical, Open Graph, Twitter card on every page. |
| Structured data | Home: `WebSite`, `ProfilePage`, `Person` (sameAs GitHub + LinkedIn). About: `Person` + `knowsAbout` (visible skills only). Case files: `BreadcrumbList` + `SoftwareSourceCode` (has a GitHub repo) or `CreativeWork`. Email is deliberately not in the schema. |
| Linking | Visible *Dossier Index* on the homepage; `[Case File →]` / `[Details →]` links in each panel entry; breadcrumbs and related-item cards on inner pages. |
| Routing | `vercel.json`: SPA catch-all rewrite removed, `cleanUrls`, no trailing slash, real 404 (`noindex`), immutable caching for hashed assets, `noindex` header on resume PDFs. |
| Images | PNG → WebP (`scripts/optimize-images.mjs`, `sharp` devDependency); `dist` 16 MB → 1.4 MB; width/height set. |
| Headings | H1 now "Aiza Ali — Agentic AI Engineer" (still visually hidden on the interactive page; the same text is visible in the sidebar). |
| Validation | `scripts/seo-check.mjs` runs as `postbuild`: routes exist, one H1, unique title/description/canonical, lengths, JSON-LD parses, absolute OG image, internal links resolve, sitemap/robots/404 correct. Build fails if any check fails. |

## Verified

- `npm run build` → 21 routes, 21 unique titles, all checks pass.
- Panel HTML diffed against the pre-refactor version: identical (animation-timing noise aside) except the new Case File links.
- Local clean-URL server: `/about`, `/projects/exploit-path-tracer` → 200; unknown URL → 404 page with `noindex`.
- No console errors, no failed requests; every WebP loads; no horizontal overflow on static pages at 1280 px and 390 px.
- Static pages visually checked (project page, desktop).

## Not verified / caveats

- Not tested on the live deployment yet (will be after merge): `/robots.txt`, `/sitemap.xml`, clean URLs and the 404 under Vercel's real routing.
- No Lighthouse baseline: PageSpeed Insights' anonymous quota was exhausted. Re-run on the live site after deploy.
- The embedded browser used for checks never finishes the boot animation (the live production site behaves the same there), so the homepage was verified by DOM checks plus a screenshot with the boot overlay hidden, not by watching the full boot sequence.
- Rich-result eligibility cannot be confirmed without Google's tools; run the Rich Results Test on `/about` after deploy.

## Not done (needs you)

See `SEO_MANUAL_STEPS.md` (Search Console, custom domain, backlinks) and `SEO_GITHUB_CHECKLIST.md`. JevGuard / JevBench are not in the repo and were not invented; add them to `src/data/content.js` when ready.

## Maintenance

- New project/article: edit `src/data/content.js`, `npm run build`.
- Custom domain: set `SITE_URL` at build time.
