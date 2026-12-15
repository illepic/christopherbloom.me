import { cases } from '../../data/site';
import CaseStudy from './CaseStudy.astro';

export default { title: 'Patterns/CaseStudy', component: CaseStudy };

export const Default = { args: { study: cases[1], file: 'case_02_token_engine.exe', tone: 'teal' } };

/** The newest piece of work carries a flashing "New!" sticker. */
export const Fresh = { args: { study: cases[0], file: 'case_01_coding_agents.exe', tone: 'purple' } };

/** The row labels can be anything, and the flow can be left out. */
export const WithoutFlow = { args: { study: cases[6], file: 'case_07_consumer_sites.exe', tone: 'pink' } };
