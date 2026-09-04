// FlowCV-style HTML renderer for JSON Resume.
// Matches the visual language of https://flowcv.com output:
// single column, Roboto/Inter sans, tight leading, MM/YYYY dates,
// hairline section rules, • bullets, per-role "Tech Stack:" tail.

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
  return s && e ? `${s} – ${e}` : s || e;
};

// Extract a "Tech Stack:" comma-list from a role's summary+highlights.
// Uses a keyword bank; matches word-boundary case-insensitive.
const TECH_BANK = [
  'Python', 'TypeScript', 'JavaScript', 'Dart', 'C++', 'MATLAB', 'SQL', 'Bash', 'Java', 'Go', 'C',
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

// ---------- sections ----------
const b = cv.basics || {};
const loc = b.location || {};
const contactLine = [
  esc([loc.city, loc.region, loc.countryCode].filter(Boolean).join(', ')),
  esc(b.email),
  ...(b.profiles || []).map((p) => `<a href="${esc(p.url)}">${esc(p.url.replace(/^https?:\/\//, ''))}</a>`),
  b.url ? `<a href="${esc(b.url)}">${esc(b.url.replace(/^https?:\/\//, ''))}</a>` : '',
]
  .filter(Boolean)
  .join(' &nbsp;•&nbsp; ');

const workBlock = (cv.work || [])
  .map((w) => {
    const stack = techStack(w);
    return `
    <article class="entry">
      <div class="entry-head">
        <div class="entry-title"><strong>${esc(w.position)}</strong>, ${esc(w.name)}</div>
        <div class="entry-meta">${esc(dateRange(w.startDate, w.endDate))}${w.location ? ` &nbsp;|&nbsp; ${esc(w.location)}` : ''}</div>
      </div>
      ${w.summary ? `<p class="entry-summary">${esc(w.summary)}</p>` : ''}
      ${
        (w.highlights || []).length
          ? `<ul>${w.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>`
          : ''
      }
      ${stack.length ? `<p class="tech"><strong>Tech Stack:</strong> ${stack.map(esc).join(', ')}</p>` : ''}
    </article>`;
  })
  .join('');

const pubBlock = (cv.publications || [])
  .map(
    (p) => `
  <article class="entry">
    <div class="entry-head">
      <div class="entry-title"><strong>${esc(p.name)}</strong></div>
      <div class="entry-meta">${esc(fmtDate(p.releaseDate))}</div>
    </div>
    <p class="entry-summary"><em>${esc(p.publisher || '')}</em>${p.url ? ` &nbsp;|&nbsp; <a href="${esc(p.url)}">${esc(p.url)}</a>` : ''}</p>
    ${p.summary ? `<p class="entry-summary">${esc(p.summary)}</p>` : ''}
  </article>`
  )
  .join('');

const projectBlock = (cv.projects || [])
  .map(
    (pr) => `
  <article class="entry">
    <div class="entry-head">
      <div class="entry-title"><strong>${esc(pr.name)}</strong></div>
      ${pr.url ? `<div class="entry-meta"><a href="${esc(pr.url)}">${esc(pr.url.replace(/^https?:\/\//, ''))}</a></div>` : ''}
    </div>
    ${pr.description ? `<p class="entry-summary">${esc(pr.description)}</p>` : ''}
    ${pr.highlights ? `<ul>${pr.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}
  </article>`
  )
  .join('');

const skillsBlock = (cv.skills || [])
  .map(
    (s) =>
      `<p class="skill-row"><strong>${esc(s.name)}:</strong> ${(s.keywords || []).map(esc).join(', ')}</p>`
  )
  .join('');

const eduBlock = (cv.education || [])
  .map(
    (e) => `
  <article class="entry">
    <div class="entry-head">
      <div class="entry-title"><strong>${esc(e.studyType)}${e.area ? ` in ${esc(e.area)}` : ''}</strong>, ${esc(e.institution)}</div>
      <div class="entry-meta">${esc(dateRange(e.startDate, e.endDate))}${e.location ? ` &nbsp;|&nbsp; ${esc(e.location)}` : ''}</div>
    </div>
    ${
      (e.score || (e.courses || []).length)
        ? `<ul>${e.score ? `<li>${esc(e.score)}</li>` : ''}${(e.courses || []).length ? `<li>Relevant coursework: ${e.courses.map(esc).join('; ')}</li>` : ''}</ul>`
        : ''
    }
  </article>`
  )
  .join('');

const volBlock = (cv.volunteer || [])
  .map(
    (v) => `
  <article class="entry">
    <div class="entry-head">
      <div class="entry-title"><strong>${esc(v.position)}</strong>, ${esc(v.organization)}</div>
      <div class="entry-meta">${esc(dateRange(v.startDate, v.endDate))}</div>
    </div>
    ${v.summary ? `<p class="entry-summary">${esc(v.summary)}</p>` : ''}
    ${v.highlights ? `<ul>${v.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}
  </article>`
  )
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
  @page { size: Letter; margin: 0.5in 0.55in; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    background: #fff;
    color: #1a1a1a;
    font-family: 'Roboto', 'Segoe UI', Arial, sans-serif;
    font-size: 9.75pt;
    line-height: 1.35;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  a { color: #245cae; text-decoration: none; }

  header { margin-bottom: 8pt; }
  h1.name {
    font-size: 21pt;
    font-weight: 700;
    letter-spacing: -0.2pt;
    color: #111;
    line-height: 1.15;
  }
  .headline {
    font-size: 10.5pt;
    font-weight: 500;
    color: #333;
    margin-top: 1pt;
    margin-bottom: 5pt;
  }
  .contact {
    font-size: 9pt;
    color: #333;
    line-height: 1.5;
  }
  .contact a { color: #245cae; }

  section { margin-top: 10pt; }
  h2.section {
    font-size: 10.5pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5pt;
    color: #111;
    border-bottom: 1pt solid #cfd2d6;
    padding-bottom: 2pt;
    margin-bottom: 5pt;
    page-break-after: avoid;
  }

  .summary p { margin-bottom: 4pt; }

  .entry { margin-bottom: 6pt; page-break-inside: avoid; }
  .entry-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8pt;
    flex-wrap: wrap;
    margin-bottom: 1.5pt;
  }
  .entry-title { font-size: 10pt; color: #111; }
  .entry-title strong { font-weight: 700; }
  .entry-meta { font-size: 9pt; color: #555; white-space: nowrap; }
  .entry-summary { font-size: 9.5pt; margin: 1pt 0 2pt 0; color: #222; }

  ul {
    list-style: none;
    margin: 1pt 0 3pt 0;
    padding-left: 0;
  }
  ul li {
    position: relative;
    padding-left: 11pt;
    margin-bottom: 1.5pt;
    font-size: 9.5pt;
  }
  ul li::before {
    content: '\\2022';
    position: absolute;
    left: 2pt;
    top: -1pt;
    color: #555;
  }

  .tech {
    font-size: 8.75pt;
    color: #444;
    margin-top: 3pt;
    padding-top: 2pt;
    border-top: 0.5pt dashed #d5d8dc;
  }
  .tech strong { color: #111; }

  .skill-row {
    font-size: 9.5pt;
    margin-bottom: 2.5pt;
  }
  .skill-row strong { color: #111; }
</style>
</head>
<body>
  <header>
    <h1 class="name">${esc(b.name)}</h1>
    <div class="headline">${esc(b.label)}</div>
    <div class="contact">${contactLine}</div>
  </header>

  <section class="summary">
    <h2 class="section">Profile</h2>
    <p>${esc(b.summary)}</p>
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
  });
  console.log('Wrote', outPdf);
} finally {
  await browser.close();
}
