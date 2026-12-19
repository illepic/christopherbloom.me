import { starred, tech } from '../../stories/examples/home';
import Chips from './Chips.astro';

export default { title: 'Display/Chips', component: Chips };

export const Starred = { args: { items: tech[1].items, starred } };

export const Plain = { args: { items: tech[0].items } };

/** For the technologies behind a piece of work. */
export const Small = { args: { items: tech[2].items, small: true, label: 'Technologies' } };
