import { TONES } from '../../tokens/types';
import Window from './Window.astro';

export default { title: 'Windows/Window', component: Window, argTypes: { tone: { control: 'select', options: TONES } } };

const body =
  '<p>The three buttons minimize, maximize and close the window. One that is put away waits on a shelf at the foot of the screen. On a phone there is only minimize, which rolls the window up to its title bar.</p>';

export const Purple = { args: { title: 'about_me.html', tone: 'purple', slots: { default: body } } };

export const Teal = { args: { title: 'tech_stack.exe', tone: 'teal', slots: { default: body } } };

export const Pink = { args: { title: 'error.exe', tone: 'pink', slots: { default: body } } };

export const Yellow = { args: { title: 'talks_and_teaching.txt', tone: 'yellow', slots: { default: body } } };

/** File leads to the résumé, Edit copies the window's text, View has day and night, and Help has the About box. */
export const WithMenu = { args: { title: 'now.txt', tone: 'pink', menu: true, slots: { default: body } } };

/** A window that holds a document of its own: File prints this page and saves the PDF it is given. */
export const WithDocument = {
  args: { title: 'resume.pdf', tone: 'teal', menu: true, pdf: '/christopher-bloom-resume.pdf', slots: { default: body } },
};
