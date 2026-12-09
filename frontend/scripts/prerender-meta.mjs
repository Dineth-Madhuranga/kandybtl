// Runs after `vite build`.
// 1. Writes dist/<route>/index.html for each route with that page's <title>,
//    description, canonical and social tags already in the HTML, so search
//    engines and link previews (WhatsApp, Facebook, LinkedIn) see the right
//    text without running JavaScript.
// 2. Writes dist/sitemap.xml from the same route list.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGE_META, SITE_URL } from '../src/data/seo.js';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');

const escapeAttr = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const replaceOnce = (html, pattern, replacement, label) => {
  if (!pattern.test(html)) throw new Error(`prerender-meta: ${label} not found in dist/index.html`);
  return html.replace(pattern, replacement);
};

const renderPage = (path, meta) => {
  const url = `${SITE_URL}${path === '/' ? '/' : path}`;
  const title = escapeAttr(meta.title);
  const desc = escapeAttr(meta.description);
  let html = template;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`, '<title>');
  html = replaceOnce(html, /(<meta name="description" content=")[^"]*(")/, `$1${desc}$2`, 'description');
  html = replaceOnce(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`, 'canonical');
  html = replaceOnce(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`, 'og:url');
  html = replaceOnce(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`, 'og:title');
  html = replaceOnce(html, /(<meta property="og:description" content=")[^"]*(")/, `$1${desc}$2`, 'og:description');
  html = replaceOnce(html, /(<meta name="twitter:title" content=")[^"]*(")/, `$1${title}$2`, 'twitter:title');
  html = replaceOnce(html, /(<meta name="twitter:description" content=")[^"]*(")/, `$1${desc}$2`, 'twitter:description');
  return html;
};

for (const [path, meta] of Object.entries(PAGE_META)) {
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1), 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, renderPage(path, meta));
}

const today = new Date().toISOString().slice(0, 10);
const urls = Object.entries(PAGE_META)
  .map(
    ([path, meta]) => `  <url>
    <loc>${SITE_URL}${path === '/' ? '/' : path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${meta.changefreq}</changefreq>
    <priority>${meta.priority}</priority>
  </url>`
  )
  .join('\n');
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
);

console.log(`prerender-meta: wrote ${Object.keys(PAGE_META).length} pages + sitemap.xml`);
