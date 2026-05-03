import STRONGS_NT from "./strongs-nt";
import STRONGS_OT from "./strongs-ot";

export interface BibleBook {
  id: number;
  name: string;
  shortName: string;
  chapters: number;
  testament: "OT" | "NT";
  originalLanguage: "hebrew" | "greek";
  apiName: string;
}

export interface Translation {
  id: string;
  name: string;
  short: string;
  language: "english" | "greek" | "hebrew" | "spanish" | "portuguese" | "french";
  isOriginal?: boolean;
  otAvailable?: boolean;
  ntAvailable?: boolean;
}

export const BOOKS: BibleBook[] = [
  { id: 1,  name: "Genesis",         shortName: "Gen", chapters: 50,  testament: "OT", originalLanguage: "hebrew", apiName: "genesis" },
  { id: 2,  name: "Exodus",          shortName: "Exo", chapters: 40,  testament: "OT", originalLanguage: "hebrew", apiName: "exodus" },
  { id: 3,  name: "Leviticus",       shortName: "Lev", chapters: 27,  testament: "OT", originalLanguage: "hebrew", apiName: "leviticus" },
  { id: 4,  name: "Numbers",         shortName: "Num", chapters: 36,  testament: "OT", originalLanguage: "hebrew", apiName: "numbers" },
  { id: 5,  name: "Deuteronomy",     shortName: "Deu", chapters: 34,  testament: "OT", originalLanguage: "hebrew", apiName: "deuteronomy" },
  { id: 6,  name: "Joshua",          shortName: "Jos", chapters: 24,  testament: "OT", originalLanguage: "hebrew", apiName: "joshua" },
  { id: 7,  name: "Judges",          shortName: "Jdg", chapters: 21,  testament: "OT", originalLanguage: "hebrew", apiName: "judges" },
  { id: 8,  name: "Ruth",            shortName: "Rut", chapters: 4,   testament: "OT", originalLanguage: "hebrew", apiName: "ruth" },
  { id: 9,  name: "1 Samuel",        shortName: "1Sa", chapters: 31,  testament: "OT", originalLanguage: "hebrew", apiName: "1 samuel" },
  { id: 10, name: "2 Samuel",        shortName: "2Sa", chapters: 24,  testament: "OT", originalLanguage: "hebrew", apiName: "2 samuel" },
  { id: 11, name: "1 Kings",         shortName: "1Ki", chapters: 22,  testament: "OT", originalLanguage: "hebrew", apiName: "1 kings" },
  { id: 12, name: "2 Kings",         shortName: "2Ki", chapters: 25,  testament: "OT", originalLanguage: "hebrew", apiName: "2 kings" },
  { id: 13, name: "1 Chronicles",    shortName: "1Ch", chapters: 29,  testament: "OT", originalLanguage: "hebrew", apiName: "1 chronicles" },
  { id: 14, name: "2 Chronicles",    shortName: "2Ch", chapters: 36,  testament: "OT", originalLanguage: "hebrew", apiName: "2 chronicles" },
  { id: 15, name: "Ezra",            shortName: "Ezr", chapters: 10,  testament: "OT", originalLanguage: "hebrew", apiName: "ezra" },
  { id: 16, name: "Nehemiah",        shortName: "Neh", chapters: 13,  testament: "OT", originalLanguage: "hebrew", apiName: "nehemiah" },
  { id: 17, name: "Esther",          shortName: "Est", chapters: 10,  testament: "OT", originalLanguage: "hebrew", apiName: "esther" },
  { id: 18, name: "Job",             shortName: "Job", chapters: 42,  testament: "OT", originalLanguage: "hebrew", apiName: "job" },
  { id: 19, name: "Psalms",          shortName: "Psa", chapters: 150, testament: "OT", originalLanguage: "hebrew", apiName: "psalms" },
  { id: 20, name: "Proverbs",        shortName: "Pro", chapters: 31,  testament: "OT", originalLanguage: "hebrew", apiName: "proverbs" },
  { id: 21, name: "Ecclesiastes",    shortName: "Ecc", chapters: 12,  testament: "OT", originalLanguage: "hebrew", apiName: "ecclesiastes" },
  { id: 22, name: "Song of Solomon", shortName: "Sng", chapters: 8,   testament: "OT", originalLanguage: "hebrew", apiName: "song of solomon" },
  { id: 23, name: "Isaiah",          shortName: "Isa", chapters: 66,  testament: "OT", originalLanguage: "hebrew", apiName: "isaiah" },
  { id: 24, name: "Jeremiah",        shortName: "Jer", chapters: 52,  testament: "OT", originalLanguage: "hebrew", apiName: "jeremiah" },
  { id: 25, name: "Lamentations",    shortName: "Lam", chapters: 5,   testament: "OT", originalLanguage: "hebrew", apiName: "lamentations" },
  { id: 26, name: "Ezekiel",         shortName: "Eze", chapters: 48,  testament: "OT", originalLanguage: "hebrew", apiName: "ezekiel" },
  { id: 27, name: "Daniel",          shortName: "Dan", chapters: 12,  testament: "OT", originalLanguage: "hebrew", apiName: "daniel" },
  { id: 28, name: "Hosea",           shortName: "Hos", chapters: 14,  testament: "OT", originalLanguage: "hebrew", apiName: "hosea" },
  { id: 29, name: "Joel",            shortName: "Joe", chapters: 3,   testament: "OT", originalLanguage: "hebrew", apiName: "joel" },
  { id: 30, name: "Amos",            shortName: "Amo", chapters: 9,   testament: "OT", originalLanguage: "hebrew", apiName: "amos" },
  { id: 31, name: "Obadiah",         shortName: "Oba", chapters: 1,   testament: "OT", originalLanguage: "hebrew", apiName: "obadiah" },
  { id: 32, name: "Jonah",           shortName: "Jon", chapters: 4,   testament: "OT", originalLanguage: "hebrew", apiName: "jonah" },
  { id: 33, name: "Micah",           shortName: "Mic", chapters: 7,   testament: "OT", originalLanguage: "hebrew", apiName: "micah" },
  { id: 34, name: "Nahum",           shortName: "Nah", chapters: 3,   testament: "OT", originalLanguage: "hebrew", apiName: "nahum" },
  { id: 35, name: "Habakkuk",        shortName: "Hab", chapters: 3,   testament: "OT", originalLanguage: "hebrew", apiName: "habakkuk" },
  { id: 36, name: "Zephaniah",       shortName: "Zep", chapters: 3,   testament: "OT", originalLanguage: "hebrew", apiName: "zephaniah" },
  { id: 37, name: "Haggai",          shortName: "Hag", chapters: 2,   testament: "OT", originalLanguage: "hebrew", apiName: "haggai" },
  { id: 38, name: "Zechariah",       shortName: "Zec", chapters: 14,  testament: "OT", originalLanguage: "hebrew", apiName: "zechariah" },
  { id: 39, name: "Malachi",         shortName: "Mal", chapters: 4,   testament: "OT", originalLanguage: "hebrew", apiName: "malachi" },
  { id: 40, name: "Matthew",         shortName: "Mat", chapters: 28,  testament: "NT", originalLanguage: "greek",  apiName: "matthew" },
  { id: 41, name: "Mark",            shortName: "Mar", chapters: 16,  testament: "NT", originalLanguage: "greek",  apiName: "mark" },
  { id: 42, name: "Luke",            shortName: "Luk", chapters: 24,  testament: "NT", originalLanguage: "greek",  apiName: "luke" },
  { id: 43, name: "John",            shortName: "Joh", chapters: 21,  testament: "NT", originalLanguage: "greek",  apiName: "john" },
  { id: 44, name: "Acts",            shortName: "Act", chapters: 28,  testament: "NT", originalLanguage: "greek",  apiName: "acts" },
  { id: 45, name: "Romans",          shortName: "Rom", chapters: 16,  testament: "NT", originalLanguage: "greek",  apiName: "romans" },
  { id: 46, name: "1 Corinthians",   shortName: "1Co", chapters: 16,  testament: "NT", originalLanguage: "greek",  apiName: "1 corinthians" },
  { id: 47, name: "2 Corinthians",   shortName: "2Co", chapters: 13,  testament: "NT", originalLanguage: "greek",  apiName: "2 corinthians" },
  { id: 48, name: "Galatians",       shortName: "Gal", chapters: 6,   testament: "NT", originalLanguage: "greek",  apiName: "galatians" },
  { id: 49, name: "Ephesians",       shortName: "Eph", chapters: 6,   testament: "NT", originalLanguage: "greek",  apiName: "ephesians" },
  { id: 50, name: "Philippians",     shortName: "Php", chapters: 4,   testament: "NT", originalLanguage: "greek",  apiName: "philippians" },
  { id: 51, name: "Colossians",      shortName: "Col", chapters: 4,   testament: "NT", originalLanguage: "greek",  apiName: "colossians" },
  { id: 52, name: "1 Thessalonians", shortName: "1Th", chapters: 5,   testament: "NT", originalLanguage: "greek",  apiName: "1 thessalonians" },
  { id: 53, name: "2 Thessalonians", shortName: "2Th", chapters: 3,   testament: "NT", originalLanguage: "greek",  apiName: "2 thessalonians" },
  { id: 54, name: "1 Timothy",       shortName: "1Ti", chapters: 6,   testament: "NT", originalLanguage: "greek",  apiName: "1 timothy" },
  { id: 55, name: "2 Timothy",       shortName: "2Ti", chapters: 4,   testament: "NT", originalLanguage: "greek",  apiName: "2 timothy" },
  { id: 56, name: "Titus",           shortName: "Tit", chapters: 3,   testament: "NT", originalLanguage: "greek",  apiName: "titus" },
  { id: 57, name: "Philemon",        shortName: "Phm", chapters: 1,   testament: "NT", originalLanguage: "greek",  apiName: "philemon" },
  { id: 58, name: "Hebrews",         shortName: "Heb", chapters: 13,  testament: "NT", originalLanguage: "greek",  apiName: "hebrews" },
  { id: 59, name: "James",           shortName: "Jam", chapters: 5,   testament: "NT", originalLanguage: "greek",  apiName: "james" },
  { id: 60, name: "1 Peter",         shortName: "1Pe", chapters: 5,   testament: "NT", originalLanguage: "greek",  apiName: "1 peter" },
  { id: 61, name: "2 Peter",         shortName: "2Pe", chapters: 3,   testament: "NT", originalLanguage: "greek",  apiName: "2 peter" },
  { id: 62, name: "1 John",          shortName: "1Jn", chapters: 5,   testament: "NT", originalLanguage: "greek",  apiName: "1 john" },
  { id: 63, name: "2 John",          shortName: "2Jn", chapters: 1,   testament: "NT", originalLanguage: "greek",  apiName: "2 john" },
  { id: 64, name: "3 John",          shortName: "3Jn", chapters: 1,   testament: "NT", originalLanguage: "greek",  apiName: "3 john" },
  { id: 65, name: "Jude",            shortName: "Jud", chapters: 1,   testament: "NT", originalLanguage: "greek",  apiName: "jude" },
  { id: 66, name: "Revelation",      shortName: "Rev", chapters: 22,  testament: "NT", originalLanguage: "greek",  apiName: "revelation" },
];

