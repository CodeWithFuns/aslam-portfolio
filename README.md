# Aslam Ansari — Research Portfolio

Source for the academic and professional portfolio at https://aslamansari.netlify.app.

The authoritative production source is this repository, connected to `CodeWithFuns/aslam-portfolio` and the existing Netlify project.

React 18, React Router 7, Tailwind CSS 3, Motion and Vite 8 render twelve routes to static HTML, then hydrate them for interactive navigation, filters, galleries and research visualizations. Fonts are self-hosted. The application has no backend, analytics or required third-party runtime requests.

## Local development

Use Node.js 22.12 or later in the Node 22 series. The release has been tested with Node 22.24.0.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The production build runs the client bundle, a temporary SSR bundle and `scripts/prerender.mjs`. It writes `dist/`, including twelve pages, `404.html`, sitemap and Netlify route rewrites, then removes the temporary SSR output. The preview defaults to http://localhost:4173/.

## Maintaining the site

- Content lives in `src/data/` and `src/pages/`. Individual and team contributions, provisional academic status and future conference presentation wording should remain accurate when updating it.
- Public thesis material ends at Research Methodology. Do not add experimental results, rankings or metric demonstrations without verified material and approval. The conference contribution remains separate.
- `src/index.css` centralizes light and Graphite Black dark theme tokens. Preserve both themes when adjusting components.
- `src/assets/img/` contains reviewed WebPs, including responsive card images. Raw image inputs and the optional regeneration workflow are excluded from this snapshot. Review replacement images for browser bars, bookmarks, taskbars, personal data and metadata before using them.
- Project logos and Prohori AI funding photographs are defined in `src/data/projectMedia.js`. Preserve the logos' original backgrounds, proportions and colors. Funding photographs have payment identifiers/signatures masked in every public size; do not replace them with the unreviewed originals. See [the branding and funding update](docs/Branding_Funding_Update.md).
- `public/Aslam_Ansari_CV.pdf` is the intended two-page public CV. Replace it only with a reviewed public version. Public names, photographs, email, social links and credited collaborators are intentional portfolio information.
- Never put private documents, credentials or environment files in `public/`. Everything there is copied into the production output.

## Release

Netlify uses Node 22, `npm run build` and publish directory `dist`. The repository root is the build base directory.

See [the release guide](docs/RELEASE.md) for approved updates to the connected production repository while retaining the existing Netlify URL. Commits, pushes and deployments require explicit owner approval.

[The source manifest](docs/SOURCE_MANIFEST.json) records SHA-256 checksums for the reviewed source files. It excludes its own checksum to avoid a recursive digest. Dependencies, generated builds, private references and local audit evidence are not release source files and are not committed.
