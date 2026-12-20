import tokens from '@tokens/base.tokens.json';
import TokenTable from './TokenTable.astro';

export default { title: 'Foundations/Motion and layers', component: TokenTable, tags: ['!autodocs'] };

/** Everything that moves stops when a visitor pauses animations, or has asked their system for less motion. */
export const Motion = { args: { title: 'Motion', path: 'motion', tokens: tokens.motion } };

/** What sits above what. */
export const Layers = { args: { title: 'Layers', path: 'layer', tokens: tokens.layer } };