export const TRANSLATIONS: Translation[] = [
  // ── English ──────────────────────────────────────────────────────────────
  { id: "kjv",     name: "King James Version",         short: "KJV",   language: "english",    otAvailable: true,  ntAvailable: true  },
  { id: "web",     name: "World English Bible",        short: "WEB",   language: "english",    otAvailable: true,  ntAvailable: true  },
  { id: "asv",     name: "American Standard",          short: "ASV",   language: "english",    otAvailable: true,  ntAvailable: true  },
  { id: "niv",     name: "New International Version",  short: "NIV",   language: "english",    otAvailable: true,  ntAvailable: true  },
  { id: "nrsv",    name: "New Revised Standard",       short: "NRSV",  language: "english",    otAvailable: true,  ntAvailable: true  },
  { id: "esv",     name: "English Standard Version",   short: "ESV",   language: "english",    otAvailable: true,  ntAvailable: true  },
  // ── Español ──────────────────────────────────────────────────────────────
  { id: "rvr1960", name: "Reina-Valera 1960",          short: "RVR60", language: "spanish",    otAvailable: true,  ntAvailable: true  },
  { id: "nvi",     name: "Nueva Versión Internacional",short: "NVI",   language: "spanish",    otAvailable: true,  ntAvailable: true  },
  // ── Português ────────────────────────────────────────────────────────────
  { id: "acf",     name: "Almeida Corrigida Fiel",     short: "ACF",   language: "portuguese", otAvailable: true,  ntAvailable: true  },
  { id: "arc",     name: "Almeida Revisada e Corrigida",short: "ARC",  language: "portuguese", otAvailable: true,  ntAvailable: true  },
  // ── Français ─────────────────────────────────────────────────────────────
  { id: "lsg",     name: "Louis Segond 1910",          short: "LSG",   language: "french",     otAvailable: true,  ntAvailable: true  },
  { id: "neg",     name: "Nouvelle Édition de Genève", short: "NEG",   language: "french",     otAvailable: true,  ntAvailable: true  },
  // ── Original Languages ───────────────────────────────────────────────────
  { id: "greek",   name: "Greek (Original NT)",        short: "GRK",   language: "greek",   isOriginal: true, otAvailable: false, ntAvailable: true  },
  { id: "hebrew",  name: "Hebrew (Original OT)",       short: "HEB",   language: "hebrew",  isOriginal: true, otAvailable: true,  ntAvailable: false },
  { id: "lxx",     name: "Septuagint (LXX)",            short: "LXX",   language: "greek",   isOriginal: true, otAvailable: true,  ntAvailable: false },
];

