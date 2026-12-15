import { work } from '../../data/resume';
import WorkCard from './WorkCard.astro';

export default { title: 'Patterns/WorkCard', component: WorkCard };

const piece = (id: string) => work.find((entry) => entry.id === id);

export const Default = { args: { piece: piece('strict-typescript'), tone: 'yellow', filters: { React: 'react' } } };

/** A piece with something to visit ends with its address. */
export const WithLink = { args: { piece: piece('changelog-pipeline'), tone: 'teal' } };

/** The problem, the flow and the technologies can all be left out. The outcome cannot. */
export const Shortest = { args: { piece: piece('internship-program'), tone: 'pink' } };
