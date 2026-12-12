import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Make `vite preview` behave like Netlify: /about serves dist/about/index.html
// (the prerendered page) and unknown paths get dist/404.html with status 404.
const netlifyLikePreview = () => ({
  name: 'netlify-like-preview',
  configurePreviewServer(server) {
    const dist = path.resolve(server.config.root, server.config.build.outDir);
    server.middlewares.use((req, res, next) => {
      let url;
      try {
        url = decodeURIComponent((req.url || '/').split('?')[0]);
      } catch {
        res.statusCode = 400;
        return res.end('Bad request');
      }
      const file = path.resolve(dist, `.${url}`);
      if (!file.startsWith(`${dist}${path.sep}`) && file !== dist) {
        res.statusCode = 404;
        return res.end('Not found');
      }
      // Vite's SPA fallback otherwise returns the home page (200) for missing
      // files, including PDF URLs. Match Netlify's real missing-file response.
      if (fs.existsSync(file) && fs.statSync(file).isFile()) return next();
      const page = path.join(dist, url, 'index.html');
      if (!path.extname(url) && fs.existsSync(page)) {
        req.url = `${url.replace(/\/$/, '')}/index.html`;
        return next();
      }
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.end(fs.readFileSync(path.join(dist, '404.html')));
    });
  },
});

// Two builds run from `npm run build`:
//  1. client bundle  -> dist/
//  2. SSR bundle      -> dist-ssr/ (used only by scripts/prerender.mjs to
//     write static HTML for every route; never deployed)
const vendor = /[\\/]node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler|cookie|set-cookie-parser)[\\/]/;

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), netlifyLikePreview()],
  // Absolute base so nested routes (/projects/prohori-ai) resolve assets.
  base: '/',
  build: isSsrBuild
    ? {
        outDir: 'dist-ssr',
        emptyOutDir: true,
        rollupOptions: { output: { entryFileNames: '[name].mjs', format: 'es' } },
      }
    : {
        outDir: 'dist',
        emptyOutDir: true,
        rollupOptions: {
          output: {
            // Keep the framework in its own long-cached chunk.
            manualChunks: (id) => (vendor.test(id) ? 'react' : undefined),
          },
        },
      },
}));