export type StrongEntry = {
  number: string;
  pos: string;
  transliteration: string;
  definition: string;
};

// Re-export the comprehensive lexicons under the legacy names so every
// existing import site (WordDefinitionModal, etc.) continues to work.
export const STRONGS_GREEK = STRONGS_NT;
export const STRONGS_HEBREW = STRONGS_OT;

// ── Irregular / archaic English form → canonical dictionary key ───────────
const IRREGULAR: Record<string, string> = {
  // Irregular English plurals
  men: "man",       women: "woman",   children: "child",  brethren: "brother",
  feet: "foot",     teeth: "tooth",   oxen: "ox",
  // KJV 3rd-person singular -eth forms → base verb
  saith: "say",     hath: "have",     doth: "do",         cometh: "come",
  goeth: "go",      doeth: "do",      giveth: "give",     loveth: "love",
  believeth: "believe", speaketh: "speak", teacheth: "teach", knoweth: "know",
  seeth: "see",     liveth: "live",   dwelleth: "dwell",  abideth: "abide",
  maketh: "make",   taketh: "take",   bringeth: "bring",  sendeth: "send",
  calleth: "call",  walketh: "walk",  standeth: "stand",  sitteth: "sit",
  riseth: "rise",   worketh: "work",  keepeth: "keep",    holdeth: "hold",
  falleth: "fall",  leadeth: "lead",  openeth: "open",    passeth: "pass",
  remaineth: "remain", heareth: "hear", seeketh: "seek",  findeth: "find",
  asketh: "ask",    prayeth: "pray",  preacheth: "preach", crieth: "cry",
  weepeth: "weep",  rejoiceth: "rejoice", feareth: "fear", hateth: "hate",
  serveth: "serve", obeyeth: "obey",  reigneth: "reign",  shineth: "shine",
  // KJV 2nd-person pronouns
  thou: "you",      thee: "you",      thy: "your",        thine: "your",
  ye: "you",        thyself: "yourself",
  // KJV modal/auxiliary forms
  art: "be",        wast: "be",       wert: "be",
  hadst: "have",    hast: "have",
  wilt: "will",     wouldst: "would",
  canst: "can",     dost: "do",       didst: "do",
  // Archaic adverbs
  verily: "truly",  wherefore: "therefore",
  yea: "yes",       nay: "no",
  // Irregular past tenses (NT)
  went: "go",       came: "come",     saw: "see",         heard: "hear",
  knew: "know",     told: "tell",     gave: "give",       took: "take",
  brought: "bring", sought: "seek",   found: "find",      stood: "stand",
  sat: "sit",       ran: "run",       fell: "fall",       rose: "rise",
  arose: "arise",   died: "die",      lived: "live",      wept: "weep",
  spoke: "speak",   thought: "think", left: "leave",      sent: "send",
  kept: "keep",     held: "hold",     bore: "bear",       built: "build",
  led: "lead",      wrote: "write",   ate: "eat",         drank: "drink",
  slept: "sleep",   fled: "flee",     chose: "choose",    bound: "bind",
  drew: "draw",     showed: "show",   grew: "grow",       shed: "shed",
  laid: "lay",      forgave: "forgive", made: "make",
  was: "be",        were: "be",       been: "be",
  // Spelling variants
  lovingkindness: "mercy",
  worshipped: "worship",     worshipping: "worship",
  neighbour: "neighbor",     honoured: "honor",    laboured: "labor",
};

