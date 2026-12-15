import { TONES } from '../../tokens/types';
import Badge from './Badge.astro';

export default { title: 'Display/Badge', component: Badge, argTypes: { tone: { control: 'select', options: TONES } } };

export const Default = { args: { as: 'div', top: 'Design tokens', bottom: 'inside', tone: 'teal' } };
