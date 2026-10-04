# SEO Implementation Report

Branch: `seo/foundation`. Nothing is deployed until this branch is merged to `main`.

## What was built

| Area | Change |
|---|---|
| Data | `src/data/content.js` — single source of truth for experience, projects, research, skills and site metadata. `src/js/panels.js` turns it into the panel HTML (browser and build use the same functions); `src/js/entries.js` renders each entry. |
| Prerender | `scripts/seo/plugin.mjs` + `pages.mjs` — a Vite plugin that, at build, injects head metadata into `index.html`, then stamps 23 routes onto the built page (own `<head>` + the matching mission panel already rendered open in the HTML), plus `sitemap.xml` and `robots.txt`. No new runtime dependencies. |
| Routes | `/about`, `/skills`, `/projects`, `/research`, `/contact`, 12 × `/projects/<slug>`, 5 × `/research/<slug>` — each is the real animated site with that panel open (deep-linked entries are highlighted and, for projects, expanded with why / how it works / engineering notes). Opening a card now also updates the URL; closing returns to `/`. |
| Metadata | Unique title + description, absolute canonical, Open Graph, Twitter card on every page. |
| Structured data | Home: `WebSite`, `ProfilePage`, `Person` (sameAs GitHub + LinkedIn). About: `Person` + `knowsAbout` (visible skills only). Case files: `BreadcrumbList` + `SoftwareSourceCode` (has a GitHub repo) or `CreativeWork`. Email is deliberately not in the schema. |
| Linking | Visible *Dossier Index* on the homepage (fills the board to the bottom); `[Case File →]` / `[Details →]` links in each panel entry; `BreadcrumbList` JSON-LD on every route. |
| Routing | `vercel.json`: SPA catch-all rewrite removed, `cleanUrls`, no trailing slash, real 404 (`noindex`), immutable caching for hashed assets, `noindex` header on resume PDFs. |
| Images | PNG → WebP (`scripts/optimize-images.mjs`, `sharp` devDependency); `dist` 16 MB → 1.4 MB; width/height set. |
| Headings | H1 now "Aiza Ali — Agentic AI Engineer" (still visually hidden on the interactive page; the same text is visible in the sidebar). |
| Existing bugs fixed | Boot overlay stayed on top (black screen) when the boot sequence was skipped — repeat visits, professional mode and now deep links. Mobile/tablet sidebar strip (`flex-basis: 52%` beat `width: 80px`) and wrapping top bar. |
| Validation | `scripts/seo-check.mjs` runs as `postbuild`: routes exist, panel pre-rendered open, one H1, unique title/description/canonical, lengths, JSON-LD parses, absolute OG image, internal links resolve, sitemap/robots/404 correct. Build fails if any check fails. |

## Verified

- `npm run build` → 23 routes, 23 unique titles, all checks pass.
- Panel HTML diffed against the pre-refactor version: identical (animation-timing noise aside) except the new Case File links.
- Local clean-URL server: `/about`, `/projects/exploit-path-tracer` → 200; unknown URL → 404 page with `noindex`.
- No console errors, no failed requests; every WebP loads; no horizontal overflow at 1440, 900, 723 and 390 px.
- Deep links checked in a real browser: all 5 sections plus sample project and study URLs open the right panel, scroll to and highlight the entry, keep the URL, and show no console errors or failed requests.

## Not verified / caveats

- Not tested on the live deployment yet (will be after merge): `/robots.txt`, `/sitemap.xml`, clean URLs and the 404 under Vercel's real routing.
- No Lighthouse baseline: PageSpeed Insights' anonymous quota was exhausted. Re-run on the live site after deploy.
- The embedded browser used for checks never finishes the boot animation (the live production site behaves the same there), so the homepage was verified by DOM checks plus a screenshot with the boot overlay hidden, not by watching the full boot sequence.
- Rich-result eligibility cannot be confirmed without Google's tools; run the Rich Results Test on `/about` after deploy.

## Not done (needs you)

See `SEO_MANUAL_STEPS.md` (Search Console, custom domain, backlinks) and `SEO_GITHUB_CHECKLIST.md`. JevGuard / JevBench are not in the repo and were not invented; add them to `src/data/content.js` when ready.

## Maintenance

- New project: edit `src/data/content.js`, `npm run build`.
- Custom domain: set `SITE_URL` at build time.
