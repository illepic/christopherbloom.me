import { work } from '../../data/resume';
import Outcome from './Outcome.astro';

export default { title: 'Display/Outcome', component: Outcome };

export const Default = { args: work[0].outcome };

/** On the work page the tones take turns. */
export const Purple = { args: { ...work[1].outcome, tone: 'purple' } };
