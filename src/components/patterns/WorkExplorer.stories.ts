import { work } from '../../data/resume';
import WorkExplorer from './WorkExplorer.astro';

export default { title: 'Patterns/WorkExplorer', component: WorkExplorer };

export const Default = { args: { pieces: work.slice(0, 6) } };
