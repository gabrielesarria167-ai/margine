# Margine landing page

A static site in `public/`. No build step, no dependencies, no cookies, no
analytics.

- `BRIEF.md`: every design decision, with Gabriele's answers.
- `public/index.html`: the page (Italian only).
- `public/privacy.html`: the privacy notice.
- `public/_headers`: security and cache headers for Cloudflare Pages.
- `public/assets/js/scrollcraft.js` and `public/assets/css/scrollcraft.css`:
  the scroll-craft engine (nateherkai/scroll-craft, commit 75d81f7), copied
  **unmodified**. Do not edit them.
- `public/assets/js/site.js`: the page's own code (pixel trail, hand sequence,
  greyed-out downloads on phones).
- `public/assets/img/hand/000.webp` … `071.webp`: the Cycles frames of the
  hand, rendered from `hand_pointing_up.blend`.
- `public/assets/img/app/`: real screenshots of the app running on sample data.

## Preview locally

```bash
cd landing/public && python3 -m http.server 4500
```

Then open http://localhost:4500. Opening `index.html` straight from disk does
not work: it has to be served.

## Deploy on Cloudflare Pages

1. In the Cloudflare dashboard: Workers & Pages, Create, Pages, Connect to Git,
   then pick `gabrielesarria167-ai/margine`.
2. Framework preset: None. Build command: leave empty. Build output directory:
   `landing/public`.
3. Save and deploy. The site goes live at `<project>.pages.dev`. A custom domain
   can be added later under the project's Custom domains tab.

## Before launch

- The download buttons open
  `https://github.com/gabrielesarria167-ai/margine/releases/latest`. A Windows
  installer must be published there before launch, since the Windows button is
  live.
- To make the buttons download the file directly, give each release asset a
  stable name (for example `Margine-arm64.dmg` and `Margine-Setup.exe`). Then
  point each button at `releases/latest/download/<name>`.
