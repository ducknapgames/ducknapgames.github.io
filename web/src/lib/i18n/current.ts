// Language helpers for the page being rendered. Pages are prerendered on the
// server only (csr = false), so reading page state once at init is enough.
import { page } from '$app/state';
import { ROUTES } from '../site/pages.ts';
import { translator, type Translate } from './catalog.ts';
import { localized, splitPath } from './languages.ts';

export interface Current {
	lang: string;
	/** Route without the language prefix, e.g. '/support/'. */
	route: string;
	t: Translate;
	/** Localizes an internal page link ('/support/#x' -> '/de/support/#x'); other links are unchanged. */
	href: (link: string) => string;
}

export function localizeLink(link: string, lang: string): string {
	if (!link.startsWith('/') || link.startsWith('//')) return link;
	const match = /^([^?#]*)(.*)$/.exec(link)!;
	return ROUTES.includes(match[1]) ? localized(match[1], lang) + match[2] : link;
}

export function current(): Current {
	const { lang, route } = splitPath(page.url.pathname);
	return { lang, route, t: translator(lang), href: (link) => localizeLink(link, lang) };
}
