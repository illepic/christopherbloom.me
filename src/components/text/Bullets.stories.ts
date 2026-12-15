import { base } from '../../data/resume';
import Bullets from './Bullets.astro';

export default { title: 'Text/Bullets', component: Bullets };

export const Default = { args: { items: base.experience[0].work[0].bullets } };
