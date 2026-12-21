import CodeBlock from './CodeBlock.astro';

export default { title: 'Display/CodeBlock', component: CodeBlock };

const token = JSON.stringify({ space: { $type: 'dimension', '4': { $value: { value: 1, unit: 'rem' } } } }, null, 2);

/** The syntax colors are tokens. Switch the theme and the code changes with everything else. */
export const Json = { args: { file: 'base.tokens.json', lang: 'json', code: token } };

export const Css = {
  args: { file: 'Card.astro', lang: 'css', code: '.card {\n  padding: var(--space-4);\n  background: var(--color-surface);\n}' },
};

export const WithoutFile = { args: { lang: 'css', code: ':root { --color-surface: #fff; }' } };
