import { now } from '../../data/site';
import TextFile from './TextFile.astro';

export default { title: 'Patterns/TextFile', component: TextFile };

export const Default = { args: { file: 'now.txt', text: now.text } };
