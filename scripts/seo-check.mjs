// Post-build SEO validation: every route exists, has one H1, a unique
// title/description/canonical, valid JSON-LD, its panel pre-rendered open,
// working internal links, and is listed in the sitemap. Exits non-zero on
// any failure (runs as `postbuild`).
import { readFileSync, existsSync } from 'node:fs';
import { routes, fileFor } from './seo/pages.mjs';
import { PROJECTS, RESEARCH } from '../src/data/content.js';

const DIST = 'dist';
const fail = [];
const bad = (msg) => fail.push(msg);

const all = [{ path: '/', file: 'index.html' }, ...routes().map((r) => ({ ...r, file: fileFor(r.path) }))];
const paths = all.map((r) => r.path);
const seen = { title: new Map(), description: new Map(), canonical: new Map() };
const sitemap = readFileSync(`${DIST}/sitemap.xml`, 'utf8');
const origin = (sitemap.match(/<loc>(https?:\/\/[^/]+)\//) || [])[1];

for (const r of all) {
  const f = `${DIST}/${r.file}`;
  if (!existsSync(f)) { bad(`${r.path}: missing ${f}`); continue; }
  const html = readFileSync(f, 'utf8');
  const one = (re) => (html.match(re) || [])[1];

  const title = one(/<title>([^<]+)<\/title>/);
  const desc = one(/<meta name="description" content="([^"]+)"/);
  const canon = one(/<link rel="canonical" href="([^"]+)"/);

  if (!title) bad(`${r.path}: no <title>`);
  else if (title.length > 70) bad(`${r.path}: title ${title.length} chars (>70)`);
  if (!desc) bad(`${r.path}: no meta description`);
  else if (desc.length > 200) bad(`${r.path}: description ${desc.length} chars (>200)`);
  if (canon !== origin + r.path) bad(`${r.path}: canonical is ${canon}`);
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) bad(`${r.path}: ${h1s} <h1> elements`);
  if (/noindex/.test(html)) bad(`${r.path}: unexpectedly noindex`);
  if (!sitemap.includes(`<loc>${canon}</loc>`)) bad(`${r.path}: not in sitemap`);
  if (!/<meta property="og:image" content="https?:\/\//.test(html)) bad(`${r.path}: og:image not absolute`);
  if (!/application\/ld\+json/.test(html)) bad(`${r.path}: no JSON-LD`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { bad(`${r.path}: invalid JSON-LD`); }
  }
  for (const [k, v] of [['title', title], ['description', desc], ['canonical', canon]]) {
    if (seen[k].has(v)) bad(`${r.path}: duplicate ${k} (also ${seen[k].get(v)})`);
    seen[k].set(v, r.path);
  }

  // section/case-file routes: the panel must be in the HTML, open, with real content
  if (r.id) {
    if (!/class="mission-panel"[^>]*aria-hidden="false"/.test(html)) bad(`${r.path}: panel not pre-rendered open`);
    if (!new RegExp(`panel-mission-code">MISSION-${r.id}<`).test(html)) bad(`${r.path}: wrong mission panel`);
    if (!/id="panel-body"[^>]*>\s*<(div|a)/.test(html)) bad(`${r.path}: panel body empty`);
    if (r.expand && !html.includes(`id="entry-${r.expand}"`)) bad(`${r.path}: entry #entry-${r.expand} missing`);
    if (r.expand && !html.includes('class="entry-detail"')) bad(`${r.path}: no expanded case-file detail`);
  }

  // internal links must resolve to a route or a public/ file
  for (const m of html.matchAll(/<a [^>]*href="(\/[^"#?]*)"/g)) {
    if (paths.includes(m[1]) || existsSync(DIST + m[1])) continue;
    bad(`${r.path}: broken internal link ${m[1]}`);
  }
}

// every project/study has a route
for (const x of PROJECTS) if (!paths.includes(`/projects/${x.slug}`)) bad(`no route for project ${x.slug}`);
for (const x of RESEARCH) if (!paths.includes(`/research/${x.slug}`)) bad(`no route for research ${x.slug}`);

for (const m of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  if (!paths.includes(m[1].slice(origin.length) || '/')) bad(`sitemap lists unknown route ${m[1]}`);
}
if (!/Sitemap: https?:\/\//.test(readFileSync(`${DIST}/robots.txt`, 'utf8'))) bad('robots.txt: no Sitemap line');
if (!/noindex/.test(readFileSync(`${DIST}/404.html`, 'utf8'))) bad('404.html: not noindex');

if (fail.length) {
  console.error(`\nSEO check FAILED (${fail.length}):\n - ${fail.join('\n - ')}\n`);
  process.exit(1);
}
console.log(`SEO check passed: ${all.length} routes, ${seen.title.size} unique titles, panels pre-rendered, sitemap + robots OK.`);
