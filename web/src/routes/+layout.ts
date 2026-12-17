// Every page is prerendered to static HTML, with the same trailing-slash URLs
// as the current site (/support/ -> support/index.html).
export const prerender = true;
export const trailingSlash = 'always';
// Like the current site, pages are plain HTML: no SvelteKit runtime or
// translation catalogs are sent to the browser. Interactive pieces (theme,
// language picker, quiz) keep using the small scripts in /assets. A page that
// needs Svelte interactivity later (the game player) can opt in with csr = true.
export const csr = false;
