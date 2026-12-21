import Card from '@components/display/Card.astro';
import { THEMES } from '@tokens/data';
import ModeSwitch from './ModeSwitch.astro';

export default { title: 'Tokens/ModeSwitch', component: ModeSwitch, argTypes: { start: { control: 'select', options: THEMES } } };

const inside = { component: Card, props: { shadow: true }, slots: { default: 'Press a button above. Nothing in this card knows which theme it is in.' } };

/** The buttons change the frame and leave the page around it alone. */
export const Default = { args: { start: 'dark', slots: { default: inside } } };

export const StartsOnPaper = { args: { start: 'paper', slots: { default: inside } } };
