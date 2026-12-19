import { cases, projects } from '../../stories/examples/work';
import Screenshot from './Screenshot.astro';
import Screenshots from './Screenshots.astro';

export default { title: 'Display/Screenshots', component: Screenshots, subcomponents: { Screenshot } };

const several = cases.find((study) => (study.pictures?.length ?? 0) > 1)?.pictures ?? [];
const one = projects.flatMap((project) => project.pictures ?? []).slice(0, 1);

/** Two pictures share the row. On a phone they stack. */
export const SideBySide = { args: { pictures: several } };

export const One = { args: { pictures: one } };
