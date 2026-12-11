import Timeline from './Timeline.astro';
import TimelineEntry from './TimelineEntry.astro';
import { base as resume } from '../data/resume';

export default {
  title: 'Components/Timeline',
  component: Timeline,
};

const [latest] = resume.experience;
const [earlier] = resume.earlier;

/** Entries with details get a button that opens them. One-line entries do not. */
export const Default = {
  args: {
    slots: {
      default: [
        {
          component: TimelineEntry,
          props: {
            period: latest.period,
            org: latest.org,
            roles: latest.roles.map((role) => role.title),
            bullets: latest.bullets,
          },
        },
        {
          component: TimelineEntry,
          props: { period: earlier.period, org: earlier.org, roles: [earlier.title] },
        },
      ],
    },
  },
};
