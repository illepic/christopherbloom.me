import { disciplines } from '../../stories/examples/home';
import IconCard from './IconCard.astro';
import IconCards from './IconCards.astro';

export default { title: 'Patterns/IconCards', component: IconCards, subcomponents: { IconCard } };

export const Six = { args: { items: disciplines } };

/** With an odd number of cards, the first one spans the row. */
export const Five = { args: { items: disciplines.slice(0, 5) } };
