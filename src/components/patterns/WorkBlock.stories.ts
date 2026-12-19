import { resume } from '../../stories/examples/resume';
import WorkBlock from './WorkBlock.astro';

export default { title: 'Patterns/WorkBlock', component: WorkBlock };

/** The same block the résumé prints. */
export const Default = { args: { work: resume.experience[0].work[2] } };
