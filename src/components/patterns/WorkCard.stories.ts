import { pieces } from '../../stories/examples/work';
import WorkCard from './WorkCard.astro';

export default { title: 'Patterns/WorkCard', component: WorkCard };

const piece = (id: string) => pieces.find((entry) => entry.id === id);

export const Default = { args: { piece: piece('strict-typescript'), tone: 'yellow', filters: { React: 'react' } } };

/** A piece with something to visit ends with its address. */
export const WithLink = { args: { piece: piece('changelog-pipeline'), tone: 'teal' } };

/** Work that was many sites lists them. */
export const WithSites = { args: { piece: piece('sony-music'), tone: 'purple' } };

/** The problem, the flow and the technologies can all be left out. The outcome cannot. */
export const Shortest = { args: { piece: piece('internship-program'), tone: 'pink' } };
