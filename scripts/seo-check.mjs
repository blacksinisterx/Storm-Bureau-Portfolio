// Post-build SEO validation: every route exists, has one H1, a unique
// title/description/canonical, valid JSON-LD, working internal links, and
// is listed in the sitemap. Exits non-zero on any failure (runs as `postbuild`).
import { readFileSync, existsSync } from 'node:fs';
import { PROJECTS, RESEARCH, ARTICLES } from '../src/data/content.js';

const DIST = 'dist';
const fail = [];
const bad = (msg) => fail.push(msg);

const routes = [
  '/', '/about', '/projects', '/research',
  ...PROJECTS.map((p) => `/projects/${p.slug}`),
  ...RESEARCH.map((r) => `/research/${r.slug}`),
  ...ARTICLES.map((a) => `/research/${a.slug}`),
];
const fileOf = (r) => `${DIST}/${r === '/' ? 'index' : r.slice(1)}.html`;
const seen = { title: new Map(), description: new Map(), canonical: new Map() };
const sitemap = readFileSync(`${DIST}/sitemap.xml`, 'utf8');
const origin = (sitemap.match(/<loc>(https?:\/\/[^/]+)\//) || [])[1];

for (const r of routes) {
  const f = fileOf(r);
  if (!existsSync(f)) { bad(`${r}: missing ${f}`); continue; }
  const html = readFileSync(f, 'utf8');
  const one = (re) => (html.match(re) || [])[1];

  const title = one(/<title>([^<]+)<\/title>/);
  const desc = one(/<meta name="description" content="([^"]+)"/);
  const canon = one(/<link rel="canonical" href="([^"]+)"/);
  const h1s = (html.match(/<h1[\s>]/g) || []).length;

  if (!title) bad(`${r}: no <title>`);
  else if (title.length > 70) bad(`${r}: title ${title.length} chars (>70)`);
  if (!desc) bad(`${r}: no meta description`);
  else if (desc.length > 200) bad(`${r}: description ${desc.length} chars (>200)`);
  if (canon !== origin + (r === '/' ? '/' : r)) bad(`${r}: canonical is ${canon}`);
  if (h1s !== 1) bad(`${r}: ${h1s} <h1> elements`);
  if (/noindex/.test(html)) bad(`${r}: unexpectedly noindex`);
  if (!sitemap.includes(`<loc>${canon}</loc>`)) bad(`${r}: not in sitemap`);
  if (!/<meta property="og:image" content="https?:\/\//.test(html)) bad(`${r}: og:image not absolute`);

  for (const [k, v] of [['title', title], ['description', desc], ['canonical', canon]]) {
    if (seen[k].has(v)) bad(`${r}: duplicate ${k} (also ${seen[k].get(v)})`);
    seen[k].set(v, r);
  }

  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { bad(`${r}: invalid JSON-LD`); }
  }
  if (!/application\/ld\+json/.test(html)) bad(`${r}: no JSON-LD`);

  // internal links must resolve to a built page or a public/ file
  for (const m of html.matchAll(/<a [^>]*href="(\/[^"#?]*)"/g)) {
    const h = m[1];
    if (h === '/' || routes.includes(h)) continue;
    if (existsSync(DIST + h)) continue;
    bad(`${r}: broken internal link ${h}`);
  }
}

for (const m of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const path = m[1].slice(origin.length) || '/';
  if (!routes.includes(path)) bad(`sitemap lists unknown route ${path}`);
}
if (!/Sitemap: https?:\/\//.test(readFileSync(`${DIST}/robots.txt`, 'utf8'))) bad('robots.txt: no Sitemap line');
if (!/noindex/.test(readFileSync(`${DIST}/404.html`, 'utf8'))) bad('404.html: not noindex');

if (fail.length) {
  console.error(`\nSEO check FAILED (${fail.length}):\n - ${fail.join('\n - ')}\n`);
  process.exit(1);
}
console.log(`SEO check passed: ${routes.length} routes, ${seen.title.size} unique titles, sitemap + robots OK.`);
