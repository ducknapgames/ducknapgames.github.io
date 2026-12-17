"""Compare two built copies of the site, e.g. a new build against what is live.

    python scripts/compare-site-builds.py --old <folder> [--new web/build]

<folder> holds the reference site, for example `git archive main` unpacked
(for the old static build) or files copied out of a production image. Fails if
any sitemap URL is missing or extra,
or if a page's language, direction, title, description, canonical, Open Graph
locale/URL or hreflang alternates differ. Then compares whole documents:
<head> as a set of tags (JSON-LD compared as data), <body> as the sequence of
elements, attributes and text. Whitespace, comments and attribute order are
ignored; everything a browser or crawler would see must match.

Finally checks every file the production image would serve: all of a built
folder except SvelteKit's unpublished _app/ (or, for a checkout of the old repo
layout, what its Dockerfile copied). The same set of files must exist, and
every file not compared as a page above must match: text exactly (line endings
aside), JSON as data, the sitemap's URLs and alternates, and everything else,
including static HTML such as privacy.html, byte for byte.
"""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
import argparse, html, json, re, sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
OLD = NEW = None  # set from the command line
BASE = 'https://ducknap.games'
NS = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9'}
# English-only pages copied as static files; compared byte for byte below.
STATIC_PAGES = ('/games/cyber-drive-2049/',)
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


BLOCK = {'address', 'article', 'aside', 'blockquote', 'body', 'br', 'button', 'dd', 'dialog', 'div', 'dl', 'dt',
         'figcaption', 'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hr', 'li', 'main',
         'nav', 'noscript', 'ol', 'p', 'section', 'table', 'td', 'th', 'tr', 'ul'}


def text_flow(source):
    """Visible body text with spaces between inline elements kept.

    The token comparison ignores whitespace, so this catches a lost or added
    space next to a link or <strong>. Block boundaries become | so whitespace
    between blocks (which never renders) does not count.
    """
    body = re.search(r'<body[^>]*>(.*)</body>', source, re.S)[1]
    body = re.sub(r'<!--.*?-->', '', body, flags=re.S)
    # Closing tags may wrap, as in </svg\n>.
    body = re.sub(r'<(script|style|svg)\b.*?</\1\s*>', '', body, flags=re.S)

    def tag(m):
        return '|' if m[1].lower() in BLOCK else ''
    text = re.sub(r'</?([\w:-]+)[^>]*>', tag, body)
    text = re.sub(r'\s+', ' ', html.unescape(text))
    return re.sub(r' ?\| ?', '|', text).strip()


def compare_documents(route, old, new):
    a, b = Document(old), Document(new)
    problems = []
    fa, fb = text_flow(old), text_flow(new)
    if fa != fb:
        i = next(i for i, (x, y) in enumerate(zip(fa + '\0', fb + '\0')) if x != y)
        problems.append(f'{route} text spacing differs near:\n    old {fa[max(0, i - 50):i + 30]!r}\n    new {fb[max(0, i - 50):i + 30]!r}')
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


# What the pre-SvelteKit Dockerfile copied into the web root. Used only when a
# folder is a checkout of that old repo layout (e.g. `git archive` of an old
# main), where the web root was mixed with scripts and other repo files.
LEGACY_SERVED = ['index.html', 'index.md', 'privacy.html', 'robots.txt', 'sitemap.xml', 'llms.txt', 'games.json',
                 'app-ads.txt', 'assets/', 'games/', 'privacy/', 'support/', 'ja/', 'ko/', 'de/', 'zh-Hant/', 'fr/',
                 'es/', 'pt-BR/', 'it/', 'ar/', 'th/', 'tr/', 'id/', 'pl/', 'nl/', 'vi/']
# Built but deliberately not published: the Dockerfile deletes SvelteKit's unused client folder.
NOT_PUBLISHED = ('_app/',)


