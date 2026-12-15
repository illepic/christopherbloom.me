import Menu from './Menu.astro';
import WindowMenu from './WindowMenu.astro';

/** It works once it is inside a Window; see "With Menu" in the Window stories. */
export default { title: 'Windows/WindowMenu', component: WindowMenu, subcomponents: { Menu } };

export const Default = { args: { title: 'now.txt' } };
