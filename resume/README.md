# Resume source

`resume.json` is the source of truth. It follows the [JSON Resume](https://jsonresume.org) open-source schema (v1.0.0) — the standard for open-source resumes.

Rendered with [resumed](https://github.com/rbardini/resumed) and [jsonresume-theme-standard-resume](https://www.npmjs.com/package/jsonresume-theme-standard-resume) into a print-ready PDF.

## Regenerate the PDF

```bash
npm install --no-save resumed puppeteer jsonresume-theme-standard-resume
npx resumed export resume/resume.json --theme jsonresume-theme-standard-resume --output resume/out.pdf
cp resume/out.pdf client/public/Sri_Hari_Sirisipalli_Resume.pdf
cp resume/out.pdf Sri_Hari_Sirisipalli_Resume.pdf
```

The deployed PDF at `client/public/Sri_Hari_Sirisipalli_Resume.pdf` is served by GitHub Pages at `/Sri_Hari_Sirisipalli_Resume.pdf`.

## Swap themes

Any [JSON Resume theme](https://jsonresume.org/themes) works. Install a different one and change the `--theme` flag:

- `jsonresume-theme-even` — one-column modern with sidebar labels
- `jsonresume-theme-elegant` — traditional single-column
- `jsonresume-theme-macchiato` — colored sidebar, modern
- `jsonresume-theme-onepage-plus` — compact one-page
- `jsonresume-theme-standard-resume` — clean minimalist (current)
