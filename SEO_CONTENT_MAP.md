# SEO Content Map

All pages are generated from `src/data/content.js` (the same file that feeds the animated panels). Edit once, both update.

| URL | Type | Primary topic | Links out to |
|---|---|---|---|
| `/` | Interactive SPA | Aiza Ali — Agentic AI Engineer | /about, /projects, /research, every case file (Dossier Index) |
| `/about` | Static | Bio, education, experience, skills | selected case files, /projects, /research, GitHub, LinkedIn, resumes |
| `/projects` | Static index | All 12 case files + additional engineering | each case file |
| `/projects/<slug>` ×12 | Static | One project: what / why / how / engineering / tech / links | related projects, related research, GitHub / live demo |
| `/research` | Static index | 5 research items (+ articles when added) | each research page |
| `/research/<slug>` ×5 | Static | One study: findings, methods, code | related projects, related research |
| 404 | Static | Not found (`noindex`) | / |

## Project slugs
detectifai · secure-multi-tenant-agentic-rag · disaster-response-multi-agent-simulation · agentic-airspace-copilot · exploit-path-tracer · deposition-contradiction-finder · toolsuite · ai-video-narrator · aura-ai-ux-auditor · fact-check-overlay · clickbait-decoder · ai-slop-blocker

## Research slugs
security-audit-agentic-ai-frameworks · federated-unlearning-multi-attack-evaluation · multi-turn-ai-safety-benchmarking · seed-free-data-to-text-generation · cifar-100-cnn-architecture-research

## Internal linking
- Home → everything (Dossier Index + per-panel Case File links).
- Every case file → its parent index, home, 2–3 related projects, related research.
- Every research page → related projects and research.
- Breadcrumbs (`Home / Projects / X`) on every inner page, mirrored as `BreadcrumbList` JSON-LD.

## Adding content later

1. **JevGuard / JevBench (or any project):** add an object to `PROJECTS` in `src/data/content.js` (schema documented in the file header). Required: `slug`, `shortName`, `kind`, `summary`, `name`, `links`, `tags`, `meta`, `bodyHtml`. Optional but they make the page much stronger: `why`, `howItWorks`, `engineering`, `related`, `relatedResearch`. Run `npm run build` — the panel entry, the page, the Dossier Index link and the sitemap entry all appear, and `postbuild` validates them.
2. **Articles / write-ups:** add to the `ARTICLES` array (schema in the file). They publish at `/research/<slug>` with `TechArticle` JSON-LD and a `lastmod` in the sitemap.
3. Only add real projects and real claims.
