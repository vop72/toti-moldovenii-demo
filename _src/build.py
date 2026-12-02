"""Generează paginile statice ale site-ului din _src/template.html.

Rulare (din rădăcina repo-ului):  python3 _src/build.py
Pentru domeniul final schimbați SITE mai jos (de ex. https://cmm.md/) și rulați din nou.
"""
import asyncio, html, json, os, re, shutil, socketserver, threading, http.server
from pathlib import Path
from playwright.async_api import async_playwright

SITE = 'https://vop72.github.io/toti-moldovenii-demo/'
NOINDEX = True  # demo: paginile nu se indexează
ROOT = Path(__file__).resolve().parent.parent
TPL = (ROOT / '_src' / 'template.html').read_text()
HL = {'ro': 'ro-MD', 'ru': 'ru', 'en': 'en'}
OG_LOCALE = {'ro': 'ro_MD', 'ru': 'ru_RU', 'en': 'en_GB'}

GRAB = r"""() => {
  const root = document.getElementById('dc-root');
  const main = root.cloneNode(true);
  main.querySelectorAll('iframe').forEach(f => f.removeAttribute('src'));
  const h1 = root.querySelector('h1');
  let desc = '';
  const ps = [...root.querySelectorAll('p')].filter(p => !p.closest('header') && !p.closest('footer'));
  for (const p of ps) { const t = p.innerText.replace(/\s+/g, ' ').trim(); if (t.length > 60) { desc = t; break; } }
  if (desc.length > 160) desc = desc.slice(0, 157).replace(/\s+\S*$/, '') + '…';
  const img = [...root.querySelectorAll('img')].map(i => i.getAttribute('src')).find(s => s && /^img\/(pub|news)\//.test(s));
  return { html: main.innerHTML, title: document.title, desc, h1: h1 ? h1.innerText : '', img: img || '' };
}"""


class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


def serve():
    os.chdir(ROOT)
    srv = socketserver.TCPServer(('127.0.0.1', 0), Q)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


def page_html(r, info, routes_meta):
    path, lang = r['url'], r['lang']
    depth = path.count('/')
    base = '../' * depth or './'
    canon = SITE + (r['canon'] if r['canon'] is not None else path)
    e = lambda x: html.escape(x, quote=True)
    meta = [
        f'<title>{e(info["title"])}</title>',
        f'<meta name="description" content="{e(info["desc"])}">',
        f'<link rel="canonical" href="{e(canon)}">',
    ]
    if NOINDEX:
        meta.append('<meta name="robots" content="noindex">')
    for l, u in r['alts'].items():
        meta.append(f'<link rel="alternate" hreflang="{HL[l]}" href="{e(SITE + u)}">')
    if 'ro' in r['alts']:
        meta.append(f'<link rel="alternate" hreflang="x-default" href="{e(SITE + r["alts"]["ro"])}">')
    meta += [
        f'<meta property="og:type" content="{"article" if r["page"] == "post" else "website"}">',
        f'<meta property="og:site_name" content="Congresul Mondial al Moldovenilor">',
        f'<meta property="og:title" content="{e(info["title"])}">',
        f'<meta property="og:description" content="{e(info["desc"])}">',
        f'<meta property="og:url" content="{e(canon)}">',
        f'<meta property="og:locale" content="{OG_LOCALE[lang]}">',
    ]
    og = info['img'] or 'img/cmm-logo-320.png'
    jpg = re.sub(r'\.webp$', '.jpg', og)
    if (ROOT / jpg).exists(): og = jpg
    info['img'] = og
    if info['img']:
        meta.append(f'<meta property="og:image" content="{e(SITE + info["img"])}">')
    out = TPL.replace('<html>', f'<html lang="{lang}">', 1)
    out = out.replace('<base href="./" id="cmm-base">', f'<base href="{base}" id="cmm-base">', 1)
    out = out.replace('<!--cmm-meta-->', '\n'.join(meta), 1)
    out = out.replace('<!--cmm-ssr-->', f'<div id="ssr">{info["html"]}</div>\n', 1)
    return out


async def main():
    srv = serve()
    port = srv.server_address[1]
    (ROOT / 'index.html').write_text(TPL)  # pentru randare
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 1440, 'height': 900})
        await pg.goto(f'http://127.0.0.1:{port}/')
        await pg.wait_for_function('window.__cmm && window.TM && window.CMM_R')
        routes = await pg.evaluate("""() => CMM_R.all().map(r => {
            const url = CMM_R.url(r.page, r.lang, r.post);
            const orig = r.page === 'post' ? CMM_R.origLang(r.post, r.lang) : null;
            const alts = {};
            CMM_R.LANGS.forEach(l => { if (r.page !== 'post' || !CMM_R.origLang(r.post, l)) alts[l] = CMM_R.url(r.page, l, r.post); });
            return { ...r, url, canon: orig ? CMM_R.url(r.page, orig, r.post) : null, alts: orig ? {} : alts };
        })""")
        # paginile vechi generate: ștergem directoarele de limbă/pagini înainte de scriere
        for r in routes:
            top = r['url'].split('/')[0]
            if top and (ROOT / top / 'index.html').exists() and top not in ('img', '_src'):
                shutil.rmtree(ROOT / top)
        written = []
        for r in routes:
            await pg.evaluate("r => { window.__cmm.setState({ page: r.page, post: r.post, lang: r.lang, menu: false, langOpen: false, btype: 'all', copied: null }); window.scrollTo(0, 0); }", r)
            await pg.wait_for_timeout(250)
            info = await pg.evaluate(GRAB)
            out = ROOT / r['url'] / 'index.html' if r['url'] else ROOT / 'index.html'
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(page_html(r, info, routes))
            written.append(r)
            print(f"{r['url'] or '/':70s} {info['title'][:60]}")
        await b.close()
    srv.shutdown()

    # sitemap: doar paginile canonice
    urls = [r for r in written if r['canon'] is None]
    sm = ['<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for r in urls:
        sm.append(f'  <url><loc>{SITE + r["url"]}</loc>')
        for l, u in r['alts'].items():
            sm.append(f'    <xhtml:link rel="alternate" hreflang="{HL[l]}" href="{SITE + u}"/>')
        sm.append('  </url>')
    sm.append('</urlset>')
    (ROOT / 'sitemap.xml').write_text('\n'.join(sm) + '\n')
    (ROOT / 'robots.txt').write_text('User-agent: *\nDisallow: /\n' if NOINDEX else f'User-agent: *\nDisallow: /_src/\nSitemap: {SITE}sitemap.xml\n')
    print(len(written), 'pagini,', len(urls), 'în sitemap')


asyncio.run(main())
