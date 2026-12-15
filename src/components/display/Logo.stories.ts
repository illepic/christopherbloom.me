import Logo from './Logo.astro';

export default { title: 'Display/Logo', component: Logo };

export const Small = {};

export const Large = { args: { size: 'large' } };
