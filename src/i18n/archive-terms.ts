// Column and section names come from the spreadsheets in Ukrainian.
// This translates the common ones; anything not listed is shown as written.
import type { Locale } from "./ui";

type T = { en: string; pl: string; he: string };

const columns: Record<string, T> = {
  "№": { en: "No.", pl: "Nr", he: "מס׳" },
  "L.p.": { en: "No.", pl: "L.p.", he: "מס׳" },
  "№ по порядку": { en: "No.", pl: "L.p.", he: "מס׳" },
  "№ у списку": { en: "No. in list", pl: "Nr na liście", he: "מס׳ ברשימה" },
  "№ акта": { en: "Act no.", pl: "Nr aktu", he: "מס׳ רישום" },
  "Ім'я та прізвище": { en: "Name", pl: "Imię i nazwisko", he: "שם" },
  "Прізвище та ім'я": { en: "Name", pl: "Nazwisko i imię", he: "שם" },
  "Ім'я дитини": { en: "Child", pl: "Dziecko", he: "שם הילד" },
  "Імена батьків": { en: "Parents", pl: "Rodzice", he: "הורים" },
  "Стать": { en: "Sex", pl: "Płeć", he: "מין" },
  "Дата народження": { en: "Date of birth", pl: "Data urodzenia", he: "תאריך לידה" },
  "Дата народж.": { en: "Date of birth", pl: "Data urodzenia", he: "תאריך לידה" },
  "Місце народж.": { en: "Place of birth", pl: "Miejsce urodzenia", he: "מקום לידה" },
  "Заняття батька": { en: "Father's occupation", pl: "Zajęcie ojca", he: "עיסוק האב" },
  "Наречений": { en: "Groom", pl: "Pan młody", he: "חתן" },
  "Батьки нареченого": { en: "Groom's parents", pl: "Rodzice pana młodego", he: "הורי החתן" },
  "Наречена": { en: "Bride", pl: "Panna młoda", he: "כלה" },
  "Батьки нареченої": { en: "Bride's parents", pl: "Rodzice panny młodej", he: "הורי הכלה" },
  "Примітка": { en: "Note", pl: "Uwagi", he: "הערה" },
};

const words: [RegExp, T][] = [
  [/Народження рабинат/, { en: "Births (rabbinate book)", pl: "Urodzenia (księga rabinatu)", he: "לידות (ספר הרבנות)" }],
  [/Виписки про народж\./, { en: "Birth extracts", pl: "Wypisy urodzeń", he: "תמציות לידה" }],
  [/WYKAZ витягів/, { en: "WYKAZ of extracts", pl: "WYKAZ wyciągów", he: "WYKAZ תמציות" }],
  [/Народження/, { en: "Births", pl: "Urodzenia", he: "לידות" }],
  [/Шлюби/, { en: "Marriages", pl: "Małżeństwa", he: "נישואין" }],
  [/Смерті/, { en: "Deaths", pl: "Zgony", he: "פטירות" }],
  [/Індекс/, { en: "Index", pl: "Indeks", he: "אינדקס" }],
  [/кв\./, { en: "quarter", pl: "kw.", he: "רבעון" }],
];

export function colName(name: string, lang: Locale): string {
  return lang === "uk" ? name : columns[name]?.[lang] ?? name;
}

export function sectionName(name: string, lang: Locale): string {
  if (lang === "uk") return name;
  let out = name;
  for (const [re, t] of words) out = out.replace(re, t[lang]);
  return out;
}
