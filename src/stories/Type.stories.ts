import tokens from '@tokens/base.tokens.json';
import TokenTable from './TokenTable.astro';

/** Six faces with one job each, and one for the web 1.0 corner of the footer. The three largest sizes scale with the window. */
export default { title: 'Foundations/Type', component: TokenTable, tags: ['!autodocs'] };

export const Families = {
  args: { title: 'Families', path: 'font.family', tokens: tokens.font.family, show: 'font-family' },
};

export const Sizes = { args: { title: 'Sizes', path: 'font.size', tokens: tokens.font.size, show: 'font-size' } };

export const Weights = {
  args: { title: 'Weights', path: 'font.weight', tokens: tokens.font.weight, show: 'font-weight' },
};

export const LineHeights = {
  args: { title: 'Line heights', path: 'font.leading', tokens: tokens.font.leading, show: 'line-height' },
};

export const LetterSpacing = {
  args: { title: 'Letter spacing', path: 'font.tracking', tokens: tokens.font.tracking, show: 'letter-spacing' },
};
