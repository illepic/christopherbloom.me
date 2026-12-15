/**
 * Prints the résumé pages in `.pdf-build` to PDF.
 *
 *   public/christopher-bloom-resume.pdf   the general résumé (published with the site)
 *   resumes/christopher-bloom-<slug>.pdf  one per file in src/data/variants (never published)
 *
 * Run `bun run pdf` to build and print in one step, or `bun run pdf:print` to print
 * a build that already exists.
 */
import { mkdir, readdir, stat } from 'node:fs/promises';
import { join, sep } from 'node:path';
import { launch, serveStatic } from './lib';

const root = join(import.meta.dir, '..');
const buildDir = join(root, '.pdf-build');

if (!(await stat(join(buildDir, 'resume', 'index.html')).catch(() => null))) {
  console.error('No PDF build found. Run `bun run pdf:build` first.');
  process.exit(1);
}

const server = serveStatic(buildDir);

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
    // The page lays itself out on sheets and sizes its type to fill them; wait for that.
    await page.waitForSelector('.resume-doc[data-layout="paged"]');
    const fit = await page.evaluate(() => ({ ...document.querySelector<HTMLElement>('.resume-doc')!.dataset }));
    const pdf = await page.pdf({
      path: job.out,
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
      outline: true,
    });
    const pages = pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g)?.length ?? 0;
    const wanted = Number(fit.pages);
    console.log(
      `${job.out.replace(root + sep, '')}  ${pages} page${pages === 1 ? '' : 's'}, ${fit.size}pt type, last page ${fit.fill}% full` +
        (pages === wanted ? '' : `  (wanted ${wanted}: ${pages > wanted ? 'cut content' : 'there is room for more'})`),
    );
  }
} finally {
  await browser.close();
  await server.stop(true);
}
