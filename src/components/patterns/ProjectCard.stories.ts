import { sideProjects } from '../../data/site';
import ProjectCard from './ProjectCard.astro';

export default { title: 'Patterns/ProjectCard', component: ProjectCard };

const named = (name: string) => sideProjects.find((project) => project.name === name) ?? sideProjects[0];

/** A featured card fills its row of the grid. On a wide screen the stack moves into a panel beside the text. */
export const Featured = { args: { project: named('Mush'), file: 'mush.exe', tone: 'pink' } };

export const Compact = {
  args: { project: named('World of Warcraft add-ons'), file: 'world_of_warcraft_add_ons.exe', tone: 'purple' },
};

/** A project I built with a team shows my title. One with nothing public to point at has no address bar. */
export const WithRole = { args: { project: named('TokeNote'), file: 'tokenote.exe', tone: 'teal' } };
