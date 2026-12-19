import { resume } from '../../stories/examples/resume';
import ResumeBox from './ResumeBox.astro';
import ResumeColumns from './ResumeColumns.astro';
import ResumeDoc from './ResumeDoc.astro';
import ResumeHeading from './ResumeHeading.astro';
import ResumeSection from './ResumeSection.astro';

/** The résumé before it is laid out on sheets, as a phone shows it. On the site a script fits it to two Letter pages. */
export default {
  title: 'Résumé/ResumeDoc',
  component: ResumeDoc,
  subcomponents: { ResumeSection, ResumeColumns, ResumeHeading, ResumeBox },
};

export const Default = { args: { resume, framed: true } };
