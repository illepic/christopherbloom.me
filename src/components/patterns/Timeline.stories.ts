import { resume } from '../../stories/examples/resume';
import Timeline from './Timeline.astro';
import TimelineEntry from './TimelineEntry.astro';
import WorkBlock from './WorkBlock.astro';

export default { title: 'Patterns/Timeline', component: Timeline, subcomponents: { TimelineEntry, WorkBlock } };

/** Jobs with details get a button that opens them. Earlier ones take a line each. */
export const Default = { args: { jobs: resume.experience.slice(0, 1), earlier: resume.earlier.slice(0, 1) } };
