// Build-time generators for everything Google needs that the animated SPA
// shell can't give it: per-page <head> metadata, JSON-LD, crawlable static
// pages (/about, /projects, /projects/<slug>, /research, /research/<slug>),
// sitemap.xml and robots.txt.
//
// Everything is derived from src/data/content.js -- the same data the
// animated panels render from -- so adding a project there updates the panel,
// creates its page, and adds it to the sitemap in one edit.
//
// Pure functions, no I/O: the Vite plugin (plugin.mjs) does the emitting.

import { SITE, EXPERIENCE, PROJECTS, EXTRA_PROJECTS, RESEARCH, ARTICLES, SKILLS } from '../../src/data/content.js';

/* ── helpers ─────────────────────────────────────────── */

// Single place the production origin is decided. Override with SITE_URL at
// build time (e.g. when a custom domain is attached) -- nothing else changes.
export const siteUrl = () => (process.env.SITE_URL || SITE.url).replace(/\/+$/, '');

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const abs = (path) => siteUrl() + (path === '/' ? '/' : path);
const plain = (html) => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

// JSON inside <script> must not be able to close the tag.
const ldJson = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

const bySlug = (list) => Object.fromEntries(list.map((x) => [x.slug, x]));
const P = bySlug(PROJECTS);
const R = bySlug(RESEARCH);

const githubOf = (p) => (p.links || []).find((l) => /github\.com/.test(l.url))?.url;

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
  // knowsAbout is only emitted on /about, where those skills are visibly listed.
  if (full) {
    node.knowsAbout = SKILLS.flatMap((g) => g.items.map((i) => i.name));
  }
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
        {
          '@type': 'ProfilePage',
          '@id': `${url}#profile`,
          url,
          name: SITE.title,
          inLanguage: 'en',
          isPartOf: { '@id': `${url}#website` },
          mainEntity: personRef(),
        },
      ],
    },
  ];
}

const crumbs = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});

/* ── shared page chrome ──────────────────────────────── */

const NAV = [
  ['/about', 'About'],
  ['/projects', 'Projects'],
  ['/research', 'Research'],
];

