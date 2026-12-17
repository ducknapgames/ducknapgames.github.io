import type { Handle } from '@sveltejs/kit/hooks';
import { isRtl, splitPath } from '#lib/i18n/languages.ts';

// Sets <html lang dir> in the prerendered HTML, so the language is right
// before any JavaScript runs (as in the current static pages).
export const handle: Handle = ({ event, resolve }) => {
	const { lang } = splitPath(event.url.pathname);
	return resolve(event, {
		transformPageChunk: ({ html }) =>
			html.replace('%site.lang%', lang).replace('%site.dir%', isRtl(lang) ? 'rtl' : 'ltr')
	});
};
