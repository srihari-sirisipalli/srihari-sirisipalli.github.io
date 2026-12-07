# Site architecture

Multi-page React SPA on top of GitHub Pages. Pure frontend, no backend. Stack: React 18 + TypeScript + Vite + Tailwind + framer-motion + lucide-react + react-hook-form + **wouter** (router) + **@mdx-js/rollup** + **@mdx-js/react** (case studies & blog posts as MDX) + **recharts** (case-study charts, lazy-loaded).

## Routing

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

## Navigation

`components/layout/Navigation.tsx` is a fixed header:

- Top-level links: `/work` (Work), `/research` (Research), `/experience` (Experience), `/blog` (Writing). Logo links to `/`.
- A "Book a call" CTA (calendly link from `data/personal.ts`) sits on the far right on desktop, inline on mobile.
- Active route (via wouter `useLocation` + an `isActive` helper) renders `text-accent` with a 2px cyan underline animated through framer-motion `layoutId="nav-active"`.
- Header adds a subtle shadow after scrolling 12px. Mobile menu is a simple open/close hamburger.

`components/layout/Footer.tsx` is a 3-column block (Contact / Elsewhere / Colophon).

## Content is data, not JSX (with two exceptions)

Most content lives in `client/src/data/*.ts`: `personal`, `experience`, `projects`, `skills`, `education`, `publications`, `blog`, `caseStudies`. Section components import these. **To change copy, edit the data file, not the component.**

`PortfolioProject` in `data/projects.ts` carries an optional `metrics?: PortfolioMetric[]` used to surface hero numbers on cards and case studies.

**Exception 1, case studies.** Each `client/src/case-studies/<project-id>.mdx` is content authored as MDX, not data. The slug must match a `PortfolioProject.id`. `data/caseStudies.ts` discovers them via `import.meta.glob` at build time and exposes a `caseStudySlugs` Set. If a case study exists for a project, its card auto-links to `/work/<id>`. Custom MDX components (`Diagram`, `MetricRow`, `ResultsChart`, `Callout` under `components/case-study/`) are injected via `MDXProvider` in `WorkDetailPage`, so authors use them inline in MDX without importing.

**Exception 2, blog posts.** `client/src/blog/*.mdx` are discovered the same way and rendered by `BlogDetailPage.tsx` at `/blog/:slug`. `data/blog.ts` handles slug discovery and metadata.

## Home-page sections

Rendered in order in `HomePage.tsx`:

`Hero` → `NowStrip` → `WhatIDo` → `TechMarquee` → `FeaturedWork` → `LatestWriting` → `About` (`#about`) → `Contact` (`#contact`).

- `Hero`: cyan glow layers, grid mask, rotating radar SVG, corner-bracketed photo (`/sri.jpg`, `/sri-placeholder.svg` fallback), stats strip under the CTAs.
- `NowStrip` reads `personal.ts`; `LatestWriting` reads `data/blog.ts`.
- `Contact` has **no form**: Calendly, `mailto:`, social links and resume link, all from `personal.ts`. There is no backend; any form would need a third-party endpoint.


## Build layout note

`vite.config.ts` sets `root: client/` and `outDir: <repo>/dist`. TypeScript is configured with `allowImportingTsExtensions` and `noEmit: true`, so `tsc` only typechecks and Vite emits. The MDX plugin (`@mdx-js/rollup`) runs with `enforce: "pre"` so it transforms `.mdx` to JSX before the React plugin sees it. `client/src/mdx.d.ts` declares the MDX module type and references `vite/client` types so `import.meta.glob` typechecks.

Heavy deps (charts, MDX, route-only utilities) should stay behind a lazy import. The home-page bundle is the one to watch — anything eager gets loaded before first paint.
