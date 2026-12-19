import { workPage } from '../../stories/examples/home';
import PageIntro from './PageIntro.astro';

export default { title: 'Patterns/PageIntro', component: PageIntro };

export const Default = { args: { title: workPage.title, text: workPage.text } };
