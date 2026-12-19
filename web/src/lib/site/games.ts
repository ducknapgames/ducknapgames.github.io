// The games shown in the portal: homepage grid, featured slot and the shared
// game page. Text values are i18n catalog keys (see i18n/source.json).

export type Availability = 'browser' | 'android' | 'soon';
export type Category = 'puzzle' | 'quiz' | 'cozy' | 'driving';

export interface Fact {
	/** Shown as-is (a number or a translated word). */
	value: string;
	/** Translate `value` too (for words such as "Daily"). */
	valueIsKey?: boolean;
	label: string;
}

export interface Game {
	/** Not listed anywhere; its page and policy stay reachable by direct link (noindex). */
	hidden?: boolean;
	slug: string;
	name: string;
	category: Category;
	availability: Availability;
	/** Square app icon. */
	icon: string;
	/** Large artwork for the featured slot and the game page. */
	art: string;
	artAlt: string;
	artWidth: number;
	artHeight: number;
	/** Full-bleed cover picture: fills its panel instead of standing on the tint. */
	artFill?: boolean;
	/** Panel colour behind the artwork (both themes). */
	tint: string;
	genre: string; // e.g. s107 "Sliding puzzle"
	platform?: string; // e.g. s108 "Web browser"
	pitch: string;
	description: string;
	facts: Fact[];
	cta: { href: string; label: string; external: boolean };
	/** Extra links under the call to action (privacy, deletion, support, community). */
	links: { href: string; label: string; external?: boolean }[];
	/** "About" block on the game page: heading, description, availability. */
	about: { heading: string; text: string; availability: string; extra?: string };
	/** Longer sections on the game page (heading, then a list). */
	sections?: { heading: string; items: string[] }[];
	/** Screenshots on the game page, 960x540 unless a size is given. */
	screenshots?: { heading: string; images: { src: string; alt: string; width?: number; height?: number }[] };
}

