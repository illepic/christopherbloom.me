import CaseStudy from './CaseStudy.astro';
import { cases } from '../data/site';

export default {
  title: 'Patterns/CaseStudy',
  component: CaseStudy,
};

export const Default = {
  args: { study: cases[0], file: 'case_01_token_engine.exe', tone: 'purple' },
};

/** The newest piece of work carries a flashing "New!" sticker. */
export const Fresh = {
  args: { study: cases[3], file: 'case_04_coding_agents.exe', tone: 'yellow' },
};
