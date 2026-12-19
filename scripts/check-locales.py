"""Check localization coverage, crawlable alternates and translated dynamic UI."""
from pathlib import Path
import os
from html.parser import HTMLParser
from html import unescape
from urllib.parse import urlsplit
import json,re,importlib.util
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('site_i18n',ROOT/'scripts'/'site_i18n.py')
build=importlib.util.module_from_spec(spec);spec.loader.exec_module(build)
# The built site to check or read: web/build (run `npm run build` in web/ first),
# or another folder via the SITE_ROOT environment variable.
SITE = Path(os.environ.get('SITE_ROOT', ROOT / 'web' / 'build')).resolve()
class Page(HTMLParser):
    def __init__(self,text):
        super().__init__();self.tags=[];self.main=False;self.skip=0;self.text=[];self.feed(text)
    def handle_starttag(self,tag,attrs):
        self.tags.append((tag,dict(attrs)))
        if tag=='main':self.main=True
        if tag in {'svg','script','style'}:self.skip+=1
    def handle_endtag(self,tag):
        if tag=='main':self.main=False
        if tag in {'svg','script','style'}:self.skip=max(0,self.skip-1)
    def handle_data(self,s):
        if self.main and not self.skip and s.strip():self.text.append(build.norm(s))
codes=[x[0] for x in build.LANGUAGES];keys={x['key'] for x in build.CATALOG}
for code in codes:
    data={x['key']:x['en'] for x in build.CATALOG} if code=='en' else json.loads((ROOT/'i18n'/'translations'/f'{code}.json').read_text(encoding='utf-8-sig'))
    assert set(data)==keys, f'{code}: catalog key mismatch'
    assert all(isinstance(v,str) and v.strip() for v in data.values()),code
    assert all('{name}' in data[x['key']] for x in build.CATALOG if '{name}' in x['en']),code
    assert not any(re.search('[\u202a-\u202e\u2066-\u2069]',v) for v in data.values()),f'{code}: hidden bidi controls'
    for page,route in zip(build.PAGES,build.ROUTES):
        path=SITE/(page if code=='en' else code+'/'+page)
        text=path.read_text(encoding='utf-8'); parsed=Page(text)
        # Translated postpositions can replace source punctuation after a link.
        # Languages that separate words must retain that boundary in the HTML.
        if code in {'en','de','fr','es','pt-BR','it','nl','pl','tr','id','vi','ar'}:
            for tail in re.findall(r'</a>([^<]+)',text):
                tail=unescape(tail)
                assert not tail[0].isalpha(),f'{path}: missing word separator after link: {tail[:50]}'
        html=next(a for tag,a in parsed.tags if tag=='html')
        assert html['lang']==code and html['dir']==('rtl' if code=='ar' else 'ltr'),path
        alternates={a['hreflang']:a['href'] for tag,a in parsed.tags if tag=='link' and 'hreflang' in a}
        assert set(alternates)==set(codes)|{'x-default'},path
        for lc,target in alternates.items():
            assert target==build.BASE+build.localized(route,'en' if lc=='x-default' else lc),(path,lc)
        options=[a for tag,a in parsed.tags if tag=='a' and 'data-language' in a]
        assert len(options)==16 and sum(a.get('aria-current')=='true' for a in options)==1,path
        assert all(a['href']==build.localized(route,a['data-language']) for a in options),path
        footer=re.search(r'<div class="footer-links">(.*?)</div>',text,re.S)
        assert footer and f'href="{build.localized("/privacy/website/",code)}"' in footer[1],f'{path}: footer must link to website privacy'
        if page=='privacy/website/index.html':
            assert path.with_suffix('.md').exists(),f'{path}: missing readable policy alternate'
        if page in {'games/whose-stuff/privacy/index.html','games/farm-pals-forever/privacy/index.html'}:
            assert data[build.KEYS['Read the website privacy policy']] in parsed.text,f'{path}: missing website-policy reference'
        dictionary=json.loads(re.search(r'<script type="application/json" id="site-translations">(.*?)</script>',text,re.S)[1])
        for name in ['Switch to light mode','Switch to dark mode','Based on your browser']:
            assert dictionary[name]==data[build.KEYS[name]],(path,name)
        if page=='index.html':
            # Portal homepage: translated filter chips and a card for every game.
            filters=re.findall(r'<button[^>]+class="filter"[^>]*>(.*?)</button',text,re.S)
            assert [build.norm(x) for x in filters]==[data[k] for k in ['s355','s356','s357','s378','s359','s360']],path
            if code!='en':
                # Hidden UI (empty-state message, JS-only filter chips) must stay out of the plain text.
                md=path.with_suffix('.md').read_text(encoding='utf-8')
                assert data['s363'] not in md,f'{path}: hidden empty-state message in Markdown'
                assert ' '.join(data[k] for k in ['s355','s356','s357','s378','s359','s360']) not in md,f'{path}: hidden filter chips in Markdown'
            assert 'farm-pals' not in text.lower(),f'{path}: hidden game on the homepage'
            cards=re.findall(r'<a class="portal-card" href="([^"]+)"',text)
            assert cards==[build.localized(f'/games/{g}/',code) for g in ['cyber-drive-2049','fox-on-ice','whose-stuff']],path
        if page.startswith('games/') and page.count('/')==2:
            assert f'<dt>{data["s364"]}</dt>' in text,f'{path}: untranslated game facts'
        for s in parsed.text:
            key=build.KEYS.get(s)
            if code!='en' and key:
                assert data[key]==s,f'{path}: untranslated main text {s[:90]}'
        if code!='en':assert path.with_suffix('.md').exists(),path
print(f'PASS: 16 complete catalogs; {len(codes)*len(build.PAGES)} pages; RTL, localized routes, reciprocal alternates, portal filters, game facts, theme copy and plain-text pages.')
