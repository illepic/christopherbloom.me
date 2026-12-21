import { swatches } from '@tokens/data';
import ModeTable from './ModeTable.astro';

/**
 * Read straight from the token files the site is built from, `light.tokens.json`,
 * `dark.tokens.json` and `paper.tokens.json` in `src/tokens`, so this page cannot drift from the site.
 */
export default { title: 'Foundations/Colour', component: ModeTable, tags: ['!autodocs'] };

/** Each color has a value in every theme. Teal, pink and yellow are fills only; purple and cyan carry colored text. Paper replaces six of the light colors. */
export const Tokens = { args: { items: swatches } };
