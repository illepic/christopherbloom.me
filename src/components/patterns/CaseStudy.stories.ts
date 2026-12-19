import { cases } from '../../stories/examples/work';
import CaseStudy from './CaseStudy.astro';

export default { title: 'Patterns/CaseStudy', component: CaseStudy };

/** With pictures, and buttons that lead to the work itself. The newest piece of work carries a flashing "New!" sticker. */
export const WithPictures = { args: { study: cases[0], file: 'case_01_this_sites_design_system.exe', tone: 'purple' } };

export const WordsOnly = { args: { study: cases[2], file: 'case_03_figma_plugin.exe', tone: 'teal' } };

/** The row labels can be anything, and the flow can be left out. */
export const WithoutFlow = { args: { study: { ...cases[2], flow: undefined }, file: 'case_03_figma_plugin.exe', tone: 'pink' } };
