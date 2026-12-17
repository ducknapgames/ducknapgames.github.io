import type { Handle } from '@sveltejs/kit/hooks';
import { isRtl, splitPath } from '#lib/i18n/languages.ts';
import { PAGES } from '#lib/site/pages.ts';

// Sets <html lang dir> and the body class in the prerendered HTML, so they are
// right before any JavaScript runs (as in the current static pages).
export const handle: Handle = ({ event, resolve }) => {
	const { lang, route } = splitPath(event.url.pathname);
	const bodyClass = PAGES[route]?.bodyClass;
	return resolve(event, {
		transformPageChunk: ({ html }) =>
			html
				.replace('%site.lang%', lang)
				.replace('%site.dir%', isRtl(lang) ? 'rtl' : 'ltr')
				.replace(' class="%site.bodyclass%"', bodyClass ? ` class="${bodyClass}"` : '')
	});
};
