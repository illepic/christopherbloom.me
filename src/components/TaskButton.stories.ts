import TaskButton from './TaskButton.astro';

export default {
  title: 'Components/TaskButton',
  component: TaskButton,
};

/** One per section in the taskbar. The start button is the same component with the logo inside. */
export const Default = {
  args: { href: '#', slots: { default: 'projects' } },
};
