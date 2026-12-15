/**
 * Design review: screenshots of the built site in light and dark, desktop and phone.
 * Reads `dist` (run `bun run build` first) and writes PNGs to `.screens/`.
 */
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { launch, serveStatic } from './lib';

const root = join(import.meta.dir, '..');
const dist = join(root, 'dist');
const out = join(root, '.screens');

const server = serveStatic(dist);
const browser = await launch();
await mkdir(out, { recursive: true });

// "parts" are selectors captured on their own, for a closer look than the full page gives.
const shots: {
  name: string;
  path: string;
  scheme: 'light' | 'dark';
  width: number;
  height: number;
  parts?: string[];
}[] = [
  {
    name: 'home-light',
    path: '/',
    scheme: 'light',
    width: 1280,
    height: 900,
    parts: ['#tech', '#what', '#work .window', '.colophon', '#projects'],
  },
  {
    name: 'home-dark',
    path: '/',
    scheme: 'dark',
    width: 1280,
    height: 900,
    parts: ['#tech', '#what', '#work .window', '.colophon', '#projects'],
  },
  { name: 'home-phone', path: '/', scheme: 'light', width: 390, height: 844, parts: ['#projects'] },
  { name: 'work-light', path: '/work/', scheme: 'light', width: 1280, height: 900, parts: ['.filters'] },
  { name: 'work-dark', path: '/work/?area=agents', scheme: 'dark', width: 1280, height: 900 },
  { name: 'work-phone', path: '/work/', scheme: 'light', width: 390, height: 844 },
  { name: 'resume-light', path: '/resume/', scheme: 'light', width: 1280, height: 900 },
  { name: 'resume-dark', path: '/resume/', scheme: 'dark', width: 1280, height: 900 },
  { name: 'resume-phone', path: '/resume/', scheme: 'light', width: 390, height: 844 },
];

try {
  for (const shot of shots) {
    const context = await browser.newContext({
      viewport: { width: shot.width, height: shot.height },
      colorScheme: shot.scheme,
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    await page.goto(`http://localhost:${server.port}${shot.path}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    // The résumé lays itself out after the fonts arrive.
    if (shot.path.startsWith('/resume')) await page.waitForSelector('.resume-doc[data-layout]');
    await page.screenshot({ path: join(out, `${shot.name}.png`), fullPage: true });
    await page.screenshot({ path: join(out, `${shot.name}-top.png`) });
    for (const [index, selector] of (shot.parts ?? []).entries()) {
      await page.locator(selector).first().screenshot({ path: join(out, `${shot.name}-part-${index + 1}.png`) });
    }
    await context.close();
    console.log(`${shot.name}.png`);
  }
} finally {
  await browser.close();
  await server.stop(true);
}
