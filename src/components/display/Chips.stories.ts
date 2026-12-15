import { coreTech, tech } from '../../data/site';
import Chips from './Chips.astro';

export default { title: 'Display/Chips', component: Chips };

export const Starred = { args: { items: tech[1].items, starred: coreTech } };

export const Plain = { args: { items: tech[0].items } };

/** For the technologies behind a piece of work. */
export const Small = { args: { items: tech[2].items, small: true, label: 'Technologies' } };
