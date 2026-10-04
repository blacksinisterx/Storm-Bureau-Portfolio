// Renders a content entry (experience / project / research) as the
// `.panel-entry` markup the mission panels have always used. Data lives in
// src/data/content.js; the static SEO pages read the same data, so the
// panel and the crawlable pages can never drift apart.

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const SEP = '<span class="meta-sep">·</span>';

export function entryHTML(e, { last = false, detailHref = null, detailLabel = 'Case File', expanded = false } = {}) {
  const links = (e.links || []).map(
    (l) => `<a href="${l.url}" class="entry-link" target="_blank" rel="noopener noreferrer">[${esc(l.label)} ↗]</a>`
  );
  // Internal link to the crawlable page for this entry (same tab, normal navigation).
  if (detailHref) links.push(`<a href="${detailHref}" class="entry-link">[${detailLabel} →]</a>`);
  const pub = e.pub ? `<span class="pub-badge ${e.pub.kind}">${e.pub.text}</span>` : '';

  const header = `<span class="entry-name">${esc(e.name)}</span>${
    links.length || pub ? `<span class="entry-links">${links.join('')}${pub}</span>` : ''
  }`;

  const meta = (e.meta || []).map((m) => `<span>${esc(m)}</span>`);
  const tags = (e.tags || []).map((t) => `<span class="tag-badge">${esc(t)}</span>`);
  const metaHtml = (meta.length ? meta.join(SEP) + (tags.length ? SEP : '') : '') + tags.join('');

  // Deep-link view (/projects/<slug>): the extra write-up that lives only on the case-file URL
  const list = (title, items, tag) =>
    items?.length ? `<h4 class="detail-label">${title}</h4><${tag}>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</${tag}>` : '';
  const detail = expanded
    ? `<div class="entry-detail">${e.why ? `<h4 class="detail-label">Why it exists</h4><p>${esc(e.why)}</p>` : ''}${list('How it works', e.howItWorks, 'ol')}${list('Engineering notes', e.engineering, 'ul')}</div>`
    : '';

  return `
        <div class="panel-entry${last ? ' last' : ''}"${e.slug ? ` id="entry-${e.slug}"` : ''}>
          <div class="entry-header">${header}</div>
          <div class="entry-meta">${metaHtml}</div>
          <p class="entry-body">${e.bodyHtml}</p>${detail}
        </div>`;
}

export function entriesHTML(list, opts = {}) {
  const { basePath, detailLabel, expand } = opts;
  return list
    .map((e, i) =>
      entryHTML(e, {
        last: i === list.length - 1,
        detailHref: basePath && e.slug ? `${basePath}/${e.slug}` : null,
        detailLabel,
        expanded: !!expand && e.slug === expand,
      })
    )
    .join('\n');
}
