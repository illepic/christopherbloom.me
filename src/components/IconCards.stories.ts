import IconCards from './IconCards.astro';
import { disciplines } from '../data/site';

export default {
  title: 'Components/IconCards',
  component: IconCards,
};

/** With an odd number of cards, the first one spans the row. */
export const Five = {
  args: { items: disciplines },
};

export const Four = {
  args: { items: disciplines.slice(1) },
};
