// Translated game catalog: the English /games.json with localized names,
// descriptions and URLs, and features taken from each translated game page,
// as the former build-locales.py made it.
import { error } from '@sveltejs/kit';
import { BASE, localized } from '#lib/i18n/languages.ts';
import { translator } from '#lib/i18n/catalog.ts';
import { translateSchema, type Json } from '#lib/site/schema.ts';
import { gameFacts } from '#lib/site/plaintext.ts';
import catalog from '../../../../static/games.json';

export const prerender = true;
export const trailingSlash = 'never';

type Game = { id: string; status?: string; features?: string[]; [key: string]: unknown };

export async function GET({ params, fetch }) {
	const code = params.lang;
	if (!code) error(404); // the English catalog is the hand-written static/games.json
	const t = translator(code);
	const out = translateSchema(catalog as Json, code) as { games: Game[]; [key: string]: unknown };
	out.language = code;
	out.website = `${BASE}/${code}/`;
	for (const game of out.games) {
		const page = await fetch(localized(`/games/${game.id}/`, code));
		const facts = gameFacts(await page.text());
		if (facts) game.features = facts;
		if (game.id === 'whose-stuff') {
			game.status = t('Available on Google Play.');
			game.features!.push(t('The Android game contains ads and optional in-app purchases. Offline gameplay is available; ads, purchases and online services need a connection.'));
		}
		if (game.id === 'fox-on-ice') game.status = t('Browser demo available.');
	}
	return new Response(JSON.stringify(out, null, 2) + '\n', { headers: { 'content-type': 'application/json' } });
}
