// The same 16 languages, order and flags as the former Python build (build-locales.py).
export const BASE = 'https://ducknap.games';

export interface Language {
	code: string;
	native: string;
	label: string; // English name; also a catalog entry, so it can be translated
	ogLocale: string;
	flag: string;
}

export const LANGUAGES: readonly Language[] = [
	{ code: 'en', native: 'English', label: 'English', ogLocale: 'en_US', flag: 'gb' },
	{ code: 'ja', native: '日本語', label: 'Japanese', ogLocale: 'ja_JP', flag: 'jp' },
	{ code: 'ko', native: '한국어', label: 'Korean', ogLocale: 'ko_KR', flag: 'kr' },
	{ code: 'de', native: 'Deutsch', label: 'German', ogLocale: 'de_DE', flag: 'de' },
	{ code: 'zh-Hant', native: '繁體中文', label: 'Traditional Chinese', ogLocale: 'zh_TW', flag: 'tw' },
	{ code: 'fr', native: 'Français', label: 'French', ogLocale: 'fr_FR', flag: 'fr' },
	{ code: 'es', native: 'Español', label: 'Spanish', ogLocale: 'es_ES', flag: 'es' },
	{ code: 'pt-BR', native: 'Português (Brasil)', label: 'Portuguese (Brazil)', ogLocale: 'pt_BR', flag: 'br' },
	{ code: 'it', native: 'Italiano', label: 'Italian', ogLocale: 'it_IT', flag: 'it' },
	{ code: 'ar', native: 'العربية', label: 'Arabic', ogLocale: 'ar_AR', flag: 'sa' },
	{ code: 'th', native: 'ไทย', label: 'Thai', ogLocale: 'th_TH', flag: 'th' },
	{ code: 'tr', native: 'Türkçe', label: 'Turkish', ogLocale: 'tr_TR', flag: 'tr' },
	{ code: 'id', native: 'Bahasa Indonesia', label: 'Indonesian', ogLocale: 'id_ID', flag: 'id' },
	{ code: 'pl', native: 'Polski', label: 'Polish', ogLocale: 'pl_PL', flag: 'pl' },
	{ code: 'nl', native: 'Nederlands', label: 'Dutch', ogLocale: 'nl_NL', flag: 'nl' },
	{ code: 'vi', native: 'Tiếng Việt', label: 'Vietnamese', ogLocale: 'vi_VN', flag: 'vn' }
];

export const DEFAULT_LANG = 'en';
export const CODES = LANGUAGES.map((l) => l.code);
/** Locales that get a /<code>/ prefix. English keeps the root URLs. */
export const PREFIXED = CODES.filter((c) => c !== DEFAULT_LANG);

export const isLang = (value: string): boolean => CODES.includes(value);
export const isRtl = (code: string): boolean => code === 'ar';
export const language = (code: string): Language =>
	LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];

/** '/support/' + 'de' -> '/de/support/'; English stays unprefixed. */
export const localized = (route: string, code: string): string =>
	code === DEFAULT_LANG ? route : `/${code}${route}`;

/** '/de/support/' -> { lang: 'de', route: '/support/' } */
export function splitPath(pathname: string): { lang: string; route: string } {
	const first = pathname.split('/')[1];
	if (first && PREFIXED.includes(first)) {
		return { lang: first, route: pathname.slice(first.length + 1) || '/' };
	}
	return { lang: DEFAULT_LANG, route: pathname };
}
