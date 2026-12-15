import { taskbarLinks } from '../../data/site';
import StartButton from './StartButton.astro';
import Taskbar from './Taskbar.astro';

export default {
  title: 'Taskbar/Taskbar',
  component: Taskbar,
  subcomponents: { StartButton },
  parameters: { layout: 'fullscreen' },
};

/** The site header. On a phone the buttons and the tray fold into a start menu. */
export const Default = { args: { links: taskbarLinks('/') } };
