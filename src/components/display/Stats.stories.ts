import { facts } from '../../stories/examples/home';
import Stats from './Stats.astro';

export default { title: 'Display/Stats', component: Stats };

export const Six = { args: { items: facts } };

export const Three = { args: { items: facts.slice(0, 3) } };
