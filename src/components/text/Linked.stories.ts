import Linked from './Linked.astro';

export default { title: 'Text/Linked', component: Linked };

const text = 'EmergencyAnnounce tells your group when you use a protective cooldown. WipeInsurance shows a player who can get the group back up.';

/** Each phrase is linked where the text first says it. */
export const Default = {
  args: {
    text,
    links: [
      { phrase: 'EmergencyAnnounce', href: 'https://www.curseforge.com/wow/addons/emergencyannounce' },
      { phrase: 'WipeInsurance', href: 'https://www.curseforge.com/wow/addons/wipeinsurance' },
    ],
  },
};

/** With no links, the words come through as they are. */
export const Plain = { args: { text } };
