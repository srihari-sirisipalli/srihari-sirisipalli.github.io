// Builds: the resume PDF (FlowCV-style layout) from the JSON Resume source.
// Inputs: resume/resume.json (JSON Resume schema v1.0.0).
// Output: the PDF path given as the second argument (deployed copy is
//   client/public/Sri_Hari_Sirisipalli_Resume.pdf, secondary copy is
//   resume/Sri_Hari_Sirisipalli_Resume.pdf). An intermediate .html is written
//   beside the PDF; delete it afterwards.
// Needs: puppeteer, installed on demand: npm install --no-save puppeteer
// Run (from the repo root):
//   node .claude/scripts/resume/flowcv-render.mjs resume/resume.json client/public/Sri_Hari_Sirisipalli_Resume.pdf
//
// FlowCV-exact renderer for JSON Resume.
// Visually matches the flowcv.com PDF output:
//   - Centered header (name / title / contact row with icons)
//   - Centered section headings with hairline above AND below
//   - Bold role title, italic company name, right-aligned MM/YYYY | Location
//   - Small • bullets with tight leading
//   - Per-role italic "Tech Stack:" tail
//   - Roboto / Open Sans body, 9.5pt

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer';

const [, , inJson, outPdf] = process.argv;
if (!inJson || !outPdf) {
  console.error('usage: node flowcv-render.mjs <resume.json> <out.pdf>');
  process.exit(2);
}

const cv = JSON.parse(fs.readFileSync(path.resolve(inJson), 'utf8'));

