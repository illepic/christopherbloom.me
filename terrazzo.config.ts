/**
 * Turns the design tokens in `src/tokens` into CSS variables (`src/tokens/build/tokens.css`) and a
 * typed module (`src/tokens/build/tokens.js`).
 *
 * `tokens.resolver.json` says which token files apply in each theme: light, dark or paper.
 * Each entry in `permutations` picks a theme and says which CSS selector its values belong to.
 *
 * A theme is set with `data-theme`, on the page or on any element in it, the way a mode is set
 * on a frame in Figma. Everything inside takes that theme's colors.
 */
import { defineConfig } from '@terrazzo/cli';
import css from '@terrazzo/plugin-css';
import js from '@terrazzo/plugin-js';

const colors = ['color.*'];
const themes = ['light', 'dark', 'paper'] as const;

export default defineConfig({
  tokens: ['./src/tokens/tokens.resolver.json'],
  outDir: './src/tokens/build/',
  plugins: [
    css({
      filename: 'tokens.css',
      legacyHex: true,
      // Astro loads these typefaces and writes their variables itself (astro.config.mjs).
      exclude: ['body', 'display', 'script', 'numeral', 'label', 'mono'].map((name) => `font.family.${name}`),
      // Letter spacing is a share of the type size, which the token format has no unit for.
      transform: (token) => (token.id.startsWith('font.tracking.') ? `${token.$value}em` : undefined),
      permutations: [
        // Every token, with the light colors.
        { input: {}, prepare: (vars) => `:root {\n  color-scheme: light dark;\n  ${vars}\n}` },
        // Dark colors when the visitor's system is dark, unless they chose light.
        {
          input: { theme: 'dark' },
          include: colors,
          prepare: (vars) => `@media (prefers-color-scheme: dark) {\n  :root:not([data-theme="light"]) {\n    ${vars}\n  }\n}`,
        },
        // A theme that was chosen: by the visitor for the whole page, or by a component for what is inside it.
        // Paper is the sheet the résumé is drawn on, which is light whatever the page is.
        ...themes.map((theme) => ({
          input: { theme },
          include: colors,
          prepare: (vars: string) => `[data-theme="${theme}"] {\n  color-scheme: ${theme === 'dark' ? 'dark' : 'light'};\n  ${vars}\n}`,
        })),
        // Print is always light.
        { input: {}, include: colors, prepare: (vars) => `@media print {\n  :root,\n  [data-theme="dark"] {\n    ${vars}\n  }\n}` },
      ],
    }),
    js({ filename: 'tokens.js', properties: ['$value', '$description'] }),
  ],
});
