# Cum se editează site-ul

- Sursa paginilor: `_src/template.html` (șablonul) + fișierele `*.js` din rădăcină (texte, materiale).
- Adresele (slug-urile) paginilor: `routes.js`.
- După orice modificare: `python3 _src/build.py` — regenerează `index.html`, `ru/…`, `en/…`, `materiale/…`, `sitemap.xml`.
- La lansarea pe domeniu: în `_src/build.py` schimbați `SITE = 'https://cmm.md/'` și `NOINDEX = False`, apoi rulați build-ul.
- Nu editați direct fișierele `index.html` generate — se suprascriu la build.
