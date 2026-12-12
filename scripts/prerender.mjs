// Static prerendering for every route.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle).
// Writes dist/<route>/index.html with real content plus per-page <head>
// metadata, dist/404.html, and dist/sitemap.xml.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrEntry = pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.mjs')).href;
const { render, routes, getMeta, getJsonLd, OG_IMAGE, SITE_URL } = await import(ssrEntry);

let template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

// Inline the (small) stylesheet so first paint needs no extra request, and
// preload the two fonts used above the fold.
const cssLink = template.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
if (cssLink) {
  const css = fs.readFileSync(path.join(dist, cssLink[1]), 'utf8');
  template = template.replace(cssLink[0], () => `<style>${css}</style>`);
}
const assets = fs.readdirSync(path.join(dist, 'assets'));
const preload = ['newsreader-latin-wght-normal', 'inter-latin-wght-normal']
  .map((n) => assets.find((f) => f.startsWith(n) && f.endsWith('.woff2')))
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('\n    ');
template = template.replace('<!--head-->', `<!--head-->\n    ${preload}`);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function head(url) {
  const meta = getMeta(url);
  const canonical = `${SITE_URL}${url === '/' ? '/' : url}`;
  const image = meta.image ? `${SITE_URL}${meta.image}` : OG_IMAGE;
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta name="robots" content="${meta.noindex ? 'noindex' : 'index, follow'}" />`,
    meta.noindex ? '' : `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="${url.startsWith('/projects/') ? 'article' : 'website'}" />`,
    `<meta property="og:site_name" content="Aslam Ansari" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json" id="ld-json">${JSON.stringify(getJsonLd(url)).replace(/</g, '\\u003c')}</script>`,
  ];
  return tags.filter(Boolean).join('\n    ');
}

function page(url) {
  const html = render(url);
  if (!html || html.length < 200) throw new Error(`Empty render for ${url}`);
  return template.replace('<!--head-->', head(url)).replace('<!--app-->', html);
}

let count = 0;
for (const url of routes) {
  const out = url === '/' ? path.join(dist, 'index.html') : path.join(dist, url, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, page(url));
  count += 1;
}
fs.writeFileSync(path.join(dist, '404.html'), page('/404'));

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (u) => `  <url><loc>${SITE_URL}${u === '/' ? '/' : u}</loc><lastmod>${today}</lastmod><priority>${
      u === '/' ? '1.0' : u.split('/').length > 2 ? '0.6' : '0.8'
    }</priority></url>`
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
// Explicit Netlify rewrites so /about and /about/ both serve the prerendered
// file without a redirect. Unknown paths fall through to 404.html (real 404).
const rewrites = routes
  .filter((u) => u !== '/')
  .map((u) => `${u}  ${u}/index.html  200`)
  .join('\n');
fs.writeFileSync(path.join(dist, '_redirects'), `${rewrites}\n`);

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Prerendered ${count} routes + 404.html, wrote sitemap.xml and _redirects`);
