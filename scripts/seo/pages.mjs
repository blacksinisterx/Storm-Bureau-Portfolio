// Build-time SEO for the interactive site.
//
// Every route (/about, /skills, /projects, /research, /contact and the
// per-project / per-study URLs) is the REAL site: the built index.html with
//   - its own <head> (title, description, canonical, Open Graph, JSON-LD),
//   - the matching mission panel already rendered into the HTML, and open.
// At runtime missions.js opens the same panel, so visitors see the animated
// site and crawlers read identical content straight from the HTML.
//
// Everything derives from src/data/content.js. Pure functions, no I/O: the
// Vite plugin (plugin.mjs) does the emitting.

import { SITE, PROJECTS, RESEARCH, SKILLS } from '../../src/data/content.js';
import { MISSIONS, missionHTML } from '../../src/js/panels.js';

/* ── helpers ─────────────────────────────────────────── */

// Single place the production origin is decided. Override with SITE_URL at
// build time (e.g. when a custom domain is attached) -- nothing else changes.
export const siteUrl = () => (process.env.SITE_URL || SITE.url).replace(/\/+$/, '');

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const abs = (path) => siteUrl() + path;
const ldJson = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
const githubOf = (p) => (p.links || []).find((l) => /github\.com/.test(l.url))?.url;

// Google Search Console ownership tag. Home page only; must stay for verification to persist.
const GSC_VERIFICATION = '1x2IwaBqlCXGgQQxAVJX18MKGAah9STGOULBVoJti9s';

const SEO_START = '<!--seo:start-->';
const SEO_END = '<!--seo:end-->';

/* ── <head> metadata ─────────────────────────────────── */

export function headTags({ title, description, path, jsonld = [], ogType = 'website' }) {
  const url = abs(path);
  const img = siteUrl() + SITE.ogImage;
  const imgAlt = 'Bureau File — Aiza Ali, Agentic AI Engineer';
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta name="author" content="${esc(SITE.name)}">`,
    `<meta name="robots" content="index, follow, max-image-preview:large">`,
    `<meta property="og:site_name" content="${esc(SITE.name)} — Portfolio">`,
    `<meta property="og:locale" content="en_US">`,
    `<meta property="og:type" content="${ogType}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${img}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${esc(imgAlt)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(title)}">`,
    `<meta name="twitter:description" content="${esc(description)}">`,
    `<meta name="twitter:image" content="${img}">`,
    `<meta name="twitter:image:alt" content="${esc(imgAlt)}">`,
    ...jsonld.map(ldJson),
  ].join('\n  ');
}

/* ── structured data ─────────────────────────────────── */

const personRef = () => ({ '@id': `${siteUrl()}/#person` });

function personNode({ full = false } = {}) {
  const node = {
    '@type': 'Person',
    '@id': `${siteUrl()}/#person`,
    name: SITE.name,
    jobTitle: SITE.jobTitle,
    url: siteUrl() + '/',
    sameAs: [SITE.github, SITE.linkedin],
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'FAST-NUCES' },
  };
  // knowsAbout is only emitted where those skills are shown (/about).
  if (full) node.knowsAbout = SKILLS.flatMap((g) => g.items.map((i) => i.name));
  return node;
}

export function homeJsonLd() {
  const url = siteUrl() + '/';
  return [
    {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebSite', '@id': `${url}#website`, url, name: `${SITE.name} — Portfolio`, inLanguage: 'en', publisher: personRef() },
        personNode(),
        { '@type': 'ProfilePage', '@id': `${url}#profile`, url, name: SITE.title, inLanguage: 'en', isPartOf: { '@id': `${url}#website` }, mainEntity: personRef() },
      ],
    },
  ];
}

const crumbs = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
});

const collection = (name, path, description, items) => ({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name,
  description,
  url: abs(path),
  isPartOf: { '@id': `${siteUrl()}/#website` },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(it.path), name: it.name })),
  },
});

/* ── routes ──────────────────────────────────────────── */

const HOME = { name: 'Home', path: '/' };

