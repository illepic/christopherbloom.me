import { starred, tech } from '@stories/examples/home';
import TechStack from './TechStack.astro';

export default { title: 'Patterns/TechStack', component: TechStack };

export const Default = { args: { groups: tech, starred, file: 'tech_stack.exe' } };

export const NoStars = { args: { groups: tech.slice(0, 3), file: 'tech_stack.exe' } };
