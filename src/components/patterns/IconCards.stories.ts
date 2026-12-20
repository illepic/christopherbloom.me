import Text from '@components/text/Text.astro';
import { disciplines } from '@stories/examples/home';
import IconCard from './IconCard.astro';
import IconCards from './IconCards.astro';

export default { title: 'Patterns/IconCards', component: IconCards, subcomponents: { IconCard } };

const cards = (items: typeof disciplines) =>
  items.map(({ text, ...props }) => ({ component: IconCard, props, slots: { default: { component: Text, slots: { default: text } } } }));

export const Six = { args: { slots: { default: cards(disciplines) } } };

/** With an odd number of cards, the first one spans the row. */
export const Five = { args: { slots: { default: cards(disciplines.slice(0, 5)) } } };
