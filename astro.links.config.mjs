// @ts-check
/**
 * The build for private résumé links: the same site, laid out for the links Worker.
 * wrangler.links.jsonc says how it goes online.
 */
import { mergeConfig } from 'astro/config';
import site from './astro.config.mjs';

export default mergeConfig(site, {
  outDir: './.links-build',
  // This folder's .assetsignore keeps everything outside /r/ from going online.
  publicDir: './links/public',
  // The links Worker answers under /r/ only, so the pages' scripts and fonts have to be there too.
  build: { assets: 'r/_astro' },
});