function chrome({ path, cssHref, head, body }) {
  const nav = NAV.map(
    ([href, label]) =>
      `<a href="${href}"${path === href || path.startsWith(href + '/') ? ' aria-current="page"' : ''}>${label}</a>`
  ).join('');
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#07080f">
  ${head}
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700&family=JetBrains+Mono:wght@400;500&family=DM+Sans:wght@400;500&display=swap">
  <link rel="stylesheet" href="${cssHref}">
</head>
<body>
  <a class="sp-skip" href="#content">Skip to content</a>
  <header class="sp-bar">
    <a class="sp-brand" href="/" aria-label="Aiza Ali — home">
      <img src="/assets/emblem.svg" alt="" width="20" height="20">
      <span>BUREAU OF TALENT ACQUISITION</span>
    </a>
    <nav class="sp-nav" aria-label="Primary">
      ${nav}
      <a class="sp-open" href="/">Open interactive dossier →</a>
    </nav>
  </header>
  <main id="content" class="sp-main">
${body}
  </main>
  <footer class="sp-foot">
    <p>${esc(SITE.name)} — ${esc(SITE.jobTitle)}</p>
    <p class="sp-foot-links">
      <a href="${SITE.github}" rel="me noopener noreferrer" target="_blank">GitHub</a>
      <a href="${SITE.linkedin}" rel="me noopener noreferrer" target="_blank">LinkedIn</a>
      <a href="mailto:${SITE.email}">Email</a>
      <a href="/">Home</a>
    </p>
  </footer>
</body>
</html>
`;
}

const breadcrumbNav = (items) =>
  `<nav class="sp-crumbs" aria-label="Breadcrumb"><ol>${items
    .map((it, i) =>
      i === items.length - 1
        ? `<li aria-current="page">${esc(it.name)}</li>`
        : `<li><a href="${it.path}">${esc(it.name)}</a></li>`
    )
    .join('')}</ol></nav>`;

const tagList = (tags = []) =>
  tags.length ? `<ul class="sp-tags" aria-label="Technologies">${tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : '';

const extLinks = (links = []) =>
  links.length
    ? `<ul class="sp-links">${links
        .map((l) => `<li><a href="${l.url}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a></li>`)
        .join('')}</ul>`
    : '';

const section = (heading, inner) => (inner ? `<section class="sp-section"><h2>${esc(heading)}</h2>${inner}</section>` : '');

function relatedCards(slugs, kind) {
  const map = kind === 'research' ? R : P;
  const items = slugs.map((s) => map[s]).filter(Boolean);
  if (!items.length) return '';
  return `<ul class="sp-cards">${items
    .map(
      (it) =>
        `<li><a href="/${kind === 'research' ? 'research' : 'projects'}/${it.slug}"><span class="sp-card-title">${esc(it.shortName)}</span><span class="sp-card-desc">${esc(it.summary)}</span></a></li>`
    )
    .join('')}</ul>`;
}

/* ── pages ───────────────────────────────────────────── */

function projectPage(p, cssHref) {
  const path = `/projects/${p.slug}`;
  const full = `${p.shortName} — ${p.kind} | ${SITE.name}`;
  const title = full.length <= 65 ? full : `${p.shortName} | ${SITE.name}`;
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: p.shortName, path },
  ];
  const gh = githubOf(p);
  const work = {
    '@context': 'https://schema.org',
    '@type': gh ? 'SoftwareSourceCode' : 'CreativeWork',
    name: p.name,
    description: p.summary,
    url: abs(path),
    inLanguage: 'en',
    dateCreated: (p.meta || [])[0],
    keywords: (p.tags || []).join(', '),
    author: personRef(),
    ...(gh ? { codeRepositoryUrl: gh } : {}),
  };
  const body = `
    ${breadcrumbNav(trail)}
    <article>
      <p class="sp-kicker">CASE FILE · ${esc((p.meta || []).join(' · '))}</p>
      <h1>${esc(p.name)}</h1>
      <p class="sp-lead">${esc(p.summary)}</p>
      ${section('Overview', `<p class="sp-body">${p.bodyHtml}</p>`)}
      ${section('Why it exists', p.why ? `<p class="sp-body">${esc(p.why)}</p>` : '')}
      ${section('How it works', p.howItWorks ? `<ol class="sp-steps">${p.howItWorks.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>` : '')}
      ${section('Engineering notes', p.engineering ? `<ul class="sp-notes">${p.engineering.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>` : '')}
      ${section('Technologies', tagList(p.tags))}
      ${section('See it', extLinks(p.links))}
      ${section('Related case files', relatedCards(p.related || [], 'project'))}
      ${section('Related research', relatedCards(p.relatedResearch || [], 'research'))}
    </article>
    <p class="sp-back"><a href="/projects">← All projects</a> · <a href="/">Home</a></p>`;
  const head = headTags({ title, description: p.summary, path, jsonld: [crumbs(trail), work] });
  return { path, html: chrome({ path, cssHref, head, body }) };
}

function projectsIndex(cssHref) {
  const path = '/projects';
  const title = `Projects — Agentic AI, AI Security & Generative AI | ${SITE.name}`;
  const description = `${PROJECTS.length} case files by ${SITE.name}: multi-agent systems, AI security agents, generative AI applications and privacy-first browser tools.`;
  const trail = [{ name: 'Home', path: '/' }, { name: 'Projects', path }];
  const list = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Projects',
    description,
    url: abs(path),
    isPartOf: { '@id': `${siteUrl()}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: PROJECTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/projects/${p.slug}`), name: p.name })),
    },
  };
  const cards = PROJECTS.map(
    (p) => `
      <li class="sp-project">
        <h2><a href="/projects/${p.slug}">${esc(p.name)}</a></h2>
        <p class="sp-meta">${esc((p.meta || []).join(' · '))}</p>
        <p>${esc(p.summary)}</p>
        ${tagList(p.tags)}
      </li>`
  ).join('');
  const extra = EXTRA_PROJECTS
    ? section('Additional engineering', `<p class="sp-body">${EXTRA_PROJECTS.bodyHtml}</p>${tagList(EXTRA_PROJECTS.tags)}`)
    : '';
  const body = `
    ${breadcrumbNav(trail)}
    <p class="sp-kicker">FIELD OPERATIONS</p>
    <h1>Projects</h1>
    <p class="sp-lead">${esc(description)} Each one has its own case file covering what it does, how it works and what it is built with.</p>
    <ol class="sp-projects">${cards}</ol>
    ${extra}
    <p class="sp-back"><a href="/research">Read the research →</a> · <a href="/about">About ${esc(SITE.name)}</a> · <a href="/">Home</a></p>`;
  const head = headTags({ title, description, path, jsonld: [crumbs(trail), list] });
  return { path, html: chrome({ path, cssHref, head, body }) };
}

function researchPage(r, cssHref) {
  const path = `/research/${r.slug}`;
  const title = `${r.shortName} | ${SITE.name} — Research`;
  const trail = [{ name: 'Home', path: '/' }, { name: 'Research', path: '/research' }, { name: r.shortName, path }];
  const work = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    genre: 'Research',
    name: r.name,
    description: r.summary,
    url: abs(path),
    inLanguage: 'en',
    dateCreated: (r.meta || [])[0],
    keywords: (r.tags || []).join(', '),
    author: personRef(),
  };
  const body = `
    ${breadcrumbNav(trail)}
    <article>
      <p class="sp-kicker">RESEARCH · ${esc((r.meta || []).join(' · '))}${r.pub ? ' · ' + esc(r.pub.text.toUpperCase()) : ''}</p>
      <h1>${esc(r.name)}</h1>
      <p class="sp-lead">${esc(r.summary)}</p>
      ${section('Findings', `<p class="sp-body">${r.bodyHtml}</p>`)}
      ${section('Topics and methods', tagList(r.tags))}
      ${section('Code', extLinks(r.links))}
      ${section('Related projects', relatedCards(r.relatedProjects || [], 'project'))}
      ${section('Related research', relatedCards(r.relatedResearch || [], 'research'))}
    </article>
    <p class="sp-back"><a href="/research">← All research</a> · <a href="/projects">Projects</a> · <a href="/">Home</a></p>`;
  const head = headTags({ title, description: r.summary, path, jsonld: [crumbs(trail), work] });
  return { path, html: chrome({ path, cssHref, head, body }) };
}

function articlePage(a, cssHref) {
  const path = `/research/${a.slug}`;
  const title = `${a.title} | ${SITE.name}`;
  const trail = [{ name: 'Home', path: '/' }, { name: 'Research', path: '/research' }, { name: a.title, path }];
  const art = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: a.title,
    description: a.description,
    url: abs(path),
    datePublished: a.date,
    inLanguage: 'en',
    author: personRef(),
  };
  const body = `
    ${breadcrumbNav(trail)}
    <article>
      <p class="sp-kicker">WRITING · ${esc(a.date)}</p>
      <h1>${esc(a.title)}</h1>
      <div class="sp-body sp-prose">${a.bodyHtml}</div>
      ${section('Related projects', relatedCards(a.relatedProjects || [], 'project'))}
      ${section('Related research', relatedCards(a.relatedResearch || [], 'research'))}
    </article>
    <p class="sp-back"><a href="/research">← All research</a> · <a href="/">Home</a></p>`;
  const head = headTags({ title, description: a.description, path, ogType: 'article', jsonld: [crumbs(trail), art] });
  return { path, html: chrome({ path, cssHref, head, body }) };
}

function researchIndex(cssHref) {
  const path = '/research';
  const title = `Research — Agentic AI Security, Unlearning & LLM Safety | ${SITE.name}`;
  const description = `Independent and course research by ${SITE.name} on agentic AI security, federated unlearning, multi-turn LLM safety benchmarking, data-to-text generation and CNN architectures.`;
  const trail = [{ name: 'Home', path: '/' }, { name: 'Research', path }];
  const list = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Research',
    description,
    url: abs(path),
    isPartOf: { '@id': `${siteUrl()}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: [...RESEARCH.map((r) => ({ name: r.name, url: abs(`/research/${r.slug}`) })), ...ARTICLES.map((a) => ({ name: a.title, url: abs(`/research/${a.slug}`) }))].map(
        (x, i) => ({ '@type': 'ListItem', position: i + 1, ...x })
      ),
    },
  };
  const cards = RESEARCH.map(
    (r) => `
      <li class="sp-project">
        <h2><a href="/research/${r.slug}">${esc(r.name)}</a></h2>
        <p class="sp-meta">${esc((r.meta || []).join(' · '))}${r.pub ? ' · ' + esc(r.pub.text) : ''}</p>
        <p>${esc(r.summary)}</p>
        ${tagList(r.tags)}
      </li>`
  ).join('');
  const writing = ARTICLES.length
    ? section(
        'Writing',
        `<ol class="sp-projects">${ARTICLES.map(
          (a) => `<li class="sp-project"><h2><a href="/research/${a.slug}">${esc(a.title)}</a></h2><p class="sp-meta">${esc(a.date)}</p><p>${esc(a.description)}</p></li>`
        ).join('')}</ol>`
      )
    : '';
  const body = `
    ${breadcrumbNav(trail)}
    <p class="sp-kicker">RESEARCH DIVISION</p>
    <h1>Research</h1>
    <p class="sp-lead">${esc(description)}</p>
    <ol class="sp-projects">${cards}</ol>
    ${writing}
    <p class="sp-back"><a href="/projects">See the projects →</a> · <a href="/about">About ${esc(SITE.name)}</a> · <a href="/">Home</a></p>`;
  const head = headTags({ title, description, path, jsonld: [crumbs(trail), list] });
  return { path, html: chrome({ path, cssHref, head, body }) };
}

