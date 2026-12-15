import AboutDialog from './AboutDialog.astro';

export default { title: 'Windows/AboutDialog', component: AboutDialog };

/** In a window's menu, Help and then About this site opens this over the page. Here it is shown in place. */
export const Open = { args: { open: true } };
