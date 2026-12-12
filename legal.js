/* Pagini juridice: Confidențialitate, Cookie, Termeni, Accesibilitate.
   Date organizație: completați ORG mai jos, apoi rulați python3 _src/build.py.
   Sintaxa textelor: '## ' = subtitlu, '- ' = element de listă, restul = paragraf. */
(function () {
  const ORG = {
    idno: '1026023159267',
    addr: 'MD-2032, mun. Chișinău, sect. Botanica, str. Burebista 106',
    tel: '+373 793 66 003',
    email: 'salut@cmm.md',
    updated: { ro: '12 decembrie 2026', ru: '12 декабря 2026 г.', en: '12 December 2026' }
  };

  const T = {
    ro: {
      eyebrow: 'Documente', upd: 'Ultima actualizare:', other: 'Alte documente', cookieBtn: 'Setări cookie',
      nav: { privacy: 'Politica de confidențialitate', cookies: 'Politica cookie', terms: 'Termeni de utilizare', a11y: 'Accesibilitate' },
      cols: ['Denumire', 'Furnizor', 'Scop', 'Durata', 'Categorie'],
      pages: {
        privacy: { title: 'Politica de confidențialitate', lead: 'Cum colectăm, folosim și protejăm datele personale ale celor care vizitează CMM.md și ni se alătură.', body: [
          '## 1. Cine suntem',
          'Operatorul datelor este Asociația Obștească „Congresul Mondial al Moldovenilor” (CMM), IDNO {IDNO}, sediul: {ADDR}, Republica Moldova. Pentru orice întrebare legată de datele personale ne puteți scrie la {EMAIL} sau suna la {TEL}.',
          'Prelucrăm datele în conformitate cu Legea nr. 195/2024 privind protecția datelor cu caracter personal, aliniată la Regulamentul general privind protecția datelor (UE) 2016/679 (RGPD).',
          '## 2. Ce date colectăm',
          '- Pre-înregistrarea la Congres: nume și prenume, e-mail, țara și orașul de reședință, calitatea în care participați și, opțional, tema pe care vreți s-o ridicați.',
          '- Înscrierea pentru noutăți („Alătură-te”): adresa de e-mail.',
          '- Mesajele trimise pe e-mail: adresa expeditorului și conținutul mesajului.',
          '- Donațiile prin transfer bancar: numele plătitorului, contul, suma și data, așa cum apar în extrasul bancar. Nu primim și nu păstrăm datele cardurilor.',
          '- Date tehnice: adresa IP, tipul de browser și dispozitiv, paginile vizitate — doar în măsura descrisă mai jos și, pentru statistică, doar cu acordul dumneavoastră.',
          'Nu colectăm intenționat date sensibile (de exemplu, opinii politice sau religioase). Vă rugăm să nu le includeți în mesaje.',
          '## 3. De ce folosim datele și pe ce temei',
          '- Organizarea Congresului și comunicarea cu participanții — consimțământul dumneavoastră, dat prin bifarea casetei din formular.',
          '- Trimiterea noutăților — consimțământul; vă puteți dezabona oricând.',
          '- Răspunsul la mesaje — interesul legitim de a răspunde celor care ne scriu.',
          '- Evidența donațiilor — obligația legală (legislația contabilă și cea privind organizațiile necomerciale).',
          '- Funcționarea și securitatea site-ului — interesul legitim.',
          '- Statistica de vizitare (Google Analytics, Yandex Metrica) și, dacă va fi activat, Meta Pixel — doar consimțământul dat prin bannerul de cookie. Detalii în Politica cookie.',
          '## 4. Cui transmitem datele',
          'Nu vindem și nu închiriem datele nimănui. Le pot accesa doar persoanele din CMM care au nevoie de ele și furnizorii care ne ajută tehnic:',
          '- furnizorul de găzduire a site-ului (în prezent GitHub Pages, GitHub Inc., SUA);',
          '- Google LLC (Google Analytics; fonturile site-ului sunt încărcate din Google Fonts), SUA;',
          '- Yandex (Yandex Metrica), cu servere în Federația Rusă;',
          '- Meta Platforms Ireland Ltd. / Meta Platforms Inc. (Meta Pixel), dacă va fi activat;',
          '- furnizorul de e-mail și banca prin care primim donații;',
          '- autoritățile publice, doar când legea ne obligă.',
          '## 5. Transferuri în afara Republicii Moldova',
          'Unii furnizori de mai sus prelucrează date în SUA, în Uniunea Europeană sau în Federația Rusă. Pentru serviciile de statistică și marketing transferul are loc doar după ce vă dați acordul în bannerul de cookie, iar acordul acoperă și acest transfer. Țările respective pot să nu ofere un nivel de protecție echivalent cu cel din Republica Moldova; acolo unde este posibil, ne bazăm pe clauzele contractuale standard ale furnizorilor.',
          '## 6. Cât timp păstrăm datele',
          '- Pre-înregistrări: până la încheierea Congresului 2027 și încă 12 luni după, apoi le ștergem sau le anonimizăm, dacă nu ne-ați permis să vă scriem în continuare.',
          '- Abonare la noutăți: până vă dezabonați.',
          '- Mesaje: până la 24 de luni de la ultima corespondență.',
          '- Documente privind donațiile: termenul cerut de legislația contabilă.',
          '- Date de statistică: conform setărilor serviciilor respective (de regulă până la 14 luni).',
          '## 7. Drepturile dumneavoastră',
          'Aveți dreptul să cereți accesul la datele dumneavoastră, rectificarea, ștergerea sau restricționarea prelucrării, să vă opuneți prelucrării bazate pe interes legitim, să primiți datele într-un format portabil și să vă retrageți oricând consimțământul, fără să afecteze prelucrarea făcută până atunci. Cookie-urile le puteți schimba oricând din linkul „Setări cookie” din subsolul site-ului.',
          'Scrieți-ne la {EMAIL}. Răspundem în cel mult o lună.',
          'Dacă considerați că drepturile v-au fost încălcate, puteți depune o plângere la Centrul Național pentru Protecția Datelor cu Caracter Personal (datepersonale.md, mun. Chișinău, str. Serghei Lazo 48).',
          '## 8. Securitate',
          'Folosim conexiune criptată (HTTPS), limităm accesul la date doar persoanelor care au nevoie de ele și alegem furnizori cu măsuri de securitate recunoscute.',
          '## 9. Copii',
          'Site-ul nu se adresează copiilor sub 16 ani. Dacă aflăm că am primit date de la un copil fără acordul părinților, le ștergem.',
          '## 10. Modificări',
          'Putem actualiza această politică. Data ultimei actualizări este indicată la începutul paginii; schimbările importante le anunțăm pe site.'
        ] },
        cookies: { title: 'Politica cookie', lead: 'Ce sunt cookie-urile, pe care le folosim și cum vă puteți schimba alegerea.', body: [
          '## Ce sunt cookie-urile',
          'Cookie-urile sunt fișiere mici pe care un site le salvează în browser. Unele sunt necesare ca site-ul să funcționeze, altele ne ajută să înțelegem cum este folosit.',
          '## Categoriile pe care le folosim',
          '- Necesare — păstrează alegerea dumneavoastră privind cookie-urile. Nu pot fi dezactivate și nu cer acord.',
          '- Statistică — Google Analytics și Yandex Metrica ne arată câți oameni vizitează site-ul, din ce țări și ce pagini citesc. Se activează doar cu acordul dumneavoastră.',
          '- Marketing — Meta Pixel (Facebook, Instagram) ne-ar permite să măsurăm campaniile și să arătăm anunțuri celor interesați. Momentan poate fi inactiv; dacă îl activăm, va porni doar cu acordul dumneavoastră.',
          'Până nu alegeți, încărcăm doar cookie-urile necesare. Dacă refuzați, site-ul funcționează la fel.',
          '## Lista cookie-urilor',
          '{TABLE}',
          'Yandex și Meta pot seta și cookie-uri pe domeniile proprii (yandex.ru, yandex.com, facebook.com), conform politicilor lor.',
          '## Cum vă schimbați alegerea',
          'Apăsați „Setări cookie” mai jos sau în subsolul oricărei pagini. Puteți șterge cookie-urile și din setările browserului. Dacă vă retrageți acordul, ștergem cookie-urile de statistică și marketing setate pe CMM.md.',
          '{BTN}',
          '## Politicile furnizorilor',
          '- Google: policies.google.com/privacy',
          '- Yandex: yandex.com/legal/confidential',
          '- Meta: facebook.com/privacy/policy',
          'Mai multe despre datele personale găsiți în Politica de confidențialitate.'
        ] },
        terms: { title: 'Termeni de utilizare', lead: 'Regulile de folosire a site-ului CMM.md.', body: [
          '## 1. Despre site',
          'CMM.md este site-ul Asociației Obștești „Congresul Mondial al Moldovenilor”, o inițiativă civică privată. Site-ul nu aparține statului și nu reprezintă autoritățile publice. Folosind site-ul, acceptați acești termeni.',
          '## 2. Conținutul',
          'Informațiile au caracter informativ. Cifrele despre diasporă se bazează pe surse oficiale și ale organizațiilor internaționale, indicate pe pagini; ne străduim să le ținem la zi, dar nu putem garanta că sunt complete în orice moment.',
          'Articolele semnate exprimă opinia autorilor și nu neapărat poziția oficială a CMM. Poziția oficială este publicată în secțiunea „Materiale” — „Poziție”.',
          '## 3. Drepturi de autor',
          'Textele, imaginile, logo-ul și designul site-ului aparțin CMM sau autorilor lor. Puteți cita și distribui materialele în scop necomercial, cu indicarea sursei și a linkului către CMM.md. Pentru alte utilizări cereți-ne acordul la {EMAIL}.',
          '## 4. Formulare și mesaje',
          'Când completați un formular, vă rugăm să dați date corecte și să nu trimiteți informații despre alte persoane fără acordul lor. Ne rezervăm dreptul să nu publicăm și să nu luăm în considerare mesaje ofensatoare, ilegale sau publicitare.',
          '## 5. Donațiile',
          'Donațiile sunt benevole și se folosesc pentru activitatea statutară a asociației. Rechizitele bancare sunt publicate pe pagina „Susține”.',
          '## 6. Linkuri externe',
          'Site-ul conține linkuri către alte site-uri și rețele sociale. Nu răspundem de conținutul și de politicile acestora.',
          '## 7. Răspundere',
          'Facem tot posibilul ca site-ul să funcționeze fără întreruperi, dar nu răspundem pentru indisponibilitatea temporară sau pentru deciziile luate exclusiv pe baza informațiilor de pe site.',
          '## 8. Legea aplicabilă',
          'Acești termeni sunt guvernați de legislația Republicii Moldova. Litigiile se soluționează amiabil, iar dacă nu este posibil — de instanțele competente din Republica Moldova.',
          '## 9. Contact',
          'Întrebări despre acești termeni: {EMAIL}.'
        ] },
        a11y: { title: 'Declarație de accesibilitate', lead: 'Vrem ca CMM.md să poată fi folosit de oricine, inclusiv de persoanele cu dizabilități.', body: [
          '## Ce am făcut',
          '- Contrast suficient al textului și dimensiuni de font lizibile.',
          '- Navigare cu tastatura și structură corectă a titlurilor.',
          '- Site disponibil în trei limbi: moldovenească, rusă și engleză.',
          '- Pagini adaptate pentru telefon și tabletă.',
          'Ne ghidăm după Ghidul de accesibilitate a conținutului web (WCAG) 2.1, nivelul AA.',
          '## Limitări cunoscute',
          '- Harta interactivă a comunităților poate fi greu de folosit cu cititoare de ecran; aceleași informații sunt disponibile în lista de sub hartă.',
          '- Unele documente și imagini primite de la parteneri pot să nu aibă descriere text completă.',
          '## Ne puteți ajuta',
          'Dacă ceva pe site vă este greu de folosit, scrieți-ne la {EMAIL}. Răspundem în cel mult 10 zile lucrătoare și, la cerere, vă trimitem informația într-un alt format.'
        ] }
      }
    },
    ru: {
      eyebrow: 'Документы', upd: 'Последнее обновление:', other: 'Другие документы', cookieBtn: 'Настройки cookie',
      nav: { privacy: 'Политика конфиденциальности', cookies: 'Политика cookie', terms: 'Условия использования', a11y: 'Доступность' },
      cols: ['Название', 'Поставщик', 'Назначение', 'Срок', 'Категория'],
      pages: {
        privacy: { title: 'Политика конфиденциальности', lead: 'Как мы собираем, используем и защищаем персональные данные посетителей CMM.md и тех, кто к нам присоединяется.', body: [
          '## 1. Кто мы',
          'Оператор данных — Общественная ассоциация «Congresul Mondial al Moldovenilor» (Всемирный конгресс молдаван, CMM), IDNO {IDNO}, юридический адрес: {ADDR}, Республика Молдова. По любым вопросам о персональных данных пишите на {EMAIL} или звоните по телефону {TEL}.',
          'Мы обрабатываем данные в соответствии с Законом № 195/2024 о защите персональных данных, согласованным с Общим регламентом ЕС по защите данных 2016/679 (GDPR).',
          '## 2. Какие данные мы собираем',
          '- Предрегистрация на Конгресс: имя и фамилия, e-mail, страна и город проживания, в каком качестве вы участвуете и, по желанию, тема, которую хотите поднять.',
          '- Подписка на новости («Присоединиться»): адрес e-mail.',
          '- Письма на e-mail: адрес отправителя и текст сообщения.',
          '- Пожертвования банковским переводом: имя плательщика, счёт, сумма и дата — так, как они указаны в банковской выписке. Данные банковских карт мы не получаем и не храним.',
          '- Технические данные: IP-адрес, тип браузера и устройства, просмотренные страницы — только в объёме, описанном ниже, а для статистики — только с вашего согласия.',
          'Мы намеренно не собираем чувствительные данные (например, политические или религиозные взгляды). Пожалуйста, не указывайте их в сообщениях.',
          '## 3. Зачем мы используем данные и на каком основании',
          '- Организация Конгресса и связь с участниками — ваше согласие, которое вы даёте, отмечая галочку в форме.',
          '- Рассылка новостей — согласие; отписаться можно в любой момент.',
          '- Ответы на письма — законный интерес ответить тем, кто нам пишет.',
          '- Учёт пожертвований — требование закона (бухгалтерское законодательство и законодательство о некоммерческих организациях).',
          '- Работа и безопасность сайта — законный интерес.',
          '- Статистика посещений (Google Analytics, Яндекс Метрика) и, если будет подключён, Meta Pixel — только с согласия, данного в баннере cookie. Подробнее — в Политике cookie.',
          '## 4. Кому мы передаём данные',
          'Мы не продаём и не сдаём данные в аренду. Доступ к ним есть только у тех людей в CMM, кому они нужны для работы, и у технических поставщиков:',
          '- хостинг сайта (сейчас GitHub Pages, GitHub Inc., США);',
          '- Google LLC (Google Analytics; шрифты сайта загружаются с Google Fonts), США;',
          '- Яндекс (Яндекс Метрика), серверы в Российской Федерации;',
          '- Meta Platforms Ireland Ltd. / Meta Platforms Inc. (Meta Pixel), если он будет подключён;',
          '- почтовый сервис и банк, через который мы получаем пожертвования;',
          '- государственные органы — только когда этого требует закон.',
          '## 5. Передача данных за пределы Республики Молдова',
          'Некоторые из перечисленных поставщиков обрабатывают данные в США, Европейском союзе или Российской Федерации. Для сервисов статистики и маркетинга передача происходит только после вашего согласия в баннере cookie, и это согласие распространяется на такую передачу. Эти страны могут не обеспечивать уровень защиты, равный молдавскому; где возможно, мы опираемся на стандартные договорные условия поставщиков.',
          '## 6. Сколько мы храним данные',
          '- Предрегистрации: до завершения Конгресса 2027 и ещё 12 месяцев после, затем удаляем или обезличиваем, если вы не разрешили писать вам и дальше.',
          '- Подписка на новости: пока вы не отпишетесь.',
          '- Переписка: до 24 месяцев с последнего письма.',
          '- Документы о пожертвованиях: в течение срока, установленного бухгалтерским законодательством.',
          '- Статистика: по настройкам соответствующих сервисов (обычно до 14 месяцев).',
          '## 7. Ваши права',
          'Вы вправе запросить доступ к своим данным, их исправление, удаление или ограничение обработки, возразить против обработки на основании законного интереса, получить данные в переносимом формате и в любой момент отозвать согласие — это не влияет на обработку, проведённую до отзыва. Настройки cookie можно изменить по ссылке «Настройки cookie» внизу сайта.',
          'Пишите на {EMAIL}. Мы отвечаем не позднее чем через месяц.',
          'Если вы считаете, что ваши права нарушены, вы можете подать жалобу в Национальный центр по защите персональных данных (datepersonale.md, мун. Кишинёв, ул. Сергея Лазо, 48).',
          '## 8. Безопасность',
          'Мы используем шифрованное соединение (HTTPS), ограничиваем доступ к данным кругом людей, которым он нужен, и выбираем поставщиков с признанными мерами безопасности.',
          '## 9. Дети',
          'Сайт не предназначен для детей младше 16 лет. Если мы узнаем, что получили данные ребёнка без согласия родителей, мы их удалим.',
          '## 10. Изменения',
          'Мы можем обновлять эту политику. Дата последнего обновления указана в начале страницы; о существенных изменениях мы сообщаем на сайте.'
        ] },
        cookies: { title: 'Политика cookie', lead: 'Что такое cookie, какие мы используем и как изменить свой выбор.', body: [
          '## Что такое cookie',
          'Cookie — небольшие файлы, которые сайт сохраняет в браузере. Одни нужны для работы сайта, другие помогают понять, как им пользуются.',
          '## Какие категории мы используем',
          '- Необходимые — сохраняют ваш выбор по cookie. Их нельзя отключить, согласие для них не требуется.',
          '- Статистика — Google Analytics и Яндекс Метрика показывают, сколько людей заходит на сайт, из каких стран и какие страницы читают. Включаются только с вашего согласия.',
          '- Маркетинг — Meta Pixel (Facebook, Instagram) позволил бы измерять кампании и показывать рекламу тем, кому это интересно. Пока может быть не подключён; если подключим — он заработает только с вашего согласия.',
          'Пока вы не сделали выбор, загружаются только необходимые cookie. Если откажетесь, сайт работает так же.',
          '## Список cookie',
          '{TABLE}',
          'Яндекс и Meta также могут устанавливать cookie на своих доменах (yandex.ru, yandex.com, facebook.com) в соответствии со своими политиками.',
          '## Как изменить выбор',
          'Нажмите «Настройки cookie» ниже или внизу любой страницы. Cookie можно удалить и в настройках браузера. Если вы отзовёте согласие, мы удалим cookie статистики и маркетинга, установленные на CMM.md.',
          '{BTN}',
          '## Политики поставщиков',
          '- Google: policies.google.com/privacy',
          '- Яндекс: yandex.ru/legal/confidential',
          '- Meta: facebook.com/privacy/policy',
          'Подробнее о персональных данных — в Политике конфиденциальности.'
        ] },
        terms: { title: 'Условия использования', lead: 'Правила пользования сайтом CMM.md.', body: [
          '## 1. О сайте',
          'CMM.md — сайт Общественной ассоциации «Congresul Mondial al Moldovenilor», частной гражданской инициативы. Сайт не принадлежит государству и не представляет органы власти. Пользуясь сайтом, вы принимаете эти условия.',
          '## 2. Содержание',
          'Информация носит ознакомительный характер. Цифры о диаспоре основаны на официальных источниках и данных международных организаций, указанных на страницах; мы стараемся поддерживать их актуальными, но не можем гарантировать полноту в каждый момент времени.',
          'Авторские статьи отражают мнение авторов и не обязательно совпадают с официальной позицией CMM. Официальная позиция публикуется в разделе «Материалы» — «Позиция».',
          '## 3. Авторские права',
          'Тексты, изображения, логотип и дизайн сайта принадлежат CMM или их авторам. Материалы можно цитировать и распространять в некоммерческих целях с указанием источника и ссылкой на CMM.md. Для иного использования напишите нам на {EMAIL}.',
          '## 4. Формы и сообщения',
          'Заполняя формы, указывайте достоверные данные и не передавайте сведения о других людях без их согласия. Мы оставляем за собой право не публиковать и не рассматривать оскорбительные, незаконные или рекламные сообщения.',
          '## 5. Пожертвования',
          'Пожертвования добровольны и используются на уставную деятельность ассоциации. Банковские реквизиты опубликованы на странице «Поддержать».',
          '## 6. Внешние ссылки',
          'На сайте есть ссылки на другие сайты и социальные сети. Мы не отвечаем за их содержание и политику.',
          '## 7. Ответственность',
          'Мы делаем всё, чтобы сайт работал без перебоев, но не отвечаем за временную недоступность или за решения, принятые исключительно на основе информации с сайта.',
          '## 8. Применимое право',
          'Эти условия регулируются законодательством Республики Молдова. Споры решаются мирным путём, а если это невозможно — компетентными судами Республики Молдова.',
          '## 9. Контакты',
          'Вопросы по этим условиям: {EMAIL}.'
        ] },
        a11y: { title: 'Заявление о доступности', lead: 'Мы хотим, чтобы CMM.md был удобен для всех, в том числе для людей с инвалидностью.', body: [
          '## Что мы сделали',
          '- Достаточный контраст текста и удобочитаемый размер шрифта.',
          '- Навигация с клавиатуры и правильная структура заголовков.',
          '- Сайт на трёх языках: молдавском, русском и английском.',
          '- Страницы адаптированы для телефонов и планшетов.',
          'Мы ориентируемся на Руководство по доступности веб-контента (WCAG) 2.1, уровень AA.',
          '## Известные ограничения',
          '- Интерактивной картой общин может быть трудно пользоваться с экранным диктором; та же информация есть в списке под картой.',
          '- Некоторые документы и изображения, полученные от партнёров, могут не иметь полного текстового описания.',
          '## Помогите нам',
          'Если чем-то на сайте трудно пользоваться, напишите на {EMAIL}. Мы ответим в течение 10 рабочих дней и по запросу пришлём информацию в другом формате.'
        ] }
      }
    },
    en: {
      eyebrow: 'Documents', upd: 'Last updated:', other: 'Other documents', cookieBtn: 'Cookie settings',
      nav: { privacy: 'Privacy policy', cookies: 'Cookie policy', terms: 'Terms of use', a11y: 'Accessibility' },
      cols: ['Name', 'Provider', 'Purpose', 'Duration', 'Category'],
      pages: {
        privacy: { title: 'Privacy policy', lead: 'How we collect, use and protect the personal data of people who visit CMM.md and join us.', body: [
          '## 1. Who we are',
          'The data controller is the non-profit association “Congresul Mondial al Moldovenilor” (World Congress of Moldovans, CMM), IDNO {IDNO}, registered office: {ADDR}, Republic of Moldova. For any question about personal data, write to {EMAIL} or call {TEL}.',
          'We process data in accordance with Law No. 195/2024 on personal data protection, which is aligned with the EU General Data Protection Regulation 2016/679 (GDPR).',
          '## 2. What data we collect',
          '- Congress pre-registration: full name, email, country and city of residence, the capacity in which you take part and, optionally, the issue you want to raise.',
          '- Newsletter sign-up (“Join us”): email address.',
          '- Emails you send us: the sender’s address and the content of the message.',
          '- Donations by bank transfer: the payer’s name, account, amount and date, as shown on the bank statement. We do not receive or store card details.',
          '- Technical data: IP address, browser and device type, pages visited — only to the extent described below and, for statistics, only with your consent.',
          'We do not intentionally collect sensitive data (for example political or religious views). Please do not include it in your messages.',
          '## 3. Why we use the data and on what legal basis',
          '- Organising the Congress and communicating with participants — your consent, given by ticking the box in the form.',
          '- Sending news — consent; you can unsubscribe at any time.',
          '- Replying to messages — our legitimate interest in answering people who write to us.',
          '- Recording donations — legal obligation (accounting and non-profit legislation).',
          '- Running and securing the website — legitimate interest.',
          '- Visit statistics (Google Analytics, Yandex Metrica) and, if enabled, Meta Pixel — only with the consent given in the cookie banner. See the Cookie policy for details.',
          '## 4. Who we share data with',
          'We do not sell or rent data to anyone. Only the CMM people who need it and the providers that support us technically have access:',
          '- the website host (currently GitHub Pages, GitHub Inc., USA);',
          '- Google LLC (Google Analytics; the site fonts are loaded from Google Fonts), USA;',
          '- Yandex (Yandex Metrica), with servers in the Russian Federation;',
          '- Meta Platforms Ireland Ltd. / Meta Platforms Inc. (Meta Pixel), if enabled;',
          '- our email provider and the bank through which we receive donations;',
          '- public authorities, only where the law requires it.',
          '## 5. Transfers outside the Republic of Moldova',
          'Some of the providers above process data in the USA, the European Union or the Russian Federation. For statistics and marketing services, the transfer only takes place after you consent in the cookie banner, and that consent covers the transfer. These countries may not offer a level of protection equivalent to Moldova’s; where possible, we rely on the providers’ standard contractual clauses.',
          '## 6. How long we keep data',
          '- Pre-registrations: until the end of the 2027 Congress and 12 months after, then deleted or anonymised unless you have allowed us to keep writing to you.',
          '- Newsletter subscriptions: until you unsubscribe.',
          '- Correspondence: up to 24 months after the last message.',
          '- Donation records: for the period required by accounting law.',
          '- Statistics: according to the settings of the respective services (usually up to 14 months).',
          '## 7. Your rights',
          'You have the right to request access to your data, its rectification, erasure or restriction of processing, to object to processing based on legitimate interest, to receive your data in a portable format and to withdraw consent at any time, without affecting processing carried out before withdrawal. You can change cookie choices at any time via the “Cookie settings” link in the site footer.',
          'Write to {EMAIL}. We reply within one month.',
          'If you believe your rights have been infringed, you can complain to the National Centre for Personal Data Protection (datepersonale.md, 48 Serghei Lazo St., Chișinău).',
          '## 8. Security',
          'We use an encrypted connection (HTTPS), limit access to data to the people who need it and choose providers with recognised security measures.',
          '## 9. Children',
          'The website is not intended for children under 16. If we learn that we have received a child’s data without parental consent, we delete it.',
          '## 10. Changes',
          'We may update this policy. The date of the last update is shown at the top of the page; we announce significant changes on the website.'
        ] },
        cookies: { title: 'Cookie policy', lead: 'What cookies are, which ones we use and how to change your choice.', body: [
          '## What cookies are',
          'Cookies are small files a website saves in your browser. Some are needed for the site to work; others help us understand how it is used.',
          '## Categories we use',
          '- Necessary — store your cookie choice. They cannot be switched off and do not require consent.',
          '- Statistics — Google Analytics and Yandex Metrica show us how many people visit the site, from which countries and which pages they read. Enabled only with your consent.',
          '- Marketing — Meta Pixel (Facebook, Instagram) would let us measure campaigns and show ads to interested people. It may not be active yet; if we enable it, it will only run with your consent.',
          'Until you choose, only necessary cookies are loaded. If you decline, the site works the same.',
          '## List of cookies',
          '{TABLE}',
          'Yandex and Meta may also set cookies on their own domains (yandex.ru, yandex.com, facebook.com) under their own policies.',
          '## How to change your choice',
          'Click “Cookie settings” below or in the footer of any page. You can also delete cookies in your browser settings. If you withdraw consent, we delete the statistics and marketing cookies set on CMM.md.',
          '{BTN}',
          '## Provider policies',
          '- Google: policies.google.com/privacy',
          '- Yandex: yandex.com/legal/confidential',
          '- Meta: facebook.com/privacy/policy',
          'More about personal data in our Privacy policy.'
        ] },
        terms: { title: 'Terms of use', lead: 'Rules for using the CMM.md website.', body: [
          '## 1. About the website',
          'CMM.md is the website of the non-profit association “Congresul Mondial al Moldovenilor”, a private civic initiative. The site does not belong to the state and does not represent public authorities. By using the site you accept these terms.',
          '## 2. Content',
          'The information is provided for general information. Diaspora figures are based on official sources and international organisations, cited on the pages; we try to keep them up to date but cannot guarantee they are complete at every moment.',
          'Signed articles express their authors’ views, not necessarily CMM’s official position. The official position is published under “Materials” — “Position”.',
          '## 3. Copyright',
          'The texts, images, logo and design of the site belong to CMM or their authors. You may quote and share materials for non-commercial purposes, citing the source with a link to CMM.md. For other uses, ask us at {EMAIL}.',
          '## 4. Forms and messages',
          'When filling in a form, please give accurate data and do not submit information about other people without their consent. We may decline to publish or consider offensive, unlawful or advertising messages.',
          '## 5. Donations',
          'Donations are voluntary and are used for the association’s statutory activities. Bank details are published on the “Support” page.',
          '## 6. External links',
          'The site links to other websites and social networks. We are not responsible for their content or policies.',
          '## 7. Liability',
          'We do our best to keep the site running without interruption, but we are not liable for temporary unavailability or for decisions taken solely on the basis of information on the site.',
          '## 8. Governing law',
          'These terms are governed by the laws of the Republic of Moldova. Disputes are settled amicably or, failing that, by the competent courts of the Republic of Moldova.',
          '## 9. Contact',
          'Questions about these terms: {EMAIL}.'
        ] },
        a11y: { title: 'Accessibility statement', lead: 'We want CMM.md to be usable by everyone, including people with disabilities.', body: [
          '## What we have done',
          '- Sufficient text contrast and readable font sizes.',
          '- Keyboard navigation and a proper heading structure.',
          '- The site is available in three languages: Moldovan, Russian and English.',
          '- Pages adapted for phones and tablets.',
          'We follow the Web Content Accessibility Guidelines (WCAG) 2.1, level AA.',
          '## Known limitations',
          '- The interactive communities map may be hard to use with screen readers; the same information is available in the list below the map.',
          '- Some documents and images received from partners may lack a full text description.',
          '## Help us',
          'If something on the site is hard to use, write to {EMAIL}. We reply within 10 working days and, on request, send the information in another format.'
        ] }
      }
    }
  };

  // Tabelul cookie: [denumire, furnizor, scop{ro,ru,en}, durata{ro,ru,en}, categorie]
  const COOKIES = [
    ['cmm_consent', 'CMM.md', ['Păstrează alegerea privind cookie-urile (localStorage)', 'Хранит ваш выбор по cookie (localStorage)', 'Stores your cookie choice (localStorage)'], ['12 luni', '12 месяцев', '12 months'], 'nec'],
    ['_ga', 'Google Analytics', ['Distinge vizitatorii unici', 'Различает уникальных посетителей', 'Distinguishes unique visitors'], ['2 ani', '2 года', '2 years'], 'stat'],
    ['_ga_*', 'Google Analytics', ['Păstrează starea sesiunii', 'Хранит состояние сессии', 'Keeps session state'], ['2 ani', '2 года', '2 years'], 'stat'],
    ['_ym_uid, _ym_d', 'Yandex Metrica', ['Identifică vizitatorul și data primei vizite', 'Идентифицирует посетителя и дату первого визита', 'Identifies the visitor and first-visit date'], ['1 an', '1 год', '1 year'], 'stat'],
    ['_ym_isad', 'Yandex Metrica', ['Verifică dacă e activ un blocator de reclame', 'Определяет, включён ли блокировщик рекламы', 'Checks whether an ad blocker is active'], ['2 zile', '2 дня', '2 days'], 'stat'],
    ['_fbp', 'Meta Platforms', ['Măsurarea și livrarea anunțurilor', 'Измерение и показ рекламы', 'Measuring and delivering ads'], ['3 luni', '3 месяца', '3 months'], 'mkt']
  ];
  const CAT = { nec: ['Necesare', 'Необходимые', 'Necessary'], stat: ['Statistică', 'Статистика', 'Statistics'], mkt: ['Marketing', 'Маркетинг', 'Marketing'] };
  const LI = { ro: 0, ru: 1, en: 2 };

  const fill = s => s.replace(/\{IDNO\}/g, ORG.idno).replace(/\{ADDR\}/g, ORG.addr).replace(/\{EMAIL\}/g, ORG.email).replace(/\{TEL\}/g, ORG.tel);
  const parse = arr => arr.map(s => {
    if (s === '{TABLE}') return { k: 'table' };
    if (s === '{BTN}') return { k: 'btn' };
    if (s.startsWith('## ')) return { k: 'h', t: fill(s.slice(3)) };
    if (s.startsWith('- ')) return { k: 'li', t: fill(s.slice(2)) };
    return { k: 'p', t: fill(s) };
  });

  Object.keys(T).forEach(l => {
    const L = T[l], i = LI[l];
    L.date = ORG.updated[l];
    L.email = ORG.email;
    L.cookies = COOKIES.map(([n, p, s, d, c]) => ({ n, p, s: s[i], d: d[i], c: CAT[c][i] }));
    Object.keys(L.pages).forEach(k => { L.pages[k].blocks = parse(L.pages[k].body); });
  });

  const apply = () => { if (!window.TM) return setTimeout(apply, 20); Object.keys(T).forEach(l => { window.TM.T[l].legal = T[l]; }); };
  apply();
})();
