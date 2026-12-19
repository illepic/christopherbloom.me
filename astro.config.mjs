// @ts-check
import { defineConfig, envField } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://christopherbloom.me',
  trailingSlash: 'always',
  // Every page carries its own styles, about 8 KB compressed, so nothing has to arrive before it can be drawn.
  build: { inlineStylesheets: 'always' },
  env: {
    schema: {
      // The folder with versions of the résumé for a specific audience. It is outside git; .env names it.
      RESUME_PRIVATE_DIR: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Build the pages for those versions. Only `bun run pdf` and `bun run dev:variants` set it.
      RESUME_VARIANTS: envField.boolean({ context: 'server', access: 'public', default: false }),
      // Build the page that `bun run share` photographs.
      SHARE_CARD: envField.boolean({ context: 'server', access: 'public', default: false }),
      // Shows the contact form. worker/README.md says where it comes from.
      PUBLIC_TURNSTILE_SITE_KEY: envField.string({ context: 'client', access: 'public', optional: true }),
    },
  },
});
