// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://christopherbloom.me',
  trailingSlash: 'always',
  // Every page carries its own styles, about 8 KB compressed, so nothing has to arrive before it can be drawn.
  build: { inlineStylesheets: 'always' },
});
