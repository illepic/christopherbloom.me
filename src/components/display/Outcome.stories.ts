import { pieces } from '../../stories/examples/work';
import Outcome from './Outcome.astro';

export default { title: 'Display/Outcome', component: Outcome };

export const Default = { args: pieces[0].outcome };

/** On the work page the tones take turns. */
export const Purple = { args: { ...pieces[1].outcome, tone: 'purple' } };
