import { pieces } from '../../stories/examples/work';
import WorkExplorer from './WorkExplorer.astro';

export default { title: 'Patterns/WorkExplorer', component: WorkExplorer };

export const Default = { args: { pieces } };
