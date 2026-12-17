/**
 * Saves the picture that goes with a link to the site, `public/share.png`, from the ShareCard
 * component. `bun run share` builds the page it is on and then runs this.
 */
import { join } from 'node:path';
import sharp from 'sharp';
import { launch, serveStatic } from './lib';

const root = join(import.meta.dir, '..');
const out = join(root, 'public', 'share.png');

const server = serveStatic(join(root, '.share-build'));
const browser = await launch();
try {
  // 1200 by 630 is the size every service asks for. The page is drawn smaller and enlarged, so the type can be read in a thumbnail.
  const page = await browser.newPage({
    viewport: { width: 800, height: 420 },
    deviceScaleFactor: 1.5,
    colorScheme: 'light',
    reducedMotion: 'reduce',
  });
  await page.goto(`http://localhost:${server.port}/share/card/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const made = await sharp(await page.screenshot()).png({ palette: true, quality: 90 }).toFile(out);
  console.log(`public/share.png  ${made.width}x${made.height}  ${Math.round(made.size / 1024)} KB`);
} finally {
  await browser.close();
  await server.stop(true);
}
