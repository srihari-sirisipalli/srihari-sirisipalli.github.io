# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` runs the Vite dev server (root is `client/`, alias `@` resolves to `client/src`).
- `npm run build` runs `tsc` (typecheck, `noEmit`, `strict`) then `vite build` to `dist/`.
- `npm run preview` serves the production build locally.

There is no test runner and no lint script configured. Type errors fail `build`.

## Deployment

`.github/workflows/deploy.yml` deploys to GitHub Pages on every push to `main`: `npm ci && npm run build`, then uploads `dist/` as the Pages artifact. `client/public/.nojekyll` and `client/public/404.html` ship with the build.

## Resume artifacts

Source of truth is `resume/resume.json` — [JSON Resume](https://jsonresume.org) schema v1.0.0. Rendered with [`resumed`](https://github.com/rbardini/resumed) + `jsonresume-theme-onepage-plus` (installed on demand, not saved to package.json). Regenerate per `resume/README.md`. Deployed PDF at `client/public/Sri_Hari_Sirisipalli_Resume.pdf`; `resume/Sri_Hari_Sirisipalli_Resume.pdf` and `resume/Sri_Hari_Sirisipalli_Resume.md` are secondary artifacts kept for direct-download convenience. Publications list also lives in `client/src/data/publications.ts` for the site's `/research` page.

## Architecture

Multi-page React SPA on top of GitHub Pages. Pure frontend, no backend. Stack: React 18 + TypeScript + Vite + Tailwind + framer-motion + lucide-react + react-hook-form + **wouter** (router) + **@mdx-js/rollup** + **@mdx-js/react** (case studies & blog posts as MDX) + **recharts** (case-study charts, lazy-loaded).

### Routing

`client/src/App.tsx` is a wouter `<Switch>` shell. All non-home pages are `React.lazy`-imported so they ship in their own chunks:

| Path | Page | Notes |
|---|---|---|
| `/` | `pages/HomePage.tsx` | Composed of `Hero` + `WhatIDo` + `TechMarquee` + `FeaturedWork` + `About` + `Contact`. Eager. Scrolls to `location.hash` on mount (offset by 72px nav). |
| `/work` | `pages/WorkPage.tsx` | Full project index. Lazy. |
| `/work/:id` | `pages/WorkDetailPage.tsx` | Case-study renderer. Lazy. Pulls in Recharts. |
| `/case/:id` | `Redirect` → `/work/:id` | Backward-compat for the old URL scheme. |
| `/research` | `pages/ResearchPage.tsx` | Research index. Lazy. |
| `/experience` | `pages/ExperiencePage.tsx` | Career timeline + tabbed experience. Lazy. |
| `/blog` | `pages/BlogPage.tsx` | Writing index. Lazy. |
| `/blog/:slug` | `pages/BlogDetailPage.tsx` | Blog post renderer. Lazy. |
| anything else | inline `NoMatch` | 404 in `App.tsx`. |

There is **no** `/about` or `/contact` route. About and Contact are sections of the home page, reached by anchor (`/#about`, `/#contact`).

GitHub Pages SPA fallback: `client/public/404.html` encodes the requested path as `?/...` and redirects to `/`; a small inline script at the top of `client/index.html`'s `<body>` decodes it back into the real URL via `history.replaceState` before React mounts. Together they let direct loads of any deep URL resolve correctly.

### Navigation

`components/layout/Navigation.tsx` is a fixed header:

- Top-level links: `/work` (Work), `/research` (Research), `/experience` (Experience), `/blog` (Writing). Logo links to `/`.
- A "Book a call" CTA (calendly link from `data/personal.ts`) sits on the far right on desktop, inline on mobile.
- Active route (via wouter `useLocation` + an `isActive` helper) renders `text-accent` with a 2px cyan underline animated through framer-motion `layoutId="nav-active"`.
- Header adds a subtle shadow after scrolling 12px. Mobile menu is a simple open/close hamburger.

`components/layout/Footer.tsx` is a 3-column block (Contact / Elsewhere / Colophon).

### Content is data, not JSX (with two exceptions)

Most content lives in `client/src/data/*.ts`: `personal`, `experience`, `projects`, `skills`, `education`, `publications`, `blog`, `caseStudies`. Section components import these. **To change copy, edit the data file, not the component.**

`PortfolioProject` in `data/projects.ts` carries an optional `metrics?: PortfolioMetric[]` used to surface hero numbers on cards and case studies.

**Exception 1, case studies.** Each `client/src/case-studies/<project-id>.mdx` is content authored as MDX, not data. The slug must match a `PortfolioProject.id`. `data/caseStudies.ts` discovers them via `import.meta.glob` at build time and exposes a `caseStudySlugs` Set. If a case study exists for a project, its card auto-links to `/work/<id>`. Custom MDX components (`Diagram`, `MetricRow`, `ResultsChart`, `Callout` under `components/case-study/`) are injected via `MDXProvider` in `WorkDetailPage`, so authors use them inline in MDX without importing.

**Exception 2, blog posts.** `client/src/blog/*.mdx` are discovered the same way and rendered by `BlogDetailPage.tsx` at `/blog/:slug`. `data/blog.ts` handles slug discovery and metadata.

### Home-page sections

Rendered in order in `HomePage.tsx`:

`Hero` → `NowStrip` → `WhatIDo` → `TechMarquee` → `FeaturedWork` → `LatestWriting` → `About` (`#about`) → `Contact` (`#contact`).

- `Hero`: cyan glow layers, grid mask, rotating radar SVG, corner-bracketed photo (`/sri.jpg`, `/sri-placeholder.svg` fallback), stats strip under the CTAs.
- `NowStrip` reads `personal.ts`; `LatestWriting` reads `data/blog.ts`.
- `Contact` has **no form**: Calendly, `mailto:`, social links and resume link, all from `personal.ts`. There is no backend; any form would need a third-party endpoint.

### Styling

Dark-only "bold / tech" theme: near-black canvas + electric-cyan accent. The palette is dark by design, not via a `darkMode` toggle (none configured). Custom Tailwind tokens in `tailwind.config.ts`:

- `bg` (`#0A0A0F`) with `bg-elev` and `bg-sunk` variants.
- `ink` (`#F0F0F5`) with `ink-soft` and `ink-faint` (`#7A7A88`, chosen for WCAG AA at small sizes; don't darken it).
- `rule` (`#1E1F28`) with `rule-soft`. Use for borders and dividers.
- `accent` (`#00E5FF` cyan) with `accent-ink` (dark text on cyan) and `accent-soft` (translucent).
- `signal-ok` (`#00FF9C`) and `signal-warn` (`#FFB800`).
- `shadow-lit` (cyan ring + glow) for hovered cards.

Prefer these tokens over raw hex. Recharts in `ResultsChart` uses a cyan/lime/gold series palette on a dark grid.

Typography: `font-display` = **Space Grotesk** (headings, logo), `font-sans` = **Inter** (body), `font-mono` = **JetBrains Mono** (nav, eyebrows, stats, metadata). All load from Google Fonts in `client/index.html`. Display sizes `display-xl`/`display-lg`/`display-md` are fluid `clamp()`s with tight tracking.

Global classes in `client/src/index.css`: `.link-underline`, `.hairline` / `.hairline-b`, `.mono-eyebrow` (mono section labels), `.card-lit` (card with cyan hover glow), `.corners` (corner-bracket decoration), `.animate-scanline`, `.ring-pulse`, and `.case-study-prose` (~68ch MDX typography).

Case-study MDX convention: each file opens with a `MetricRow` or `Callout` above the fold; "what broke" sections go in `<Callout kind="warning">`, key decisions in `<Callout kind="insight">`.

A `prefers-reduced-motion` rule disables animations globally. Keep that working when adding new animated elements.

### Em-dash discipline

Zero em-dash (`—`, U+2014) characters anywhere in user-facing copy, comments, MDX, or strings — they read as AI-generated. Use `:`, `,`, `;`, periods, parentheses, or rephrase. En-dashes (`–`, U+2013) are fine for date ranges (`Mar 2024 – Present`) and number ranges (`5–7×`). Run `Grep` for `—` across `client/` after any text edit; it should return zero matches.

### shadcn/ui

`components.json` exists (style `new-york`, aliases set), but **no shadcn components or Radix packages are installed**. `client/src/components/ui/` holds only small bespoke components (`Badge.tsx`, `PortfolioCard.tsx`). Adding a real shadcn component requires installing the underlying Radix package; do not assume it is present.

### Build layout note

`vite.config.ts` sets `root: client/` and `outDir: <repo>/dist`. TypeScript is configured with `allowImportingTsExtensions` and `noEmit: true`, so `tsc` only typechecks and Vite emits. The MDX plugin (`@mdx-js/rollup`) runs with `enforce: "pre"` so it transforms `.mdx` to JSX before the React plugin sees it. `client/src/mdx.d.ts` declares the MDX module type and references `vite/client` types so `import.meta.glob` typechecks.

Heavy deps (charts, MDX, route-only utilities) should stay behind a lazy import. The home-page bundle is the one to watch — anything eager gets loaded before first paint.
