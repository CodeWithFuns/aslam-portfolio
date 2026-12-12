import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getMeta, getJsonLd, OG_IMAGE } from '../data/seo.js';
import { SITE_URL } from '../data/profile.js';

// Keeps <head> in sync during client-side navigation. The initial values for
// every route are written into static HTML by scripts/prerender.mjs.
function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getMeta(pathname);
    const path = pathname.replace(/\/+$/, '') || '/';
    const url = `${SITE_URL}${path === '/' ? '/' : path}`;
    const image = meta.image ? `${SITE_URL}${meta.image}` : OG_IMAGE;

    document.title = meta.title;
    setMeta('name', 'description', meta.description);
    setMeta('name', 'robots', meta.noindex ? 'noindex' : 'index, follow');
    setMeta('property', 'og:title', meta.title);
    setMeta('property', 'og:description', meta.description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', image);
    setMeta('property', 'og:type', path.startsWith('/projects/') ? 'article' : 'website');
    setMeta('name', 'twitter:title', meta.title);
    setMeta('name', 'twitter:description', meta.description);
    setMeta('name', 'twitter:image', image);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (meta.noindex) {
      canonical?.remove();
    } else if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    if (!meta.noindex) canonical.href = url;

    let ld = document.getElementById('ld-json');
    if (!ld) {
      ld = document.createElement('script');
      ld.type = 'application/ld+json';
      ld.id = 'ld-json';
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify(getJsonLd(pathname));
  }, [pathname]);

  return null;
}
