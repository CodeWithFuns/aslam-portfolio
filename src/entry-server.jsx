import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import { routes, getMeta, getJsonLd, OG_IMAGE } from './data/seo.js';
import { SITE_URL } from './data/profile.js';

// Used only at build time by scripts/prerender.mjs.
export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  );
}

export { routes, getMeta, getJsonLd, OG_IMAGE, SITE_URL };
