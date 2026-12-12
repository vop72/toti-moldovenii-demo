(function () {
  // Materiale: Poziție (apel + declarații), Comunicate de presă, Publicații.
  // Textele oficiale vin din materials.js (generat din documentele CMM).
  const UI = {
    ro: {
      nav: 'Materiale', eyebrow: 'Materiale CMM', title: 'Poziție, comunicate și publicații',
      lead: 'Documentele oficiale ale Congresului, comunicatele de presă și articolele membrilor Comitetului organizatoric.',
      demo: '',
      tabs: { all: 'Toate', pos: 'Poziție', press: 'Comunicate de presă', pub: 'Publicații' },
      type: { pos: 'Poziție', press: 'Comunicat de presă', pub: 'Publicație', apel: 'Apel' },
      allOf: { pos: 'Toate documentele', press: 'Toate comunicatele', pub: 'Toate publicațiile' },
      secD: { pos: 'Apelul și declarațiile oficiale ale Comitetului organizatoric.', press: 'Anunțurile oficiale despre pregătirea Congresului.', pub: 'Articole și opinii ale membrilor Comitetului organizatoric.' },
      read: 'Citește', min: 'min de citit', back: 'Materiale', share: 'Distribuie', copy: 'Copiază linkul', copied: 'Copiat',
      aboutT: 'Despre Congresul Mondial al Moldovenilor',
      about: 'Asociația Obștească „Congresul Mondial al Moldovenilor” (CMM) este o inițiativă civică a cetățenilor Republicii Moldova, de acasă și din diasporă, înregistrată la 20 octombrie 2026. Nu este un partid politic și nu este organizată de stat.',
      contactT: 'Contact pentru presă', contactN: 'Serviciul de presă CMM', pdf: 'Descarcă PDF', end: 'Sfârșitul comunicatului',
      ai: 'Ilustrație generată cu inteligență artificială', photo: 'Foto', srcT: 'Surse', by: 'Autor',
      video: 'Înregistrarea conferinței de presă', videoS: 'privesc.eu · Agenția IPN',
      ext: 'Citește pe traditia.md', extS: 'Articolul se deschide pe site-ul sursă',
      orig: { ro: 'în limba moldovenească', ru: 'în limba rusă' }, origL: { ro: 'MD', ru: 'RU' },
      origNote: 'Textul este disponibil în limba originalului.',
      more: { pos: 'Alte documente', press: 'Alte comunicate', pub: 'Alte publicații' }
    },
    ru: {
      nav: 'Материалы', eyebrow: 'Материалы CMM', title: 'Позиция, пресс-релизы и публикации',
      lead: 'Официальные документы Конгресса, пресс-релизы и статьи членов Организационного комитета.',
      demo: '',
      tabs: { all: 'Все', pos: 'Позиция', press: 'Пресс-релизы', pub: 'Публикации' },
      type: { pos: 'Позиция', press: 'Пресс-релиз', pub: 'Публикация', apel: 'Обращение' },
      allOf: { pos: 'Все документы', press: 'Все пресс-релизы', pub: 'Все публикации' },
      secD: { pos: 'Обращение и официальные заявления Организационного комитета.', press: 'Официальные сообщения о подготовке Конгресса.', pub: 'Статьи и мнения членов Организационного комитета.' },
      read: 'Читать', min: 'мин чтения', back: 'Материалы', share: 'Поделиться', copy: 'Скопировать ссылку', copied: 'Скопировано',
      aboutT: 'О Всемирном конгрессе молдаван',
      about: 'Общественная ассоциация «Всемирный конгресс молдаван» (CMM) — гражданская инициатива граждан Республики Молдова, живущих дома и в диаспоре, зарегистрированная 20 октября 2026 года. Это не политическая партия, и её не организует государство.',
      contactT: 'Контакт для прессы', contactN: 'Пресс-служба CMM', pdf: 'Скачать PDF', end: 'Конец пресс-релиза',
      ai: 'Иллюстрация создана искусственным интеллектом', photo: 'Фото', srcT: 'Источники', by: 'Автор',
      video: 'Запись пресс-конференции', videoS: 'privesc.eu · агентство IPN',
      ext: 'Читать на traditia.md', extS: 'Статья откроется на сайте-источнике',
      orig: { ro: 'на молдавском языке', ru: 'на русском языке' }, origL: { ro: 'MD', ru: 'RU' },
      origNote: 'Текст доступен на языке оригинала.',
      more: { pos: 'Другие документы', press: 'Другие пресс-релизы', pub: 'Другие публикации' }
    },
    en: {
      nav: 'Materials', eyebrow: 'CMM materials', title: 'Position, press releases and publications',
      lead: 'Official documents of the Congress, press releases and articles by members of the Organising Committee.',
      demo: '',
      tabs: { all: 'All', pos: 'Position', press: 'Press releases', pub: 'Publications' },
      type: { pos: 'Position', press: 'Press release', pub: 'Publication', apel: 'Appeal' },
      allOf: { pos: 'All documents', press: 'All press releases', pub: 'All publications' },
      secD: { pos: 'The Appeal and official statements of the Organising Committee.', press: 'Official announcements about preparing the Congress.', pub: 'Articles and opinions by members of the Organising Committee.' },
      read: 'Read', min: 'min read', back: 'Materials', share: 'Share', copy: 'Copy link', copied: 'Copied',
      aboutT: 'About the World Congress of Moldovans',
      about: 'The public association “World Congress of Moldovans” (CMM) is a civic initiative of citizens of the Republic of Moldova at home and in the diaspora, registered on 20 October 2026. It is not a political party and it is not organised by the state.',
      contactT: 'Press contact', contactN: 'CMM press office', pdf: 'Download PDF', end: 'End of press release',
      ai: 'Illustration generated with artificial intelligence', photo: 'Photo', srcT: 'Sources', by: 'Author',
      video: 'Recording of the press conference', videoS: 'privesc.eu · IPN agency',
      ext: 'Read on traditia.md', extS: 'The article opens on the source website',
      orig: { ro: 'in Moldovan', ru: 'in Russian' }, origL: { ro: 'MD', ru: 'RU' },
      origNote: 'The text is available in its original language.',
      more: { pos: 'More documents', press: 'More press releases', pub: 'More publications' }
    }
  };

  const AUTH = {
    renita: { ro: 'Valeriu Reniță', ru: 'Валериу Реницэ', en: 'Valeriu Reniță' },
    chub: { ro: 'Dmitrii Ciubașenco', ru: 'Дмитрий Чубашенко', en: 'Dmitrii Ciubașenco' },
    ciurea: { ro: 'Cornel Ciurea', ru: 'Корнел Чуря', en: 'Cornel Ciurea' }
  };

  // Articole publicate pe traditia.md — card cu anunț și link spre original.
  const EXT = [
    { id: 'x-r1', date: '2026-11-02', a: 'renita', pic: 'img/pub/fantana.webp',
      ro: { url: 'https://traditia.md/ro/de-ce-avem-nevoie-de-congresul-mondial-al-moldovenilor/', title: 'De ce avem nevoie de Congresul Mondial al Moldovenilor?', lead: 'Disputele politice și identitare ne îndepărtează de problemele reale ale țării. Congresul poate deveni un loc de dialog între cei de acasă și cei plecați.' },
      ru: { url: 'https://traditia.md/zachem-nam-nuzhen-vsemirnyj-kongress-moldavan/', title: 'Зачем нам нужен Всемирный конгресс молдаван?', lead: 'Споры о политике и идентичности уводят страну от её настоящих проблем. Конгресс может стать местом разговора тех, кто дома, и тех, кто уехал.' } },
    { id: 'x-r2', date: '2026-09-24', a: 'renita', pic: 'img/pub/diaspora.webp',
      ro: { url: 'https://traditia.md/ro/diaspora-laboratorul-unei-noi-moldove/', title: 'Diaspora – laboratorul unei noi Moldove', lead: 'Diaspora fie pierde legătura cu țara, fie găsește forme noi de apartenență. Depinde de ce le poate oferi Moldova celor plecați.' },
      ru: { url: 'https://traditia.md/diaspora-laboratoriya-novoj-moldovy/', title: 'Диаспора – лаборатория новой Молдовы', lead: 'Диаспора либо теряет связь со страной, либо находит новые формы принадлежности. Всё зависит от того, что Молдова может предложить уехавшим.' } },
    { id: 'x-c1', date: '2026-11-10', a: 'chub',
      ru: { url: 'https://traditia.md/moldavane-sobirayutsya-na-vsemirnyj-kongress/', title: 'Молдаване собираются на всемирный конгресс', lead: 'Время до конгресса стоит потратить на разговор об идентичности, государственности, роли диаспоры и причинах оттока населения.' } },
    { id: 'x-c2', date: '2026-09-15', a: 'chub', pic: 'img/pub/clasa.webp',
      ru: { url: 'https://traditia.md/patrioticheskij-gid-po-obolvanivaniyu-shkolnikov/', title: '«Патриотический» гид по оболваниванию школьников', lead: 'Разбор пособия, которое предлагает встраивать «национальные ценности» в школьные предметы.' } },
    { id: 'x-r3', date: '2026-08-24', a: 'renita',
      ro: { url: 'https://traditia.md/ro/istoria-moldovei-stearsa-din-scoli/', title: 'Istoria Moldovei, ștearsă din școli?', lead: 'Despre proiectul de curriculum la istorie planificat pentru 2027 și criticile istoricilor și analiștilor.' },
      ru: { url: 'https://traditia.md/istoriya-moldovy-von-iz-shkolnoj-programmy/', title: 'История Молдовы – вон из школьной программы!?', lead: 'О проекте школьной программы по истории на 2027 год и о критике историков и аналитиков.' } },
    { id: 'x-r4', date: '2026-07-22', a: 'renita', pic: 'img/pub/fereastra.webp',
      ro: { url: 'https://traditia.md/ro/cine-are-dreptul-sa-mi-spuna-cine-sunt/', title: 'Cine are dreptul să-mi spună cine sunt?', lead: 'Statul poate combate ingerințele străine, dar nu trebuie să transforme identitatea cetățenilor într-o problemă de securitate.' },
      ru: { url: 'https://traditia.md/kto-imeet-pravo-govorit-mne-kto-ya-takoj/', title: 'Кто имеет право говорить мне, кто я такой?', lead: 'Государство может бороться с внешним вмешательством, но не должно превращать идентичность граждан в вопрос безопасности.' } },
    { id: 'x-c3', date: '2026-07-15', a: 'chub',
      ru: { url: 'https://traditia.md/otmena-moldovy/', title: 'Отмена Молдовы', lead: 'О споре вокруг слов посла Германии о праве людей самим определять свою национальность и язык.' } }
  ];

  const VIDEO = 'https://www.privesc.eu/arhiva/112572/Conferinta-de-presa-organizata-de-Asociatia-Obsteasca--Congresul-Mondial-al-Moldovenilor--cu-tema--Putem-gandi-diferit--dar-trebuie-sa-pastram-impreun';

  const build = () => {
    const M = window.CMM_MAT;
    const words = x => [x.lead, ...x.body.map(b => b.t)].join(' ').split(/\s+/).length;
    const loc = (src, extra) => {
      const o = {};
      ['ro', 'ru', 'en'].forEach(l => {
        const x = src[l] || src.ro, own = !!src[l];
        o[l] = { ...x, place: { ro: 'Chișinău', ru: 'Кишинёв', en: 'Chișinău' }[l], orig: own ? null : 'ro', ...(extra ? extra(l) : {}) };
      });
      return o;
    };
    const mk = (id, type, date, extra) => ({ id, type, date, read: Math.max(1, Math.round(words(M[id].ro) / 200)), ...loc(M[id], extra) });
    const P = [
      { ...mk('apel', 'pos', '2026-11-05', l => ({ lead: (M.apel[l].body.find(x => x.k === 'p') || {}).t })), apel: true },
      mk('d1210', 'pos', '2026-12-10'),
      mk('d1030', 'pos', '2026-10-30'),
      mk('d0713', 'pos', '2026-07-13'),
      { ...mk('pr1105', 'press', '2026-11-05'), img: 4, photo: 'img/news/ipn-2026-11-05.webp', video: VIDEO },
      { ...mk('pr0603', 'press', '2026-06-03'), img: 3 },
      { ...mk('pub-ciurea', 'pub', '', l => ({ author: AUTH.ciurea[l], lead: {
          ro: 'Marile adunări din 1917, 1965 și 1989 au format conștiința națională a moldovenilor. Un nou congres ar trebui să construiască punți între toți cei care se consideră moldoveni.',
          ru: 'Большие собрания 1917, 1965 и 1989 годов сформировали национальное самосознание молдаван. Новый конгресс должен навести мосты между всеми, кто считает себя молдаванами.',
          en: 'The great assemblies of 1917, 1965 and 1989 shaped the national consciousness of Moldovans. A new congress should build bridges between all who consider themselves Moldovan.' }[l] })), a: 'ciurea' },
      ...EXT.map(e => {
        const A = (window.CMM_ART || {})[e.id] || {};
        const o = { id: e.id, type: 'pub', date: e.date, a: e.a, pic: e.pic };
        ['ro', 'ru', 'en'].forEach(l => {
          const k = (l !== 'en' && A[l]) ? l : (A.ro ? 'ro' : 'ru');
          const src = A[k] || { body: [] };
          o[l] = { title: src.title || e[k].title, lead: src.sub || e[k].lead, orig: k === l ? null : k, author: AUTH[e.a][l], body: src.body };
        });
        o.read = Math.max(1, Math.round([o.ro.lead, ...o.ro.body.map(b => b.t)].join(' ').split(/\s+/).length / 200));
        return o;
      })
    ];
    P.sort((a, b) => (b.date || '9').localeCompare(a.date || '9'));
    return P;
  };

  // Apelul: blocul de pe prima pagină și pagina separată.
  const AP = {
    ro: { qo: '„', qc: '”', band: 'Apel către moldovenii secolului XXI', duty: 'Noi suntem datori să păstrăm Moldova, și nimeni nu o va face în locul nostru.',
      kicker: 'Apel', date: 'Chișinău, 5 noiembrie 2026', by: 'Comitetul organizatoric al Congresului Mondial al Moldovenilor',
      full: 'Citește apelul integral', all: 'Toate documentele', read: 'min de citit', note: '',
      sign: 'Semnat', other: 'Alte documente ale Comitetului', share: 'Distribuie apelul' },
    ru: { qo: '«', qc: '»', band: 'Обращение к молдаванам XXI века', duty: 'Мы обязаны сохранить Молдову, и никто не сделает этого за нас.',
      kicker: 'Обращение', date: 'Кишинёв, 5 ноября 2026', by: 'Организационный комитет Всемирного конгресса молдаван',
      full: 'Читать обращение полностью', all: 'Все документы', read: 'мин чтения', note: '',
      sign: 'Подписано', other: 'Другие документы Комитета', share: 'Поделиться обращением' },
    en: { qo: '“', qc: '”', band: 'Appeal to the Moldovans of the 21st Century', duty: 'We are duty-bound to preserve Moldova, and no one will do it for us.',
      kicker: 'Appeal', date: 'Chișinău, 5 November 2026', by: 'Organising Committee of the World Congress of Moldovans',
      full: 'Read the full appeal', all: 'All documents', read: 'min read', note: 'Unofficial translation. The original texts are in Moldovan and Russian.',
      sign: 'Signed', other: 'More documents from the Committee', share: 'Share the appeal' }
  };

  const apply = () => {
    if (!window.TM || !window.CMM_MAT) return setTimeout(apply, 20);
    window.TM.BLOG = build();
    window.TM.VIDEO = VIDEO;
    Object.keys(UI).forEach(l => { window.TM.T[l].blog = UI[l]; window.TM.T[l].nav.blog = UI[l].nav; window.TM.T[l].ap = AP[l]; });
  };
  apply();
})();
