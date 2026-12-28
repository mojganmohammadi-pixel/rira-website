"""Writes sitemap.xml: every page, in each language it really has.
Run from the site folder after adding a page:  python3 tools/sitemap.py"""
import glob
import re

SITE = 'https://rirastudio.art/'
SKIP = {'404.html', 'sand.html'}


def languages(page):
    if page == 'index.html':
        return ['en', 'fa', 'it', 'fr']
    main = re.search(r'<main.*?</main>', open(page, encoding='utf-8').read(), re.S)[0]
    if 'data-i18n="full"' in main:
        return ['en', 'fa', 'it', 'fr']
    if main.startswith('<main class="two english"'):   # only the labels are translated, the text is in English
        return ['en']
    return ['en', 'fa'] if 'lang="fa"' in main else ['en']


def address(page, lang):
    return SITE + ('' if page == 'index.html' else page) + ('' if lang == 'en' else '?lang=' + lang)


out = ['<?xml version="1.0" encoding="UTF-8"?>',
       '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
for page in sorted(set(glob.glob('*.html')) - SKIP, key=lambda p: (p != 'index.html', p)):
    langs = languages(page)
    links = ''.join(f'<xhtml:link rel="alternate" hreflang="{l}" href="{address(page, l)}"/>' for l in langs)
    links += f'<xhtml:link rel="alternate" hreflang="x-default" href="{address(page, "en")}"/>'
    for l in langs:
        out.append(f'<url><loc>{address(page, l)}</loc>{links if len(langs) > 1 else ""}</url>')
out.append('</urlset>')
open('sitemap.xml', 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print(len(out) - 3, 'addresses')
