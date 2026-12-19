"""Shared language and route facts for the Python checks.

The site itself is built by SvelteKit (web/); its language list lives in
web/src/lib/i18n/languages.ts and its routes in web/src/lib/site/pages.ts.
Keep these lists in step with those files.
"""
from html import unescape
from pathlib import Path
import json
import re

ROOT = Path(__file__).resolve().parents[1]
BASE = 'https://ducknap.games'
LANGUAGES = [
 ('en','English','English','en_US'),('ja','日本語','Japanese','ja_JP'),
 ('ko','한국어','Korean','ko_KR'),('de','Deutsch','German','de_DE'),
 ('zh-Hant','繁體中文','Traditional Chinese','zh_TW'),('fr','Français','French','fr_FR'),
 ('es','Español','Spanish','es_ES'),('pt-BR','Português (Brasil)','Portuguese (Brazil)','pt_BR'),
 ('it','Italiano','Italian','it_IT'),('ar','العربية','Arabic','ar_AR'),
 ('th','ไทย','Thai','th_TH'),('tr','Türkçe','Turkish','tr_TR'),
 ('id','Bahasa Indonesia','Indonesian','id_ID'),('pl','Polski','Polish','pl_PL'),
 ('nl','Nederlands','Dutch','nl_NL'),('vi','Tiếng Việt','Vietnamese','vi_VN')]
CATALOG = json.loads((ROOT/'i18n'/'source.json').read_text(encoding='utf-8'))
KEYS = {x['en']: x['key'] for x in CATALOG}
# Built page files, relative to a language root, in the old template order.
PAGES = [
    'games/cyber-drive-2049/index.html',
    'games/farm-pals-forever/index.html', 'games/farm-pals-forever/privacy/index.html',
    'games/fox-on-ice/index.html', 'games/whose-stuff/delete-data/index.html',
    'games/whose-stuff/index.html', 'games/whose-stuff/privacy/index.html',
    'index.html', 'privacy/index.html', 'privacy/website/index.html', 'support/index.html',
]
ROUTES = ['/' if p == 'index.html' else '/' + p.removesuffix('index.html') for p in PAGES]


def norm(s):
    return re.sub(r'\s+', ' ', unescape(s)).strip()


def localized(route, code):
    return route if code == 'en' else '/' + code + route
