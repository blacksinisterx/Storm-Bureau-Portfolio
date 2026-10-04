# Manual Steps (need your accounts — cannot be automated)

## 1. Google Search Console (most important)
1. https://search.google.com/search-console → **Add property** → *URL prefix* → `https://storm-bureau-portfolio.vercel.app/`
2. Verify with the HTML tag method. The tag is already in the home page `<head>` (added in this branch) — deploy first, then click Verify. Do not remove it afterwards. With a custom domain, use DNS.
3. **Sitemaps** → submit `sitemap.xml`.
4. **URL Inspection** → paste `/`, then `/about`, `/skills`, `/projects`, `/research`, `/contact` → *Request indexing*.
5. Check back in 1–2 weeks: the *Pages* report should show 23 indexed; *Performance* shows what you appear for.

## 2. Bing Webmaster Tools (5 min)
Import the property from Search Console and submit the sitemap.

## 3. Custom domain (biggest long-term lever)
`*.vercel.app` is shared and carries little authority. Buy e.g. `aizaali.dev`, add it in Vercel → Domains, then build with `SITE_URL=https://aizaali.dev` (Vercel → Environment Variables) so canonicals, sitemap and schema all switch. Add the new property in Search Console and keep the old URL redirecting.

## 4. Backlinks (honest, slow, effective)
Link to the portfolio from: GitHub profile and repos, LinkedIn, Hugging Face / Kaggle profiles, any published paper or preprint, dev.to / Medium posts about your projects.

## 5. Content that actually moves rankings
Publish 2–3 real write-ups (for example "Real vs cosmetic sanitizers: lessons from building Exploit-Path Tracer") on Medium, dev.to or your own blog, linking back to the matching project URL. Real technical posts are what earn links.

## 6. Add JevGuard / JevBench
When ready, add them to `src/data/content.js` (see `SEO_CONTENT_MAP.md`). Pages, sitemap and links are automatic.

## 7. Fix stale facts (see SEO_AUDIT.md)
"Available Jun 2026", the "91 tools" count, and the AI Slop Blocker Tier 2 wording.

## What to expect
Branded searches ("Aiza Ali" + AI engineer) typically start surfacing within days to a few weeks after indexing. Generic terms won't, without a custom domain and backlinks. Nobody can promise a position.
