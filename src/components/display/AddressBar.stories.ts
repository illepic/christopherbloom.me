import AddressBar from './AddressBar.astro';

export default { title: 'Display/AddressBar', component: AddressBar };

export const Default = { args: { href: 'https://bloom.rocks/', label: 'bloom.rocks' } };

/** A long address is cut off at the edge of the field, as a browser does it. */
export const Long = {
  args: {
    href: 'https://www.curseforge.com/members/illepic/projects',
    label: 'curseforge.com/members/illepic/projects/world-of-warcraft/add-ons/emergency-announce',
  },
};
