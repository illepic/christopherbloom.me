import Window from './Window.astro';

export default {
  title: 'Components/Window',
  component: Window,
};

const body = '<p>The title bar and its three controls are ornament. They are hidden from assistive technology.</p>';

export const Purple = {
  args: { title: 'about_me.html', tone: 'purple', slots: { default: body } },
};

export const Teal = {
  args: { title: 'tech_stack.exe', tone: 'teal', slots: { default: body } },
};

export const Pink = {
  args: { title: 'error.exe', tone: 'pink', slots: { default: body } },
};

export const Yellow = {
  args: { title: 'talks_and_teaching.txt', tone: 'yellow', slots: { default: body } },
};

/** A File, Edit, View and Help row under the title bar. */
export const WithMenu = {
  args: { title: 'now.txt', tone: 'pink', menu: true, slots: { default: body } },
};
