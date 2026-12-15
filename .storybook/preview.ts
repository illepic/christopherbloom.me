import type { Preview } from '@storybook-astro/framework';
import '@fontsource/dela-gothic-one/latin-400.css';
import '@fontsource/knewave/latin-400.css';
import '@fontsource/monoton/latin-400.css';
import '@fontsource/silkscreen/latin-400.css';
import '@fontsource/silkscreen/latin-700.css';
import '@fontsource-variable/space-grotesk';
import '@fontsource/space-mono/latin-400.css';
import '@fontsource/space-mono/latin-700.css';
import '../src/styles/global.css';
import { tokensCss } from '../src/tokens/css';

// This file also loads in Node while the static build renders each story, so
// anything that touches the page checks for one first.
const inBrowser = typeof document !== 'undefined';

const setTheme = (theme: unknown) => {
  if (inBrowser && (theme === 'light' || theme === 'dark')) document.documentElement.dataset.theme = theme;
};

if (inBrowser) {
  // The site's layout writes the design tokens into the page as custom properties.
  // Storybook does not render layouts, so the preview frame gets them here.
  const tokens = document.createElement('style');
  // The wallpaper stays on the site: small text is easier to judge on plain paper.
  // Docs pages cut a story off at its edge, which takes the hard shadow with it. The frame around it still scrolls.
  tokens.textContent = `${tokensCss}body{--pattern-page:none}.docs-story .sb-story{overflow:visible !important}`;
  document.head.append(tokens);
}

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    backgrounds: { disable: true },
    // On a docs page each story takes the height of its content.
    docs: { story: { height: 'auto' } },
  },
  globalTypes: {
    theme: {
      description: 'Light or dark tokens',
      toolbar: {
        title: 'Theme',
        icon: 'contrast',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (story, context) => {
      setTheme(context.globals.theme);
      return story();
    },
  ],
};

export default preview;
