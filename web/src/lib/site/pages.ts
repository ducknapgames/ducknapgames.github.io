// The ten translated routes and their search metadata keys (titles and
// descriptions taken from the current i18n/templates pages).
import { BASE, PREFIXED, localized } from '../i18n/languages.ts';

export interface PageMeta {
	title: string;
	description: string;
	/** Visible heading. Some headings are brand names and are not translated. */
	heading: string;
}

export const PAGES: Record<string, PageMeta> = {
	'/': { title: 's002', description: 's001', heading: 'Duck Nap Games' },
	'/games/whose-stuff/': { title: 's112', description: 's103', heading: 'Whose Stuff? Character Quiz' },
	'/games/whose-stuff/privacy/': { title: 's155', description: 's154', heading: 's046' },
	'/games/whose-stuff/delete-data/': { title: 's199', description: 's198', heading: 's136' },
	'/games/fox-on-ice/': { title: 's121', description: 's106', heading: 'Fox on Ice' },
	'/games/farm-pals-forever/': { title: 's124', description: 's109', heading: 'Farm Pals Forever' },
	'/games/farm-pals-forever/privacy/': { title: 's225', description: 's224', heading: 's165' },
	'/privacy/': { title: 's128', description: 's351', heading: 's130' },
	'/privacy/website/': { title: 's317', description: 's318', heading: 's316' },
	'/support/': { title: 's138', description: 's137', heading: 's140' }
};

export const ROUTES = Object.keys(PAGES);
/** Game slugs that have a translated landing page. */
export const GAME_SLUGS = ['whose-stuff', 'fox-on-ice', 'farm-pals-forever'];

/** Every prerendered path: 10 routes x 16 languages. */
export const ALL_PATHS = ROUTES.flatMap((r) => [r, ...PREFIXED.map((c) => localized(r, c))]);

export const absolute = (route: string, code: string) => BASE + localized(route, code);
