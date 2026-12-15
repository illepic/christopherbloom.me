import MenuItem from './MenuItem.astro';
import MenuList from './MenuList.astro';
import MenuRule from './MenuRule.astro';

export default { title: 'Windows/MenuList', component: MenuList, subcomponents: { MenuItem, MenuRule } };

/** The View menu: one of two choices has a dot, and a switch gets a tick. */
export const View = {
  args: {
    label: 'View',
    open: true,
    slots: {
      default: [
        { component: MenuItem, props: { kind: 'choice', 'aria-checked': 'true' }, slots: { default: 'Day' } },
        { component: MenuItem, props: { kind: 'choice' }, slots: { default: 'Night' } },
        { component: MenuRule },
        { component: MenuItem, props: { kind: 'switch', 'aria-checked': 'true' }, slots: { default: 'Pause animations' } },
      ],
    },
  },
};
