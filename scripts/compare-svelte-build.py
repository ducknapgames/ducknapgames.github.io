"""Compare the SvelteKit build (web/build) with the current static site.

Run after `npm run build` in web/. Fails if any sitemap URL is missing or extra,
or if a page's language, direction, title, description, canonical, Open Graph
locale/URL or hreflang alternates differ. Page bodies are not compared yet.
"""
from pathlib import Path
import html, re, sys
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
    if problems:
        print('\n'.join(problems[:50]))
        sys.exit(f'FAIL: {len(problems)} differences')
    print(f'PASS: {len(want)} routes; lang, dir, title, description, canonical, og:locale, og:url and hreflang match.')


if __name__ == '__main__':
    main()
