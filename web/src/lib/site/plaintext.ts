// Port of PlainText and the games.json fact extraction from the former build-locales.py:
// turns a rendered page's <main> into the plain-text copy served as index.md.

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

export function decode(text: string): string {
	return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, name: string) => {
		if (name[0] === '#') return String.fromCodePoint(name[1].toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10));
		return ENTITIES[name.toLowerCase()] ?? match;
	});
}

export const norm = (text: string) => decode(text).replace(/\s+/g, ' ').trim();

const BLOCKS = new Set(['p', 'h1', 'h2', 'h3', 'li', 'section', 'article']);
const IGNORED = new Set(['script', 'style', 'svg']);

export function plainText(html: string): string {
	const parts: string[] = [];
	let inMain = false;
	let ignore = 0;
	// Comments (including Svelte's markers) are not text.
	for (const chunk of html.replace(/<!--[\s\S]*?-->/g, '').split(/(<[^>]+>)/)) {
		const tag = /^<(\/?)([\w:-]+)[^>]*?(\/?)>$/.exec(chunk);
		if (tag) {
			const [, closing, rawName, selfClosing] = tag;
			const name = rawName.toLowerCase();
			if (!closing) {
				if (name === 'main') inMain = true;
				if (IGNORED.has(name)) ignore++;
				if (inMain && BLOCKS.has(name)) parts.push('\n\n');
			}
			if (closing || selfClosing) {
				if (name === 'main') inMain = false;
				if (IGNORED.has(name)) ignore = Math.max(0, ignore - 1);
			}
		} else if (inMain && !ignore && chunk.trim()) {
			parts.push(norm(chunk) + ' ');
		}
	}
	const text = parts.join('').replace(/\n\n\s*\n\n/g, '\n\n').trim();
	return text.split(/\r?\n/).map((line) => line.trimEnd()).join('\n') + '\n';
}

/** Visible facts from a game page's <ul class="game-facts">. */
export function gameFacts(html: string): string[] | undefined {
	const list = /<ul class="game-facts"[^>]*>([\s\S]*?)<\/ul>/.exec(html);
	if (!list) return undefined;
	return [...list[1].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((m) => norm(m[1].replace(/<[^>]+>/g, ' ')));
}