// ── Suffix-stripping stemmer ───────────────────────────────────────────────
function trySuffixes(clean: string, dict: Record<string, StrongEntry>): StrongEntry | null {
  const hit = (w: string): StrongEntry | null => dict[w] ?? null;

  // -eth / -est  KJV verb endings
  if (clean.endsWith("eth") && clean.length > 5) {
    const b = clean.slice(0, -3);
    return hit(b) ?? hit(b + "e");
  }
  if (clean.endsWith("est") && clean.length > 5) {
    const b = clean.slice(0, -3);
    return hit(b) ?? hit(b + "e");
  }
  // -tion / -sion → noun to verb/base
  if (clean.endsWith("tion") && clean.length > 6) {
    const b = clean.slice(0, -4);
    return hit(b) ?? hit(b + "t");
  }
  if (clean.endsWith("sion") && clean.length > 6) {
    return hit(clean.slice(0, -4));
  }
  // -ment / -ness / -ful / -less / -ous
  if (clean.endsWith("ment") && clean.length > 6) return hit(clean.slice(0, -4));
  if (clean.endsWith("ness") && clean.length > 6) {
    const b = clean.slice(0, -4);
    return hit(b) ?? hit(b + "y");
  }
  if (clean.endsWith("ful")  && clean.length > 5) return hit(clean.slice(0, -3));
  if (clean.endsWith("less") && clean.length > 6) return hit(clean.slice(0, -4));
  if (clean.endsWith("ous")  && clean.length > 5) return hit(clean.slice(0, -3));
  // -ly adverb
  if (clean.endsWith("ly") && clean.length > 4) {
    const b = clean.slice(0, -2);
    return hit(b) ?? hit(b + "e");
  }
  // -er comparative
  if (clean.endsWith("er") && clean.length > 4) return hit(clean.slice(0, -2));
  // -ing present participle
  if (clean.endsWith("ing") && clean.length > 5) {
    const b = clean.slice(0, -3);
    const r = hit(b) ?? hit(b + "e");
    if (r) return r;
    // doubled consonant: running → run
    if (b.length >= 2 && b[b.length - 1] === b[b.length - 2]) return hit(b.slice(0, -1));
    return null;
  }
  // -ied → -y: glorified → glorify
  if (clean.endsWith("ied") && clean.length > 5) return hit(clean.slice(0, -3) + "y");
  // -ies → -y
  if (clean.endsWith("ies") && clean.length > 5) return hit(clean.slice(0, -3) + "y");
  // -ed past tense
  if (clean.endsWith("ed") && clean.length > 4) {
    const b = clean.slice(0, -2);
    const r = hit(b) ?? hit(b + "e");
    if (r) return r;
    // doubled consonant: stopped → stop
    if (b.length >= 2 && b[b.length - 1] === b[b.length - 2]) return hit(b.slice(0, -1));
    return null;
  }
  // -es plural
  if (clean.endsWith("es") && clean.length > 4) {
    const b = clean.slice(0, -2);
    return hit(b) ?? hit(b.slice(0, -1));
  }
  // plain -s plural (last resort to avoid false matches)
  if (clean.endsWith("s") && clean.length > 3) return hit(clean.slice(0, -1));
  return null;
}

