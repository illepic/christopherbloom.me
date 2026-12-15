import { coreTech, tech } from '../../data/site';
import TechStack from './TechStack.astro';

export default { title: 'Patterns/TechStack', component: TechStack };

export const Default = { args: { groups: tech, starred: coreTech, file: 'tech_stack.exe' } };
