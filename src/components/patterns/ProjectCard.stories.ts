import { projects } from '../../stories/examples/work';
import ProjectCard from './ProjectCard.astro';

export default { title: 'Patterns/ProjectCard', component: ProjectCard };

const named = (name: string) => projects.find((project) => project.name === name) ?? projects[0];

/** A featured card fills its row of the grid. On a wide screen the stack moves into a panel beside the text. */
export const Featured = { args: { project: named('Mush'), file: 'mush.exe', tone: 'pink' } };

/** Without a picture, in half a row. */
export const Compact = {
  args: { project: { ...named('World of Warcraft addons'), featured: false }, file: 'world_of_warcraft_addons.exe', tone: 'purple' },
};
