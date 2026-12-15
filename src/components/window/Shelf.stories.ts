import Shelf from './Shelf.astro';

export default { title: 'Windows/Shelf', component: Shelf, parameters: { layout: 'fullscreen' } };

/** Minimize a window in any Window story to see the real one arrive. There is no shelf on a phone. */
export const WithWindows = { args: { preview: ['about_me.html', 'tech_stack.exe', 'now.txt'] } };
