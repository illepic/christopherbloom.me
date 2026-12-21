import CodeBlock from '@components/display/CodeBlock.astro';
import Text from '@components/text/Text.astro';
import Step from './Step.astro';
import Steps from './Steps.astro';

export default { title: 'Tokens/Steps', component: Steps, subcomponents: { Step } };

const step = (number: string, title: string, tone: string, text: string, code: string) => ({
  component: Step,
  props: { number, title, tone },
  slots: {
    default: [
      { component: Text, slots: { default: text } },
      { component: CodeBlock, props: { lang: 'css', code } },
    ],
  },
});

/** On a desktop a dashed line joins each number to the next. */
export const Default = {
  args: {
    slots: {
      default: [
        step('1', 'It starts in a file', 'teal', 'A token file gives the name a value.', ':root { --color-surface: #fff; }'),
        step('2', 'A component asks for it', 'pink', 'The card asks for the name and never sees the value.', '.card { background: var(--color-surface); }'),
        step('3', 'It shows up on screen', 'yellow', 'The browser fills in whatever the theme says.', '/* light: #fff, dark: #22104f */'),
      ],
    },
  },
};
