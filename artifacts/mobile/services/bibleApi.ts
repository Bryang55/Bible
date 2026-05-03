export interface BibleVerse {
  book_id: string;
  book_name: string;
  chapter: number;
  verse: number;
  text: string;
}

export interface ChapterResponse {
  reference: string;
  verses: BibleVerse[];
  text: string;
  translation_id: string;
  translation_name: string;
}

export interface GetBibleVerse {
  book_name: string;
  chapter: number;
  verse: number;
  name: string;
  text: string;
}

export interface GetBibleChapter {
  book_name: string;
  chapter: number;
  name: string;
  verses: Record<string, GetBibleVerse>;
}

const GETBIBLE_TRANSLATION_MAP: Record<string, string> = {
  kjv: "kjv",
  web: "web",
  asv: "asv",
  niv: "niv",
  nrsv: "nrsv",
  esv: "esv",
  // Spanish
  rvr1960: "rvr1960",
  nvi: "nvi",
  // Portuguese
  acf: "acf",
  arc: "arc",
  // French
  lsg: "lsg",
  neg: "neg1979",
  // Original languages
  greek: "tr",
  lxx: "lxx",
  hebrew: "modernhebrew",
};

export async function fetchChapter(
  bookApiName: string,
  chapter: number,
  translation: string
): Promise<BibleVerse[]> {
  const bibleApiTranslations = ["kjv", "web", "asv"];
  if (bibleApiTranslations.includes(translation)) {
    return fetchFromBibleApi(bookApiName, chapter, translation);
  }
  return fetchFromGetBible(bookApiName, chapter, translation);
}

async function fetchFromBibleApi(
  bookApiName: string,
  chapter: number,
  translation: string
): Promise<BibleVerse[]> {
  const encoded = encodeURIComponent(`${bookApiName} ${chapter}`);
  const url = `https://bible-api.com/${encoded}?translation=${translation}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Bible API error: ${res.status}`);
  const data: ChapterResponse = await res.json();
  return data.verses || [];
}

async function fetchFromGetBible(
  bookApiName: string,
  chapter: number,
  translation: string
): Promise<BibleVerse[]> {
  const bookId = getGetBibleBookId(bookApiName);
  if (!bookId) throw new Error(`Unknown book: ${bookApiName}`);

  const translationCode = GETBIBLE_TRANSLATION_MAP[translation] || translation;
  const url = `https://api.getbible.net/v2/${translationCode}/${bookId}/${chapter}.json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`GetBible API error: ${res.status}`);
  const data: GetBibleChapter = await res.json();

  return Object.values(data.verses).map((v) => ({
    book_id: bookApiName,
    book_name: v.book_name || data.book_name || bookApiName,
    chapter: v.chapter,
    verse: v.verse,
    text: v.text,
  }));
}

function getGetBibleBookId(bookApiName: string): number | null {
  const bookMap: Record<string, number> = {
    genesis: 1, exodus: 2, leviticus: 3, numbers: 4, deuteronomy: 5,
    joshua: 6, judges: 7, ruth: 8, "1 samuel": 9, "2 samuel": 10,
    "1 kings": 11, "2 kings": 12, "1 chronicles": 13, "2 chronicles": 14,
    ezra: 15, nehemiah: 16, esther: 17, job: 18, psalms: 19, proverbs: 20,
    ecclesiastes: 21, "song of solomon": 22, isaiah: 23, jeremiah: 24,
    lamentations: 25, ezekiel: 26, daniel: 27, hosea: 28, joel: 29,
    amos: 30, obadiah: 31, jonah: 32, micah: 33, nahum: 34, habakkuk: 35,
    zephaniah: 36, haggai: 37, zechariah: 38, malachi: 39,
    matthew: 40, mark: 41, luke: 42, john: 43, acts: 44, romans: 45,
    "1 corinthians": 46, "2 corinthians": 47, galatians: 48, ephesians: 49,
    philippians: 50, colossians: 51, "1 thessalonians": 52, "2 thessalonians": 53,
    "1 timothy": 54, "2 timothy": 55, titus: 56, philemon: 57, hebrews: 58,
    james: 59, "1 peter": 60, "2 peter": 61, "1 john": 62, "2 john": 63,
    "3 john": 64, jude: 65, revelation: 66,
  };
  return bookMap[bookApiName.toLowerCase()] ?? null;
}

export async function fetchVerse(
  bookApiName: string,
  chapter: number,
  verse: number,
  translation: string
): Promise<string | null> {
  try {
    const verses = await fetchChapter(bookApiName, chapter, translation);
    return verses.find((v) => v.verse === verse)?.text?.trim() ?? null;
  } catch {
    return null;
  }
}

export async function searchVerses(query: string, translation: string = "kjv"): Promise<BibleVerse[]> {
  const encoded = encodeURIComponent(query);
  const url = `https://bible-api.com/${encoded}?translation=${translation}`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const data: ChapterResponse = await res.json();
  return data.verses || [];
}
