import { resume } from '../../stories/examples/resume';
import Bullets from './Bullets.astro';

export default { title: 'Text/Bullets', component: Bullets };

export const Default = { args: { items: resume.experience[0].work[0].bullets } };
