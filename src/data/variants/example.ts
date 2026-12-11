/**
 * How to make a version of the résumé for a specific audience: a customer's
 * vendor-vetting team, a conference committee, a speaker bio.
 *
 * Copy this file to `<slug>.ts` in this folder (for example `speaker.ts`), change the
 * emphasis, then run `bun run pdf`. The PDF lands in `resumes/`.
 * Every file here except this one is ignored by git, and none is ever deployed.
 */
import { base, type Resume } from '../resume';

const resume: Resume = {
  ...base,
  headline: 'Design Systems Engineer',
  tagline: 'the three things this audience cares about most',
  // Private contact details belong here, not in the public base.
  email: '',
  phone: '',
  // Reorder or trim sections by replacing them, for example:
  // experience: base.experience.map((job) =>
  //   job.org === 'Knapsack' ? { ...job, bullets: job.bullets.slice(0, 6) } : job,
  // ),
};

export default resume;
