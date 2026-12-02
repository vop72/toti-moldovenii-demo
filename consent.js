/* Banner de consimțământ cookie + încărcarea serviciilor de statistică/marketing.
   Completați ID-urile mai jos. Un ID gol = serviciul nu se încarcă deloc.
   Nimic nu se încarcă până nu există acordul vizitatorului (categoria respectivă). */
(function () {
  const CFG = {
    GA4_ID: '',        // Google Analytics 4, ex. 'G-XXXXXXXXXX'
    YM_ID: '',         // Yandex Metrica, ex. '12345678'
    FB_PIXEL_ID: '',   // Meta Pixel, ex. '123456789012345' (opțional)
    VERSION: 1,        // măriți ca să cereți din nou acordul tuturor
    MAX_AGE_DAYS: 365
  };
  const KEY = 'cmm_consent';
  const hasMkt = () => !!CFG.FB_PIXEL_ID;

  const TXT = {
    ro: { title: 'Cookie-uri pe CMM.md', text: 'Folosim cookie-uri necesare pentru funcționarea site-ului și, doar cu acordul tău, cookie-uri de statistică (Google Analytics, Yandex Metrica){MKT}. Poți schimba alegerea oricând din subsolul site-ului.', mktT: ' și marketing (Meta Pixel)', more: 'Politica cookie', accept: 'Accept toate', reject: 'Refuz', settings: 'Setări', save: 'Salvează alegerea', nec: 'Necesare', necD: 'Păstrează alegerea ta. Mereu active.', stat: 'Statistică', statD: 'Google Analytics, Yandex Metrica — câți vizitatori avem și ce pagini citesc.', mkt: 'Marketing', mktD: 'Meta Pixel — măsurarea campaniilor din Facebook și Instagram.', always: 'Mereu active', close: 'Închide' },
    ru: { title: 'Cookie на CMM.md', text: 'Мы используем необходимые cookie для работы сайта и, только с вашего согласия, cookie статистики (Google Analytics, Яндекс Метрика){MKT}. Изменить выбор можно в любой момент внизу сайта.', mktT: ' и маркетинга (Meta Pixel)', more: 'Политика cookie', accept: 'Принять все', reject: 'Отказаться', settings: 'Настройки', save: 'Сохранить выбор', nec: 'Необходимые', necD: 'Хранят ваш выбор. Всегда включены.', stat: 'Статистика', statD: 'Google Analytics, Яндекс Метрика — сколько у нас посетителей и что они читают.', mkt: 'Маркетинг', mktD: 'Meta Pixel — измерение кампаний в Facebook и Instagram.', always: 'Всегда включены', close: 'Закрыть' },
    en: { title: 'Cookies on CMM.md', text: 'We use necessary cookies to run the site and, only with your consent, statistics cookies (Google Analytics, Yandex Metrica){MKT}. You can change your choice at any time from the site footer.', mktT: ' and marketing cookies (Meta Pixel)', more: 'Cookie policy', accept: 'Accept all', reject: 'Decline', settings: 'Settings', save: 'Save choice', nec: 'Necessary', necD: 'Store your choice. Always on.', stat: 'Statistics', statD: 'Google Analytics, Yandex Metrica — how many visitors we have and what they read.', mkt: 'Marketing', mktD: 'Meta Pixel — measuring Facebook and Instagram campaigns.', always: 'Always on', close: 'Close' }
  };

  function read() {
    try {
      const c = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!c || c.v !== CFG.VERSION || Date.now() - c.ts > CFG.MAX_AGE_DAYS * 864e5) return null;
      return c;
    } catch (e) { return null; }
  }
  function write(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} }

  // ---- încărcarea serviciilor ----
  const loaded = {};
  function script(src) { const s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); }
  function loadGA(c) {
    if (!CFG.GA4_ID || loaded.ga) return; loaded.ga = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: c.m ? 'granted' : 'denied', ad_user_data: c.m ? 'granted' : 'denied', ad_personalization: c.m ? 'granted' : 'denied' });
    gtag('js', new Date());
    gtag('config', CFG.GA4_ID);
    script('https://www.googletagmanager.com/gtag/js?id=' + CFG.GA4_ID);
  }
  function loadYM() {
    if (!CFG.YM_ID || loaded.ym) return; loaded.ym = true;
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = 1 * new Date();
    script('https://mc.yandex.ru/metrika/tag.js');
    ym(Number(CFG.YM_ID), 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: false });
  }
  function loadFB() {
    if (!CFG.FB_PIXEL_ID || loaded.fb) return; loaded.fb = true;
    const n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!window._fbq) window._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
    script('https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', CFG.FB_PIXEL_ID); fbq('track', 'PageView');
  }
  function run(c) { if (!c) return; if (c.a) { loadGA(c); loadYM(); } if (c.m) loadFB(); }

  // Site-ul schimbă paginile fără reîncărcare: trimitem vizualizările către Yandex și Meta (GA4 le prinde singur).
  let lastUrl = location.href;
  function onNav() {
    if (location.href === lastUrl) return;
    const ref = lastUrl; lastUrl = location.href;
    setTimeout(() => {
      if (loaded.ym && window.ym) ym(Number(CFG.YM_ID), 'hit', location.href, { title: document.title, referer: ref });
      if (loaded.fb && window.fbq) fbq('track', 'PageView');
    }, 50);
  }
  ['pushState', 'replaceState'].forEach(m => { const o = history[m]; history[m] = function () { const r = o.apply(this, arguments); onNav(); return r; }; });
  window.addEventListener('popstate', onNav);

  function clearCookies() {
    const names = document.cookie.split(';').map(s => s.split('=')[0].trim()).filter(n => /^(_ga|_gid|_gat|_ym|_fbp|_fbc)/.test(n));
    const host = location.hostname, parts = host.split('.');
    const domains = ['', host];
    for (let i = 1; i < parts.length - 1; i++) domains.push('.' + parts.slice(i).join('.'));
    names.forEach(n => domains.forEach(d => { document.cookie = n + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : ''); }));
  }

  function decide(a, m) {
    const prev = read();
    const c = { v: CFG.VERSION, ts: Date.now(), a: !!a, m: !!m && hasMkt() };
    write(c);
    hide();
    if (prev && ((prev.a && !c.a) || (prev.m && !c.m))) { clearCookies(); location.reload(); return; }
    run(c);
  }

  // ---- interfața ----
  const css = `
#cmm-cc{position:fixed;left:0;right:0;bottom:0;z-index:1000;padding:16px;display:flex;justify-content:center;pointer-events:none;font-family:'Onest',system-ui,sans-serif}
#cmm-cc .cc-box{pointer-events:auto;width:100%;max-width:980px;background:#fff;color:#1A2440;border-top:3px solid #A3182B;box-shadow:0 12px 40px rgba(26,36,64,.22);border-radius:2px;padding:22px 24px;display:flex;flex-direction:column;gap:16px}
#cmm-cc .cc-t{margin:0;font-family:'Cormorant Garamond',serif;font-weight:600;font-size:24px;line-height:1.1}
#cmm-cc p{margin:0;font-size:15px;line-height:1.55;color:#353E52}
#cmm-cc a{color:#A3182B}
#cmm-cc .cc-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
#cmm-cc button{font:inherit;font-size:15px;font-weight:500;min-height:46px;padding:0 22px;border-radius:2px;cursor:pointer;border:1px solid #1A2440;background:#fff;color:#1A2440}
#cmm-cc button.cc-pri{background:#A3182B;border-color:#A3182B;color:#fff}
#cmm-cc button.cc-link{border:0;padding:0 4px;background:none;text-decoration:underline;text-underline-offset:3px;min-height:46px}
#cmm-cc button:focus-visible{outline:2px solid #F0B323;outline-offset:2px}
#cmm-cc .cc-opts{display:flex;flex-direction:column;border-top:1px solid #E4E1DB}
#cmm-cc .cc-opt{display:flex;gap:16px;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid #E4E1DB}
#cmm-cc .cc-opt b{display:block;font-weight:600;font-size:15px}
#cmm-cc .cc-opt span{font-size:13px;color:#555E72}
#cmm-cc .cc-sw{position:relative;flex:0 0 auto;width:46px;height:26px}
#cmm-cc .cc-sw input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer}
#cmm-cc .cc-sw i{position:absolute;inset:0;border-radius:13px;background:#C9C6C0;transition:background .2s;pointer-events:none}
#cmm-cc .cc-sw i:after{content:'';position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .2s}
#cmm-cc .cc-sw input:checked+i{background:#A3182B}
#cmm-cc .cc-sw input:checked+i:after{transform:translateX(20px)}
#cmm-cc .cc-sw input:disabled+i{opacity:.55}
#cmm-cc .cc-sw input:focus-visible+i{outline:2px solid #F0B323;outline-offset:2px}
@media (max-width:640px){#cmm-cc{padding:0}#cmm-cc .cc-box{padding:18px 16px;gap:12px}#cmm-cc .cc-row button:not(.cc-link){flex:1 1 40%}}
`;
  let root = null, detailed = false;
  const lang = () => { const l = (document.documentElement.lang || 'ro').slice(0, 2); return TXT[l] ? l : 'ro'; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function policyUrl(l) {
    const u = window.CMM_R ? window.CMM_R.url('cookies', l) : '';
    return (window.CMM_BASE || '') + u;
  }
  function render() {
    if (!root) return;
    const l = lang(), t = TXT[l], c = read() || { a: false, m: false };
    const sw = (id, on, dis) => `<label class="cc-sw"><input type="checkbox" id="${id}" ${on ? 'checked' : ''} ${dis ? 'disabled' : ''}><i></i></label>`;
    const opt = (id, name, d, on, dis) => `<div class="cc-opt"><label for="${id}"><b>${esc(name)}</b><span>${esc(d)}</span></label>${sw(id, on, dis)}</div>`;
    root.innerHTML = `<div class="cc-box" role="dialog" aria-modal="false" aria-labelledby="cc-t" lang="${l}">
      <h2 class="cc-t" id="cc-t">${esc(t.title)}</h2>
      <p>${esc(t.text.replace('{MKT}', hasMkt() ? t.mktT : ''))} <a href="${esc(policyUrl(l))}">${esc(t.more)}</a></p>
      ${detailed ? `<div class="cc-opts">${opt('cc-nec', t.nec, t.necD, true, true)}${opt('cc-stat', t.stat, t.statD, c.a)}${hasMkt() ? opt('cc-mkt', t.mkt, t.mktD, c.m) : ''}</div>` : ''}
      <div class="cc-row">
        <button type="button" class="cc-pri" data-a="accept">${esc(t.accept)}</button>
        <button type="button" data-a="reject">${esc(t.reject)}</button>
        ${detailed ? `<button type="button" data-a="save">${esc(t.save)}</button>` : `<button type="button" class="cc-link" data-a="settings">${esc(t.settings)}</button>`}
      </div></div>`;
  }
  function show(det) {
    if (!root) {
      const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
      root = document.createElement('div'); root.id = 'cmm-cc'; document.body.appendChild(root);
      root.addEventListener('click', e => {
        const b = e.target.closest('button[data-a]'); if (!b) return;
        const a = b.getAttribute('data-a');
        if (a === 'accept') decide(true, true);
        else if (a === 'reject') decide(false, false);
        else if (a === 'settings') { detailed = true; render(); const f = root.querySelector('#cc-stat'); if (f) f.focus(); }
        else if (a === 'save') { const s = root.querySelector('#cc-stat'), m = root.querySelector('#cc-mkt'); decide(s && s.checked, m && m.checked); }
      });
      new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }
    detailed = !!det; root.style.display = ''; render();
  }
  function hide() { if (root) root.style.display = 'none'; }

  window.CMM_CONSENT = { open: () => show(true), get: read, config: CFG };

  const c = read();
  if (c) run(c);
  const start = () => { if (!read() && !navigator.webdriver) show(false); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
