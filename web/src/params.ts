import { defineParams } from '@sveltejs/kit/params';
import { PREFIXED } from '#lib/i18n/languages.ts';
import { GAME_SLUGS } from '#lib/site/pages.ts';

export const params = defineParams({
	// Only the 15 prefixed locales. English has no prefix, so /en/ is a 404 as today.
	lang: (param) => (PREFIXED.includes(param) ? param : undefined),
	game: (param) => (GAME_SLUGS.includes(param) ? param : undefined)
});