// ---------- helpers ----------
const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const fmtDate = (iso) => {
  if (!iso) return '';
  if (iso === 'present' || iso === 'Present' || iso === 'current') return 'Present';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return esc(iso);
  return `${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
};

const dateRange = (start, end) => {
  const s = fmtDate(start);
  const e = end ? fmtDate(end) : 'Present';
  if (!end) return s;
  return s && e ? `${s} – ${e}` : s || e;
};

// Extract a "Tech Stack:" comma-list from a role's summary+highlights.
const TECH_BANK = [
  'Python', 'TypeScript', 'JavaScript', 'Dart', 'C++', 'MATLAB', 'SQL', 'Bash', 'Java', 'Go',
  'Flutter', 'React', 'React Native', 'Next.js', 'Vite', 'Tailwind CSS', 'PyQt5', 'PyQt6', 'HTMX', 'Streamlit', 'Three.js',
  'FastAPI', 'Django', 'Node.js', 'WebSockets', 'PostgreSQL', 'MySQL', 'Redis', 'SQLite',
  'AWS', 'AWS Lambda', 'EC2', 'S3', 'SQS', 'IAM', 'DigitalOcean', 'GCP', 'Google Cloud Platform',
  'Docker', 'Terraform', 'GitHub Actions', 'CI/CD', 'Nginx',
  'PyTorch', 'TensorFlow', 'Scikit-learn', 'XGBoost', 'LightGBM', 'Hugging Face', 'ONNX',
  'LangChain', 'LlamaIndex', 'RAG', 'FAISS', 'ChromaDB', 'Ollama', 'vLLM', 'Whisper',
  'OpenCV', 'YOLO', 'BoT-SORT', 'SimCLR', 'ResNet',
  'ANSYS Fluent', 'ANSYS APDL', 'ANSYS Mechanical', 'OpenFOAM', 'Bentley MOSES', 'OpenTURNS',
  'SolidWorks', 'AutoCAD', 'Autodesk Inventor', 'FreeCAD', 'Maxsurf', 'Rhino',
  'DOE', 'Latin Hypercube', 'SALib', 'Optuna', 'PyMoo', 'MBSE', 'V-model', 'FMEA', 'HOCBF', 'Covariance Intersection',
  'PySpark', 'Hadoop MapReduce', 'NumPy', 'SciPy', 'Pandas', 'Polars', 'Apache Airflow', 'MLflow', 'Weights and Biases',
  'Prometheus', 'Grafana', 'Polkadot',
  'CFRP', 'CFD', 'FEA', 'AUV', 'IMO IS Code', 'SOLAS', 'IACS', 'DNV-GL',
  'PHP 8', 'PHP',
];

const techStack = (role) => {
  const blob = [role.summary || '', ...(role.highlights || [])].join(' ');
  const hits = [];
  for (const k of TECH_BANK) {
    const re = new RegExp(`(?:^|[^A-Za-z0-9+#.])${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:[^A-Za-z0-9+#.]|$)`, 'i');
    if (re.test(blob) && !hits.includes(k)) hits.push(k);
  }
  return hits;
};

// SVG icons for contact line (map pin, envelope, LinkedIn, GitHub, globe, calendar)
const ICONS = {
  loc: `<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>`,
  li: `<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>`,
  gh: `<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.79-.25.79-.55 0-.27-.01-.99-.02-1.94-3.2.69-3.87-1.54-3.87-1.54-.53-1.33-1.29-1.68-1.29-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18.92-.26 1.9-.39 2.88-.39.98 0 1.96.13 2.88.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.26 5.69.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.66.79.55 4.56-1.52 7.85-5.83 7.85-10.91C23.5 5.65 18.35.5 12 .5z"/></svg>`,
  web: `<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm7.93 9h-3.03a15.35 15.35 0 0 0-1.13-5.36A8.03 8.03 0 0 1 19.93 11zM12 4c.83 0 2.34 1.94 2.9 6H9.1c.56-4.06 2.07-6 2.9-6zM4.07 11a8.03 8.03 0 0 1 4.16-5.36A15.35 15.35 0 0 0 7.1 11H4.07zm0 2H7.1c.15 1.95.55 3.75 1.13 5.36A8.03 8.03 0 0 1 4.07 13zM12 20c-.83 0-2.34-1.94-2.9-6h5.8c-.56 4.06-2.07 6-2.9 6zm3.77-.64c.58-1.61.98-3.41 1.13-5.36h3.03a8.03 8.03 0 0 1-4.16 5.36z"/></svg>`,
  cal: `<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><path d="M19 3h-1V1h-2v2H8V1H6v2H5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 17H5V9h14v11zm0-13H5V5h14v2z"/></svg>`,
};

// ---------- sections ----------
const b = cv.basics || {};
const loc = b.location || {};
const locStr = [loc.city, loc.region, loc.countryCode].filter(Boolean).join(', ');

const contactItems = [];
if (locStr) contactItems.push(`<span class="c-item">${ICONS.loc}<span>${esc(locStr)}</span></span>`);
if (b.email) contactItems.push(`<span class="c-item">${ICONS.mail}<a href="mailto:${esc(b.email)}">${esc(b.email)}</a></span>`);
for (const p of b.profiles || []) {
  let icon = ICONS.web;
  if (/linkedin/i.test(p.network)) icon = ICONS.li;
  else if (/github/i.test(p.network)) icon = ICONS.gh;
  else if (/calendly/i.test(p.network)) icon = ICONS.cal;
  const shown = p.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
  contactItems.push(`<span class="c-item">${icon}<a href="${esc(p.url)}">${esc(shown)}</a></span>`);
}
if (b.url) {
  const shown = b.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
  contactItems.push(`<span class="c-item">${ICONS.web}<a href="${esc(b.url)}">${esc(shown)}</a></span>`);
}

const workBlock = (cv.work || [])
  .map((w) => {
    const stack = techStack(w);
    const meta = [dateRange(w.startDate, w.endDate), w.location].filter(Boolean).join('  |  ');
    return `
    <article class="entry">
      <div class="entry-head">
        <div class="entry-title"><strong>${esc(w.position)}</strong>, <em>${esc(w.name)}</em></div>
        <div class="entry-meta">${esc(meta)}</div>
      </div>
      ${w.summary ? `<p class="entry-summary">${esc(w.summary)}</p>` : ''}
      ${(w.highlights || []).length ? `<ul>${w.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}
      ${stack.length ? `<p class="tech"><em><strong>Tech Stack:</strong> ${stack.map(esc).join(', ')}</em></p>` : ''}
    </article>`;
  })
  .join('');

const pubBlock = (cv.publications || [])
  .map((p) => `
  <article class="entry">
    <div class="entry-head">
      <div class="entry-title"><strong>${esc(p.name)}</strong></div>
      <div class="entry-meta">${esc(fmtDate(p.releaseDate))}</div>
    </div>
    <p class="entry-summary"><em>${esc(p.publisher || '')}</em>${p.url ? ` &nbsp;|&nbsp; <a href="${esc(p.url)}">${esc(p.url.replace(/^https?:\/\//, ''))}</a>` : ''}</p>
    ${p.summary ? `<p class="entry-summary">${esc(p.summary)}</p>` : ''}
  </article>`)
  .join('');

const projectBlock = (cv.projects || [])
  .map((pr) => `
  <article class="entry">
    <div class="entry-head">
      <div class="entry-title"><strong>${esc(pr.name)}</strong></div>
      ${pr.url ? `<div class="entry-meta"><a href="${esc(pr.url)}">${esc(pr.url.replace(/^https?:\/\//, ''))}</a></div>` : ''}
    </div>
    ${pr.description ? `<p class="entry-summary">${esc(pr.description)}</p>` : ''}
  </article>`)
  .join('');

const skillsBlock = (cv.skills || [])
  .map((s) => `<p class="skill-row"><strong>${esc(s.name)}:</strong> ${(s.keywords || []).map(esc).join(', ')}</p>`)
  .join('');

const eduBlock = (cv.education || [])
  .map((e) => {
    const meta = [dateRange(e.startDate, e.endDate), e.location].filter(Boolean).join('  |  ');
    const lines = [];
    if (e.score) lines.push(esc(e.score));
    if ((e.courses || []).length) lines.push(`Relevant coursework: ${e.courses.map(esc).join('; ')}`);
    return `
    <article class="entry">
      <div class="entry-head">
        <div class="entry-title"><strong>${esc(e.studyType)}${e.area ? ` in ${esc(e.area)}` : ''}</strong>, <em>${esc(e.institution)}</em></div>
        <div class="entry-meta">${esc(meta)}</div>
      </div>
      ${lines.length ? `<ul>${lines.map((l) => `<li>${l}</li>`).join('')}</ul>` : ''}
    </article>`;
  })
  .join('');

const volBlock = (cv.volunteer || [])
  .map((v) => `
  <article class="entry">
    <div class="entry-head">
      <div class="entry-title"><strong>${esc(v.position)}</strong>, <em>${esc(v.organization)}</em></div>
      <div class="entry-meta">${esc(dateRange(v.startDate, v.endDate))}</div>
    </div>
    ${v.summary ? `<p class="entry-summary">${esc(v.summary)}</p>` : ''}
  </article>`)
  .join('');

// ---------- HTML shell ----------
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${esc(b.name)} - Resume</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap" rel="stylesheet" />
<style>
  @page { size: Letter; margin: 0.5in 0.6in; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    background: #fff;
    color: #1a1a1a;
    font-family: 'Roboto', 'Segoe UI', Arial, sans-serif;
    font-size: 9.5pt;
    line-height: 1.32;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  a { color: #1a1a1a; text-decoration: none; }
  a:hover { text-decoration: underline; }

  /* Centered header */
  header { text-align: center; margin-bottom: 6pt; }
  h1.name {
    font-family: 'Roboto', sans-serif;
    font-size: 22pt;
    font-weight: 700;
    letter-spacing: -0.1pt;
    color: #111;
    line-height: 1.1;
    margin-bottom: 3pt;
  }
  .headline {
    font-size: 11pt;
    font-weight: 400;
    color: #333;
    margin-bottom: 6pt;
  }
  .contact {
    font-size: 8.75pt;
    color: #333;
    line-height: 1.7;
  }
  .c-item {
    display: inline-flex;
    align-items: center;
    gap: 3pt;
    margin: 0 6pt;
    color: #333;
    white-space: nowrap;
  }
  .c-item svg { flex-shrink: 0; color: #444; }

  /* Centered section heading between two hairlines */
  section { margin-top: 8pt; }
  h2.section {
    font-size: 11pt;
    font-weight: 700;
    text-align: center;
    color: #111;
    border-top: 0.75pt solid #b8b8b8;
    border-bottom: 0.75pt solid #b8b8b8;
    padding: 2.5pt 0;
    margin-bottom: 5pt;
    page-break-after: avoid;
  }

  /* Entries */
  .entry { margin-bottom: 5pt; page-break-inside: avoid; }
  .entry-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8pt;
    flex-wrap: wrap;
    margin-bottom: 1pt;
  }
  .entry-title {
    font-size: 10pt;
    color: #111;
  }
  .entry-title strong { font-weight: 700; }
  .entry-title em { font-style: italic; font-weight: 400; color: #333; }
  .entry-meta {
    font-size: 9pt;
    color: #444;
    white-space: nowrap;
  }
  .entry-summary {
    font-size: 9.5pt;
    margin: 1pt 0 2pt 0;
    color: #222;
  }

  ul {
    list-style: none;
    margin: 1pt 0 3pt 0;
    padding-left: 0;
  }
  ul li {
    position: relative;
    padding-left: 10pt;
    margin-bottom: 1.5pt;
    font-size: 9.5pt;
    color: #222;
  }
  ul li::before {
    content: '\\2022';
    position: absolute;
    left: 1pt;
    top: -1pt;
    color: #555;
    font-size: 10pt;
  }

  .tech {
    font-size: 8.75pt;
    color: #444;
    margin-top: 2.5pt;
  }
  .tech em { font-style: italic; }
  .tech strong { font-weight: 700; color: #222; }

  .skill-row {
    font-size: 9.5pt;
    margin-bottom: 2.5pt;
    color: #222;
  }
  .skill-row strong { color: #111; font-weight: 700; }

  /* small page-footer style (name centered at bottom) */
  .footer-name {
    text-align: center;
    font-size: 8pt;
    color: #888;
    margin-top: 6pt;
  }
</style>
</head>
<body>
  <header>
    <h1 class="name">${esc(b.name)}</h1>
    <div class="headline">${esc(b.label)}</div>
    <div class="contact">${contactItems.join('')}</div>
  </header>

  <section class="summary">
    <h2 class="section">Profile</h2>
    <p class="entry-summary">${esc(b.summary)}</p>
  </section>

  ${workBlock ? `<section><h2 class="section">Professional Experience</h2>${workBlock}</section>` : ''}

  ${pubBlock ? `<section><h2 class="section">Publications</h2>${pubBlock}</section>` : ''}

  ${projectBlock ? `<section><h2 class="section">Selected Projects</h2>${projectBlock}</section>` : ''}

  ${skillsBlock ? `<section><h2 class="section">Core Skills</h2>${skillsBlock}</section>` : ''}

  ${eduBlock ? `<section><h2 class="section">Education</h2>${eduBlock}</section>` : ''}

  ${volBlock ? `<section><h2 class="section">Leadership &amp; Community</h2>${volBlock}</section>` : ''}
</body>
</html>`;

const htmlPath = path.resolve(outPdf).replace(/\.pdf$/i, '.html');
fs.writeFileSync(htmlPath, html);

const browser = await puppeteer.launch({ headless: 'new' });
try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'networkidle0' });
  await page.emulateMediaType('print');
  await page.pdf({
    path: path.resolve(outPdf),
    format: 'Letter',
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: true,
    headerTemplate: '<div></div>',
    footerTemplate: `<div style="width:100%;text-align:center;font-family:'Roboto',Arial,sans-serif;font-size:8pt;color:#999;padding:0 0.6in;">${esc(b.name)} &nbsp;&nbsp; <span class="pageNumber"></span> / <span class="totalPages"></span></div>`,
  });
  console.log('Wrote', outPdf);
} finally {
  await browser.close();
}
