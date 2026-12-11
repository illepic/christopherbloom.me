import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';
import tokens from '../src/tokens/tokens.json';

// Storybook's own frame takes its colours and fonts from the site's tokens.
const color = tokens.color.light;

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Christopher Bloom · components',
    brandUrl: 'https://christopherbloom.me/',
    brandTarget: '_self',
    colorPrimary: color.purple.$value,
    colorSecondary: color.purple.$value,
    appBg: color.paper.$value,
    appContentBg: color.surface.$value,
    appPreviewBg: color.paper.$value,
    appBorderColor: color.chrome.$value,
    appBorderRadius: 0,
    barBg: color.surface.$value,
    barTextColor: color.muted.$value,
    barSelectedColor: color.purple.$value,
    barHoverColor: color.purple.$value,
    textColor: color.ink.$value,
    textMutedColor: color.muted.$value,
    inputBorderRadius: 0,
    fontBase: tokens.font.family.body.$value,
    fontCode: tokens.font.family.mono.$value,
  }),
});
