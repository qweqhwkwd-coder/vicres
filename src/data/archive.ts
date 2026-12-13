// Records for the Archive page. Empty for now: the page shows an
// "archive is being prepared" message until the first rows are added.
//
// Example row:
// { surname: "Штрик", given: "Мордух", latin: "Sztryk Mordach", alt: ["shtrik","sztryk","strick"],
//   parents: "", born: "1859", place: "Пінськ", source: "Домова книга, Магістрат м. Рівне", ref: "33",
//   scan: "/img/archive/doc-2.jpg" }
export type ArchiveRow = {
  surname: string;
  given: string;
  latin?: string;
  alt?: string[];
  parents?: string;
  born?: string;
  place?: string;
  source: string;
  ref?: string;
  scan?: string;
};

export const archive: ArchiveRow[] = [];
