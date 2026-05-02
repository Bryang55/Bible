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
  language: "english" | "greek" | "hebrew";
  isOriginal?: boolean;
  otAvailable?: boolean;
  ntAvailable?: boolean;
}

export const BOOKS: BibleBook[] = [
  { id: 1, name: "Genesis", shortName: "Gen", chapters: 50, testament: "OT", originalLanguage: "hebrew", apiName: "genesis" },
  { id: 2, name: "Exodus", shortName: "Exo", chapters: 40, testament: "OT", originalLanguage: "hebrew", apiName: "exodus" },
  { id: 3, name: "Leviticus", shortName: "Lev", chapters: 27, testament: "OT", originalLanguage: "hebrew", apiName: "leviticus" },
  { id: 4, name: "Numbers", shortName: "Num", chapters: 36, testament: "OT", originalLanguage: "hebrew", apiName: "numbers" },
  { id: 5, name: "Deuteronomy", shortName: "Deu", chapters: 34, testament: "OT", originalLanguage: "hebrew", apiName: "deuteronomy" },
  { id: 6, name: "Joshua", shortName: "Jos", chapters: 24, testament: "OT", originalLanguage: "hebrew", apiName: "joshua" },
  { id: 7, name: "Judges", shortName: "Jdg", chapters: 21, testament: "OT", originalLanguage: "hebrew", apiName: "judges" },
  { id: 8, name: "Ruth", shortName: "Rut", chapters: 4, testament: "OT", originalLanguage: "hebrew", apiName: "ruth" },
  { id: 9, name: "1 Samuel", shortName: "1Sa", chapters: 31, testament: "OT", originalLanguage: "hebrew", apiName: "1 samuel" },
  { id: 10, name: "2 Samuel", shortName: "2Sa", chapters: 24, testament: "OT", originalLanguage: "hebrew", apiName: "2 samuel" },
  { id: 11, name: "1 Kings", shortName: "1Ki", chapters: 22, testament: "OT", originalLanguage: "hebrew", apiName: "1 kings" },
  { id: 12, name: "2 Kings", shortName: "2Ki", chapters: 25, testament: "OT", originalLanguage: "hebrew", apiName: "2 kings" },
  { id: 13, name: "1 Chronicles", shortName: "1Ch", chapters: 29, testament: "OT", originalLanguage: "hebrew", apiName: "1 chronicles" },
  { id: 14, name: "2 Chronicles", shortName: "2Ch", chapters: 36, testament: "OT", originalLanguage: "hebrew", apiName: "2 chronicles" },
  { id: 15, name: "Ezra", shortName: "Ezr", chapters: 10, testament: "OT", originalLanguage: "hebrew", apiName: "ezra" },
  { id: 16, name: "Nehemiah", shortName: "Neh", chapters: 13, testament: "OT", originalLanguage: "hebrew", apiName: "nehemiah" },
  { id: 17, name: "Esther", shortName: "Est", chapters: 10, testament: "OT", originalLanguage: "hebrew", apiName: "esther" },
  { id: 18, name: "Job", shortName: "Job", chapters: 42, testament: "OT", originalLanguage: "hebrew", apiName: "job" },
  { id: 19, name: "Psalms", shortName: "Psa", chapters: 150, testament: "OT", originalLanguage: "hebrew", apiName: "psalms" },
  { id: 20, name: "Proverbs", shortName: "Pro", chapters: 31, testament: "OT", originalLanguage: "hebrew", apiName: "proverbs" },
  { id: 21, name: "Ecclesiastes", shortName: "Ecc", chapters: 12, testament: "OT", originalLanguage: "hebrew", apiName: "ecclesiastes" },
  { id: 22, name: "Song of Solomon", shortName: "Sng", chapters: 8, testament: "OT", originalLanguage: "hebrew", apiName: "song of solomon" },
  { id: 23, name: "Isaiah", shortName: "Isa", chapters: 66, testament: "OT", originalLanguage: "hebrew", apiName: "isaiah" },
  { id: 24, name: "Jeremiah", shortName: "Jer", chapters: 52, testament: "OT", originalLanguage: "hebrew", apiName: "jeremiah" },
  { id: 25, name: "Lamentations", shortName: "Lam", chapters: 5, testament: "OT", originalLanguage: "hebrew", apiName: "lamentations" },
  { id: 26, name: "Ezekiel", shortName: "Eze", chapters: 48, testament: "OT", originalLanguage: "hebrew", apiName: "ezekiel" },
  { id: 27, name: "Daniel", shortName: "Dan", chapters: 12, testament: "OT", originalLanguage: "hebrew", apiName: "daniel" },
  { id: 28, name: "Hosea", shortName: "Hos", chapters: 14, testament: "OT", originalLanguage: "hebrew", apiName: "hosea" },
  { id: 29, name: "Joel", shortName: "Joe", chapters: 3, testament: "OT", originalLanguage: "hebrew", apiName: "joel" },
  { id: 30, name: "Amos", shortName: "Amo", chapters: 9, testament: "OT", originalLanguage: "hebrew", apiName: "amos" },
  { id: 31, name: "Obadiah", shortName: "Oba", chapters: 1, testament: "OT", originalLanguage: "hebrew", apiName: "obadiah" },
  { id: 32, name: "Jonah", shortName: "Jon", chapters: 4, testament: "OT", originalLanguage: "hebrew", apiName: "jonah" },
  { id: 33, name: "Micah", shortName: "Mic", chapters: 7, testament: "OT", originalLanguage: "hebrew", apiName: "micah" },
  { id: 34, name: "Nahum", shortName: "Nah", chapters: 3, testament: "OT", originalLanguage: "hebrew", apiName: "nahum" },
  { id: 35, name: "Habakkuk", shortName: "Hab", chapters: 3, testament: "OT", originalLanguage: "hebrew", apiName: "habakkuk" },
  { id: 36, name: "Zephaniah", shortName: "Zep", chapters: 3, testament: "OT", originalLanguage: "hebrew", apiName: "zephaniah" },
  { id: 37, name: "Haggai", shortName: "Hag", chapters: 2, testament: "OT", originalLanguage: "hebrew", apiName: "haggai" },
  { id: 38, name: "Zechariah", shortName: "Zec", chapters: 14, testament: "OT", originalLanguage: "hebrew", apiName: "zechariah" },
  { id: 39, name: "Malachi", shortName: "Mal", chapters: 4, testament: "OT", originalLanguage: "hebrew", apiName: "malachi" },
  { id: 40, name: "Matthew", shortName: "Mat", chapters: 28, testament: "NT", originalLanguage: "greek", apiName: "matthew" },
  { id: 41, name: "Mark", shortName: "Mar", chapters: 16, testament: "NT", originalLanguage: "greek", apiName: "mark" },
  { id: 42, name: "Luke", shortName: "Luk", chapters: 24, testament: "NT", originalLanguage: "greek", apiName: "luke" },
  { id: 43, name: "John", shortName: "Joh", chapters: 21, testament: "NT", originalLanguage: "greek", apiName: "john" },
  { id: 44, name: "Acts", shortName: "Act", chapters: 28, testament: "NT", originalLanguage: "greek", apiName: "acts" },
  { id: 45, name: "Romans", shortName: "Rom", chapters: 16, testament: "NT", originalLanguage: "greek", apiName: "romans" },
  { id: 46, name: "1 Corinthians", shortName: "1Co", chapters: 16, testament: "NT", originalLanguage: "greek", apiName: "1 corinthians" },
  { id: 47, name: "2 Corinthians", shortName: "2Co", chapters: 13, testament: "NT", originalLanguage: "greek", apiName: "2 corinthians" },
  { id: 48, name: "Galatians", shortName: "Gal", chapters: 6, testament: "NT", originalLanguage: "greek", apiName: "galatians" },
  { id: 49, name: "Ephesians", shortName: "Eph", chapters: 6, testament: "NT", originalLanguage: "greek", apiName: "ephesians" },
  { id: 50, name: "Philippians", shortName: "Php", chapters: 4, testament: "NT", originalLanguage: "greek", apiName: "philippians" },
  { id: 51, name: "Colossians", shortName: "Col", chapters: 4, testament: "NT", originalLanguage: "greek", apiName: "colossians" },
  { id: 52, name: "1 Thessalonians", shortName: "1Th", chapters: 5, testament: "NT", originalLanguage: "greek", apiName: "1 thessalonians" },
  { id: 53, name: "2 Thessalonians", shortName: "2Th", chapters: 3, testament: "NT", originalLanguage: "greek", apiName: "2 thessalonians" },
  { id: 54, name: "1 Timothy", shortName: "1Ti", chapters: 6, testament: "NT", originalLanguage: "greek", apiName: "1 timothy" },
  { id: 55, name: "2 Timothy", shortName: "2Ti", chapters: 4, testament: "NT", originalLanguage: "greek", apiName: "2 timothy" },
  { id: 56, name: "Titus", shortName: "Tit", chapters: 3, testament: "NT", originalLanguage: "greek", apiName: "titus" },
  { id: 57, name: "Philemon", shortName: "Phm", chapters: 1, testament: "NT", originalLanguage: "greek", apiName: "philemon" },
  { id: 58, name: "Hebrews", shortName: "Heb", chapters: 13, testament: "NT", originalLanguage: "greek", apiName: "hebrews" },
  { id: 59, name: "James", shortName: "Jam", chapters: 5, testament: "NT", originalLanguage: "greek", apiName: "james" },
  { id: 60, name: "1 Peter", shortName: "1Pe", chapters: 5, testament: "NT", originalLanguage: "greek", apiName: "1 peter" },
  { id: 61, name: "2 Peter", shortName: "2Pe", chapters: 3, testament: "NT", originalLanguage: "greek", apiName: "2 peter" },
  { id: 62, name: "1 John", shortName: "1Jn", chapters: 5, testament: "NT", originalLanguage: "greek", apiName: "1 john" },
  { id: 63, name: "2 John", shortName: "2Jn", chapters: 1, testament: "NT", originalLanguage: "greek", apiName: "2 john" },
  { id: 64, name: "3 John", shortName: "3Jn", chapters: 1, testament: "NT", originalLanguage: "greek", apiName: "3 john" },
  { id: 65, name: "Jude", shortName: "Jud", chapters: 1, testament: "NT", originalLanguage: "greek", apiName: "jude" },
  { id: 66, name: "Revelation", shortName: "Rev", chapters: 22, testament: "NT", originalLanguage: "greek", apiName: "revelation" },
];

