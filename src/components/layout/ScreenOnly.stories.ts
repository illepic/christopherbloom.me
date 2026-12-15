import ScreenOnly from './ScreenOnly.astro';

export default { title: 'Layout/ScreenOnly', component: ScreenOnly };

export const Default = { args: { slots: { default: '<p>You can see this, and a printer cannot.</p>' } } };
