import { base } from '../../data/resume';
import WorkBlock from './WorkBlock.astro';

export default { title: 'Patterns/WorkBlock', component: WorkBlock };

/** The same block the résumé prints, from the same file. */
export const Default = { args: { work: base.experience[0].work[2] } };
