// Reads the existing catalogs in ../i18n so translations stay in one place.
// The same rules as the former Python build (build-locales.py) are enforced here: a missing,
// empty or placeholder-dropping translation fails the build.
import { CODES, DEFAULT_LANG } from './languages.ts';

interface SourceEntry {
	key: string;
	en: string;
	context: string[];
}

import source from '../../../../i18n/source.json';

const files = import.meta.glob<Record<string, string>>('../../../../i18n/translations/*.json', {
	eager: true,
	import: 'default'
});

const normalize = (s: string) => s.replace(/\s+/g, ' ').trim();

const english: Record<string, string> = {};
/** English text -> key, mirroring KEYS in the former build-locales.py. */
const keyByText = new Map<string, string>();
for (const entry of source as SourceEntry[]) {
	english[entry.key] = entry.en;
	keyByText.set(normalize(entry.en), entry.key);
}

function validate(code: string, catalog: Record<string, string>): Record<string, string> {
	const missing = Object.keys(english).filter((k) => !(k in catalog));
	if (missing.length) throw new Error(`${code}: missing ${missing.length} translations (${missing.slice(0, 5).join(', ')})`);
	for (const [k, v] of Object.entries(catalog)) {
		if (typeof v !== 'string' || !v.trim()) throw new Error(`${code}/${k}: empty translation`);
		if (english[k]?.includes('{name}') && !v.includes('{name}')) throw new Error(`${code}/${k}: missing name placeholder`);
	}
	return catalog;
}

export const catalogs: Record<string, Record<string, string>> = { [DEFAULT_LANG]: english };
for (const code of CODES) {
	if (code === DEFAULT_LANG) continue;
	const file = files[`../../../../i18n/translations/${code}.json`];
	if (!file) throw new Error(`Missing translation catalog: i18n/translations/${code}.json`);
	catalogs[code] = validate(code, file);
}

/** Accepts a catalog key ('s138') or the exact English text ('Contact & support'). */
export function resolveKey(keyOrEnglish: string): string {
	if (keyOrEnglish in english) return keyOrEnglish;
	const key = keyByText.get(normalize(keyOrEnglish));
	if (!key) throw new Error(`Not in i18n/source.json: "${keyOrEnglish}". Add a new key there and to every translation.`);
	return key;
}

export type Translate = (keyOrEnglish: string, vars?: Record<string, string>) => string;

export function translator(code: string): Translate {
	const catalog = catalogs[code] ?? english;
	return (keyOrEnglish, vars) => {
		let text = catalog[resolveKey(keyOrEnglish)];
		if (vars) for (const [name, value] of Object.entries(vars)) text = text.replaceAll(`{${name}}`, value);
		return text;
	};
}

/** Translation of an exact English string if the catalog has it, else the string itself. */
export function translateIfKnown(text: string, code: string): string {
	const key = keyByText.get(normalize(text));
	return key ? (catalogs[code] ?? english)[key] : text;
}
