(function () {
  // Membrii Comitetului organizatoric al CMM — sursa: lista oficială trimisă de client (RO + RU).
  const people = {
    ro: [
      ['Badan Sergiu', 'Blogger politic, creator de conținut și activist civic'],
      ['Carpinschi Dina', 'Activistă civică, vloggeriță și creatoare de conținut digital'],
      ['Ciubașenco Dmitrii', 'Jurnalist, politolog, analist politic și om politic'],
      ['Ciurea Cornel', 'Politolog, analist politic, publicist și fost om politic'],
      ['Guțu Ion', 'Fost viceprim-ministru, fost deputat în Parlamentul Republicii Moldova, doctor habilitat în științe economice'],
      ['Josu Victor', 'Jurnalist, politolog, publicist și teatrolog'],
      ['Kuciuk Valeriu', 'Președinte al Institutului Justiției Constituționale, doctor în drept, lector universitar'],
      ['Lupan Ion', 'Jurnalist, sociolog și traducător'],
      ['Margineanu Elena', 'Conferențiar universitar la ULIM, doctor în drept'],
      ['Mîra Victor', 'Președinte al Asociației Veteranilor din sectorul Ciocana, municipiul Chișinău'],
      ['Moroz Vitalie', 'Blogger și creator de conținut, preocupat de istoria și filologia moldovenească'],
      ['Olenițchii Ghenadii', 'Ofițer în retragere'],
      ['Pulbere Dumitru', 'Fost președinte al Curții Constituționale, fost deputat în Parlamentul Republicii Moldova'],
      ['Reniță Valeriu', 'Jurnalist, publicist, comentator politic, scriitor și fost demnitar de stat'],
      ['Sandul Alexandru', 'Om de afaceri'],
      ['Țvircun Victor', 'Ambasador, fost ministru al Educației, doctor habilitat în științe istorice și pedagogie, profesor universitar'],
      ['Vatav Grigore', 'Președinte al Asociației Veteranilor de Război și Muncă din raionul Dubăsari și al Asociației Istoricilor „Meleag Natal” din Republica Moldova']
    ],
    ru: [
      ['Бадан Серджиу', 'Политический блогер, автор контента, общественный активист'],
      ['Карпински Дина', 'Общественная активистка, видеоблогер, автор цифрового контента'],
      ['Чубашенко Дмитрий', 'Журналист, политолог, политический аналитик, политический деятель'],
      ['Чуря Корнел', 'Политолог, политический аналитик, публицист, бывший политический деятель'],
      ['Гуцу Ион', 'Бывший вице-премьер, бывший депутат Парламента Республики Молдова, доктор хабилитат экономических наук'],
      ['Жосу Виктор', 'Журналист, политолог, публицист, театровед'],
      ['Кучук Валериу', 'Председатель Института конституционной юстиции, доктор права, университетский преподаватель'],
      ['Лупан Ион', 'Журналист, социолог, переводчик'],
      ['Мэржиняну Елена', 'Доцент Международного независимого университета Молдовы (ULIM), доктор права'],
      ['Мыра Виктор', 'Председатель Ассоциации ветеранов сектора Чокана, муниципий Кишинёв'],
      ['Мороз Виталий', 'Блогер, автор контента по молдавской истории и филологии'],
      ['Оленицкий Геннадий', 'Офицер в отставке'],
      ['Пулбере Думитру', 'Бывший председатель Конституционного суда, бывший депутат Парламента Республики Молдова'],
      ['Реницэ Валериу', 'Журналист, публицист, политический обозреватель, писатель, бывший государственный деятель'],
      ['Сандул Александр', 'Предприниматель'],
      ['Цвиркун Виктор', 'Посол, бывший министр образования, доктор хабилитат исторических и педагогических наук, профессор университета'],
      ['Ватав Григорий', 'Председатель Ассоциации ветеранов войны и труда Дубоссарского района и Ассоциации историков «Родной край» Республики Молдова']
    ],
    en: [
      ['Sergiu Badan', 'Political blogger, content creator and civic activist'],
      ['Dina Carpinschi', 'Civic activist, vlogger and digital content creator'],
      ['Dmitrii Ciubașenco', 'Journalist, political scientist, political analyst and politician'],
      ['Cornel Ciurea', 'Political scientist, political analyst, columnist and former politician'],
      ['Ion Guțu', 'Former Deputy Prime Minister, former Member of the Parliament of the Republic of Moldova, Doctor Habilitatus in Economics'],
      ['Victor Josu', 'Journalist, political scientist, columnist and theatre critic'],
      ['Valeriu Kuciuk', 'President of the Institute of Constitutional Justice, PhD in Law, university lecturer'],
      ['Ion Lupan', 'Journalist, sociologist and translator'],
      ['Elena Margineanu', 'Associate Professor at ULIM (Free International University of Moldova), PhD in Law'],
      ['Victor Mîra', 'Chair of the Veterans’ Association of Ciocana district, Chișinău'],
      ['Vitalie Moroz', 'Blogger and content creator focused on Moldovan history and philology'],
      ['Ghenadii Olenițchii', 'Retired officer'],
      ['Dumitru Pulbere', 'Former President of the Constitutional Court, former Member of the Parliament of the Republic of Moldova'],
      ['Valeriu Reniță', 'Journalist, columnist, political commentator, writer and former state official'],
      ['Alexandru Sandul', 'Businessman'],
      ['Victor Țvircun', 'Ambassador, former Minister of Education, Doctor Habilitatus in History and Pedagogy, university professor'],
      ['Grigore Vatav', 'Chair of the Association of War and Labour Veterans of Dubăsari district and of the “Meleag Natal” Association of Historians of the Republic of Moldova']
    ]
  };
  const T = {
    ro: {
      nav: 'Grupul de inițiativă', eyebrow: 'Despre noi', title: 'Grupul de inițiativă',
      lead: 'Suntem câțiva cetățeni ai Moldovei — unii acasă, alții peste hotare — care au pornit această inițiativă. Nu reprezentăm statul, partide sau instituții publice.',
      forT: 'Pentru cine facem asta', forD: 'Pentru fiecare moldovean, oriunde ar trăi: pentru cei plecați, care vor să rămână legați de casă, și pentru cei de acasă, care vor să fie auziți împreună cu ei.',
      listT: 'Membrii Comitetului organizatoric', cols: ['Nume și prenume', 'Ocupația, funcția sau titlul'], note: '',
      joinT: 'Vrei să ajuți?', joinD: 'Căutăm coordonatori de comunități și voluntari. Scrie-ne sau înscrie-te la pre-înregistrare.', joinCta: 'Scrie-ne',
      aboutLinkT: 'Cine stă în spatele inițiativei', aboutLinkD: 'Un grup mic de cetățeni din Moldova și din diasporă.', aboutLink: 'Grupul de inițiativă'
    },
    ru: {
      nav: 'Инициативная группа', eyebrow: 'О нас', title: 'Инициативная группа',
      lead: 'Мы — несколько граждан Молдовы, одни дома, другие за рубежом, — которые запустили эту инициативу. Мы не представляем государство, партии или госучреждения.',
      forT: 'Для кого мы это делаем', forD: 'Для каждого молдаванина, где бы он ни жил: для уехавших, которые хотят оставаться связанными с домом, и для тех, кто дома и хочет, чтобы их услышали вместе с ними.',
      listT: 'Члены Организационного комитета', cols: ['Фамилия, имя', 'Род деятельности, должность или учёная степень'], note: '',
      joinT: 'Хочешь помочь?', joinD: 'Ищем координаторов общин и волонтёров. Напиши нам или пройди предрегистрацию.', joinCta: 'Написать нам',
      aboutLinkT: 'Кто стоит за инициативой', aboutLinkD: 'Небольшая группа граждан из Молдовы и диаспоры.', aboutLink: 'Инициативная группа'
    },
    en: {
      nav: 'Initiative group', eyebrow: 'About us', title: 'Initiative group',
      lead: 'We are a few citizens of Moldova — some at home, some abroad — who started this initiative. We do not represent the state, parties or public institutions.',
      forT: 'Who we do this for', forD: 'For every Moldovan, wherever they live: for those who left and want to stay connected to home, and for those at home who want to be heard together with them.',
      listT: 'Members of the Organising Committee', cols: ['Name', 'Occupation, position or title'], note: '',
      joinT: 'Want to help?', joinD: 'We are looking for community coordinators and volunteers. Write to us or pre-register.', joinCta: 'Write to us',
      aboutLinkT: 'Who is behind the initiative', aboutLinkD: 'A small group of citizens from Moldova and the diaspora.', aboutLink: 'Initiative group'
    }
  };
  Object.keys(T).forEach(l => { T[l].people = people[l].map(([n, a]) => ({ n, a })); });
  const apply = () => { if (!window.TM) return setTimeout(apply, 20); Object.keys(T).forEach(l => { window.TM.T[l].grp = T[l]; }); };
  apply();
})();
