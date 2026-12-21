import Card from '@components/display/Card.astro';
import { THEMES } from '@tokens/data';
import ThemeFrame from './ThemeFrame.astro';

export default { title: 'Layout/ThemeFrame', component: ThemeFrame, argTypes: { theme: { control: 'select', options: THEMES } } };

const inside = { component: Card, props: { shadow: true }, slots: { default: 'This card asks for the surface color and gets the answer of the frame it is in.' } };

/** Each frame keeps its theme whatever the page around it is set to. */
export const Light = { args: { theme: 'light', slots: { default: inside } } };

export const Dark = { args: { theme: 'dark', slots: { default: inside } } };

/** The sheet the résumé is drawn on: the light colors with six replaced, and no wallpaper. */
export const Paper = { args: { theme: 'paper', slots: { default: inside } } };
