import { now } from '../../stories/examples/home';
import TextFile from './TextFile.astro';

export default { title: 'Patterns/TextFile', component: TextFile };

export const Default = { args: { file: 'now.txt', text: now } };
