import tokens from '@tokens/base.tokens.json';
import TokenTable from './TokenTable.astro';

/** Lengths, drawn at their real size until they run out of room. */
export default { title: 'Foundations/Space and size', component: TokenTable, tags: ['!autodocs'] };

export const Space = { args: { title: 'Space', path: 'space', tokens: tokens.space, show: 'length' } };

export const Borders = {
  args: { title: 'Borders and shadows', path: 'border', tokens: tokens.border, show: 'length' },
};

export const Sizes = { args: { title: 'Sizes', path: 'size', tokens: tokens.size, show: 'length' } };

/** The widths where the layout changes. */
export const Breakpoints = {
  args: { title: 'Breakpoints', path: 'breakpoint', tokens: tokens.breakpoint, show: 'length' },
};