function aboutPage(cssHref) {
  const path = '/about';
  const title = `About ${SITE.name} | ${SITE.jobTitle}, Generative AI & Automation`;
  const description = `${SITE.name} is an Agentic AI Engineer: B.S. Artificial Intelligence at FAST-NUCES, teaching assistant for Agentic AI, focused on multi-agent systems, generative AI, AI automation and AI security.`;
  const trail = [{ name: 'Home', path: '/' }, { name: 'About', path }];
  const profile = {
    '@context': 'https://schema.org',
    '@graph': [
      { ...personNode({ full: true }), url: siteUrl() + '/' },
      {
        '@type': 'ProfilePage',
        '@id': `${abs(path)}#profile`,
        url: abs(path),
        name: `About ${SITE.name}`,
        inLanguage: 'en',
        isPartOf: { '@id': `${siteUrl()}/#website` },
        mainEntity: personRef(),
      },
    ],
  };
  const exp = EXPERIENCE.map(
    (e) => `
      <li class="sp-project">
        <h3>${esc(e.name)}</h3>
        <p class="sp-meta">${esc((e.meta || []).join(' · '))}</p>
        <p>${e.bodyHtml}</p>
        ${tagList(e.tags)}
      </li>`
  ).join('');
  const skills = SKILLS.map(
    (g) => `<div class="sp-skillgroup"><h3>${esc(g.category)}</h3><ul class="sp-tags">${g.items.map((i) => `<li>${esc(i.name)}</li>`).join('')}</ul></div>`
  ).join('');
  const featured = ['exploit-path-tracer', 'deposition-contradiction-finder', 'secure-multi-tenant-agentic-rag', 'aura-ai-ux-auditor'];
  const body = `
    ${breadcrumbNav(trail)}
    <p class="sp-kicker">SUBJECT PROFILE</p>
    <h1>About ${esc(SITE.name)}</h1>
    <p class="sp-lead">${esc(SITE.name)} is an ${esc(SITE.jobTitle)} focused on autonomous agentic system design, adversarial AI threat modeling and production-grade multi-agent orchestration.</p>
    ${section('Education', `<p class="sp-body"><strong>B.S. Artificial Intelligence</strong>, FAST-NUCES, Islamabad. CGPA 3.62 / 4.0, Dean's List five times and Rector's List once.</p>`)}
    ${section('Experience', `<ol class="sp-projects">${exp}</ol>`)}
    ${section('Skills', skills)}
    ${section('Selected work', `${relatedCards(featured, 'project')}<p class="sp-body"><a href="/projects">All ${PROJECTS.length} projects →</a> · <a href="/research">Research →</a></p>`)}
    ${section('Profiles and contact', `<ul class="sp-links"><li><a href="${SITE.github}" rel="me noopener noreferrer" target="_blank">GitHub ↗</a></li><li><a href="${SITE.linkedin}" rel="me noopener noreferrer" target="_blank">LinkedIn ↗</a></li><li><a href="mailto:${SITE.email}">${SITE.email}</a></li></ul>`)}
    ${section('Resume', `<ul class="sp-links">${SITE.resumes.map((r) => `<li><a href="${r.href}">${esc(r.label)} (PDF)</a></li>`).join('')}</ul>`)}
    <p class="sp-back"><a href="/">← Home</a></p>`;
  const head = headTags({ title, description, path, ogType: 'profile', jsonld: [crumbs(trail), profile] });
  return { path, html: chrome({ path, cssHref, head, body }) };
}