export const TRANSLATIONS: Translation[] = [
  { id: "kjv", name: "King James Version", short: "KJV", language: "english", otAvailable: true, ntAvailable: true },
  { id: "web", name: "World English Bible", short: "WEB", language: "english", otAvailable: true, ntAvailable: true },
  { id: "asv", name: "American Standard", short: "ASV", language: "english", otAvailable: true, ntAvailable: true },
  { id: "greek", name: "Greek (Original NT)", short: "GRK", language: "greek", isOriginal: true, otAvailable: false, ntAvailable: true },
  { id: "hebrew", name: "Hebrew (Original OT)", short: "HEB", language: "hebrew", isOriginal: true, otAvailable: true, ntAvailable: false },
  { id: "lxx", name: "Septuagint (LXX)", short: "LXX", language: "greek", isOriginal: true, otAvailable: true, ntAvailable: false },
];

export type StrongEntry = {
  number: string;
  pos: string;
  transliteration: string;
  definition: string;
};

export const STRONGS_GREEK: Record<string, StrongEntry> = {
  god: { number: "G2316", pos: "noun", transliteration: "Theos", definition: "God, the supreme divine Being; used of the one true God of Israel and the Father of Jesus Christ" },
  lord: { number: "G2962", pos: "noun", transliteration: "Kyrios", definition: "Lord, master, owner; the supreme authority; title given to Jesus as divine ruler" },
  jesus: { number: "G2424", pos: "proper noun", transliteration: "Iēsous", definition: "Jesus; Greek form of the Hebrew 'Yeshua' meaning 'YHWH saves'; the Messiah" },
  christ: { number: "G5547", pos: "noun", transliteration: "Christos", definition: "Anointed One, Messiah; the one appointed and anointed by God to fulfill His redemptive plan" },
  love: { number: "G26", pos: "noun", transliteration: "Agapē", definition: "Unconditional, self-sacrificial love; the highest form of love; God's nature of love toward humanity" },
  faith: { number: "G4102", pos: "noun", transliteration: "Pistis", definition: "Faith, belief, trust; relying on and committing to God and His word; the evidence of things not seen" },
  grace: { number: "G5485", pos: "noun", transliteration: "Charis", definition: "Grace, unmerited favor; divine kindness freely given; God's empowering presence" },
  peace: { number: "G1515", pos: "noun", transliteration: "Eirēnē", definition: "Peace, harmony, wholeness; freedom from strife; the inner tranquility given by God" },
  life: { number: "G2222", pos: "noun", transliteration: "Zōē", definition: "Life; the vital force of living beings; spiritual and eternal life in Christ" },
  world: { number: "G2889", pos: "noun", transliteration: "Kosmos", definition: "World, universe, mankind; the ordered system; the fallen world system opposed to God" },
  spirit: { number: "G4151", pos: "noun", transliteration: "Pneuma", definition: "Spirit, wind, breath; the immaterial part of man; the Holy Spirit of God" },
  truth: { number: "G225", pos: "noun", transliteration: "Alētheia", definition: "Truth, reality; what is genuine and certain; sincerity; conformity to fact; Jesus as the truth" },
  word: { number: "G3056", pos: "noun", transliteration: "Logos", definition: "Word, speech, reason; the divine Logos; Christ as the eternal Word of God incarnate" },
  sin: { number: "G266", pos: "noun", transliteration: "Hamartia", definition: "Sin, missing the mark; any deviation from God's standard; the sin nature within humans" },
  righteousness: { number: "G1343", pos: "noun", transliteration: "Dikaiosynē", definition: "Righteousness, justice; conformity to God's will; the divine right standing given through Christ" },
  salvation: { number: "G4991", pos: "noun", transliteration: "Sōtēria", definition: "Salvation, deliverance, preservation; rescue from sin and its consequences through Christ" },
  gospel: { number: "G2098", pos: "noun", transliteration: "Euangelion", definition: "Gospel, good news; the message of salvation through Jesus Christ's death and resurrection" },
  kingdom: { number: "G932", pos: "noun", transliteration: "Basileia", definition: "Kingdom, reign, dominion; the rule and realm of God; the kingdom of heaven" },
  heaven: { number: "G3772", pos: "noun", transliteration: "Ouranos", definition: "Heaven, sky; the abode of God and angels; the place of God's throne" },
  prayer: { number: "G4335", pos: "noun", transliteration: "Proseuche", definition: "Prayer, petition; direct communication with God; an offering of worship and requests" },
  holy: { number: "G40", pos: "adjective", transliteration: "Hagios", definition: "Holy, sacred, set apart; morally pure; consecrated to God; the Holy Spirit" },
  glory: { number: "G1391", pos: "noun", transliteration: "Doxa", definition: "Glory, honor, splendor; the manifest presence of God; praise and honor given to God" },
  light: { number: "G5457", pos: "noun", transliteration: "Phōs", definition: "Light; physical light; spiritual illumination; Jesus as the light of the world" },
  darkness: { number: "G4655", pos: "noun", transliteration: "Skotos", definition: "Darkness; absence of light; spiritual darkness; the domain of evil" },
  eternal: { number: "G166", pos: "adjective", transliteration: "Aiōnios", definition: "Eternal, everlasting, forever; without beginning or end; pertaining to the age to come" },
  believe: { number: "G4100", pos: "verb", transliteration: "Pisteuō", definition: "To believe, trust, have faith; to entrust oneself to; to rely on with confidence" },
  water: { number: "G5204", pos: "noun", transliteration: "Hydōr", definition: "Water; physical water; symbol of cleansing and the Holy Spirit" },
  bread: { number: "G740", pos: "noun", transliteration: "Artos", definition: "Bread, loaf; physical bread; Jesus as the bread of life" },
  church: { number: "G1577", pos: "noun", transliteration: "Ekklēsia", definition: "Church, assembly, congregation; the called-out ones; the body of believers in Christ" },
  apostle: { number: "G652", pos: "noun", transliteration: "Apostolos", definition: "Apostle, sent one; one commissioned and sent with authority; the twelve disciples of Jesus" },
};

