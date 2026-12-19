import { resume } from '../../stories/examples/resume';
import ResumeViewer from './ResumeViewer.astro';

export default { title: 'Résumé/ResumeViewer', component: ResumeViewer, parameters: { layout: 'fullscreen' } };

/** In a window of 60rem or more, the sheets are laid out and sized to be full. */
export const Default = { args: { resume, pdf: '/christopher-bloom-resume.pdf' } };