/* ── public API used by the plugin ───────────────────── */

export function buildPages(cssHref) {
  return [
    aboutPage(cssHref),
    projectsIndex(cssHref),
    ...PROJECTS.map((p) => projectPage(p, cssHref)),
    researchIndex(cssHref),
    ...RESEARCH.map((r) => researchPage(r, cssHref)),
    ...ARTICLES.map((a) => articlePage(a, cssHref)),
  ];
}

// "/projects/x" -> "projects/x.html" (Vercel cleanUrls maps /projects/x back to it)
export const fileFor = (path) => path.replace(/^\//, '') + '.html';

export function sitemapXml() {
  const urls = [
    { path: '/' },
    { path: '/about' },
    { path: '/projects' },
    ...PROJECTS.map((p) => ({ path: `/projects/${p.slug}` })),
    { path: '/research' },
    ...RESEARCH.map((r) => ({ path: `/research/${r.slug}` })),
    ...ARTICLES.map((a) => ({ path: `/research/${a.slug}`, lastmod: a.date })),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${abs(u.path)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
}

export const robotsTxt = () => `User-agent: *
Allow: /

Sitemap: ${siteUrl()}/sitemap.xml
`;

/* ── homepage injections (index.html markers) ────────── */

// Google Search Console ownership tag. Home page only; must stay for verification to persist.
const GSC_VERIFICATION = '1x2IwaBqlCXGgQQxAVJX18MKGAah9STGOULBVoJti9s';

export function homeHead() {
  return (
    `<meta name="google-site-verification" content="${GSC_VERIFICATION}">
  ` +
    headTags({ title: SITE.title, description: SITE.description, path: '/', jsonld: homeJsonLd() })
  );
}

// Real, visible links to every important page. Styled to blend into the
// bureau board (see .file-index in components.css).
export function fileIndexHtml() {
  return `<nav class="file-index" aria-labelledby="file-index-title">
        <h2 class="file-index-title" id="file-index-title">DOSSIER INDEX</h2>
        <p class="file-index-lede">${esc(SITE.name)} — ${esc(SITE.jobTitle)}. Multi-agent systems, generative AI, AI automation and AI security.</p>
        <ul class="file-index-main">
          <li><a href="/about">About ${esc(SITE.name)}</a></li>
          <li><a href="/projects">Projects (${PROJECTS.length} case files)</a></li>
          <li><a href="/research">Research (${RESEARCH.length})</a></li>
        </ul>
        <ul class="file-index-cases" aria-label="Project case files">
          ${PROJECTS.map((p) => `<li><a href="/projects/${p.slug}">${esc(p.shortName)}</a></li>`).join('\n          ')}
        </ul>
      </nav>`;
}
