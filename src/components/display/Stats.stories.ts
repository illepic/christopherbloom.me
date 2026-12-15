import { facts } from '../../data/resume';
import Stats from './Stats.astro';

export default { title: 'Display/Stats', component: Stats };

/** The figures come from the résumé library, so the home page and the résumé always agree. */
export const Six = { args: { items: facts } };

export const Three = { args: { items: facts.slice(0, 3) } };
