// Vite plugin: SEO prerender. Works in dev + build via transformIndexHtml;
// emits static pages, sitemap.xml, robots.txt and the static-page CSS at build.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { buildPages, fileFor, sitemapXml, robotsTxt, homeHead, fileIndexHtml } from './pages.mjs';

export default function seoPlugin() {
  return {
    name: 'bureau-seo',

    transformIndexHtml(html) {
      return html.replace('<!--SEO_HEAD-->', homeHead()).replace('<!--FILE_INDEX-->', fileIndexHtml());
    },

    generateBundle() {
      const css = ['tokens.css', 'static-pages.css'].map((f) => readFileSync(`src/styles/${f}`, 'utf8')).join('\n');
      const cssName = `assets/static-${createHash('sha1').update(css).digest('hex').slice(0, 8)}.css`;
      this.emitFile({ type: 'asset', fileName: cssName, source: css });

      for (const page of buildPages('/' + cssName)) {
        this.emitFile({ type: 'asset', fileName: fileFor(page.path), source: page.html });
      }
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemapXml() });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robotsTxt() });
    },
  };
}
