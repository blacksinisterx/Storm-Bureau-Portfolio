# SEO Audit — storm-bureau-portfolio.vercel.app

Audit of the site **before** the `seo/foundation` work, and what was done about each finding.

## Findings

| # | Problem (before) | Why it hurts | Fix |
|---|---|---|---|
| 1 | One URL. All content (projects, research, skills) was rendered by JavaScript into panels on click. | Google indexes pages, not click states. "Exploit-Path Tracer", "DetectifAI" etc. had no page to rank. | Build-time prerender: `/about`, `/skills`, `/projects`, `/research`, `/contact` and one URL per project/study (`/projects/<slug>`, `/research/<slug>`). Each URL is the real interactive site with the matching panel open and its content already in the HTML. |
| 2 | `vercel.json` rewrote **every** path to `/index.html`. | Any junk URL returned 200 with the homepage (soft-404); duplicate-content risk; the custom 404 page could never be served. | Rewrite removed; `cleanUrls: true`; unknown URLs now get the real 404 (`noindex`). |
| 3 | No `<link rel="canonical">`. | Ambiguity between `/`, `/index.html`, query-string variants. | Absolute canonical on every page. |
| 4 | `og:image` was a relative path; no `og:url`, `twitter:image`, `og:site_name`. | Link previews on LinkedIn/WhatsApp/X are unreliable with relative image URLs. | Absolute URLs + full OG/Twitter set on every page. |
| 5 | No JSON-LD. | No machine-readable link between the site, the person and the GitHub/LinkedIn profiles. | `WebSite` + `ProfilePage` + `Person` (home, about), `BreadcrumbList` + `SoftwareSourceCode`/`CreativeWork` (case files). |
| 6 | No `robots.txt`, no `sitemap.xml`. | Slower discovery; nothing to submit to Search Console. | Both generated at build. |
| 7 | `<h1 class="sr-only">AIZA</h1>` and a title that led with the codename. | The brand string people search is "Aiza Ali"; "AIZA — Bureau File" matches nothing. | Title/H1/description now lead with *Aiza Ali — Agentic AI Engineer*. The H1 stays visually hidden (the same name and role are visible in the sidebar). |
| 8 | Description used "Adversarial AI / LLM Safety" only. | Missed the actual job-title searches (agentic AI, generative AI, AI automation). | Rewritten from what the site really shows (multi-agent systems, GenAI, automation, AI security; LangGraph, CrewAI, MCP, Python). |
| 9 | ~16 MB of PNG art (1.0–2.2 MB each). | Slow LCP; Core Web Vitals is a ranking input. | WebP: `dist` 16 MB → 1.4 MB; `width`/`height` set (no CLS); eager + `fetchpriority=high` for the hero character. |
| 10 | Mission cards are `role="button"` articles, not links. | Not crawlable. | Cards untouched (design and keyboard behaviour preserved). Added real links: a visible *Dossier Index* on the homepage and `[Case File →]` links inside each panel entry. |
| 11 | Resume PDFs publicly indexable. | Resumes typically carry contact details, which would surface in results; 3 near-duplicate documents compete with the site. | Still downloadable; `X-Robots-Tag: noindex` header added. |
| 12 | Static assets had no cache headers. | Repeat-visit performance. | `immutable` 1-year caching for the hashed `/assets/index-*` bundles. |

## Not changed on purpose

- **Visual design, animations, boot sequence, panels, cursor** — untouched. Panel HTML was diffed before/after the data refactor: identical apart from the new Case File links.
- **Client-side rendering of the panels** — kept. Each route opens the same panel and also ships it pre-rendered in the HTML, so crawlers and no-JS readers get identical content.
- **"Analyst Notes" and skill percentages** are in-fiction flavour; they stay in the panels only; the per-project write-ups (why / how it works / engineering notes) appear only on that project's own URL.

## Content that looks stale (not edited — your call)

- `Available: Jun 2026` appears in `index.html` (sidebar) and `src/js/missions.js` (profile panel). That date has passed.
- ToolSuite says "91 real tools" — confirm the count still matches the repo.
- AI Slop Blocker's Tier 2 description — confirm it still matches the extension.

## What SEO can and cannot do here

- **Winnable:** the name query ("Aiza Ali", "Aiza Ali AI engineer") and long-tail project names ("exploit path tracer", "deposition contradiction finder").
- **Not winnable by on-page work:** generic terms like "AI engineer" or "agentic AI engineer" — those need domain authority this site doesn't have.
- **Ceiling:** the site lives on a shared `*.vercel.app` subdomain. A custom domain (e.g. `aizaali.dev`) is the biggest single long-term lever; see `SEO_MANUAL_STEPS.md`.
