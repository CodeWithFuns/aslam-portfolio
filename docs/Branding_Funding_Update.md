# Project branding and funding evidence

**Date:** 13 December 2026  
**Scope:** the authoritative `release_clean` production repository, connected to `CodeWithFuns/aslam-portfolio`.  
**Verdict:** READY FOR OWNER REVIEW AND AN APPROVED COMMIT/PUBLICATION. Changes remain local and uncommitted; no push, deployment, history rewrite or backup deletion was performed.

## Implementation

- Prohori AI and TruthLens logos appear beside project titles on Home/Projects cards and on their case-study headers. Original backgrounds, colors and proportions are retained. Both supplied PNGs are opaque; transparency was not invented or removed. Canonical lossless WebPs decode to exactly the supplied RGBA pixels. Prohori also has proportional responsive sizes; TruthLens is never enlarged beyond its source width.
- Both funding photographs appear in the Prohori AI Achievements block at `/projects/prohori-ai#funding`, with captions, descriptive alternative text and the existing keyboard-accessible lightbox. Photographs use full-frame containment rather than cropping; the portrait photograph retains its original framing.
- The funding entry on Achievements reuses one small preview, linking directly to both case-study photographs. A second full gallery was not duplicated on that page. The existing **BDT 30,000 team seed funding** attribution remains; no individual award, event date, organiser or new programme claim was added.
- The lightbox now renders through a React portal into `document.body`. This fixes animated page containers giving the fixed overlay page-sized bounds after client navigation. Existing arrow/Escape controls, focus containment, focus return and animations remain.
- Theme CSS, research/About information, degree/conference status and other project descriptions remain unchanged. The supplied navy and white logo backgrounds are brand artwork, not replacements for the Graphite Black theme.

## Privacy and asset handling

All four supplied assets were visually inspected. The photographs contain payment-like identifier rows and a signature on a presentation cheque. Those areas are covered with opaque masks in every public photograph size, including the lightbox originals. Captions disclose the masking; the project name and amount remain visible. No generative image editing, reconstruction or artificial upscaling was used.

The supplied input files were left unchanged outside this repository. Only reviewed WebP copies were imported. Photo metadata, including the supplied Photoshop metadata blocks, was not copied; the new files contain no EXIF, XMP, ICC or GPS data. Logos were converted losslessly, preserving their decoded colors and alpha values. Responsive logo/photo variants use proportional resizing only.

Photographs remain at their supplied maximum dimensions (590×443 and 443×590); 320px versions serve thumbnails. Funding thumbnails are lazy-loaded. Full-resolution photographs are used in the lightbox. The Projects page does not request funding photos. Photo encodings prioritize clarity; no unmeasured Lighthouse improvement is claimed.

The original input photographs remain in the parent workspace and are not approved production assets. Build and publish only this production repository; do not copy the parent `public/` folders into it. Private reference documents, environment files, audit evidence and historical Git data remain excluded. Public people, project marks and existing professional identity are intentionally retained.

## Verification

- Offline installation of the existing lockfile and the complete production build succeed with Node **22.24.0**. No dependency versions or package scripts changed. Output remains twelve prerendered routes, `404.html`, sitemap and Netlify rewrites; temporary SSR output is removed.
- Five affected pages (Home, Projects, Prohori AI, TruthLens and Achievements) were checked at 1440×900 and 390×900 in light/dark: **20 page configurations**. Screenshots were reviewed; no overflow, broken images, duplicated H1s or missing logos were found.
- **76 browser checks pass**, covering image proportions/containment, themes, responsive requests, funding deep links, both photos, modal viewport bounds after navigation, keyboard focus/Escape/arrows, existing screenshot gallery and project/achievement filters. Zero observed application, console or hydration errors; zero automated axe WCAG 2/2.1 A/AA violations on the affected pages and funding dialogs.
- **41 HTTP checks pass**, including all routes/trailing slashes, the eight new built image assets, public CV, funding anchor and genuine 404s for private/raw input paths.
- Source-manifest checks, private-identifier/credential-pattern scans, metadata checks and import-case checks pass. Raw input bytes and private source documents are absent from production output. Styles and unrelated research/profile/dependency/Netlify files match the existing commit.
- `docs/SOURCE_MANIFEST.json` is refreshed for all current release source candidates; its own checksum remains deliberately excluded. Dependencies, generated output and audit artifacts remain ignored. No files were staged or committed.

These are local Chrome emulation and static/build checks, not physical-device, Safari/Firefox or live Netlify verification. No fresh Lighthouse score is claimed. Pattern scans and visual inspection cannot certify every possible identifier or binary pixel. Owner-supplied photographs support the existing funding statement; no independent institutional authentication is claimed.

## Modified file list

| Files | Purpose |
|---|---|
| `src/components/ProjectLogo.jsx` (new) | Shared proportional logo rendering |
| `src/components/ProjectCard.jsx`, `src/pages/ProjectDetail.jsx` | Logo placement and case-study funding section |
| `src/components/Gallery.jsx` | Responsive evidence layout, full-frame media, accurate photo controls and viewport portal |
| `src/pages/Achievements.jsx` | Compact funding-photo preview |
| `src/data/projectMedia.js` (new) | Shared logo/photo data, alt text, captions and responsive candidates |
| `src/data/projects.js`, `src/data/activities.js` | Associate branding/evidence with the existing project and team award |
| `README.md`, `docs/RELEASE.md` | Current production workflow and asset-maintenance guidance |
| `docs/Branding_Funding_Update.md`, `docs/SOURCE_MANIFEST.json` | This report and refreshed source inventory |

Eight new reviewed assets under `src/assets/img/`:

- `prohori-logo.webp`, `prohori-logo-128.webp`, `prohori-logo-256.webp`
- `truthlens-logo.webp`
- `prohori-funding-1.webp`, `prohori-funding-1-320.webp`
- `prohori-funding-2.webp`, `prohori-funding-2-320.webp`

Preview: http://127.0.0.1:4174/  
Raw verification evidence stays local and ignored in the parent workspace's `.audit/branding/` directory. Publication still requires explicit approval.
