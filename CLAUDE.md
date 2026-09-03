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

Source of truth is `resume/resume.json` — [JSON Resume](https://jsonresume.org) schema v1.0.0. Rendered with [`resumed`](https://github.com/rbardini/resumed) + `jsonresume-theme-standard-resume` (installed on demand, not saved to package.json). Regenerate per `resume/README.md`. Deployed PDF at `client/public/Sri_Hari_Sirisipalli_Resume.pdf`; `Sri_Hari_Sirisipalli_Resume.pdf` at repo root and `Sri_Hari_Sirisipalli_Resume.md` are secondary artifacts kept for direct-download convenience. Publications list also lives in `client/src/data/publications.ts` for the site's `/research` page.

## Ignore these stale files at the repo root

`replit.md` describes an Express/Drizzle/Postgres/TanStack-Query stack that does not exist. `generate_pitch_deck.py`, `attached_assets/`, and `references/` are unrelated to the site build. The site's source lives only under `client/`.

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
- No active-route indicator or `layoutId` animation; active state is not styled distinctly. Links use plain hover-to-`accent` color.
- Header adds a subtle shadow after scrolling 12px. Mobile menu is a simple open/close hamburger.

`components/layout/Footer.tsx` mirrors the top row.

### Content is data, not JSX (with two exceptions)

Most content lives in `client/src/data/*.ts`: `personal`, `experience`, `projects`, `skills`, `education`, `blog`, `caseStudies`. Section components import these. **To change copy, edit the data file, not the component.**

`PortfolioProject` in `data/projects.ts` carries an optional `metrics?: PortfolioMetric[]` used to surface hero numbers on cards and case studies.

**Exception 1, case studies.** Each `client/src/case-studies/<project-id>.mdx` is content authored as MDX, not data. The slug must match a `PortfolioProject.id`. `data/caseStudies.ts` discovers them via `import.meta.glob` at build time and exposes a `caseStudySlugs` Set. If a case study exists for a project, its card auto-links to `/work/<id>`. Custom MDX components (`Diagram`, `MetricRow`, `ResultsChart`, `Callout` under `components/case-study/`) are injected via `MDXProvider` in `WorkDetailPage`, so authors use them inline in MDX without importing.

**Exception 2, blog posts.** `client/src/blog/*.mdx` are discovered the same way and rendered by `BlogDetailPage.tsx` at `/blog/:slug`. `data/blog.ts` handles slug discovery and metadata.

### Home-page sections

Rendered in order in `HomePage.tsx`:

1. `Hero` — name, tagline, "I *lead*, *engineer*, and *build*." heading with italic accent verbs, "Book a call" + "See the work" CTAs, photo of Sri (`/sri.jpg` with `/sri-placeholder.svg` fallback).
2. `WhatIDo` — capability summary.
3. `TechMarquee` — scrolling technology strip.
4. `FeaturedWork` — highlighted subset of `projects.ts` entries.
5. `About` — condensed bio (also the target of the `#about` anchor).
6. `Contact` — form + Calendly + socials (also the `#contact` anchor). No backend: form must post to a third-party endpoint or be a `mailto:` fallback; check its current implementation before wiring anything new.

### Styling

Ivory + midnight-navy + rust editorial palette. Light mode only (no `darkMode: "class"` configured). Custom Tailwind tokens in `tailwind.config.ts`:

- `bg` (`#F5EFE4` ivory) with `bg-elev` and `bg-sunk` variants.
- `ink` (`#0B1930` deep navy) with `ink-soft` and `ink-faint` text tones.
- `rule` (`#E2D9C4` hairline) with `rule-soft` variant. Use for borders and dividers.
- `accent` (`#B04A2A` rust) with `accent-ink` and `accent-soft` variants.

Prefer these tokens over raw hex.

Typography: `font-display` maps to **Fraunces** (editorial serif, used for h1/h2/h3 and the logo). `font-sans` maps to **Inter**. Both load from Google Fonts in `client/index.html`. There is no `font-mono` alias; use `ui-monospace, SFMono-Regular, Menlo, monospace` inline for code (matches `.case-study-prose code`). Display sizes `display-xl`/`display-lg`/`display-md` are fluid `clamp()`s with tight tracking.

Global styles in `client/src/index.css` define `.link-underline` (animated underline for inline links), `.hairline` / `.hairline-b` (rule-colored borders), and `.case-study-prose` (Fraunces headings + Inter body, ~68ch, accent-colored bullet markers, code and blockquote treatments) for MDX content.

A `prefers-reduced-motion` rule disables animations globally. Keep that working when adding new animated elements.

### Em-dash discipline

Zero em-dash (`—`, U+2014) characters anywhere in user-facing copy, comments, MDX, or strings — they read as AI-generated. Use `:`, `,`, `;`, periods, parentheses, or rephrase. En-dashes (`–`, U+2013) are fine for date ranges (`Mar 2024 – Present`) and number ranges (`5–7×`). Run `Grep` for `—` across `client/` after any text edit; it should return zero matches.

### shadcn/ui

`components.json` exists (style `new-york`, aliases set), but **no shadcn components or Radix packages are installed**. `client/src/components/ui/` holds only small bespoke components (`Badge.tsx`, `PortfolioCard.tsx`). Adding a real shadcn component requires installing the underlying Radix package; do not assume it is present.

### Build layout note

`vite.config.ts` sets `root: client/` and `outDir: <repo>/dist`. TypeScript is configured with `allowImportingTsExtensions` and `noEmit: true`, so `tsc` only typechecks and Vite emits. The MDX plugin (`@mdx-js/rollup`) runs with `enforce: "pre"` so it transforms `.mdx` to JSX before the React plugin sees it. `client/src/mdx.d.ts` declares the MDX module type and references `vite/client` types so `import.meta.glob` typechecks.

Heavy deps (charts, MDX, route-only utilities) should stay behind a lazy import. The home-page bundle is the one to watch — anything eager gets loaded before first paint.
