// Port of schema_translate() from the former build-locales.py: localizes JSON-LD names,
// descriptions and page URLs while keeping studio/website entity IDs stable.
import { BASE, CODES, localized } from '../i18n/languages.ts';
import { translateIfKnown } from '../i18n/catalog.ts';
import { ROUTES } from './pages.ts';

export type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

const TEXT_FIELDS = new Set(['name', 'description', 'genre', 'gamePlatform']);

export function translateSchema(value: Json, code: string): Json {
	if (Array.isArray(value)) return value.map((v) => translateSchema(v, code));
	if (value && typeof value === 'object') {
		const out: { [key: string]: Json } = {};
		for (const [k, v] of Object.entries(value)) {
			if (k === 'inLanguage') out[k] = value['@type'] === 'WebSite' ? [...CODES] : code;
			else if (TEXT_FIELDS.has(k) && typeof v === 'string') out[k] = translateIfKnown(v, code);
			else if ((k === '@id' || k === 'url' || k === 'item') && typeof v === 'string' && v.startsWith(BASE)) {
				const url = new URL(v);
				const hash = url.hash.slice(1);
				if (hash === 'studio' || hash === 'website') out[k] = v;
				else if (ROUTES.includes(url.pathname)) out[k] = BASE + localized(url.pathname, code) + (hash ? '#' + hash : '');
				else out[k] = v;
			} else out[k] = translateSchema(v, code);
		}
		return out;
	}
	if (typeof value === 'string') return translateIfKnown(value, code);
	return value;
}

const files = import.meta.glob<Json>('./jsonld/*.json', { eager: true, import: 'default' });

/** JSON-LD for a route ('/support/' -> jsonld/support.json), as a script tag string. */
export function jsonLdScript(route: string, code: string): string {
	const name = route === '/' ? 'home' : route.slice(1, -1).replaceAll('/', '--');
	const data = files[`./jsonld/${name}.json`];
	if (!data) throw new Error(`No JSON-LD for ${route}`);
	const json = JSON.stringify(translateSchema(data, code)).replaceAll('<', '\\u003c');
	return `<script type="application/ld+json">${json}<\/script>`;
}