export function routes() {
  const out = [];

  out.push({
    path: '/about', id: '01', h1: `About ${SITE.name} — ${SITE.jobTitle}`, ogType: 'profile',
    title: `About ${SITE.name} | ${SITE.jobTitle}, Generative AI & Automation`,
    description: `${SITE.name} is an Agentic AI Engineer: B.S. Artificial Intelligence at FAST-NUCES, teaching assistant for Agentic AI, focused on multi-agent systems, generative AI, AI automation and AI security.`,
    jsonld: [
      crumbs([HOME, { name: 'About', path: '/about' }]),
      {
        '@context': 'https://schema.org',
        '@graph': [
          personNode({ full: true }),
          { '@type': 'ProfilePage', '@id': `${abs('/about')}#profile`, url: abs('/about'), name: `About ${SITE.name}`, inLanguage: 'en', isPartOf: { '@id': `${siteUrl()}/#website` }, mainEntity: personRef() },
        ],
      },
    ],
  });

  out.push({
    path: '/skills', id: '02', h1: `Skills — ${SITE.name}, ${SITE.jobTitle}`,
    title: `Skills — LangGraph, CrewAI, PyTorch & Python | ${SITE.name}`,
    description: `Technical skills of ${SITE.name}, Agentic AI Engineer: Python, LangChain / LangGraph, CrewAI, PyTorch, multi-agent systems, RAG architecture, MCP tools and local LLMs.`,
    jsonld: [crumbs([HOME, { name: 'Skills', path: '/skills' }])],
  });

  const projDesc = `${PROJECTS.length} case files by ${SITE.name}: multi-agent systems, AI security agents, generative AI applications and privacy-first browser tools.`;
  out.push({
    path: '/projects', id: '03', h1: `Projects — ${SITE.name}`,
    title: `Projects — Agentic AI, AI Security & Generative AI | ${SITE.name}`,
    description: projDesc,
    jsonld: [
      crumbs([HOME, { name: 'Projects', path: '/projects' }]),
      collection('Projects', '/projects', projDesc, PROJECTS.map((p) => ({ name: p.name, path: `/projects/${p.slug}` }))),
    ],
  });

  for (const p of PROJECTS) {
    const path = `/projects/${p.slug}`;
    const full = `${p.shortName} — ${p.kind} | ${SITE.name}`;
    const gh = githubOf(p);
    out.push({
      path, id: '03', expand: p.slug, h1: p.name,
      title: full.length <= 65 ? full : `${p.shortName} | ${SITE.name}`,
      description: p.summary,
      jsonld: [
        crumbs([HOME, { name: 'Projects', path: '/projects' }, { name: p.shortName, path }]),
        {
          '@context': 'https://schema.org',
          '@type': gh ? 'SoftwareSourceCode' : 'CreativeWork',
          name: p.name, description: p.summary, url: abs(path), inLanguage: 'en',
          dateCreated: (p.meta || [])[0], keywords: (p.tags || []).join(', '), author: personRef(),
          ...(gh ? { codeRepositoryUrl: gh } : {}),
        },
      ],
    });
  }

  const resDesc = `Independent and course research by ${SITE.name} on agentic AI security, federated unlearning, multi-turn LLM safety benchmarking, data-to-text generation and CNN architectures.`;
  out.push({
    path: '/research', id: '04', h1: `Research — ${SITE.name}`,
    title: `Research — Agentic AI Security, Unlearning & LLM Safety | ${SITE.name}`,
    description: resDesc,
    jsonld: [
      crumbs([HOME, { name: 'Research', path: '/research' }]),
      collection('Research', '/research', resDesc, RESEARCH.map((r) => ({ name: r.name, path: `/research/${r.slug}` }))),
    ],
  });

  for (const r of RESEARCH) {
    const path = `/research/${r.slug}`;
    out.push({
      path, id: '04', expand: r.slug, h1: r.name,
      title: `${r.shortName} | ${SITE.name} — Research`,
      description: r.summary,
      jsonld: [
        crumbs([HOME, { name: 'Research', path: '/research' }, { name: r.shortName, path }]),
        {
          '@context': 'https://schema.org', '@type': 'CreativeWork', genre: 'Research',
          name: r.name, description: r.summary, url: abs(path), inLanguage: 'en',
          dateCreated: (r.meta || [])[0], keywords: (r.tags || []).join(', '), author: personRef(),
        },
      ],
    });
  }

  out.push({
    path: '/contact', id: '05', h1: `Contact ${SITE.name}`,
    title: `Contact ${SITE.name} | ${SITE.jobTitle}`,
    description: `Get in touch with ${SITE.name}, ${SITE.jobTitle}: email, GitHub, LinkedIn and a contact form.`,
    jsonld: [crumbs([HOME, { name: 'Contact', path: '/contact' }])],
  });

  return out;
}