def served_files(base):
    files = {p.relative_to(base).as_posix() for p in base.rglob('*') if p.is_file()}
    if (base / 'Dockerfile').is_file() and (base / 'scripts').is_dir():
        return {f for f in files if any(f == s or (s.endswith('/') and f.startswith(s)) for s in LEGACY_SERVED)}
    # A built site (web/build or an image's web root): the Dockerfile publishes
    # all of it, so every file counts.
    return {f for f in files if not f.startswith(NOT_PUBLISHED)}


def sitemap_entries(path):
    xh = '{http://www.w3.org/1999/xhtml}link'
    return {u.find('s:loc', NS).text: tuple(sorted((l.get('hreflang'), l.get('href')) for l in u.iter(xh)))
            for u in ET.parse(path).getroot()}


def compare_files(compared_pages):
    old, new = served_files(OLD), served_files(NEW)
    problems = [f'missing file {f}' for f in sorted(old - new)] + [f'extra file {f}' for f in sorted(new - old)]
    for f in sorted(old & new):
        a, b = OLD / f, NEW / f
        if f in compared_pages:
            continue  # sitemap pages were compared element by element above
        # Everything else, including static HTML such as privacy.html, below.
        if f == 'sitemap.xml':
            if sitemap_entries(a) != sitemap_entries(b):
                problems.append('sitemap.xml: URLs or alternates differ')
        elif f.endswith('.json'):
            if json.loads(a.read_text(encoding='utf-8')) != json.loads(b.read_text(encoding='utf-8')):
                problems.append(f'{f}: data differs')
        elif f.endswith(('.md', '.txt')):
            ta, tb = (x.read_text(encoding='utf-8').replace('\r\n', '\n') for x in (a, b))
            if ta != tb:
                line = next(i for i, (x, y) in enumerate(zip(ta.split('\n') + [''], tb.split('\n') + [''])) if x != y)
                problems.append(f'{f} line {line + 1}:\n    old {ta.split(chr(10))[line][:150]!r}\n    new {(tb.split(chr(10)) + [""])[line][:150]!r}')
        elif a.read_bytes() != b.read_bytes():
            problems.append(f'{f}: bytes differ')
    return problems, len(old)


def main():
    global OLD, NEW
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('--old', type=Path, required=True, help='reference site folder')
    parser.add_argument('--new', type=Path, default=ROOT / 'web' / 'build', help='site folder to check (default: web/build)')
    args = parser.parse_args()
    OLD, NEW = args.old.resolve(), args.new.resolve()
    for folder in (OLD, NEW):
        if not (folder / 'sitemap.xml').exists():
            sys.exit(f'{folder} has no sitemap.xml: is it a built site?')
    locs = [u.find('s:loc', NS).text for u in ET.parse(OLD / 'sitemap.xml').getroot()]
    want = {l[len(BASE):] for l in locs if not l[len(BASE):].startswith(STATIC_PAGES)}
    built = {'/' + p.relative_to(NEW).as_posix().removesuffix('index.html') for p in NEW.rglob('index.html')}
    built = {r for r in built if not r.startswith(STATIC_PAGES)}
    problems = [f'missing route {r}' for r in sorted(want - built)]
    problems += [f'extra route {r}' for r in sorted(built - want)]
    for route in sorted(want & built):
        old = page_file(OLD, route).read_text(encoding='utf-8')
        new = page_file(NEW, route).read_text(encoding='utf-8')
        for name, pattern in FIELDS.items():
            if field(old, pattern) != field(new, pattern):
                problems.append(f'{route} {name}: {field(old, pattern)!r} != {field(new, pattern)!r}')
        if alternates(old) != alternates(new):
            problems.append(f'{route} hreflang alternates differ')
        problems += compare_documents(route, old, new)
    compared_pages = {page_file(Path(), route).as_posix() for route in want & built}
    file_problems, files = compare_files(compared_pages)
    problems += file_problems
    if problems:
        print('\n'.join(problems[:50]))
        sys.exit(f'FAIL: {len(problems)} differences')
    print(f'PASS: {len(want)} routes match element by element, and all {files} served files match the reference site.')


if __name__ == '__main__':
    main()