export const STRONGS_HEBREW: Record<string, StrongEntry> = {
  god: { number: "H430", pos: "noun", transliteration: "Elohim", definition: "God, gods; plural of majesty for the one true God; used nearly 2,600 times in the OT" },
  lord: { number: "H3068", pos: "proper noun", transliteration: "YHWH (Yahweh)", definition: "The LORD; the personal covenant name of the God of Israel; the self-existent, eternal One; typically rendered as LORD in English Bibles" },
  love: { number: "H160", pos: "noun", transliteration: "Ahavah", definition: "Love, affection; deep personal attachment and care; both human and divine love" },
  covenant: { number: "H1285", pos: "noun", transliteration: "Berith", definition: "Covenant, agreement, treaty; the binding bond between God and His people; used of God's solemn promises" },
  righteousness: { number: "H6666", pos: "noun", transliteration: "Tsedaqah", definition: "Righteousness, justice; what is right and just; conformity to God's righteous standard" },
  sin: { number: "H2403", pos: "noun", transliteration: "Chata'ah", definition: "Sin, sin offering; missing the mark; transgression against God; also the sacrificial remedy" },
  peace: { number: "H7965", pos: "noun", transliteration: "Shalom", definition: "Peace, completeness, wholeness; welfare and prosperity; harmonious relationship; Jewish greeting" },
  heart: { number: "H3820", pos: "noun", transliteration: "Lev", definition: "Heart; the inner person; mind, will, understanding; the seat of emotions, intellect, and volition" },
  spirit: { number: "H7307", pos: "noun", transliteration: "Ruach", definition: "Spirit, wind, breath; the breath of life; the Spirit of God hovering over creation; divine empowerment" },
  word: { number: "H1697", pos: "noun", transliteration: "Dabar", definition: "Word, thing, matter; a spoken word; commandment; the creative and prophetic word of God" },
  salvation: { number: "H3444", pos: "noun", transliteration: "Yeshu'ah", definition: "Salvation, deliverance; rescue and liberation; related to 'Yeshua' — the Hebrew name of Jesus" },
  mercy: { number: "H2617", pos: "noun", transliteration: "Chesed", definition: "Loving-kindness, steadfast love, mercy; loyal covenant love; God's faithful and enduring love for His people" },
  truth: { number: "H571", pos: "noun", transliteration: "Emet", definition: "Truth, faithfulness, reliability; firmness and stability; what can be trusted and depended upon" },
  holy: { number: "H6918", pos: "adjective", transliteration: "Qadosh", definition: "Holy, sacred, set apart; fundamentally different from the common; morally pure and consecrated to God" },
  glory: { number: "H3519", pos: "noun", transliteration: "Kavod", definition: "Glory, honor, weight; the manifest presence and splendor of God; the visible divine radiance (Shekinah)" },
  faith: { number: "H530", pos: "noun", transliteration: "Emunah", definition: "Faithfulness, firmness, steadiness; trustworthiness; the habitual way of acting with integrity" },
  torah: { number: "H8451", pos: "noun", transliteration: "Torah", definition: "Law, instruction, teaching; the Mosaic Law; the first five books of Moses; divine instruction for living" },
  messiah: { number: "H4899", pos: "noun", transliteration: "Mashiach", definition: "Anointed One, Messiah; one set apart for a special divine purpose; the promised deliverer of Israel" },
  prayer: { number: "H8605", pos: "noun", transliteration: "Tepillah", definition: "Prayer, supplication, intercession; communication with God; requests and praise offered to the LORD" },
  blessing: { number: "H1293", pos: "noun", transliteration: "Berakah", definition: "Blessing, benediction, gift; the divine favor and benefit bestowed by God; praise to God" },
  create: { number: "H1254", pos: "verb", transliteration: "Bara", definition: "To create; used exclusively of divine creation; to bring into existence from nothing; only God is the subject" },
  water: { number: "H4325", pos: "noun", transliteration: "Mayim", definition: "Water; physical water; symbol of chaos, blessing, and purification; the primordial waters of creation" },
  light: { number: "H216", pos: "noun", transliteration: "Or", definition: "Light; physical light; God's first creation; symbol of divine presence and goodness" },
  wisdom: { number: "H2451", pos: "noun", transliteration: "Chokmah", definition: "Wisdom, skill, prudence; the ability to live rightly; divine wisdom; personified as a woman in Proverbs" },
  fear: { number: "H3374", pos: "noun", transliteration: "Yirah", definition: "Fear, reverence, awe; the fear of the LORD as the beginning of wisdom; reverent submission to God" },
};

export function getBookById(id: number): BibleBook | undefined {
  return BOOKS.find((b) => b.id === id);
}

export function getBookByName(name: string): BibleBook | undefined {
  return BOOKS.find((b) => b.name.toLowerCase() === name.toLowerCase() || b.apiName === name.toLowerCase());
}

export function lookupWordDefinition(word: string, testament: "OT" | "NT"): StrongEntry | null {
  const clean = word.toLowerCase().replace(/[^a-z]/g, "");
  if (testament === "NT") {
    return STRONGS_GREEK[clean] || null;
  } else {
    return STRONGS_HEBREW[clean] || null;
  }
}
