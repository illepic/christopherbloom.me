import { swatches } from '@tokens/data';
import TestCard from './TestCard.astro';

export default { title: 'Tokens/TestCard', component: TestCard };

/** Switch the theme to see every bar change. A phone gets two rows of eleven. */
export const Default = { args: { items: swatches } };
