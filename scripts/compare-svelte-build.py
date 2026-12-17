"""Compare the SvelteKit build (web/build) with the current static site.

Run after `npm run build` in web/. Fails if any sitemap URL is missing or extra,
or if a page's language, direction, title, description, canonical, Open Graph
locale/URL or hreflang alternates differ. Then compares whole documents:
<head> as a set of tags (JSON-LD compared as data), <body> as the sequence of
elements, attributes and text. Whitespace, comments and attribute order are
ignored; everything a browser or crawler would see must match.
"""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
import html, json, re, sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
NEW = ROOT / 'web' / 'build'
BASE = 'https://ducknap.games'
NS = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9'}
# English-only pages that are not part of the translated site yet.
NOT_PORTED = ('/games/cyber-drive-2049/',)
FIELDS = {
    'lang': r'<html lang="([^"]+)"',
    'dir': r'<html[^>]*dir="([^"]+)"',
    'title': r'<title>(.*?)</title>',
    'description': r'<meta name="description" content="([^"]*)"',
    'canonical': r'<link rel="canonical" href="([^"]+)"',
    'og:locale': r'property="og:locale" content="([^"]+)"',
    'og:url': r'property="og:url" content="([^"]+)"',
}


def field(source, pattern):
    match = re.search(pattern, source, re.S)
    return html.unescape(match[1]).strip() if match else None


def alternates(source):
    return {x for x in re.findall(r'hreflang="([^"]+)" href="([^"]+)"', source) if x[1].startswith(BASE)}


VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'}


class Document(HTMLParser):
    """Reduces a page to comparable tokens."""

    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.head, self.body, self.stack, self.in_head = Counter(), [], [], False
        self.script = None
        self.feed(source)

    def tag(self, name, attrs):
        # A browser keeps the first of duplicated attributes, so compare that way.
        seen = {}
        for k, v in attrs:
            seen.setdefault(k, re.sub(r'\s+', ' ', v or '').strip())
        return (name, tuple(sorted(seen.items())))

    def emit(self, token):
        if self.in_head:
            self.head[token] += 1
        else:
            self.body.append(token)

    def handle_starttag(self, name, attrs):
        if name == 'head':
            self.in_head = True
            return
        if name in {'html', 'body'}:
            if name == 'body':
                self.body.append(('body', self.tag(name, attrs)))
            return
        if name == 'script':
            self.script = (self.tag(name, attrs), [])
            return
        self.emit(('start', self.tag(name, attrs)))

    def handle_startendtag(self, name, attrs):
        self.handle_starttag(name, attrs)
        if name not in VOID and name != 'script':
            self.handle_endtag(name)

    def handle_endtag(self, name):
        if name == 'head':
            self.in_head = False
            return
        if name in {'html', 'body'}:
            return
        if name == 'script' and self.script:
            attrs, parts = self.script
            text = ''.join(parts).strip()
            if text:
                try:
                    text = json.dumps(json.loads(text), sort_keys=True, ensure_ascii=False)
                except ValueError:
                    pass
            self.emit(('script', attrs, text))
            self.script = None
            return
        if name not in VOID:
            self.emit(('end', name))

    def handle_data(self, data):
        if self.script:
            self.script[1].append(data)
            return
        text = re.sub(r'\s+', ' ', data).strip()
        if text:
            self.emit(('text', text))


def compare_documents(route, old, new):
    a, b = Document(old), Document(new)
    problems = []
    for token in sorted(set(a.head) | set(b.head), key=repr):
        if a.head[token] != b.head[token]:
            problems.append(f'{route} head: {a.head[token]} vs {b.head[token]} x {str(token)[:160]}')
    if a.body != b.body:
        i = next((i for i, (x, y) in enumerate(zip(a.body, b.body)) if x != y), min(len(a.body), len(b.body)))
        old_t = a.body[i] if i < len(a.body) else 'END'
        new_t = b.body[i] if i < len(b.body) else 'END'
        context = ' > '.join(str(t[1][0] if t[0] == 'start' else t[1])[:30] for t in a.body[max(0, i - 3):i])
        problems.append(f'{route} body token {i} (after {context}):\n    old {str(old_t)[:200]}\n    new {str(new_t)[:200]}')
    return problems


def page_file(base, route):
    return base / route.lstrip('/') / 'index.html'


def main():
    if not NEW.exists():
        sys.exit('web/build is missing: run npm run build in web/ first')
    locs = [u.find('s:loc', NS).text for u in ET.parse(ROOT / 'sitemap.xml').getroot()]
    want = {l[len(BASE):] for l in locs if not l[len(BASE):].startswith(NOT_PORTED)}
    built = {'/' + p.relative_to(NEW).as_posix().removesuffix('index.html') for p in NEW.rglob('index.html')}
    problems = [f'missing route {r}' for r in sorted(want - built)]
    problems += [f'extra route {r}' for r in sorted(built - want)]
    for route in sorted(want & built):
        old = page_file(ROOT, route).read_text(encoding='utf-8')
        new = page_file(NEW, route).read_text(encoding='utf-8')
        for name, pattern in FIELDS.items():
            if field(old, pattern) != field(new, pattern):
                problems.append(f'{route} {name}: {field(old, pattern)!r} != {field(new, pattern)!r}')
        if alternates(old) != alternates(new):
            problems.append(f'{route} hreflang alternates differ')
        problems += compare_documents(route, old, new)
    if problems:
        print('\n'.join(problems[:50]))
        sys.exit(f'FAIL: {len(problems)} differences')
    print(f'PASS: {len(want)} routes; head tags, JSON-LD and the full body (elements, attributes, text) match the current site.')


if __name__ == '__main__':
    main()
