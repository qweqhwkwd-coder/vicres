// All interface and page text, one block per language.
// Prices and contact details live in src/site.ts so they change in one place.

export const locales = ["en", "uk", "pl", "he"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

// Label shown in the language switcher. Ukrainian is "UKR", never "UK".
export const localeLabel: Record<Locale, string> = { en: "EN", uk: "UKR", pl: "PL", he: "HE" };
export const localeName: Record<Locale, string> = { en: "English", uk: "Українська", pl: "Polski", he: "עברית" };
export const rtl: Locale[] = ["he"];

type Dict = {
  meta_title: string;
  meta_desc: string;
  skip: string;
  brand_role: string;
  nav_prices: string;
  nav_blog: string;
  nav_archive: string;
  nav_about: string;
  nav_faq: string;
  nav_label: string;
  lang_label: string;
  menu: string;
  cta: string;

  hero_title: string;
  hero_lead: string;
  hero_archive: string;
  cred_years: string;
  cred_clients: string;
  cred_jewishgen: string;
  cred_free: string;
  portrait_alt: string;
  portrait_cap: string;

  prices_title: string;
  prices_lead: string;
  plan1_t: string;
  plan1_price: string;
  plan1_per: string;
  plan1_items: string[];
  plan1_cta: string;
  plan2_tag: string;
  plan2_t: string;
  plan2_price: string;
  plan2_per: string;
  plan2_items: string[];
  plan2_cta: string;
  plan3_t: string;
  plan3_price: string;
  plan3_per: string;
  plan3_items: string[];
  plan3_cta: string;
  extra1_t: string;
  extra1_d: string;
  extra2_t: string;
  extra2_d: string;
  extra3_t: string;
  extra3_d: string;

  how_title: string;
  steps: { t: string; d: string }[];

  about_title: string;
  about_p: string[];
  facts: { t: string; d: string }[];

  blog_title: string;
  blog_lead: string;
  blog_all: string;
  blog_empty_t: string;
  blog_empty_d: string;
  blog_back: string;
  blog_min: string;
  blog_cta_t: string;
  blog_cta_d: string;

  archive_title: string;
  archive_lead: string;
  archive_empty_t: string;
  archive_empty_d: string;
  archive_search: string;
  archive_search_btn: string;

  faq_title: string;
  faq: { q: string; a: string }[];

  req_title: string;
  req_lead: string;
  req_points: string[];
  req_mail: string;
  f_name: string;
  f_name_err: string;
  f_email: string;
  f_email_err: string;
  f_who: string;
  f_who_hint: string;
  f_who_err: string;
  f_place: string;
  f_place_ph: string;
  f_years: string;
  f_years_ph: string;
  f_optional: string;
  f_format: string;
  f_formats: string[];
  f_consent: string;
  f_consent_err: string;
  f_submit: string;
  f_sending: string;
  f_ok: string;
  f_fail: string;
  f_check: string;

  ar_back: string;
  ar_scans: string;
  ar_records: string;
  ar_sections: string;
  ar_search: string;
  ar_search_ph: string;
  ar_found: string;
  ar_none: string;
  ar_scan: string;
  ar_open: string;
  ar_prev: string;
  ar_next: string;
  ar_close: string;
  ar_cta_t: string;
  ar_cta_d: string;
  ar_note: string;
  ar_list_t: string;
  ar_ref: string;
  foot_rights: string;
  foot_prices: string;
  foot_request: string;
  notfound_t: string;
  notfound_d: string;
  notfound_home: string;
};

export const ui: Record<Locale, Dict> = {
  en: {
    meta_title: "Victoria Chymshyt — Jewish genealogy research in Ukraine and Europe",
    meta_desc: "I research the history of Jewish families and help rebuild family trees from surviving archival documents. Archives of Ukraine and Europe, specialising in Volhynia.",
    skip: "Skip to content",
    brand_role: "Jewish genealogy researcher",
    nav_prices: "Services & prices",
    nav_blog: "Blog",
    nav_archive: "Archive",
    nav_about: "About",
    nav_faq: "FAQ",
    nav_label: "Main menu",
    lang_label: "Site language",
    menu: "Menu",
    cta: "Send a request",

    hero_title: "Jewish family history in archival documents",
    hero_lead: "I research the history of Jewish families and help rebuild family trees from surviving archival documents in Ukraine and Europe.",
    hero_archive: "Search the archive",
    cred_years: "15 years of work in the archives",
    cred_clients: "Thousands of clients around the world",
    cred_jewishgen: "JewishGen recommended researcher for Ukraine",
    cred_free: "The first conversation is free",
    portrait_alt: "Victoria Chymshyt",
    portrait_cap: "Victoria Chymshyt, Jewish genealogy researcher",

    prices_title: "Services & prices",
    prices_lead: "You pay for research time. You know the amount in advance and decide after each stage whether to continue.",
    plan1_t: "Finding one document",
    plan1_price: "from $300",
    plan1_per: "fixed price",
    plan1_items: ["A birth, marriage or death record, a census entry or a certificate", "A copy of the document and an English translation"],
    plan1_cta: "Order a search",
    plan2_tag: "I recommend starting here",
    plan2_t: "Family research, 10 hours",
    plan2_price: "$1,250",
    plan2_per: "$125 per hour",
    plan2_items: ["Searching archives and databases", "Reading and translating the records", "A written report with copies of the documents"],
    plan2_cta: "Start the research",
    plan3_t: "Family research, 20 hours",
    plan3_price: "$2,300",
    plan3_per: "$115 per hour",
    plan3_items: ["Several branches of the family or several towns", "A report after every 10 hours"],
    plan3_cta: "Discuss",
    extra1_t: "First conversation — free",
    extra1_d: "30 minutes online: what you know and what can be found.",
    extra2_t: "Request assessment — $150",
    extra2_d: "I check which documents have survived. The fee is credited toward the research.",
    extra3_t: "Billed separately, at cost",
    extra3_d: "Archive fees, copies, sworn translation, travel. I agree every expense with you first.",

    how_title: "How the work goes",
    steps: [
      { t: "You send a request", d: "Names, a town, years — whatever you know. Even one surname is enough." },
      { t: "A free conversation", d: "We discuss what can be found and where to begin." },
      { t: "Research", d: "I search archives and databases, read and translate the records." },
      { t: "Report", d: "You receive the documents found, their translation and an explanation." }
    ],

    about_title: "About me",
    about_p: [
      "For more than fifteen years I have worked in the archives of Ukraine and Europe. My specialisation is the Jewish families of Volhynia. Over these years I have gained access to many archives and databases that are hard to reach on your own.",
      "I studied Jewish History and Culture at the University of Warsaw and worked at the POLIN Museum of the History of Polish Jews. I have indexed handwritten records and inscriptions from Jewish gravestones."
    ],
    facts: [
      { t: "Specialisation", d: "Jewish families of Volhynia" },
      { t: "Archives", d: "Ukraine and Europe" },
      { t: "Reports in", d: "English, Ukrainian, Polish" },
      { t: "Clients", d: "Thousands, around the world" },
      { t: "Education", d: "University of Warsaw" },
      { t: "Recommended by", d: "JewishGen, Ukraine" }
    ],

    blog_title: "Blog",
    blog_lead: "Search stories, notes on documents and advice on where to begin.",
    blog_all: "All posts",
    blog_empty_t: "The first posts are coming soon",
    blog_empty_d: "I will write about real searches, old documents and how to start looking for your family. In the meantime you can send me your question.",
    blog_back: "All posts",
    blog_min: "min read",
    blog_cta_t: "Looking for your family?",
    blog_cta_d: "Tell me what you know. The first conversation is free.",

    archive_title: "Archive",
    archive_lead: "Digitised documents, tables and lists of people that I have deciphered.",
    archive_empty_t: "The archive is being prepared",
    archive_empty_d: "I am digitising documents and lists of people right now. If you are looking for a specific person or town, write to me — I may already have the record.",
    archive_search: "Surname or town",
    archive_search_btn: "Search",

    faq_title: "Frequently asked questions",
    faq: [
      { q: "Do I need a family tree to begin?", a: "No. One name, a town or one old document is enough. That is where I start the search." },
      { q: "Do you guarantee a result?", a: "No — some archives have not survived. That is why I first assess the request and tell you honestly what the chances are." },
      { q: "How long does research take?", a: "Usually one to three months, depending on the complexity and on how much you know at the start." },
      { q: "How does payment work?", a: "You prepay a block of hours. Archive fees and copies are paid separately, and I agree each such expense with you first." },
      { q: "Will information about my family stay private?", a: "Yes. Only I see your data, and it is used only for your research." }
    ],

    req_title: "Send a request",
    req_lead: "Write what you know about your family. I will reply by email and suggest a time for a free conversation.",
    req_points: ["A request does not commit you to anything", "Only I see your data", "You can write in English, Ukrainian or Polish"],
    req_mail: "Or write directly:",
    f_name: "Your name",
    f_name_err: "Please enter your name.",
    f_email: "Email",
    f_email_err: "Please enter an email like name@example.com.",
    f_who: "Who are we looking for",
    f_who_hint: "Names, how they are related, what is known from family stories.",
    f_who_err: "Please write at least one name or surname.",
    f_place: "Town or shtetl",
    f_place_ph: "e.g. Rivne, Dubno, Lutsk",
    f_years: "Approximate years",
    f_years_ph: "e.g. 1880–1920",
    f_optional: "(if you know)",
    f_format: "What are you interested in",
    f_formats: ["Not sure yet, I'd like to talk", "Finding one document", "Family research"],
    f_consent: "I agree that this data will be used only to reply to my request.",
    f_consent_err: "Please tick this box so I can reply.",
    f_submit: "Send request",
    f_sending: "Sending…",
    f_ok: "Thank you! Your request has been sent. I will reply by email within a few days.",
    f_fail: "The request could not be sent. Please try again or write to",
    f_check: "Please check the highlighted fields.",

    ar_back: "All cases",
    ar_scans: "scans",
    ar_records: "records",
    ar_sections: "Sections",
    ar_search: "Search this case",
    ar_search_ph: "Name, surname or parents",
    ar_found: "Found",
    ar_none: "Nothing found in this case. Try another spelling — or ask me to search other records.",
    ar_scan: "Scan",
    ar_open: "Open full size",
    ar_prev: "Previous",
    ar_next: "Next",
    ar_close: "Close",
    ar_cta_t: "Didn’t find your family?",
    ar_cta_d: "This is only a small part of the records I work with. I will search other books and archives for you.",
    ar_note: "The index was compiled from photographs of the pages. Names are spelled as in the document; reading errors are possible — check the scan.",
    ar_list_t: "Archive cases",
    ar_ref: "Archival reference",
    foot_rights: "All rights reserved.",
    foot_prices: "Prices",
    foot_request: "Request",
    notfound_t: "Page not found",
    notfound_d: "This page does not exist or has moved.",
    notfound_home: "Go to the home page"
  },

  uk: {
    meta_title: "Вікторія Чимшит — єврейська генеалогія, архіви України та Європи",
    meta_desc: "Досліджую історію єврейських родин та допомагаю відбудувати родовід з наявних архівних документів. Архіви України та Європи, спеціалізація — Волинь.",
    skip: "Перейти до змісту",
    brand_role: "Дослідниця єврейської генеалогії",
    nav_prices: "Послуги й ціни",
    nav_blog: "Блог",
    nav_archive: "Архів",
    nav_about: "Про мене",
    nav_faq: "Питання",
    nav_label: "Головне меню",
    lang_label: "Мова сайту",
    menu: "Меню",
    cta: "Залишити заявку",

    hero_title: "Історія єврейських родин в архівних документах",
    hero_lead: "Досліджую історію єврейських родин та допомагаю відбудувати родовід з наявних архівних документів України та Європи.",
    hero_archive: "Пошук в архіві",
    cred_years: "15 років роботи в архівах",
    cred_clients: "Тисячі клієнтів по всьому світу",
    cred_jewishgen: "Рекомендована дослідниця JewishGen в Україні",
    cred_free: "Перша розмова безкоштовна",
    portrait_alt: "Вікторія Чимшит",
    portrait_cap: "Вікторія Чимшит, дослідниця єврейської генеалогії",

    prices_title: "Послуги й ціни",
    prices_lead: "Оплата за час дослідження. Ви заздалегідь знаєте суму і після кожного етапу вирішуєте, чи продовжувати.",
    plan1_t: "Пошук одного документа",
    plan1_price: "від $300",
    plan1_per: "фіксована ціна",
    plan1_items: ["Метричний запис, ревізька казка або довідка", "Копія документа й переклад англійською"],
    plan1_cta: "Замовити пошук",
    plan2_tag: "Раджу почати з цього",
    plan2_t: "Дослідження родини, 10 годин",
    plan2_price: "$1 250",
    plan2_per: "$125 за годину",
    plan2_items: ["Пошук в архівах і базах даних", "Читання й переклад записів", "Письмовий звіт із копіями документів"],
    plan2_cta: "Почати дослідження",
    plan3_t: "Дослідження родини, 20 годин",
    plan3_price: "$2 300",
    plan3_per: "$115 за годину",
    plan3_items: ["Кілька гілок родини або кілька міст", "Звіт після кожних 10 годин"],
    plan3_cta: "Обговорити",
    extra1_t: "Перша розмова — безкоштовно",
    extra1_d: "30 хвилин онлайн: що ви знаєте і що можна знайти.",
    extra2_t: "Оцінка запиту — $150",
    extra2_d: "Перевірка, які документи збереглися. Сума зараховується в дослідження.",
    extra3_t: "Окремо, за фактом",
    extra3_d: "Архівні збори, копії, присяжний переклад, поїздки. Кожну витрату погоджую з вами.",

    how_title: "Як проходить робота",
    steps: [
      { t: "Ви залишаєте заявку", d: "Ім’я, місто, роки — те, що знаєте. Навіть одного прізвища достатньо." },
      { t: "Безкоштовна розмова", d: "Обговорюємо, що можна знайти і з чого почати." },
      { t: "Дослідження", d: "Шукаю в архівах і базах, читаю й перекладаю записи." },
      { t: "Звіт", d: "Ви отримуєте знайдені документи, переклад і пояснення." }
    ],

    about_title: "Про мене",
    about_p: [
      "Понад п’ятнадцять років я працюю в архівах України та Європи. Моя спеціалізація — єврейські родини Волині. За цей час з’явився доступ до багатьох архівів і баз даних, які непросто знайти самостійно.",
      "Вивчала єврейську історію та культуру у Варшавському університеті, працювала в Музеї історії польських євреїв POLIN. Індексувала рукописні записи й написи на єврейських надгробках."
    ],
    facts: [
      { t: "Спеціалізація", d: "Єврейські родини Волині" },
      { t: "Архіви", d: "Україна та Європа" },
      { t: "Пишу звіти", d: "англійською, українською, польською" },
      { t: "Клієнти", d: "Тисячі, по всьому світу" },
      { t: "Освіта", d: "Варшавський університет" },
      { t: "Рекомендація", d: "JewishGen, Україна" }
    ],

    blog_title: "Блог",
    blog_lead: "Історії пошуків, пояснення до документів і поради, з чого почати.",
    blog_all: "Усі статті",
    blog_empty_t: "Перші статті скоро з’являться",
    blog_empty_d: "Я писатиму про реальні пошуки, старі документи і про те, як почати шукати свою родину. А поки можете надіслати мені своє питання.",
    blog_back: "Усі статті",
    blog_min: "хв читання",
    blog_cta_t: "Шукаєте свою родину?",
    blog_cta_d: "Напишіть, що знаєте. Перша розмова безкоштовна.",

    archive_title: "Архів",
    archive_lead: "Оцифровані документи, таблиці й списки людей, які я розшифрувала.",
    archive_empty_t: "Архів готується",
    archive_empty_d: "Зараз я оцифровую документи і списки людей. Якщо шукаєте конкретну людину чи місто, напишіть мені — можливо, запис у мене вже є.",
    archive_search: "Прізвище або місто",
    archive_search_btn: "Шукати",

    faq_title: "Часті питання",
    faq: [
      { q: "Мені потрібне готове родове дерево, щоб почати?", a: "Ні. Достатньо одного імені, назви міста чи одного старого документа. Від цього я і починаю пошук." },
      { q: "Ви гарантуєте результат?", a: "Ні, частина архівів не збереглася. Саме тому спершу я оцінюю запит і чесно кажу, які шанси щось знайти." },
      { q: "Скільки триває дослідження?", a: "Зазвичай від одного до трьох місяців, залежно від складності та того, скільки ви знаєте на початку." },
      { q: "Як відбувається оплата?", a: "Ви передплачуєте блок годин. Архівні збори й копії оплачуються окремо, і кожну таку витрату я спершу погоджую з вами." },
      { q: "Чи залишаться дані про мою родину приватними?", a: "Так. Ваші дані бачу лише я, і вони використовуються тільки для вашого дослідження." }
    ],

    req_title: "Залишити заявку",
    req_lead: "Напишіть, що знаєте про родину. Я відповім на email і запропоную час для безкоштовної розмови.",
    req_points: ["Заявка ні до чого не зобов’язує", "Ваші дані бачу тільки я", "Можна писати українською, польською чи англійською"],
    req_mail: "Або напишіть напряму:",
    f_name: "Ваше ім’я",
    f_name_err: "Вкажіть ім’я.",
    f_email: "Email",
    f_email_err: "Вкажіть email у форматі name@example.com.",
    f_who: "Кого шукаємо",
    f_who_hint: "Імена, хто ким кому доводиться, що відомо з родинних розповідей.",
    f_who_err: "Напишіть хоча б одне ім’я або прізвище.",
    f_place: "Місто або містечко",
    f_place_ph: "напр. Рівне, Дубно, Луцьк",
    f_years: "Приблизні роки",
    f_years_ph: "напр. 1880–1920",
    f_optional: "(якщо знаєте)",
    f_format: "Що вас цікавить",
    f_formats: ["Ще не знаю, потрібна розмова", "Пошук одного документа", "Дослідження родини"],
    f_consent: "Погоджуюсь, що ці дані будуть використані лише для відповіді на мою заявку.",
    f_consent_err: "Поставте позначку, щоб я могла відповісти.",
    f_submit: "Надіслати заявку",
    f_sending: "Надсилаю…",
    f_ok: "Дякую! Заявку надіслано. Я відповім на email протягом кількох днів.",
    f_fail: "Не вдалося надіслати заявку. Спробуйте ще раз або напишіть на",
    f_check: "Перевірте виділені поля.",

    ar_back: "Усі справи",
    ar_scans: "сканів",
    ar_records: "записів",
    ar_sections: "Розділи",
    ar_search: "Пошук у цій справі",
    ar_search_ph: "Ім’я, прізвище або батьки",
    ar_found: "Знайдено",
    ar_none: "У цій справі нічого не знайдено. Спробуйте інше написання — або попросіть мене пошукати в інших записах.",
    ar_scan: "Скан",
    ar_open: "Відкрити в повному розмірі",
    ar_prev: "Попередній",
    ar_next: "Наступний",
    ar_close: "Закрити",
    ar_cta_t: "Не знайшли свою родину?",
    ar_cta_d: "Тут лише мала частина записів, з якими я працюю. Я пошукаю для вас в інших книгах та архівах.",
    ar_note: "Індекс складено за фото сторінок. Імена записано так, як у документі; можливі помилки прочитання — звіряйтеся зі сканом.",
    ar_list_t: "Архівні справи",
    ar_ref: "Архівний шифр",
    foot_rights: "Усі права захищено.",
    foot_prices: "Ціни",
    foot_request: "Заявка",
    notfound_t: "Сторінку не знайдено",
    notfound_d: "Такої сторінки немає або її перенесено.",
    notfound_home: "На головну"
  },

  pl: {
    meta_title: "Victoria Chymshyt — genealogia żydowska w archiwach Ukrainy i Europy",
    meta_desc: "Badam historię żydowskich rodzin i pomagam odtworzyć drzewo genealogiczne na podstawie zachowanych dokumentów archiwalnych. Archiwa Ukrainy i Europy, specjalizacja — Wołyń.",
    skip: "Przejdź do treści",
    brand_role: "Badaczka genealogii żydowskiej",
    nav_prices: "Usługi i ceny",
    nav_blog: "Blog",
    nav_archive: "Archiwum",
    nav_about: "O mnie",
    nav_faq: "Pytania",
    nav_label: "Menu główne",
    lang_label: "Język strony",
    menu: "Menu",
    cta: "Wyślij zgłoszenie",

    hero_title: "Historia żydowskich rodzin w dokumentach archiwalnych",
    hero_lead: "Badam historię żydowskich rodzin i pomagam odtworzyć drzewo genealogiczne na podstawie zachowanych dokumentów archiwalnych z Ukrainy i Europy.",
    hero_archive: "Szukaj w archiwum",
    cred_years: "15 lat pracy w archiwach",
    cred_clients: "Tysiące klientów na całym świecie",
    cred_jewishgen: "Badaczka polecana przez JewishGen na Ukrainie",
    cred_free: "Pierwsza rozmowa jest bezpłatna",
    portrait_alt: "Victoria Chymshyt",
    portrait_cap: "Victoria Chymshyt, badaczka genealogii żydowskiej",

    prices_title: "Usługi i ceny",
    prices_lead: "Płacisz za czas poszukiwań. Znasz kwotę z góry i po każdym etapie decydujesz, czy kontynuować.",
    plan1_t: "Odnalezienie jednego dokumentu",
    plan1_price: "od $300",
    plan1_per: "cena stała",
    plan1_items: ["Akt metrykalny, wpis ze spisu lub zaświadczenie", "Kopia dokumentu i tłumaczenie na angielski"],
    plan1_cta: "Zamów poszukiwanie",
    plan2_tag: "Polecam zacząć od tego",
    plan2_t: "Badanie rodziny, 10 godzin",
    plan2_price: "$1 250",
    plan2_per: "$125 za godzinę",
    plan2_items: ["Poszukiwania w archiwach i bazach danych", "Odczytanie i tłumaczenie zapisów", "Pisemny raport z kopiami dokumentów"],
    plan2_cta: "Rozpocznij badanie",
    plan3_t: "Badanie rodziny, 20 godzin",
    plan3_price: "$2 300",
    plan3_per: "$115 za godzinę",
    plan3_items: ["Kilka gałęzi rodziny lub kilka miejscowości", "Raport po każdych 10 godzinach"],
    plan3_cta: "Omówmy to",
    extra1_t: "Pierwsza rozmowa — bezpłatnie",
    extra1_d: "30 minut online: co wiesz i co można znaleźć.",
    extra2_t: "Ocena zgłoszenia — $150",
    extra2_d: "Sprawdzam, jakie dokumenty się zachowały. Kwota jest zaliczana na poczet badania.",
    extra3_t: "Osobno, według kosztów",
    extra3_d: "Opłaty archiwalne, kopie, tłumaczenie przysięgłe, podróże. Każdy wydatek uzgadniam z Tobą.",

    how_title: "Jak przebiega praca",
    steps: [
      { t: "Wysyłasz zgłoszenie", d: "Imiona, miejscowość, lata — to, co wiesz. Wystarczy nawet jedno nazwisko." },
      { t: "Bezpłatna rozmowa", d: "Omawiamy, co można znaleźć i od czego zacząć." },
      { t: "Poszukiwania", d: "Szukam w archiwach i bazach, odczytuję i tłumaczę zapisy." },
      { t: "Raport", d: "Otrzymujesz odnalezione dokumenty, tłumaczenie i wyjaśnienia." }
    ],

    about_title: "O mnie",
    about_p: [
      "Od ponad piętnastu lat pracuję w archiwach Ukrainy i Europy. Specjalizuję się w żydowskich rodzinach Wołynia. Przez te lata zyskałam dostęp do wielu archiwów i baz danych, do których trudno dotrzeć samodzielnie.",
      "Studiowałam historię i kulturę Żydów na Uniwersytecie Warszawskim i pracowałam w Muzeum Historii Żydów Polskich POLIN. Indeksowałam rękopiśmienne zapisy i inskrypcje z żydowskich nagrobków."
    ],
    facts: [
      { t: "Specjalizacja", d: "Żydowskie rodziny Wołynia" },
      { t: "Archiwa", d: "Ukraina i Europa" },
      { t: "Raporty po", d: "angielsku, ukraińsku, polsku" },
      { t: "Klienci", d: "Tysiące, na całym świecie" },
      { t: "Wykształcenie", d: "Uniwersytet Warszawski" },
      { t: "Rekomendacja", d: "JewishGen, Ukraina" }
    ],

    blog_title: "Blog",
    blog_lead: "Historie poszukiwań, objaśnienia dokumentów i porady, od czego zacząć.",
    blog_all: "Wszystkie wpisy",
    blog_empty_t: "Pierwsze wpisy pojawią się wkrótce",
    blog_empty_d: "Będę pisać o prawdziwych poszukiwaniach, starych dokumentach i o tym, jak zacząć szukać swojej rodziny. W międzyczasie możesz przesłać mi swoje pytanie.",
    blog_back: "Wszystkie wpisy",
    blog_min: "min czytania",
    blog_cta_t: "Szukasz swojej rodziny?",
    blog_cta_d: "Napisz, co wiesz. Pierwsza rozmowa jest bezpłatna.",

    archive_title: "Archiwum",
    archive_lead: "Zdigitalizowane dokumenty, tabele i listy osób, które odczytałam.",
    archive_empty_t: "Archiwum jest w przygotowaniu",
    archive_empty_d: "Właśnie digitalizuję dokumenty i listy osób. Jeśli szukasz konkretnej osoby lub miejscowości, napisz do mnie — być może mam już ten zapis.",
    archive_search: "Nazwisko lub miejscowość",
    archive_search_btn: "Szukaj",

    faq_title: "Częste pytania",
    faq: [
      { q: "Czy potrzebuję drzewa genealogicznego, żeby zacząć?", a: "Nie. Wystarczy jedno imię, nazwa miejscowości lub jeden stary dokument. Od tego zaczynam poszukiwania." },
      { q: "Czy gwarantujesz wynik?", a: "Nie — część archiwów się nie zachowała. Dlatego najpierw oceniam zgłoszenie i uczciwie mówię, jakie są szanse." },
      { q: "Ile trwa badanie?", a: "Zwykle od jednego do trzech miesięcy, zależnie od złożoności i tego, ile wiesz na początku." },
      { q: "Jak wygląda płatność?", a: "Opłacasz z góry pakiet godzin. Opłaty archiwalne i kopie są płatne osobno, a każdy taki wydatek najpierw z Tobą uzgadniam." },
      { q: "Czy dane o mojej rodzinie pozostaną prywatne?", a: "Tak. Twoje dane widzę tylko ja i są wykorzystywane wyłącznie do Twojego badania." }
    ],

    req_title: "Wyślij zgłoszenie",
    req_lead: "Napisz, co wiesz o swojej rodzinie. Odpowiem e-mailem i zaproponuję termin bezpłatnej rozmowy.",
    req_points: ["Zgłoszenie do niczego nie zobowiązuje", "Twoje dane widzę tylko ja", "Możesz pisać po polsku, ukraińsku lub angielsku"],
    req_mail: "Lub napisz bezpośrednio:",
    f_name: "Imię",
    f_name_err: "Podaj imię.",
    f_email: "E-mail",
    f_email_err: "Podaj e-mail w formacie name@example.com.",
    f_who: "Kogo szukamy",
    f_who_hint: "Imiona, stopień pokrewieństwa, co wiadomo z rodzinnych opowieści.",
    f_who_err: "Wpisz przynajmniej jedno imię lub nazwisko.",
    f_place: "Miasto lub miasteczko",
    f_place_ph: "np. Równe, Dubno, Łuck",
    f_years: "Przybliżone lata",
    f_years_ph: "np. 1880–1920",
    f_optional: "(jeśli wiesz)",
    f_format: "Co Cię interesuje",
    f_formats: ["Jeszcze nie wiem, chcę porozmawiać", "Odnalezienie jednego dokumentu", "Badanie rodziny"],
    f_consent: "Zgadzam się, aby te dane zostały użyte wyłącznie do odpowiedzi na moje zgłoszenie.",
    f_consent_err: "Zaznacz to pole, żebym mogła odpowiedzieć.",
    f_submit: "Wyślij zgłoszenie",
    f_sending: "Wysyłam…",
    f_ok: "Dziękuję! Zgłoszenie zostało wysłane. Odpowiem e-mailem w ciągu kilku dni.",
    f_fail: "Nie udało się wysłać zgłoszenia. Spróbuj ponownie lub napisz na",
    f_check: "Sprawdź zaznaczone pola.",

    ar_back: "Wszystkie sprawy",
    ar_scans: "skanów",
    ar_records: "wpisów",
    ar_sections: "Sekcje",
    ar_search: "Szukaj w tej sprawie",
    ar_search_ph: "Imię, nazwisko lub rodzice",
    ar_found: "Znaleziono",
    ar_none: "W tej sprawie nic nie znaleziono. Spróbuj innej pisowni — albo poproś mnie o poszukiwania w innych zapisach.",
    ar_scan: "Skan",
    ar_open: "Otwórz w pełnym rozmiarze",
    ar_prev: "Poprzedni",
    ar_next: "Następny",
    ar_close: "Zamknij",
    ar_cta_t: "Nie znalazłeś swojej rodziny?",
    ar_cta_d: "To tylko niewielka część zapisów, z którymi pracuję. Poszukam dla Ciebie w innych księgach i archiwach.",
    ar_note: "Indeks sporządzono na podstawie zdjęć stron. Imiona zapisano tak jak w dokumencie; możliwe są błędy odczytu — sprawdź skan.",
    ar_list_t: "Sprawy archiwalne",
    ar_ref: "Sygnatura archiwalna",
    foot_rights: "Wszelkie prawa zastrzeżone.",
    foot_prices: "Ceny",
    foot_request: "Zgłoszenie",
    notfound_t: "Nie znaleziono strony",
    notfound_d: "Ta strona nie istnieje lub została przeniesiona.",
    notfound_home: "Strona główna"
  },

  he: {
    meta_title: "ויקטוריה צ׳ימשית — מחקר גנאלוגי יהודי בארכיונים של אוקראינה ואירופה",
    meta_desc: "אני חוקרת את ההיסטוריה של משפחות יהודיות ועוזרת לשחזר את אילן היוחסין מתוך מסמכי הארכיון שנשתמרו. ארכיונים באוקראינה ובאירופה, בהתמחות בווהלין.",
    skip: "דלג לתוכן",
    brand_role: "חוקרת גנאלוגיה יהודית",
    nav_prices: "שירותים ומחירים",
    nav_blog: "בלוג",
    nav_archive: "ארכיון",
    nav_about: "אודות",
    nav_faq: "שאלות",
    nav_label: "תפריט ראשי",
    lang_label: "שפת האתר",
    menu: "תפריט",
    cta: "שליחת פנייה",

    hero_title: "תולדות משפחות יהודיות במסמכי ארכיון",
    hero_lead: "אני חוקרת את ההיסטוריה של משפחות יהודיות ועוזרת לשחזר את אילן היוחסין מתוך מסמכי הארכיון שנשתמרו באוקראינה ובאירופה.",
    hero_archive: "חיפוש בארכיון",
    cred_years: "15 שנות עבודה בארכיונים",
    cred_clients: "אלפי לקוחות ברחבי העולם",
    cred_jewishgen: "חוקרת מומלצת של JewishGen באוקראינה",
    cred_free: "השיחה הראשונה ללא תשלום",
    portrait_alt: "ויקטוריה צ׳ימשית",
    portrait_cap: "ויקטוריה צ׳ימשית, חוקרת גנאלוגיה יהודית",

    prices_title: "שירותים ומחירים",
    prices_lead: "התשלום הוא על זמן המחקר. הסכום ידוע מראש, ואחרי כל שלב אתם מחליטים אם להמשיך.",
    plan1_t: "איתור מסמך אחד",
    plan1_price: "החל מ־$300",
    plan1_per: "מחיר קבוע",
    plan1_items: ["רישום לידה, נישואין או פטירה, רשומת מפקד או תעודה", "עותק של המסמך ותרגום לאנגלית"],
    plan1_cta: "להזמין חיפוש",
    plan2_tag: "ממליצה להתחיל מכאן",
    plan2_t: "מחקר משפחתי, 10 שעות",
    plan2_price: "$1,250",
    plan2_per: "$125 לשעה",
    plan2_items: ["חיפוש בארכיונים ובמאגרי מידע", "קריאה ותרגום של הרשומות", "דוח כתוב עם עותקי המסמכים"],
    plan2_cta: "להתחיל את המחקר",
    plan3_t: "מחקר משפחתי, 20 שעות",
    plan3_price: "$2,300",
    plan3_per: "$115 לשעה",
    plan3_items: ["כמה ענפים של המשפחה או כמה עיירות", "דוח אחרי כל 10 שעות"],
    plan3_cta: "לדבר על זה",
    extra1_t: "שיחה ראשונה — ללא תשלום",
    extra1_d: "30 דקות אונליין: מה ידוע לכם ומה אפשר למצוא.",
    extra2_t: "הערכת הפנייה — $150",
    extra2_d: "בדיקה אילו מסמכים שרדו. הסכום מקוזז מעלות המחקר.",
    extra3_t: "בנפרד, לפי עלות",
    extra3_d: "אגרות ארכיון, עותקים, תרגום נוטריוני, נסיעות. כל הוצאה מתואמת איתכם מראש.",

    how_title: "איך מתנהלת העבודה",
    steps: [
      { t: "אתם שולחים פנייה", d: "שמות, עיירה, שנים — מה שידוע לכם. אפילו שם משפחה אחד מספיק." },
      { t: "שיחה ללא תשלום", d: "אנחנו מדברים על מה אפשר למצוא ומאיפה להתחיל." },
      { t: "מחקר", d: "אני מחפשת בארכיונים ובמאגרים, קוראת ומתרגמת את הרשומות." },
      { t: "דוח", d: "אתם מקבלים את המסמכים שנמצאו, תרגום והסבר." }
    ],

    about_title: "אודותיי",
    about_p: [
      "כבר יותר מחמש עשרה שנה אני עובדת בארכיונים של אוקראינה ואירופה. ההתמחות שלי היא משפחות יהודיות מווהלין. במהלך השנים צברתי גישה לארכיונים ולמאגרי מידע רבים שקשה להגיע אליהם לבד.",
      "למדתי היסטוריה ותרבות יהודית באוניברסיטת ורשה ועבדתי במוזיאון פולין לתולדות יהודי פולין. עסקתי באינדוקס של רשומות בכתב יד ושל כתובות ממצבות יהודיות."
    ],
    facts: [
      { t: "התמחות", d: "משפחות יהודיות מווהלין" },
      { t: "ארכיונים", d: "אוקראינה ואירופה" },
      { t: "דוחות ב", d: "אנגלית, אוקראינית, פולנית" },
      { t: "לקוחות", d: "אלפים, ברחבי העולם" },
      { t: "השכלה", d: "אוניברסיטת ורשה" },
      { t: "המלצה", d: "JewishGen, אוקראינה" }
    ],

    blog_title: "בלוג",
    blog_lead: "סיפורי חיפוש, הסברים על מסמכים ועצות מאיפה להתחיל.",
    blog_all: "כל הרשומות",
    blog_empty_t: "הרשומות הראשונות יעלו בקרוב",
    blog_empty_d: "אכתוב על חיפושים אמיתיים, על מסמכים ישנים ועל איך מתחילים לחפש את המשפחה. בינתיים אפשר לשלוח לי שאלה.",
    blog_back: "כל הרשומות",
    blog_min: "דקות קריאה",
    blog_cta_t: "מחפשים את המשפחה שלכם?",
    blog_cta_d: "כתבו לי מה ידוע לכם. השיחה הראשונה ללא תשלום.",

    archive_title: "ארכיון",
    archive_lead: "מסמכים סרוקים, טבלאות ורשימות שמות שפענחתי.",
    archive_empty_t: "הארכיון בהכנה",
    archive_empty_d: "אני סורקת עכשיו מסמכים ורשימות שמות. אם אתם מחפשים אדם או עיירה מסוימים, כתבו לי — ייתכן שהרשומה כבר אצלי.",
    archive_search: "שם משפחה או עיירה",
    archive_search_btn: "חיפוש",

    faq_title: "שאלות נפוצות",
    faq: [
      { q: "האם צריך עץ משפחה כדי להתחיל?", a: "לא. מספיק שם אחד, שם של עיירה או מסמך ישן אחד. משם אני מתחילה את החיפוש." },
      { q: "האם יש התחייבות לתוצאה?", a: "לא — חלק מהארכיונים לא שרדו. לכן אני קודם מעריכה את הפנייה ואומרת בכנות מה הסיכויים." },
      { q: "כמה זמן נמשך מחקר?", a: "בדרך כלל בין חודש לשלושה, בהתאם למורכבות ולמה שידוע לכם בהתחלה." },
      { q: "איך מתבצע התשלום?", a: "משלמים מראש על חבילת שעות. אגרות ארכיון ועותקים משולמים בנפרד, וכל הוצאה כזו אני מתאמת איתכם קודם." },
      { q: "האם המידע על המשפחה שלי יישאר פרטי?", a: "כן. רק אני רואה את הפרטים שלכם, והם משמשים רק למחקר שלכם." }
    ],

    req_title: "שליחת פנייה",
    req_lead: "כתבו מה ידוע לכם על המשפחה. אשיב במייל ואציע מועד לשיחה ללא תשלום.",
    req_points: ["הפנייה אינה מחייבת דבר", "רק אני רואה את הפרטים שלכם", "אפשר לכתוב באנגלית, באוקראינית או בפולנית"],
    req_mail: "או כתבו ישירות:",
    f_name: "השם שלכם",
    f_name_err: "נא לכתוב שם.",
    f_email: "אימייל",
    f_email_err: "נא לכתוב כתובת בפורמט name@example.com.",
    f_who: "את מי מחפשים",
    f_who_hint: "שמות, קרבה משפחתית, מה ידוע מסיפורי המשפחה.",
    f_who_err: "נא לכתוב לפחות שם פרטי או שם משפחה אחד.",
    f_place: "עיר או עיירה",
    f_place_ph: "למשל רובנה, דובנו, לוצק",
    f_years: "שנים משוערות",
    f_years_ph: "למשל 1880–1920",
    f_optional: "(אם ידוע)",
    f_format: "מה מעניין אתכם",
    f_formats: ["עוד לא יודעים, רוצים לדבר", "איתור מסמך אחד", "מחקר משפחתי"],
    f_consent: "אני מסכים/ה שהפרטים ישמשו רק כדי להשיב לפנייה שלי.",
    f_consent_err: "נא לסמן כדי שאוכל להשיב.",
    f_submit: "שליחת הפנייה",
    f_sending: "שולחת…",
    f_ok: "תודה! הפנייה נשלחה. אשיב במייל בתוך כמה ימים.",
    f_fail: "לא הצלחנו לשלוח את הפנייה. נסו שוב או כתבו אל",
    f_check: "נא לבדוק את השדות המסומנים.",

    ar_back: "כל התיקים",
    ar_scans: "סריקות",
    ar_records: "רשומות",
    ar_sections: "חלקים",
    ar_search: "חיפוש בתיק הזה",
    ar_search_ph: "שם פרטי, שם משפחה או הורים",
    ar_found: "נמצאו",
    ar_none: "לא נמצא דבר בתיק הזה. נסו איות אחר — או בקשו ממני לחפש ברשומות אחרות.",
    ar_scan: "סריקה",
    ar_open: "פתיחה בגודל מלא",
    ar_prev: "הקודם",
    ar_next: "הבא",
    ar_close: "סגירה",
    ar_cta_t: "לא מצאתם את המשפחה שלכם?",
    ar_cta_d: "זה רק חלק קטן מהרשומות שאני עובדת איתן. אחפש עבורכם בספרים ובארכיונים נוספים.",
    ar_note: "האינדקס נערך לפי צילומי הדפים. השמות נכתבו כמו במסמך; ייתכנו טעויות קריאה — בדקו מול הסריקה.",
    ar_list_t: "תיקי ארכיון",
    ar_ref: "סימול ארכיוני",
    foot_rights: "כל הזכויות שמורות.",
    foot_prices: "מחירים",
    foot_request: "פנייה",
    notfound_t: "הדף לא נמצא",
    notfound_d: "הדף הזה לא קיים או שהועבר.",
    notfound_home: "לדף הבית"
  }
};

// URL for a page in a given language. English lives at the root.
export function path(locale: Locale, page = ""): string {
  const clean = page.replace(/^\/+/, "");
  const base = locale === defaultLocale ? "/" : `/${locale}/`;
  return base + clean;
}
