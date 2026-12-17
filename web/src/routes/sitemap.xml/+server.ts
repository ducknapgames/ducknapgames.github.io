// Sitemap with reciprocal hreflang alternates for every translated page, in the
// same order and layout as the former build-locales.py wrote it.
import { BASE, CODES, DEFAULT_LANG, localized } from '#lib/i18n/languages.ts';
import { ENGLISH_ONLY, SITEMAP_ORDER } from '#lib/site/pages.ts';

export const prerender = true;
export const trailingSlash = 'never';

export function GET() {
	const lines = [
		"<?xml version='1.0' encoding='utf-8'?>",
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'
	];
	for (const code of CODES) {
		for (const route of SITEMAP_ORDER) {
			lines.push('  <url>', `    <loc>${BASE + localized(route, code)}</loc>`);
			for (const other of [...CODES, 'x-default']) {
				const href = BASE + localized(route, other === 'x-default' ? DEFAULT_LANG : other);
				lines.push(`    <xhtml:link rel="alternate" hreflang="${other}" href="${href}" />`);
			}
			lines.push('  </url>');
		}
	}
	for (const route of ENGLISH_ONLY) lines.push(`  <url><loc>${BASE + route}</loc></url>`);
	lines.push('</urlset>');
	return new Response(lines.join('\n') + '\n', { headers: { 'content-type': 'application/xml' } });
}
