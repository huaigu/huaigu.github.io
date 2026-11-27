# huaigu · Alex Wang

A ThreeUI-powered WebGL personal portfolio, writing showcase, and complete public GitHub repository browser, published at [huaigu.github.io](https://huaigu.github.io/).

## Visual & Engineering Highlights

- **Obsidian Signal aesthetic**: Built with Vite + React 19 + TypeScript + Three.js, incorporating curated MIT-licensed shaders and interaction primitives from [MengTo/threeui](https://github.com/MengTo/threeui) (see [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)).
- **Interactive 3D Exploration Engine**: Switch seamlessly between three full-bleed WebGL/Three.js worlds matching Alex's core pillars — **AI Workflows** (`OrbitalSphere`), **Private Compute** (`LiquidForm` ray-marched chrome), and **Real-time Play** (`WarpField`) — complete with pointer reactivity and a "Send a pulse" energy surge.
- **Prismatic Liquid-Metal CTAs & Magnetic Top Dock**: Native WebGL2 `LiquidMetalButton` dispersion controls + spring-physics `AnimatedTopDock` on desktop, paired with a thumb-friendly floating glass dock on mobile.
- **Per-Project Live ThreeUI Stages**: Dedicated WebGL/Canvas stages for ShelbyFans (`StreamConvergence`), UpDown60 (`EmeraldHorizon`), Number Verse Arena (`DotMatrix`), ProofQuest (`PortalField`), Neon Snake Glitch Arena (curved glass `CrtArcade`), Applied AI Laya (`DiagnosticsCanvas` interactive ticket simulator), About (`ConstellationCanvas`), and Closing (`SemanticBloom`).
- **GPU-Polite & Accessible**: Off-screen canvases automatically pause via `IntersectionObserver` and `document.hidden`; mobile viewports cap DPR and particle density; global motion pause and `prefers-reduced-motion` are respected everywhere.
- **Bilingual (English / 中文)**: English by default with persistent local switching shared between the homepage and `/writing/`.
- **Offline Repository Browser**: All 194 public repositories (41 source + 153 forks) embedded in `index.html` and backed by `assets/portfolio/repos.json`, with `/` shortcut, search, filters, sorting, and pagination.
- **Static Markdown Writing**: `/writing/` and `/writing/<slug>/` stay pure static HTML readable without JavaScript, matching the Obsidian Signal aesthetic. Legacy Solidity articles under `/2022/`, `/archives/`, and `/tags/` remain intact.

## Development & Build

Requires Node 20+:

```bash
npm install
npm run dev       # Local Vite dev server
npm run build     # Build articles + TypeScript check + Vite bundle -> index.html & assets/app/
```

To preview the exact production static output checked into `master`:

```bash
python3 -m http.server 8765
```

## Publishing a New Article

1. Add `articles/<slug>.md` with a single H1 title matching the catalog entry.
2. Add metadata to `articles/catalog.json`.
3. Run `npm run build` (which runs `build:articles`, `typecheck`, `vite build`, and syncs `index.html` + `assets/app/`).
4. Verify with `npm run check:articles`.

## Refresh Repository Snapshot

Run `node scripts/refresh-repos.mjs` (optional `GITHUB_TOKEN` env var to raise GitHub API limits). It updates `assets/portfolio/repos.json` and the embedded `<script id="repo-data">` inside `index.html`.

## Deployment

The `master` branch directly serves the checked-in static build on GitHub Pages (`.nojekyll` preserved, no `CNAME`).
