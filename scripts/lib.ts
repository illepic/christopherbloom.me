/** Shared by the PDF and screenshot scripts: a static file server and a browser. */
import { join, normalize, sep } from 'node:path';
import { chromium, type Browser } from 'playwright-core';

/** Serve a built folder on a free local port, so absolute asset paths resolve the way they do on the site. */
export function serveStatic(dir: string) {
  return Bun.serve({
    port: 0,
    async fetch(request) {
      let path = decodeURIComponent(new URL(request.url).pathname);
      if (path.endsWith('/')) path += 'index.html';
      const target = normalize(join(dir, path));
      if (!target.startsWith(dir + sep)) return new Response('Not found', { status: 404 });
      const file = Bun.file(target);
      return (await file.exists()) ? new Response(file) : new Response('Not found', { status: 404 });
    },
  });
}

/**
 * Start a browser. The default is the Chromium that `bun run browser` downloads;
 * failing that, an installed Chrome or Edge. Set PDF_BROWSER to name one of those.
 */
export async function launch(): Promise<Browser> {
  const channels = process.env.PDF_BROWSER ? [process.env.PDF_BROWSER] : [undefined, 'chrome', 'msedge'];
  for (const channel of channels) {
    try {
      return await chromium.launch({ channel });
    } catch {
      // Try the next browser.
    }
  }
  throw new Error('No browser found. Run `bun run browser` to download Chromium, or install Chrome or Edge.');
}
