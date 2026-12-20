import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';
import base from '../src/tokens/base.tokens.json';
import light from '../src/tokens/light.tokens.json';

// Storybook's own frame takes its colours and fonts from the site's tokens.
const color = light.color;

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Christopher Bloom · components',
    brandUrl: 'https://christopherbloom.me/',
    brandTarget: '_self',
    colorPrimary: color.purple.$value.hex,
    colorSecondary: color.purple.$value.hex,
    appBg: color.paper.$value.hex,
    appContentBg: color.surface.$value.hex,
    appPreviewBg: color.paper.$value.hex,
    appBorderColor: color.chrome.$value.hex,
    appBorderRadius: 0,
    barBg: color.surface.$value.hex,
    barTextColor: color.muted.$value.hex,
    barSelectedColor: color.purple.$value.hex,
    barHoverColor: color.purple.$value.hex,
    textColor: color.ink.$value.hex,
    textMutedColor: color.muted.$value.hex,
    inputBorderRadius: 0,
    fontBase: base.font.family.body.$value.join(', '),
    fontCode: base.font.family.mono.$value.join(', '),
  }),
});
