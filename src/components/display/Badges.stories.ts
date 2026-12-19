import { badges } from '../../stories/examples/home';
import Badges from './Badges.astro';

export default { title: 'Display/Badges', component: Badges };

export const Footer = { args: { items: badges } };
