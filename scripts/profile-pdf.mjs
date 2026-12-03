// Prints the project profile (src/components/ProjectProfile.astro) to
// dist/julian-tracht-projektprofil-{de,en}.pdf after `astro build`
// (2026-12-03). It serves dist/ on a local port so the page loads its fonts
// and styles exactly as built, then prints A4 in Chromium. Run by `npm run
// build`; CI installs Chromium before it, Windows uses the installed Chrome.
import { chromium } from '@playwright/test';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const ROOT = 'dist';
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};
const PROFILES = [
  { path: '/projektprofil/', file: 'julian-tracht-projektprofil-de.pdf' },
  { path: '/en/project-profile/', file: 'julian-tracht-projektprofil-en.pdf' },
];

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  let file = normalize(join(ROOT, decodeURIComponent(url.pathname)));
  if (!file.startsWith(normalize(ROOT))) {
    res.writeHead(403).end();
    return;
  }
  if ((await stat(file).catch(() => null))?.isDirectory())
    file = join(file, 'index.html');
  try {
    const body = await readFile(file);
    res.writeHead(200, {
      'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream',
    });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const { port } = server.address();

const browser = await chromium.launch({
  channel: process.platform === 'win32' ? 'chrome' : undefined,
});
try {
  const page = await browser.newPage();
  for (const { path, file } of PROFILES) {
    await page.goto(`http://127.0.0.1:${port}${path}`, {
      waitUntil: 'networkidle',
    });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({
      path: join(ROOT, file),
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
    });
    console.log(`Project profile: ${file}`);
  }
} finally {
  await browser.close();
  server.close();
}
