import { about } from '../../stories/examples/home';
import Prose from './Prose.astro';

export default { title: 'Text/Prose', component: Prose };

export const Default = { args: { paragraphs: about } };

export const WithLead = { args: { paragraphs: about, lead: true } };
