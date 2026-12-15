import { storybook } from '../../data/site';
import Callout from './Callout.astro';

export default { title: 'Patterns/Callout', component: Callout };

export const Default = { args: { ...storybook, file: 'storybook.exe' } };
