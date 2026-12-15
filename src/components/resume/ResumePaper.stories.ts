import { base } from '../../data/resume';
import ResumeBullets from './ResumeBullets.astro';
import ResumeFacts from './ResumeFacts.astro';
import ResumeHeader from './ResumeHeader.astro';
import ResumeJob from './ResumeJob.astro';
import ResumeLines from './ResumeLines.astro';
import ResumePaper from './ResumePaper.astro';
import ResumeProject from './ResumeProject.astro';
import ResumeTech from './ResumeTech.astro';

/** The parts of the résumé, one at a time on a piece of paper. Their sizes are in em, so they follow the type size of the sheet. */
export default {
  title: 'Résumé/ResumePaper',
  component: ResumePaper,
  subcomponents: { ResumeHeader, ResumeFacts, ResumeJob, ResumeProject, ResumeTech, ResumeBullets, ResumeLines },
};

const onPaper = (component: unknown, props: object) => ({ args: { framed: true, slots: { default: { component, props } } } });

export const Header = onPaper(ResumeHeader, base);

export const Facts = onPaper(ResumeFacts, { items: base.highlights });

export const Job = onPaper(ResumeJob, { job: base.experience[0] });

export const Project = onPaper(ResumeProject, { project: base.projects[0] });

/** On a sheet, a script shows as many as fit beside the text. */
export const Technologies = onPaper(ResumeTech, { items: base.experience[0].work[0].tech });

export const Bullets = onPaper(ResumeBullets, { items: base.experience[0].work[0].bullets });

export const Lines = onPaper(ResumeLines, { items: base.strengths });
