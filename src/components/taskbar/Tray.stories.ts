import Clock from './Clock.astro';
import MotionToggle from './MotionToggle.astro';
import ThemeToggle from './ThemeToggle.astro';
import Tray from './Tray.astro';

export default { title: 'Taskbar/Tray', component: Tray, subcomponents: { MotionToggle, ThemeToggle, Clock } };

/** Pause animations, switch light and dark, and the visitor's own time. */
export const Default = {};
