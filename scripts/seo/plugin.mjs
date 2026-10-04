// Vite plugin: SEO prerender. Injects head metadata + the dossier index into
// index.html (dev and build), then stamps every route onto the built
// index.html and emits sitemap.xml / robots.txt.
import { routes, routePage, fileFor, sitemapXml, robotsTxt, homeHead, fileIndexHtml } from './pages.mjs';

export default function seoPlugin() {
  return {
    name: 'bureau-seo',

    transformIndexHtml(html) {
      return html.replace('<!--SEO_HEAD-->', homeHead()).replace('<!--FILE_INDEX-->', fileIndexHtml());
    },

    generateBundle: {
      order: 'post', // after Vite has written the hashed script/css tags into index.html
      handler(_, bundle) {
        const home = String(bundle['index.html'].source);
        for (const r of routes()) {
          this.emitFile({ type: 'asset', fileName: fileFor(r.path), source: routePage(home, r) });
        }
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemapXml() });
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robotsTxt() });
      },
    },
  };
}
