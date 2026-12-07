# CLAUDE.md

Personal portfolio site of Sri Hari Sirisipalli, served at https://srihari-sirisipalli.github.io. Static React 18 + TypeScript + Vite + Tailwind SPA on GitHub Pages; no backend. The repo also holds the resume source and its PDF.

## Folder map

| Path | Contents |
|---|---|
| `client/index.html` | HTML entry, Google Fonts, SPA redirect decoder |
| `client/src/pages/` | Route pages (home, work, work detail, research, experience, blog) |
| `client/src/components/` | Layout, home sections, case-study MDX components, small UI pieces |
| `client/src/data/` | Site copy as typed data (edit copy here, not in components) |
| `client/src/case-studies/` | One MDX case study per project id |
| `client/src/blog/` | Blog posts in MDX |
| `client/public/` | Static assets: images, resume PDF, sitemap, robots, 404 redirect |
| `resume/` | `resume.json` source, Markdown and PDF copies |
| `.github/workflows/deploy.yml` | Build and deploy to GitHub Pages on push to `main` |
| `.claude/scripts/resume/` | Resume PDF renderer (maintainer tooling) |

## Build and run

- `npm run dev`: Vite dev server (root `client/`, alias `@` = `client/src`).
- `npm run build`: `tsc` typecheck (strict, `noEmit`), then `vite build` to `dist/`. Type errors fail the build.
- `npm run preview`: serve the production build.
- No test runner and no lint script.
- Deploy: every push to `main` runs `npm ci && npm run build` and publishes `dist/` to Pages.
- Resume PDF: `node .claude/scripts/resume/flowcv-render.mjs resume/resume.json client/public/Sri_Hari_Sirisipalli_Resume.pdf` (needs `npm install --no-save puppeteer`; full steps in `.claude/rules/resume.md`).

## Rules

- `.claude/rules/architecture.md`: routing, navigation, content-as-data, MDX case studies and blog, home sections, build layout.
- `.claude/rules/styling.md`: dark theme tokens, typography, global classes, em-dash discipline, shadcn status.
- `.claude/rules/resume.md`: resume source of truth and PDF build steps.
- `.claude/rules/project-files.md`: what project files and commits may not mention.