// "/projects/x" -> "projects/x.html" (Vercel cleanUrls maps /projects/x back to it)
export const fileFor = (path) => path.replace(/^\//, '') + '.html';

/* ── stamping a route onto the built index.html ──────── */

function must(html, re, replacement, what) {
  if (!re.test(html)) throw new Error(`seo: could not find ${what} in index.html (markup changed?)`);
  return html.replace(re, replacement);
}

export function routePage(homeHtml, r) {
  const m = MISSIONS[r.id];
  const badge = m.badge === 'classified' ? 'CLASSIFIED' : 'ACTIVE';
  let h = homeHtml;

  h = must(h, new RegExp(`${SEO_START}[\\s\\S]*?${SEO_END}`),
    () => headTags({ title: r.title, description: r.description, path: r.path, jsonld: r.jsonld, ogType: r.ogType }), 'seo markers');
  h = must(h, /<h1 class="sr-only">[^<]*<\/h1>/, () => `<h1 class="sr-only">${esc(r.h1)}</h1>`, 'sr-only h1');

  // the mission panel, rendered open
  h = must(h, /(<div class="mission-panel"[^>]*?)aria-hidden="true">/, '$1aria-hidden="false" style="display:flex">', 'mission panel');
  h = must(h, /<img class="panel-header-bg" src="" alt="" aria-hidden="true">/, () => `<img class="panel-header-bg" src="${m.scene}" alt="Mission ${r.id} scene" aria-hidden="true">`, 'panel header image');
  h = must(h, /<span class="panel-mission-code"><\/span>/, () => `<span class="panel-mission-code">${m.code}</span>`, 'panel code');
  h = must(h, /<h2 class="panel-mission-title"><\/h2>/, () => `<h2 class="panel-mission-title">${esc(m.title)}</h2>`, 'panel title');
  h = must(h, /<span class="panel-classification-badge classification-badge"><\/span>/,
    () => `<span class="panel-classification-badge classification-badge ${m.badge}">${badge}</span>`, 'panel badge');
  h = must(h, /(<div class="panel-body" id="panel-body"[^>]*>)<\/div>/, (_, open) => `${open}${missionHTML(r.id, { expand: r.expand })}</div>`, 'panel body');
  h = must(h, /id="board-overlay"/, 'id="board-overlay" style="display:block"', 'board overlay');
  return h;
}

/* ── sitemap / robots ────────────────────────────────── */

export function sitemapXml() {
  const urls = ['/', ...routes().map((r) => r.path)];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((p) => `  <url><loc>${abs(p)}</loc></url>`).join('\n')}
</urlset>
`;
}

export const robotsTxt = () => `User-agent: *
Allow: /

Sitemap: ${siteUrl()}/sitemap.xml
`;

/* ── homepage injections (index.html markers) ────────── */

export function homeHead() {
  return (
    SEO_START +
    `<meta name="google-site-verification" content="${GSC_VERIFICATION}">\n  ` +
    headTags({ title: SITE.title, description: SITE.description, path: '/', jsonld: homeJsonLd() }) +
    SEO_END
  );
}

// Real, visible links to every section and case file.
export function fileIndexHtml() {
  const sections = [['/about', `About ${SITE.name}`], ['/skills', 'Skills'], ['/projects', `Projects (${PROJECTS.length} case files)`], ['/research', `Research (${RESEARCH.length})`], ['/contact', 'Contact']];
  return `<nav class="file-index" aria-labelledby="file-index-title">
        <h2 class="file-index-title" id="file-index-title">DOSSIER INDEX</h2>
        <p class="file-index-lede">${esc(SITE.name)} — ${esc(SITE.jobTitle)}. Multi-agent systems, generative AI, AI automation and AI security.</p>
        <ul class="file-index-main">
          ${sections.map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`).join('\n          ')}
        </ul>
        <ul class="file-index-cases" aria-label="Project case files">
          ${PROJECTS.map((p) => `<li><a href="/projects/${p.slug}">${esc(p.shortName)}</a></li>`).join('\n          ')}
        </ul>
      </nav>`;
}
