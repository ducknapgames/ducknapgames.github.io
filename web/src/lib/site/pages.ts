// The ten translated routes with their search metadata keys and page layout.
import { BASE, PREFIXED, localized } from '../i18n/languages.ts';

export type HeadKind = 'home' | 'game' | 'legal';

export interface PageMeta {
	title: string;
	description: string;
	/** Which stylesheet/icon set the page uses (see Head.svelte). */
	head: HeadKind;
	/** Page links to a plain-text index.md copy of itself. */
	markdown?: boolean;
	bodyClass?: string;
}

export const PAGES: Record<string, PageMeta> = {
	'/': { title: 's002', description: 's001', head: 'home', markdown: true, bodyClass: 'studio-home' },
	'/games/whose-stuff/': { title: 's112', description: 's103', head: 'game', markdown: true, bodyClass: 'studio-home game-page' },
	'/games/whose-stuff/privacy/': { title: 's155', description: 's154', head: 'legal' },
	'/games/whose-stuff/delete-data/': { title: 's199', description: 's198', head: 'legal' },
	'/games/fox-on-ice/': { title: 's121', description: 's106', head: 'game', markdown: true, bodyClass: 'studio-home game-page' },
	'/games/farm-pals-forever/': { title: 's124', description: 's109', head: 'game', markdown: true, bodyClass: 'studio-home game-page' },
	'/games/farm-pals-forever/privacy/': { title: 's225', description: 's224', head: 'legal' },
	'/privacy/': { title: 's128', description: 's351', head: 'legal' },
	'/privacy/website/': { title: 's317', description: 's318', head: 'legal', markdown: true },
	'/support/': { title: 's138', description: 's137', head: 'legal' }
};

export const ROUTES = Object.keys(PAGES);
/** Game slugs that have a translated landing page. */
export const GAME_SLUGS = ['whose-stuff', 'fox-on-ice', 'farm-pals-forever'];

/** Every prerendered path: 10 routes x 16 languages. */
export const ALL_PATHS = ROUTES.flatMap((r) => [r, ...PREFIXED.map((c) => localized(r, c))]);

export const absolute = (route: string, code: string) => BASE + localized(route, code);

/** Policy pages get a link to their English original in translations. */
export const isPolicy = (route: string) => route.includes('/privacy/') || route.includes('/delete-data/');
