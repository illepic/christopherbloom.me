/** What the whole site shares that is not content: where its component library is, its menu, and what a PDF of the résumé is called. */

/** The component library. The hero, the first case study, the footer and the About box lead to it. */
export const STORYBOOK_URL = 'https://storybook.christopherbloom.me/';

/** The sections that have a button on the taskbar, and the résumé. /work/ is linked from its section instead. Away from the home page, `home` is the path that leads back to it. */
export const taskbarLinks = (home = '') => [
  ...['tech', 'work', 'projects', 'career', 'speaking', 'about'].map((label) => ({ label, href: `${home}#${label}` })),
  { label: 'résumé', href: '/resume/' },
];

/** The file name of the PDF of a version of the résumé. */
export const pdfName = (version: string) => `christopher-bloom-${version}.pdf`;
