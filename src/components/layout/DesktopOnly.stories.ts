import DesktopOnly from './DesktopOnly.astro';

export default { title: 'Layout/DesktopOnly', component: DesktopOnly };

/** Below 48rem this shows nothing. */
export const Default = { args: { slots: { default: '<p>There is room for this on a desktop.</p>' } } };
