# Sri Hari Sirisipalli: Portfolio Site

Source of the personal portfolio site published at https://srihari-sirisipalli.github.io. The site presents engineering and machine learning project work as case studies, together with research publications, a career timeline, blog posts and a downloadable resume. It is a static React single-page application built with Vite and served by GitHub Pages; it has no backend.

[![Live Site](https://img.shields.io/badge/site-srihari--sirisipalli.github.io-00E5FF?style=flat-square)](https://srihari-sirisipalli.github.io)
[![Resume](https://img.shields.io/badge/Resume-PDF-a78bfa?style=flat-square)](https://srihari-sirisipalli.github.io/Sri_Hari_Sirisipalli_Resume.pdf)

## Project details

| Item | Value |
|---|---|
| Live site | https://srihari-sirisipalli.github.io |
| Stack | React 18, TypeScript, Vite 5, Tailwind CSS 3, framer-motion, wouter (routing), MDX (case studies and blog), Recharts (case-study charts) |
| Hosting | GitHub Pages, deployed on every push to `main` |
| Content | 21 project entries, 21 MDX case studies, blog posts, publications, experience timeline |
| Resume | JSON Resume source (schema v1.0.0) with PDF and Markdown copies |

## Site pages

| Route | Page |
|---|---|
| `/` | Home: hero, current focus, capabilities, featured work, latest writing, about (`/#about`) and contact (`/#contact`) |
| `/work` | Project index with filters |
| `/work/:id` | Case study for one project |
| `/research` | Publications and research work |
| `/experience` | Career timeline and role details |
| `/blog` and `/blog/:slug` | Writing index and individual posts |

Direct loads of deep links work through the GitHub Pages 404 redirect in `client/public/404.html`, which the entry page decodes back into the requested route.

## Contents

| Folder | Contents |
|---|---|
| `client/index.html` | HTML entry point and font links |
| `client/src/pages/` | One component per route |
| `client/src/components/` | Layout (navigation, footer), home-page sections, case-study components, small UI pieces |
| `client/src/data/` | Site copy as typed data: profile, experience, projects, skills, education, publications, blog metadata |
| `client/src/case-studies/` | Case studies in MDX, one file per project id |
| `client/src/blog/` | Blog posts in MDX |
| `client/public/` | Static assets copied as-is: images, resume PDF, sitemap, robots.txt, SPA 404 redirect |
| `resume/` | Resume source (`resume.json`) with PDF and Markdown copies |
| `.github/workflows/` | GitHub Pages build and deploy workflow |

Site copy lives in `client/src/data/*.ts` and the MDX files, not in the components.

## Run locally

Requires Node.js 18 or later.

```bash
npm install
npm run dev       # development server
npm run build     # TypeScript type check, then production build to dist/
npm run preview   # serve the production build
```

There is no test suite; type errors fail the build.

## Add a case study

Create `client/src/case-studies/<project-id>.mdx`, where `<project-id>` matches an `id` in `client/src/data/projects.ts`. The build discovers the file automatically and the matching project card links to `/work/<project-id>`. The components `MetricRow`, `Callout`, `Diagram` and `ResultsChart` are available inside MDX without imports.

## Deployment and what stays out of git

`.github/workflows/deploy.yml` runs `npm ci` and `npm run build` on every push to `main` and publishes `dist/` to GitHub Pages. Build output (`dist/`), `node_modules/` and local editor or tool state are git-ignored.

## Contact

- Email: sriharisirisipalli0@gmail.com
- LinkedIn: [linkedin.com/in/sri-hari-sirisipalli-8297a01b1](https://www.linkedin.com/in/sri-hari-sirisipalli-8297a01b1/)
- GitHub: [github.com/srihari-sirisipalli](https://github.com/srihari-sirisipalli)

Copyright Sri Hari Sirisipalli.
