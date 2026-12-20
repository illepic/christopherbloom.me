// @ts-check
import { satteri } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, envField, fontProviders } from 'astro/config';
import tokens from './src/tokens/base.tokens.json' with { type: 'json' };

/**
 * A typeface from the `font.family` tokens, for Astro to load. The first name in the token is
 * the web font and the rest are its fallbacks. Astro writes the token's CSS variable.
 * @param {'body' | 'display' | 'script' | 'numeral' | 'label' | 'mono'} token
 */
const typeface = (token) => {
  const [name, ...fallbacks] = tokens.font.family[token].$value;
  return {
    provider: fontProviders.fontsource(),
    name,
    cssVariable: /** @type {const} */ (`--font-family-${token}`),
    styles: /** @type {['normal']} */ (['normal']),
    fallbacks,
  };
};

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

  // The words are written with plain apostrophes and quotes everywhere, so Markdown keeps them as they are.
  markdown: { processor: satteri({ features: { smartPunctuation: false } }) },

  // The web fonts. The `font.family` tokens say which typefaces. Astro downloads each one at build
  // time, serves it from this site, and makes a stand-in from a font the visitor already has,
  // sized to match, so nothing moves when the web font arrives.
  fonts: [
    { ...typeface('body'), weights: ['300 700'] },
    typeface('display'),
    typeface('script'),
    typeface('numeral'),
    { ...typeface('label'), weights: [400, 700] },
    { ...typeface('mono'), weights: [400, 700] },
  ],
  // Storybook's Astro framework cannot load the MDX integration yet, and its stories have no use for it:
  // https://github.com/storybook-astro/storybook-astro/issues/422
  integrations: [process.env.STORYBOOK !== 'true' && mdx(), sitemap()],
});