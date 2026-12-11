import ColourTokens from './ColourTokens.astro';

/**
 * Read straight from `src/tokens/tokens.json`, the file the site is built
 * from, so this page cannot drift from the site.
 */
export default {
  title: 'Foundations/Colour',
  component: ColourTokens,
  tags: ['!autodocs'],
};

/** Each colour has a light and a dark value. Teal, pink and yellow are fills only; purple and cyan carry coloured text. */
export const Tokens = {};
