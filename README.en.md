<div align="center">

# Editorial Archive

A personal portfolio website built with editorial typography and a zero-build native frontend architecture

[简体中文](README.md) · **English** · [Live Site maozo.work](https://maozo.work) · [Visual & Interactive Mechanics](#visual--interactive-mechanics) · [Design & Engineering Trade-offs](#design--engineering-trade-offs) · [Local Preview](#local-preview--source-map)

![Deploy](https://img.shields.io/badge/Deploy-Cloudflare%20Pages-F38020?style=flat-square&logo=cloudflarepages&logoColor=white)
![Stack](https://img.shields.io/badge/Stack-Zero--Build%20HTML%20%2F%20CSS%20%2F%20ESM-181E2A?style=flat-square)
![Media](https://img.shields.io/badge/Media%20%26%20Fonts-Cloudflare%20R2-2563EB?style=flat-square)
![License](https://img.shields.io/badge/License-All%20Rights%20Reserved-64748B?style=flat-square)

<br>

<img src="docs/assets/readme-hero.png" width="84%" alt="Editorial Archive desktop hero layout and navigation header" />

</div>

---

## Visual & Interactive Mechanics

Designed around a **restrained editorial grid, CJK–Latin baseline alignment, and tactile micro-interactions**, sharing one semantic stylesheet and unified detail overlay across desktop and mobile:

- **Grid & Bilingual Typography**: Chinese serif (`Noto Serif SC`) and Latin sans (`Martel Sans`) share a unified left alignment axis, using CSS font-metric overrides (`ascent-override` / `descent-override`) to eliminate mixed-script baseline drift. Hairline dividers structure the page, with cobalt blue marking active sections, hover states, and focus accents.
- **Card Grids & Collection Details**: Featured works use a two-column desktop / single-column mobile grid; the archive section shifts to three columns on desktop and two square columns on mobile, with stacked cool-gray deck cards for collections. All entries share a single full-screen detail dialog featuring a sticky frosted index bar, flow sections, and full-bleed horizontal rails with 1:1 pointer drag and inertial glide.
- **Translucent Frosted Glass**: The site header, dismissible entry notice, detail toolbar, and sticky collection index share dual-expanded sampling glassmorphism with subtle outer-edge highlights and softened seams when stacked.
- **Axis Echo Interactive Type Study**: At the bottom of the page, letterform slices, guide lines, and live tabular coordinates (`X +00 · Y +00`) respond to pointer displacement and settle smoothly back to center.

<div align="center">
  <img src="docs/assets/readme-axis-echo.png" width="84%" alt="Axis Echo interactive sliced letterforms and live coordinate readout" />
</div>

## Design & Engineering Trade-offs

- **Zero-Build Native Stack & Low-Power Render Budget**: Written directly in vanilla HTML, CSS, and ES Modules with no bundler or runtime framework dependencies. Background textures, `Axis Echo`, and looping detail videos are gated by `IntersectionObserver` visibility checks and dialog-open isolation, automatically pausing off-screen or background animation to keep idle GPU usage minimal.
- **Accessible Focus Loop & Motion Degradation**: Distinguishes pointer clicks from full keyboard navigation—pointer open/close never leaves stale focus outlines or expanded hover states, while keyboard open + `Esc` restores focus cleanly to the triggering card. All transitions and typographic motion respect `prefers-reduced-motion: reduce`.
- **Source-Only Repository with Decoupled Media & Profile Injection**: High-resolution media, looping videos, and full `unicode-range` CJK font shards are hosted separately on Cloudflare R2, keeping the repository pure source plus lightweight showcase assets. Personal identifiers (name, email, and external links) are injected via an ignored local JSON file or Cloudflare Pages environment secrets rather than committed to source.

## Local Preview & Source Map

Requires Node.js with zero npm dependencies to install. From the repository root:

```sh
npm run dev
```

Open [http://localhost:4173](http://localhost:4173) to preview locally, and run `npm run check` to verify script syntax. See [Design Notes](docs/design-notes.md) and [Design & Implementation Decisions](docs/decisions.md) for detailed visual and architectural documentation.

| File | Responsibility |
| --- | --- |
| [site/index.html](site/index.html) | Semantic page structure, section anchors, and detail dialog shell |
| [site/styles.css](site/styles.css) | Color / spacing / motion tokens, responsive grid, and glassmorphism styles |
| [site/app.js](site/app.js) | Navigation scrollspy, detail dialog state, focus restoration, collection index, and drag-inertia rails |
| [site/projects.js](site/projects.js) | Project data schema and detail media layouts |
| [site/form-texture.js](site/form-texture.js) | Ambient background texture layer and viewport sleep scheduling |
| [site/type-study.js](site/type-study.js) | Axis Echo interactive typography and live coordinate readout |
| [scripts/profile.mjs](scripts/profile.mjs) | Shared profile placeholder injection for local preview and edge functions |

## Profile Injection, Deployment & License

- **Profile Placeholders**: Create an ignored `.env.portfolio.json` in the repository root with `name`, `englishName`, `email`, and optional `resumeUrl` for local preview. Production injects the same JSON structure via the Cloudflare Pages Secret `PORTFOLIO_PROFILE` in [functions/index.js](functions/index.js).
- **Deployment**: Published via Cloudflare Pages from `main` (build command `exit 0`, output directory `site/` in [wrangler.toml](wrangler.toml)). Maintenance conventions live in [AGENTS.md](AGENTS.md).
- **Copyright**: All portfolio works and imagery remain the property of their respective owners. This repository does not grant a general open-source license (**All Rights Reserved**) and is provided for portfolio presentation and engineering reference only; self-hosted font licenses are included alongside the font files.