// ── Public lookup ─────────────────────────────────────────────────────────
export function lookupWordDefinition(word: string, testament: "OT" | "NT"): StrongEntry | null {
  const dict = testament === "NT" ? STRONGS_NT : STRONGS_OT;
  const clean = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!clean || clean.length < 2) return null;

  // 1. Direct match
  if (dict[clean]) return dict[clean];

  // 2. Irregular / archaic form
  const canon = IRREGULAR[clean];
  if (canon && dict[canon]) return dict[canon];

  // 3. Systematic suffix stripping
  return trySuffixes(clean, dict);
}

export function getBookById(id: number): BibleBook | undefined {
  return BOOKS.find((b) => b.id === id);
}

export function getBookByName(name: string): BibleBook | undefined {
  const n = name.toLowerCase().trim();
  return BOOKS.find(
    (b) =>
      b.name.toLowerCase() === n ||
      b.apiName === n ||
      b.shortName.toLowerCase() === n
  );
}

export function isCommonWord(word: string): boolean {
  const common = new Set([
    // Articles
    "the","a","an",
    // Coordinating conjunctions
    "and","or","but","nor","yet","for","so",
    // Subordinating conjunctions
    "if","as","than","that","though","although","because","since","unless",
    "until","while","when","where","whether","lest","after","before",
    // Prepositions
    "in","on","at","to","of","with","by","from","into","onto","upon","unto",
    "against","through","throughout","without","within","above","below","beside",
    "behind","beyond","toward","towards","over","under","around","along","across",
    "among","amongst","amid","amidst","during","except","besides","out","up",
    "about","off","near","between","per","via",
    // Personal pronouns
    "i","you","he","she","it","we","they","me","him","her","us","them",
    "myself","yourself","himself","herself","itself","ourselves","themselves",
    // Possessives
    "my","your","his","its","our","their","mine","yours","hers","ours","theirs",
    // Demonstratives & determiners
    "this","that","these","those","such","same","other","another","each","every",
    "either","neither","both","all","any","some","few","many","much","more",
    "most","less","least",
    // Relative / interrogative
    "who","whom","whose","which","what","why","how",
    // Auxiliary verbs
    "is","are","was","were","be","been","being",
    "have","has","had",
    "do","does","did",
    "will","would","could","should","may","might","shall","can","must",
    // Adverbs / qualifiers
    "not","no","also","so","very","too","just","only","even","then","there",
    "here","now","again","already","always","never","often","still","ever",
    "thus","therefore","moreover","nevertheless","notwithstanding","howbeit",
    "indeed","truly","verily","nay","yea",
    // KJV archaic pronouns / auxiliaries
    "thee","thou","thy","ye","thine",
    "hath","doth","saith","art","wilt","wouldst","couldst","shouldst","canst",
    "goeth","cometh","maketh","taketh","giveth","sitteth","standeth","walketh",
    "speaketh","sitteth","dwelleth","reigneth","liveth","doeth",
    // KJV connectives / particles
    "thereof","therein","thereto","herein","hereby","wherein","whereby",
    "hereafter","thereafter","thereunto","hereof","hereto","therewith",
    "wherefore","whereunto","whoso","whosoever","whatsoever","inasmuch",
    // Ordinals (non-theological)
    "first","second","third","fourth","fifth","sixth","seventh",
    // Common number words
    "one","two","three",
    // Basic linking words
    "said","unto","lo","behold","now","then","also","but","yet","even",
  ]);
  return common.has(word.toLowerCase().replace(/[^a-z]/g, ""));
}
