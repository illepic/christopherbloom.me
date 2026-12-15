import TaskButton from './TaskButton.astro';

export default { title: 'Controls/TaskButton', component: TaskButton };

/** In a dialog box. */
export const Plain = { args: { slots: { default: 'OK' } } };

/** One for each section, on the taskbar. On a phone these are the rows of the start menu. */
export const Nav = { args: { variant: 'nav', href: '#', slots: { default: 'work' } } };

/** A window that is put away. */
export const Shelf = { args: { variant: 'shelf', slots: { default: '<span>about_me.html</span>' } } };
