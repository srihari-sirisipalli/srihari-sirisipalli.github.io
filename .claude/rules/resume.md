# Resume source and PDF

- Source of truth: `resume/resume.json` ([JSON Resume](https://jsonresume.org) schema v1.0.0). Edit it, never the PDFs or the Markdown copy by hand.
- The PDF is built by `.claude/scripts/resume/flowcv-render.mjs` (FlowCV-style layout, puppeteer). Puppeteer is not in `package.json`; install it on demand with `npm install --no-save puppeteer`.
- Build the deployed copy, then copy it to the secondary location and delete the intermediate `.html` written beside the PDF:

```bash
node .claude/scripts/resume/flowcv-render.mjs resume/resume.json client/public/Sri_Hari_Sirisipalli_Resume.pdf
cp client/public/Sri_Hari_Sirisipalli_Resume.pdf resume/Sri_Hari_Sirisipalli_Resume.pdf
rm client/public/Sri_Hari_Sirisipalli_Resume.html
```

- Deployed PDF: `client/public/Sri_Hari_Sirisipalli_Resume.pdf`, served at `/Sri_Hari_Sirisipalli_Resume.pdf`. `resume/Sri_Hari_Sirisipalli_Resume.pdf` and `resume/Sri_Hari_Sirisipalli_Resume.md` are secondary copies for direct download; keep the Markdown in step with `resume.json`.
- The publications list is duplicated in `client/src/data/publications.ts` for the `/research` page. Update both.
- Older history used `resumed` with JSON Resume themes (`jsonresume-theme-onepage-plus`); the current renderer replaced them.
