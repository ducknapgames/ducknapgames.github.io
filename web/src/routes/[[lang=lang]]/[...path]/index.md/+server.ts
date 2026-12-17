// Plain-text copy of a translated page, made from its rendered HTML.
import { error } from '@sveltejs/kit';
import { localized } from '#lib/i18n/languages.ts';
import { ROUTES } from '#lib/site/pages.ts';
import { plainText } from '#lib/site/plaintext.ts';

export const prerender = true;
export const trailingSlash = 'never';

export async function GET({ params, fetch }) {
	const route = params.path ? `/${params.path}/` : '/';
	if (!ROUTES.includes(route)) error(404);
	const page = await fetch(localized(route, params.lang ?? 'en'));
	if (!page.ok) error(page.status);
	return new Response(plainText(await page.text()), { headers: { 'content-type': 'text/markdown; charset=utf-8' } });
}
