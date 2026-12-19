// The eleven translated routes with their search metadata keys and page layout.
import { BASE, PREFIXED, localized } from '../i18n/languages.ts';

export type HeadKind = 'home' | 'game' | 'legal';

export interface PageMeta {
	title: string;
	description: string;
	/** Which stylesheet/icon set the page uses (see Head.svelte). */
	head: HeadKind;
	/** Page links to a plain-text index.md copy of itself. */
	markdown?: boolean;
	/** Reachable by direct link only: noindex and left out of the sitemap. */
	unlisted?: boolean;
	bodyClass?: string;
}

export const PAGES: Record<string, PageMeta> = {
	'/': { title: 's002', description: 's001', head: 'home', markdown: true, bodyClass: 'studio-home' },
	'/games/whose-stuff/': { title: 's112', description: 's103', head: 'game', markdown: true, bodyClass: 'studio-home game-page' },
	'/games/whose-stuff/privacy/': { title: 's155', description: 's154', head: 'legal' },
	'/games/whose-stuff/delete-data/': { title: 's199', description: 's198', head: 'legal' },
	'/games/fox-on-ice/': { title: 's121', description: 's106', head: 'game', markdown: true, bodyClass: 'studio-home game-page' },
	'/games/cyber-drive-2049/': { title: 's374', description: 's373', head: 'game', markdown: true, bodyClass: 'studio-home game-page' },
	'/games/farm-pals-forever/': { title: 's124', description: 's109', head: 'game', markdown: true, unlisted: true, bodyClass: 'studio-home game-page' },
	'/games/farm-pals-forever/privacy/': { title: 's225', description: 's224', head: 'legal' },
	'/privacy/': { title: 's128', description: 's351', head: 'legal' },
	'/privacy/website/': { title: 's317', description: 's318', head: 'legal', markdown: true },
	'/support/': { title: 's138', description: 's137', head: 'legal' }
};

export const ROUTES = Object.keys(PAGES);
/** Game slugs that have a translated landing page. */
export const GAME_SLUGS = ['whose-stuff', 'fox-on-ice', 'cyber-drive-2049', 'farm-pals-forever'];

/** English-only pages served as static files, listed in the sitemap without alternates. */
export const ENGLISH_ONLY = ['/games/cyber-drive-2049/privacy/'];

/** Every prerendered page: 11 routes x 16 languages. */
export const PAGE_PATHS = ROUTES.flatMap((r) => [r, ...PREFIXED.map((c) => localized(r, c))]);

/**
 * Plain-text copies generated from the rendered pages. English copies are
 * hand-written (static/), except the website privacy policy, as before.
 */
export const MARKDOWN_PATHS = [
	'/privacy/website/index.md',
	...PREFIXED.flatMap((c) => ROUTES.map((r) => localized(r, c) + 'index.md'))
];

/** Translated game catalogs; the English /games.json is hand-written. */
export const CATALOG_PATHS = PREFIXED.map((c) => `/${c}/games.json`);

/** Everything SvelteKit prerenders. */
export const ALL_PATHS = [...PAGE_PATHS, ...MARKDOWN_PATHS, ...CATALOG_PATHS, '/sitemap.xml'];

/** Template order of the former build-locales.py (sorted template paths), used for the sitemap. */
export const SITEMAP_ORDER = ROUTES.filter((r) => !PAGES[r].unlisted).sort((a, b) => {
	const file = (r: string) => (r === '/' ? 'index.html' : r.slice(1) + 'index.html');
	return file(a) < file(b) ? -1 : 1;
});

export const absolute = (route: string, code: string) => BASE + localized(route, code);

/** Policy pages get a link to their English original in translations. */
export const isPolicy = (route: string) => route.includes('/privacy/') || route.includes('/delete-data/');
