/** What the whole site shares that is not content: where its component library is, and its menu. */

/** The component library. The hero, the first case study, the footer and the About box lead to it. */
export const STORYBOOK_URL = 'https://storybook.christopherbloom.me/';

/** The sections that have a button on the taskbar, and the résumé. /work/ is linked from its section instead. Away from the home page, `home` is the path that leads back to it. */
export const taskbarLinks = (home = '') => [
  ...['tech', 'work', 'projects', 'career', 'speaking', 'about'].map((label) => ({ label, href: `${home}#${label}` })),
  { label: 'résumé', href: '/resume/' },
];
