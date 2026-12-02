/* Adresele paginilor (URL-uri reale). Folosit de site și de scriptul de build (_src/build.py). */
(function () {
  const LANGS = ['ro', 'ru', 'en'];
  const PREFIX = { ro: '', ru: 'ru/', en: 'en/' };
  const SLUG = {
    home:        { ro: '',                     ru: '',                     en: '' },
    about:       { ro: 'despre-noi',           ru: 'o-nas',                en: 'about' },
    congress:    { ro: 'congresul-2027',       ru: 'kongress-2027',        en: 'congress-2027' },
    communities: { ro: 'comunitati',           ru: 'obshchiny',            en: 'communities' },
    numbers:     { ro: 'diaspora-in-cifre',    ru: 'diaspora-v-tsifrakh',  en: 'diaspora-in-numbers' },
    blog:        { ro: 'materiale',            ru: 'materialy',            en: 'materials' },
    apel:        { ro: 'apel',                 ru: 'obrashchenie',         en: 'appeal' },
    group:       { ro: 'grupul-de-initiativa', ru: 'initsiativnaya-gruppa', en: 'initiative-group' },
    donate:      { ro: 'sustine',              ru: 'podderzhat',           en: 'support' },
    privacy:     { ro: 'politica-de-confidentialitate', ru: 'politika-konfidentsialnosti', en: 'privacy-policy' },
    cookies:     { ro: 'politica-cookie',      ru: 'politika-cookie',      en: 'cookie-policy' },
    terms:       { ro: 'termeni-de-utilizare', ru: 'usloviya-ispolzovaniya', en: 'terms-of-use' },
    a11y:        { ro: 'accesibilitate',       ru: 'dostupnost',           en: 'accessibility' }
  };
  const PAGES = Object.keys(SLUG);
  const TITLE = {
    ro: { home: 'Congresul Mondial al Moldovenilor', about: 'Despre noi', congress: 'Congresul 2027', communities: 'Comunități', numbers: 'Diaspora în cifre', blog: 'Materiale', apel: 'Apel către moldovenii secolului XXI', group: 'Grupul de inițiativă', donate: 'Susține', privacy: 'Politica de confidențialitate', cookies: 'Politica cookie', terms: 'Termeni de utilizare', a11y: 'Declarație de accesibilitate' },
    ru: { home: 'Всемирный конгресс молдаван', about: 'О нас', congress: 'Конгресс 2027', communities: 'Общины', numbers: 'Диаспора в цифрах', blog: 'Материалы', apel: 'Обращение к молдаванам XXI века', group: 'Инициативная группа', donate: 'Поддержать', privacy: 'Политика конфиденциальности', cookies: 'Политика cookie', terms: 'Условия использования', a11y: 'Заявление о доступности' },
    en: { home: 'World Congress of Moldovans', about: 'About', congress: 'Congress 2027', communities: 'Communities', numbers: 'Diaspora in numbers', blog: 'Materials', apel: 'Appeal to the Moldovans of the 21st Century', group: 'Initiative group', donate: 'Support', privacy: 'Privacy policy', cookies: 'Cookie policy', terms: 'Terms of use', a11y: 'Accessibility statement' }
  };

  const TR = { а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'i',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',щ:'shch',ъ:'',ы:'y',ь:'',э:'e',ю:'iu',я:'ia' };
  function slugify(s) {
    s = String(s || '').toLowerCase().replace(/[а-яё]/g, c => TR[c]);
    s = s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    if (s.length > 70) s = s.slice(0, 70).replace(/-[^-]*$/, '');
    return s || 'material';
  }

  let posts = null; // id -> { lang: { slug, orig } }
  function postMap() {
    if (posts) return posts;
    const B = (window.TM && window.TM.BLOG) || [];
    if (!B.length) return {};
    posts = {};
    const used = { ro: {}, ru: {}, en: {} };
    B.filter(p => !p.apel && !p.ext).forEach(p => {
      const m = {};
      LANGS.forEach(l => {
        const x = p[l] || {}, src = x.orig && p[x.orig] ? p[x.orig] : x;
        let s = slugify(src.title), n = 2;
        while (used[l][s]) s = slugify(src.title) + '-' + n++;
        used[l][s] = p.id;
        m[l] = { slug: s, orig: x.orig || null };
      });
      posts[p.id] = m;
    });
    return posts;
  }

  // Calea relativă (fără / la început), de ex. "ru/o-nas/".
  function url(page, lang, post) {
    lang = LANGS.includes(lang) ? lang : 'ro';
    if (page === 'post') {
      const m = postMap()[post];
      return m ? PREFIX[lang] + SLUG.blog[lang] + '/' + m[lang].slug + '/' : PREFIX[lang] + SLUG.blog[lang] + '/';
    }
    const s = (SLUG[page] || SLUG.home)[lang];
    return PREFIX[lang] + (s ? s + '/' : '');
  }

  // Calea relativă -> { page, lang, post } sau null.
  function match(path) {
    const parts = String(path || '').split(/[?#]/)[0].split('/').filter(Boolean).map(decodeURIComponent);
    let lang = 'ro';
    if (parts[0] === 'ru' || parts[0] === 'en') lang = parts.shift();
    if (!parts.length) return { page: 'home', lang, post: null };
    if (parts.length === 2 && parts[0] === SLUG.blog[lang]) {
      const P = postMap();
      const id = Object.keys(P).find(k => P[k][lang].slug === parts[1]);
      return id ? { page: 'post', lang, post: id } : null;
    }
    if (parts.length !== 1) return null;
    const page = PAGES.find(k => SLUG[k][lang] === parts[0]);
    return page ? { page, lang, post: null } : null;
  }

  // Versiunea originală a unui material netradus (pentru canonical).
  function origLang(post, lang) { const m = postMap()[post]; return m && m[lang].orig; }

  function all() {
    const r = [];
    LANGS.forEach(lang => {
      PAGES.forEach(page => r.push({ page, lang, post: null }));
      Object.keys(postMap()).forEach(post => r.push({ page: 'post', lang, post }));
    });
    return r;
  }

  window.CMM_R = { LANGS, PAGES, TITLE, url, match, origLang, all, slugify };
})();
