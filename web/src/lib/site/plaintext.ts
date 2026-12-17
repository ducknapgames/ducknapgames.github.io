// Port of PlainText from the former build-locales.py:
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

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
// A `hidden` attribute (boolean or valued), e.g. the homepage's empty-state
// message and the filter chips that only portal.js reveals.
const HIDDEN_ATTR = /\shidden(?=[\s=/>]|$)/i;

export function plainText(html: string): string {
	const parts: string[] = [];
	let inMain = false;
	let ignore = 0;
	// Inside a hidden element: its tag name and how deeply that tag is nested.
	let hiddenName = '';
	let hiddenDepth = 0;
	// Comments (including Svelte's markers) are not text.
	for (const chunk of html.replace(/<!--[\s\S]*?-->/g, '').split(/(<[^>]+>)/)) {
		const tag = /^<(\/?)([\w:-]+)([^>]*?)(\/?)>$/.exec(chunk);
		if (tag) {
			const [, closing, rawName, attrs, selfClosing] = tag;
			const name = rawName.toLowerCase();
			const opens = !closing && !selfClosing && !VOID.has(name);
			if (hiddenDepth) {
				// Hidden text is skipped whole; only track nesting of the hidden tag.
				if (name === hiddenName) hiddenDepth += opens ? 1 : closing ? -1 : 0;
				continue;
			}
			// Test attribute names only: drop quoted values such as class="… hidden".
			if (opens && HIDDEN_ATTR.test(attrs.replace(/"[^"]*"|'[^']*'/g, '""'))) {
				hiddenName = name;
				hiddenDepth = 1;
				continue;
			}
			if (!closing) {
				if (name === 'main') inMain = true;
				if (IGNORED.has(name)) ignore++;
				if (inMain && BLOCKS.has(name)) parts.push('\n\n');
			}
			if (closing || selfClosing) {
				if (name === 'main') inMain = false;
				if (IGNORED.has(name)) ignore = Math.max(0, ignore - 1);
			}
		} else if (inMain && !ignore && !hiddenDepth && chunk.trim()) {
			parts.push(norm(chunk) + ' ');
		}
	}
	const text = parts.join('').replace(/\n\n\s*\n\n/g, '\n\n').trim();
	return text.split(/\r?\n/).map((line) => line.trimEnd()).join('\n') + '\n';
}
