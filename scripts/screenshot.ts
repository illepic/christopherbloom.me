/**
 * Design review: screenshots of the built site in light and dark, desktop and phone.
 * Reads `dist` (run `bun run build` first) and writes PNGs to `.screens/`.
 */
import { mkdir } from 'node:fs/promises';
import { join, normalize, sep } from 'node:path';
import { chromium } from 'playwright-core';

const root = join(import.meta.dir, '..');
const dist = join(root, 'dist');
const out = join(root, '.screens');

const server = Bun.serve({
  port: 0,
  async fetch(request) {
    let path = decodeURIComponent(new URL(request.url).pathname);
    if (path.endsWith('/')) path += 'index.html';
    const target = normalize(join(dist, path));
    if (!target.startsWith(dist + sep)) return new Response('Not found', { status: 404 });
    const file = Bun.file(target);
    return (await file.exists()) ? new Response(file) : new Response('Not found', { status: 404 });
  },
});

const channel = process.env.PDF_BROWSER ?? (process.platform === 'win32' ? 'msedge' : 'chrome');
const browser = await chromium.launch({ channel });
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
    parts: ['.now', '#work .window', '#career', '.colophon'],
  },
  {
    name: 'home-dark',
    path: '/',
    scheme: 'dark',
    width: 1280,
    height: 900,
    parts: ['.now', '#work .window', '#career', '.colophon'],
  },
  { name: 'home-phone', path: '/', scheme: 'light', width: 390, height: 844 },
  { name: 'resume-light', path: '/resume/', scheme: 'light', width: 1280, height: 900 },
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
