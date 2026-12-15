import Page from './Page.astro';

export default { title: 'Layout/Page', component: Page, parameters: { layout: 'fullscreen' } };

export const Default = {
  args: { slots: { default: '<p>The content stops at 70rem, and keeps a margin on every screen.</p>' } },
};
