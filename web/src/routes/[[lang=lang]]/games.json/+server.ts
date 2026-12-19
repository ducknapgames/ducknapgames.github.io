// Translated game catalog: the English /games.json with localized names,
// descriptions and URLs, and features built from the game facts shown on each
// game page (src/lib/site/games.ts), as the former build-locales.py did.
import { error } from '@sveltejs/kit';
import { BASE } from '#lib/i18n/languages.ts';
import { translator } from '#lib/i18n/catalog.ts';
import { translateSchema, type Json } from '#lib/site/schema.ts';
import { gameBySlug } from '#lib/site/games.ts';
import catalog from '../../../../static/games.json';

export const prerender = true;
export const trailingSlash = 'never';

type Game = { id: string; status?: string; features?: string[]; [key: string]: unknown };

export function GET({ params }) {
	const code = params.lang;
	if (!code) error(404); // the English catalog is the hand-written static/games.json
	const t = translator(code);
	const out = translateSchema(catalog as Json, code) as { games: Game[]; [key: string]: unknown };
	out.language = code;
	out.website = `${BASE}/${code}/`;
	for (const game of out.games) {
		const facts = gameBySlug(game.id)?.facts;
		if (facts) game.features = facts.map((f) => `${f.valueIsKey ? t(f.value) : f.value} ${t(f.label)}`);
		if (game.id === 'whose-stuff') {
			game.status = t('Available on Google Play.');
			game.features!.push(t('The Android game contains ads and optional in-app purchases. Offline gameplay is available; ads, purchases and online services need a connection.'));
		}
		if (game.id === 'cyber-drive-2049') game.status = t('Free to play in your browser on Playgama.');
		if (game.id === 'fox-on-ice') game.status = t('Browser demo available.');
	}
	return new Response(JSON.stringify(out, null, 2) + '\n', { headers: { 'content-type': 'application/json' } });
}