const ALL_GAMES: Game[] = [
	{
		slug: 'cyber-drive-2049',
		name: 'Cyber Drive 2049',
		category: 'driving',
		availability: 'browser',
		icon: '/assets/studio/cyber-drive-2049-icon.webp',
		art: '/assets/studio/cyber-drive-2049.webp',
		artAlt: 's377',
		artWidth: 1280,
		artHeight: 720,
		artFill: true,
		tint: '#3b1d6b',
		genre: 's366',
		platform: 's108',
		pitch: 's367',
		description: 's368',
		facts: [
			{ value: '17', label: 's369' },
			{ value: '30+', label: 's370' },
			{ value: '20', label: 's371' }
		],
		cta: { href: 'https://playgama.com/game/cyber-drive-2049', label: 's372', external: true },
		links: [
			{ href: '/support/#cyber-drive-2049', label: 's048' },
			{ href: 'https://discord.gg/hSvPDagmDz', label: 's064', external: true }
		],
		about: { heading: 's375', text: 's373', availability: 's376', extra: 's381' },
		sections: [
			{ heading: 's382', items: ['s383', 's384', 's385', 's386'] },
			{ heading: 's387', items: ['s388', 's389'] }
		],
		screenshots: {
			heading: 's390',
			images: [
				{ src: '/assets/studio/cyber-drive-2049-ring.webp', alt: 's391' },
				{ src: '/assets/studio/cyber-drive-2049-chase.webp', alt: 's392' },
				{ src: '/assets/studio/cyber-drive-2049-loop.webp', alt: 's393' },
				{ src: '/assets/studio/cyber-drive-2049-garage.webp', alt: 's394' }
			]
		}
	},
	{
		slug: 'fox-on-ice',
		name: 'Fox on Ice',
		category: 'puzzle',
		availability: 'browser',
		icon: '/assets/studio/fox-on-ice-icon.png',
		art: '/assets/studio/fox-on-ice.webp',
		artAlt: 's066',
		artWidth: 640,
		artHeight: 640,
		tint: '#1e4b5e',
		genre: 's107',
		platform: 's108',
		pitch: 's056',
		description: 's057',
		facts: [
			{ value: '50', label: 's059' },
			{ value: '10', label: 's060' },
			{ value: 's061', valueIsKey: true, label: 's062' }
		],
		cta: { href: 'https://fox-on-ice.ducknap.games/', label: 's063', external: true },
		links: [
			{ href: '/support/#fox-on-ice', label: 's048' },
			{ href: 'https://discord.gg/hSvPDagmDz', label: 's064', external: true },
			{ href: '/support/#community', label: 's065' }
		],
		about: { heading: 's122', text: 's106', availability: 's123' },
		sections: [
			{ heading: 's382', items: ['s395', 's396', 's397', 's398', 's399'] },
			{ heading: 's387', items: ['s400', 's401'] }
		],
		screenshots: {
			heading: 's390',
			images: [
				{ src: '/assets/studio/fox-on-ice-crack.webp', alt: 's402' },
				{ src: '/assets/studio/fox-on-ice-husky.webp', alt: 's403' },
				{ src: '/assets/studio/fox-on-ice-holes.webp', alt: 's404' },
				{ src: '/assets/studio/fox-on-ice-shop.webp', alt: 's405' }
			]
		}
	},
	{
		slug: 'whose-stuff',
		name: 'Whose Stuff? Character Quiz',
		category: 'quiz',
		availability: 'android',
		icon: '/assets/studio/whose-stuff-icon.webp',
		art: '/assets/studio/gameplay.webp',
		artAlt: 's050',
		artWidth: 540,
		artHeight: 959,
		tint: '#3a2d55',
		genre: 's104',
		platform: 's105',
		pitch: 's038',
		description: 's039',
		facts: [
			{ value: '100', label: 's040' },
			{ value: '16', label: 's041' },
			{ value: 's042', valueIsKey: true, label: 's043' }
		],
		cta: { href: 'https://play.google.com/store/apps/details?id=com.ducknapgames.whosestuff', label: 's044', external: true },
		links: [
			{ href: '/games/whose-stuff/privacy/', label: 's046' },
			{ href: '/games/whose-stuff/delete-data/', label: 's047' },
			{ href: '/support/#whose-stuff', label: 's048' }
		],
		about: { heading: 's115', text: 's103', availability: 's117', extra: 's118' },
		sections: [
			{ heading: 's406', items: ['s407', 's408', 's409'] },
			{ heading: 's382', items: ['s410', 's411', 's412'] }
		],
		screenshots: {
			heading: 's390',
			images: [
				{ src: '/assets/studio/whose-stuff-clue.webp', alt: 's413', width: 540, height: 978 },
				{ src: '/assets/studio/whose-stuff-hint.webp', alt: 's414', width: 540, height: 978 },
				{ src: '/assets/studio/whose-stuff-mask.webp', alt: 's415', width: 540, height: 978 }
			]
		}
	},
	{
		slug: 'farm-pals-forever',
		hidden: true,
		name: 'Farm Pals Forever',
		category: 'cozy',
		availability: 'soon',
		icon: '/assets/studio/farm-pals-icon.webp',
		art: '/assets/studio/farm-pals-icon.webp',
		artAlt: 's077',
		artWidth: 512,
		artHeight: 512,
		tint: '#2f4a32',
		genre: 's110',
		pitch: 's071',
		description: 's072',
		facts: [
			{ value: '100', label: 's074' },
			{ value: '20', label: 's075' }
		],
		cta: { href: 'mailto:ducknapgames@gmail.com?subject=Farm%20Pals%20Forever', label: 's076', external: false },
		links: [
			{ href: '/games/farm-pals-forever/privacy/', label: 's046' },
			{ href: '/support/', label: 's048' }
		],
		about: { heading: 's125', text: 's109', availability: 's126' }
	}
];

/** Games shown on the site. */
export const GAMES = ALL_GAMES.filter((g) => !g.hidden);

/** The game in the homepage's featured slot. */
export const FEATURED = 'cyber-drive-2049';

export const gameBySlug = (slug: string) => ALL_GAMES.find((g) => g.slug === slug);

/** Status tag on cards and the featured slot. */
export const AVAILABILITY_LABEL: Record<Availability, string> = {
	browser: 's361', // Play in your browser
	android: 'Google Play', // brand name, not translated
	soon: 's070' // Coming soon
};

/** Homepage filter chips: label key and the games they keep. */
export const FILTERS: { id: string; label: string; match: (g: Game) => boolean }[] = [
	{ id: 'all', label: 's355', match: () => true },
	{ id: 'puzzle', label: 's356', match: (g) => g.category === 'puzzle' },
	{ id: 'quiz', label: 's357', match: (g) => g.category === 'quiz' },
	{ id: 'driving', label: 's378', match: (g) => g.category === 'driving' },
	{ id: 'browser', label: 's359', match: (g) => g.availability === 'browser' },
	{ id: 'android', label: 's360', match: (g) => g.availability === 'android' }
];
