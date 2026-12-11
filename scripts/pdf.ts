/**
 * Prints the résumé pages in `.pdf-build` to PDF with an installed browser.
 *
 *   public/christopher-bloom-resume.pdf   the general résumé (published with the site)
 *   resumes/christopher-bloom-<slug>.pdf  one per file in src/data/variants (never published)
 *
 * Run `bun run pdf` to build and print in one step, or `bun run pdf:print` to print
 * a build that already exists.
 */
import { mkdir, readdir, stat } from 'node:fs/promises';
import { join, normalize, sep } from 'node:path';
import { chromium, type Browser } from 'playwright-core';

const root = join(import.meta.dir, '..');
const buildDir = join(root, '.pdf-build');

if (!(await stat(join(buildDir, 'resume', 'index.html')).catch(() => null))) {
  console.error('No PDF build found. Run `bun run pdf:build` first.');
  process.exit(1);
}

// A tiny static server, so absolute asset paths resolve the way they do on the site.
const server = Bun.serve({
  port: 0,
  async fetch(request) {
    let path = decodeURIComponent(new URL(request.url).pathname);
    if (path.endsWith('/')) path += 'index.html';
    const target = normalize(join(buildDir, path));
    if (!target.startsWith(buildDir + sep)) return new Response('Not found', { status: 404 });
    const file = Bun.file(target);
    return (await file.exists()) ? new Response(file) : new Response('Not found', { status: 404 });
  },
});

/** Use a browser that is already installed; set PDF_BROWSER to pick one. */
async function launch(): Promise<Browser> {
  const channels = process.env.PDF_BROWSER ? [process.env.PDF_BROWSER] : ['chrome', 'msedge', 'chromium'];
  for (const channel of channels) {
    try {
      return await chromium.launch({ channel });
    } catch {
      // Try the next browser.
    }
  }
  throw new Error(`No browser found. Tried: ${channels.join(', ')}. Install Chrome or Edge.`);
}

const entries = await readdir(join(buildDir, 'resume'), { withFileTypes: true });
const variants = entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);

const jobs = [
  { url: '/resume/', out: join(root, 'public', 'christopher-bloom-resume.pdf') },
  ...variants.map((slug) => ({
    url: `/resume/${slug}/`,
    out: join(root, 'resumes', `christopher-bloom-${slug}.pdf`),
  })),
];

await mkdir(join(root, 'resumes'), { recursive: true });

const browser = await launch();
try {
  const page = await browser.newPage();
  for (const job of jobs) {
    await page.goto(`http://localhost:${server.port}${job.url}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const pdf = await page.pdf({
      path: job.out,
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
      outline: true,
    });
    const pages = pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g)?.length ?? 0;
    console.log(`${job.out.replace(root + sep, '')}  ${pages} page${pages === 1 ? '' : 's'}`);
  }
} finally {
  await browser.close();
  await server.stop(true);
}
