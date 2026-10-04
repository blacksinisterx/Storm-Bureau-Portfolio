# SEO Content Map

All pages are generated from `src/data/content.js` (the same file that feeds the animated panels). Edit once, both update.

| URL | Opens | Primary topic | Links out to |
|---|---|---|---|
| `/` | Interactive SPA | Aiza Ali — Agentic AI Engineer | /about, /projects, /research, every case file (Dossier Index) |
| `/about` | Mission 01 panel | Bio, education, experience | Dossier Index, GitHub, LinkedIn |
| `/skills` | Mission 02 panel | Technical skills | Dossier Index |
| `/projects` | Mission 03 panel | All 12 case files + additional engineering | each project's own URL (`[Case File →]`) |
| `/projects/<slug>` ×12 | Mission 03 panel, scrolled to that project and expanded (why / how it works / engineering notes) | One project | GitHub / live demo |
| `/research` | Mission 04 panel | 5 research items | each study's own URL (`[Details →]`) |
| `/research/<slug>` ×5 | Mission 04 panel, scrolled to that study | One study | GitHub |
| `/contact` | Mission 05 panel | Contact details + form | GitHub, LinkedIn, email |
| 404 | Standalone page (`noindex`) | Not found | / |

## Project slugs
detectifai · secure-multi-tenant-agentic-rag · disaster-response-multi-agent-simulation · agentic-airspace-copilot · exploit-path-tracer · deposition-contradiction-finder · toolsuite · ai-video-narrator · aura-ai-ux-auditor · fact-check-overlay · clickbait-decoder · ai-slop-blocker

## Research slugs
security-audit-agentic-ai-frameworks · federated-unlearning-multi-attack-evaluation · multi-turn-ai-safety-benchmarking · seed-free-data-to-text-generation · cifar-100-cnn-architecture-research

## Internal linking
- Home → every section and every case file (visible Dossier Index + `[Case File →]` / `[Details →]` links in the panels).
- Opening a card updates the address bar to its route (`/projects` etc.); closing returns to `/`.
- Breadcrumbs exist as `BreadcrumbList` JSON-LD on every route.
- Every route is the same site: an in-page 'close' leaves the panel and returns to the board.

## Adding content later

1. **JevGuard / JevBench (or any project):** add an object to `PROJECTS` in `src/data/content.js` (schema documented in the file header). Required: `slug`, `shortName`, `kind`, `summary`, `name`, `links`, `tags`, `meta`, `bodyHtml`. Optional but they make the page much stronger: `why`, `howItWorks`, `engineering`, `related`, `relatedResearch`. Run `npm run build` — the panel entry, the page, the Dossier Index link and the sitemap entry all appear, and `postbuild` validates them.
2. Written articles are not supported yet (no template). If you want them, ask and a page type can be added.
3. Only add real projects and real claims.
