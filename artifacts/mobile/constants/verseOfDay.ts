// Daily verse schedule — cycles through 365 curated passages.
// Key: [bookId, apiName, bookName, chapter, verse]
// Index is driven by day-of-year so each day is consistent year to year.

export interface DailyVerse {
  bookId: number;
  apiName: string;
  bookName: string;
  chapter: number;
  verse: number;
}

type Raw = [number, string, string, number, number];

const RAW: Raw[] = [
  // ── Genesis ──────────────────────────────────────────────────────────────
  [1,"genesis","Genesis",1,1],   [1,"genesis","Genesis",1,3],
  [1,"genesis","Genesis",1,27],  [1,"genesis","Genesis",2,18],
  [1,"genesis","Genesis",3,15],  [1,"genesis","Genesis",12,1],
  [1,"genesis","Genesis",15,1],  [1,"genesis","Genesis",15,6],
  [1,"genesis","Genesis",22,14], [1,"genesis","Genesis",28,15],
  [1,"genesis","Genesis",50,20],
  // ── Exodus ───────────────────────────────────────────────────────────────
  [2,"exodus","Exodus",3,14],    [2,"exodus","Exodus",14,14],
  [2,"exodus","Exodus",15,2],    [2,"exodus","Exodus",19,5],
  [2,"exodus","Exodus",20,3],    [2,"exodus","Exodus",20,12],
  [2,"exodus","Exodus",33,14],   [2,"exodus","Exodus",34,6],
  // ── Leviticus ────────────────────────────────────────────────────────────
  [3,"leviticus","Leviticus",19,18], [3,"leviticus","Leviticus",20,26],
  [3,"leviticus","Leviticus",26,12],
  // ── Numbers ──────────────────────────────────────────────────────────────
  [4,"numbers","Numbers",6,24],  [4,"numbers","Numbers",6,25],
  [4,"numbers","Numbers",6,26],
  // ── Deuteronomy ──────────────────────────────────────────────────────────
  [5,"deuteronomy","Deuteronomy",4,29], [5,"deuteronomy","Deuteronomy",6,4],
  [5,"deuteronomy","Deuteronomy",6,5],  [5,"deuteronomy","Deuteronomy",7,9],
  [5,"deuteronomy","Deuteronomy",31,6], [5,"deuteronomy","Deuteronomy",31,8],
  // ── Joshua ───────────────────────────────────────────────────────────────
  [6,"joshua","Joshua",1,7],  [6,"joshua","Joshua",1,8],
  [6,"joshua","Joshua",1,9],  [6,"joshua","Joshua",24,15],
  // ── Judges ───────────────────────────────────────────────────────────────
  [7,"judges","Judges",6,12], [7,"judges","Judges",16,28],
  // ── Ruth ─────────────────────────────────────────────────────────────────
  [8,"ruth","Ruth",1,16], [8,"ruth","Ruth",2,12],
  // ── 1 Samuel ─────────────────────────────────────────────────────────────
  [9,"1 samuel","1 Samuel",1,27], [9,"1 samuel","1 Samuel",2,2],
  [9,"1 samuel","1 Samuel",16,7],
  // ── 2 Samuel ─────────────────────────────────────────────────────────────
  [10,"2 samuel","2 Samuel",7,12], [10,"2 samuel","2 Samuel",22,47],
  // ── 1 Kings ──────────────────────────────────────────────────────────────
  [11,"1 kings","1 Kings",8,57],  [11,"1 kings","1 Kings",18,21],
  [11,"1 kings","1 Kings",19,12],
  // ── 2 Kings ──────────────────────────────────────────────────────────────
  [12,"2 kings","2 Kings",6,16], [12,"2 kings","2 Kings",20,5],
  // ── 1 Chronicles ─────────────────────────────────────────────────────────
  [13,"1 chronicles","1 Chronicles",16,11], [13,"1 chronicles","1 Chronicles",29,11],
  // ── 2 Chronicles ─────────────────────────────────────────────────────────
  [14,"2 chronicles","2 Chronicles",7,14], [14,"2 chronicles","2 Chronicles",16,9],
  // ── Ezra ─────────────────────────────────────────────────────────────────
  [15,"ezra","Ezra",7,10],
  // ── Nehemiah ─────────────────────────────────────────────────────────────
  [16,"nehemiah","Nehemiah",8,10], [16,"nehemiah","Nehemiah",9,17],
  // ── Esther ───────────────────────────────────────────────────────────────
  [17,"esther","Esther",4,14],
  // ── Job ──────────────────────────────────────────────────────────────────
  [18,"job","Job",1,21],  [18,"job","Job",13,15],
  [18,"job","Job",19,25], [18,"job","Job",23,10],
  [18,"job","Job",38,4],  [18,"job","Job",42,2],
  // ── Psalms ───────────────────────────────────────────────────────────────
  [19,"psalms","Psalms",1,1],   [19,"psalms","Psalms",1,2],
  [19,"psalms","Psalms",2,7],   [19,"psalms","Psalms",4,8],
  [19,"psalms","Psalms",5,3],   [19,"psalms","Psalms",8,1],
  [19,"psalms","Psalms",16,8],  [19,"psalms","Psalms",16,11],
  [19,"psalms","Psalms",19,1],  [19,"psalms","Psalms",19,14],
  [19,"psalms","Psalms",22,1],  [19,"psalms","Psalms",23,1],
  [19,"psalms","Psalms",23,4],  [19,"psalms","Psalms",23,6],
  [19,"psalms","Psalms",24,1],  [19,"psalms","Psalms",25,4],
  [19,"psalms","Psalms",27,1],  [19,"psalms","Psalms",27,4],
  [19,"psalms","Psalms",27,14], [19,"psalms","Psalms",31,3],
  [19,"psalms","Psalms",32,1],  [19,"psalms","Psalms",33,12],
  [19,"psalms","Psalms",34,1],  [19,"psalms","Psalms",34,8],
  [19,"psalms","Psalms",34,18], [19,"psalms","Psalms",36,5],
  [19,"psalms","Psalms",37,4],  [19,"psalms","Psalms",37,5],
  [19,"psalms","Psalms",40,3],  [19,"psalms","Psalms",42,1],
  [19,"psalms","Psalms",46,1],  [19,"psalms","Psalms",46,10],
  [19,"psalms","Psalms",51,10], [19,"psalms","Psalms",55,22],
  [19,"psalms","Psalms",61,2],  [19,"psalms","Psalms",62,1],
  [19,"psalms","Psalms",63,1],  [19,"psalms","Psalms",63,8],
  [19,"psalms","Psalms",66,20], [19,"psalms","Psalms",71,5],
  [19,"psalms","Psalms",73,25], [19,"psalms","Psalms",84,10],
  [19,"psalms","Psalms",86,5],  [19,"psalms","Psalms",90,1],
  [19,"psalms","Psalms",91,1],  [19,"psalms","Psalms",91,2],
  [19,"psalms","Psalms",95,1],  [19,"psalms","Psalms",100,4],
  [19,"psalms","Psalms",103,12],[19,"psalms","Psalms",103,13],
  [19,"psalms","Psalms",107,1], [19,"psalms","Psalms",112,1],
  [19,"psalms","Psalms",118,24],[19,"psalms","Psalms",119,11],
  [19,"psalms","Psalms",119,105],[19,"psalms","Psalms",121,1],
  [19,"psalms","Psalms",121,2], [19,"psalms","Psalms",130,1],
  [19,"psalms","Psalms",138,3], [19,"psalms","Psalms",139,14],
  [19,"psalms","Psalms",143,8], [19,"psalms","Psalms",145,18],
  [19,"psalms","Psalms",147,3], [19,"psalms","Psalms",150,6],
  // ── Proverbs ─────────────────────────────────────────────────────────────
  [20,"proverbs","Proverbs",1,7],  [20,"proverbs","Proverbs",2,6],
  [20,"proverbs","Proverbs",3,5],  [20,"proverbs","Proverbs",3,6],
  [20,"proverbs","Proverbs",3,7],  [20,"proverbs","Proverbs",4,23],
  [20,"proverbs","Proverbs",10,12],[20,"proverbs","Proverbs",11,2],
  [20,"proverbs","Proverbs",12,25],[20,"proverbs","Proverbs",13,20],
  [20,"proverbs","Proverbs",14,29],[20,"proverbs","Proverbs",15,1],
  [20,"proverbs","Proverbs",16,3], [20,"proverbs","Proverbs",16,9],
  [20,"proverbs","Proverbs",17,17],[20,"proverbs","Proverbs",17,22],
  [20,"proverbs","Proverbs",22,6], [20,"proverbs","Proverbs",27,1],
  [20,"proverbs","Proverbs",31,30],
  // ── Ecclesiastes ─────────────────────────────────────────────────────────
  [21,"ecclesiastes","Ecclesiastes",3,1],  [21,"ecclesiastes","Ecclesiastes",3,11],
  [21,"ecclesiastes","Ecclesiastes",4,9],  [21,"ecclesiastes","Ecclesiastes",12,1],
  [21,"ecclesiastes","Ecclesiastes",12,13],
  // ── Song of Solomon ──────────────────────────────────────────────────────
  [22,"song of solomon","Song of Solomon",2,4], [22,"song of solomon","Song of Solomon",8,7],
  // ── Isaiah ───────────────────────────────────────────────────────────────
  [23,"isaiah","Isaiah",6,3],  [23,"isaiah","Isaiah",6,8],
  [23,"isaiah","Isaiah",9,6],  [23,"isaiah","Isaiah",26,3],
  [23,"isaiah","Isaiah",26,4], [23,"isaiah","Isaiah",40,8],
  [23,"isaiah","Isaiah",40,28],[23,"isaiah","Isaiah",40,29],
  [23,"isaiah","Isaiah",40,31],[23,"isaiah","Isaiah",41,10],
  [23,"isaiah","Isaiah",43,1], [23,"isaiah","Isaiah",43,2],
  [23,"isaiah","Isaiah",43,25],[23,"isaiah","Isaiah",46,4],
  [23,"isaiah","Isaiah",53,4], [23,"isaiah","Isaiah",53,5],
  [23,"isaiah","Isaiah",53,6], [23,"isaiah","Isaiah",55,8],
  [23,"isaiah","Isaiah",55,11],[23,"isaiah","Isaiah",58,11],
  [23,"isaiah","Isaiah",64,8],
  // ── Jeremiah ─────────────────────────────────────────────────────────────
  [24,"jeremiah","Jeremiah",1,5],  [24,"jeremiah","Jeremiah",17,7],
  [24,"jeremiah","Jeremiah",17,8], [24,"jeremiah","Jeremiah",29,11],
  [24,"jeremiah","Jeremiah",29,13],[24,"jeremiah","Jeremiah",33,3],
  // ── Lamentations ─────────────────────────────────────────────────────────
  [25,"lamentations","Lamentations",3,22], [25,"lamentations","Lamentations",3,23],
  // ── Ezekiel ──────────────────────────────────────────────────────────────
  [26,"ezekiel","Ezekiel",11,19],[26,"ezekiel","Ezekiel",36,26],
  [26,"ezekiel","Ezekiel",37,14],
  // ── Daniel ───────────────────────────────────────────────────────────────
  [27,"daniel","Daniel",3,17], [27,"daniel","Daniel",3,18],
  [27,"daniel","Daniel",6,22], [27,"daniel","Daniel",9,19],
  // ── Hosea ────────────────────────────────────────────────────────────────
  [28,"hosea","Hosea",6,3], [28,"hosea","Hosea",14,4],
  // ── Joel ─────────────────────────────────────────────────────────────────
  [29,"joel","Joel",2,12], [29,"joel","Joel",2,28],
  // ── Amos ─────────────────────────────────────────────────────────────────
  [30,"amos","Amos",5,24],
  // ── Jonah ────────────────────────────────────────────────────────────────
  [32,"jonah","Jonah",2,2],
  // ── Micah ────────────────────────────────────────────────────────────────
  [33,"micah","Micah",6,8], [33,"micah","Micah",7,7], [33,"micah","Micah",7,18],
  // ── Nahum ────────────────────────────────────────────────────────────────
  [34,"nahum","Nahum",1,7],
  // ── Habakkuk ─────────────────────────────────────────────────────────────
  [35,"habakkuk","Habakkuk",2,4], [35,"habakkuk","Habakkuk",3,17],
  // ── Zephaniah ────────────────────────────────────────────────────────────
  [36,"zephaniah","Zephaniah",3,17],
  // ── Haggai ───────────────────────────────────────────────────────────────
  [37,"haggai","Haggai",2,9],
  // ── Zechariah ────────────────────────────────────────────────────────────
  [38,"zechariah","Zechariah",4,6], [38,"zechariah","Zechariah",8,23],
  // ── Malachi ──────────────────────────────────────────────────────────────
  [39,"malachi","Malachi",3,6], [39,"malachi","Malachi",3,10],

  // ── Matthew ──────────────────────────────────────────────────────────────
  [40,"matthew","Matthew",5,3],  [40,"matthew","Matthew",5,6],
  [40,"matthew","Matthew",5,14], [40,"matthew","Matthew",5,16],
  [40,"matthew","Matthew",6,9],  [40,"matthew","Matthew",6,33],
  [40,"matthew","Matthew",7,7],  [40,"matthew","Matthew",7,12],
  [40,"matthew","Matthew",11,28],[40,"matthew","Matthew",11,29],
  [40,"matthew","Matthew",11,30],[40,"matthew","Matthew",22,37],
  [40,"matthew","Matthew",22,39],[40,"matthew","Matthew",28,19],
  [40,"matthew","Matthew",28,20],
  // ── Mark ─────────────────────────────────────────────────────────────────
  [41,"mark","Mark",1,15],  [41,"mark","Mark",8,34],
  [41,"mark","Mark",10,45], [41,"mark","Mark",11,22],
  [41,"mark","Mark",11,24], [41,"mark","Mark",12,30],
  [41,"mark","Mark",16,15],
  // ── Luke ─────────────────────────────────────────────────────────────────
  [42,"luke","Luke",1,37],  [42,"luke","Luke",2,14],
  [42,"luke","Luke",4,18],  [42,"luke","Luke",6,27],
  [42,"luke","Luke",6,35],  [42,"luke","Luke",10,27],
  [42,"luke","Luke",11,10], [42,"luke","Luke",15,24],
  [42,"luke","Luke",18,27], [42,"luke","Luke",19,10],
  // ── John ─────────────────────────────────────────────────────────────────
  [43,"john","John",1,1],   [43,"john","John",1,3],
  [43,"john","John",1,12],  [43,"john","John",1,14],
  [43,"john","John",3,16],  [43,"john","John",3,17],
  [43,"john","John",3,36],  [43,"john","John",4,24],
  [43,"john","John",5,24],  [43,"john","John",6,35],
  [43,"john","John",8,12],  [43,"john","John",8,32],
  [43,"john","John",10,10], [43,"john","John",11,25],
  [43,"john","John",13,34], [43,"john","John",14,1],
  [43,"john","John",14,6],  [43,"john","John",14,27],
  [43,"john","John",15,5],  [43,"john","John",16,33],
  [43,"john","John",17,17],
  // ── Acts ─────────────────────────────────────────────────────────────────
  [44,"acts","Acts",1,8],   [44,"acts","Acts",2,38],
  [44,"acts","Acts",4,12],  [44,"acts","Acts",13,38],
  [44,"acts","Acts",16,31], [44,"acts","Acts",17,27],
  [44,"acts","Acts",20,24], [44,"acts","Acts",26,18],
  // ── Romans ───────────────────────────────────────────────────────────────
  [45,"romans","Romans",1,16], [45,"romans","Romans",1,17],
  [45,"romans","Romans",3,23], [45,"romans","Romans",5,1],
  [45,"romans","Romans",5,8],  [45,"romans","Romans",6,23],
  [45,"romans","Romans",8,1],  [45,"romans","Romans",8,28],
  [45,"romans","Romans",8,31], [45,"romans","Romans",8,37],
  [45,"romans","Romans",8,38], [45,"romans","Romans",10,9],
  [45,"romans","Romans",10,13],[45,"romans","Romans",12,1],
  [45,"romans","Romans",12,2], [45,"romans","Romans",15,13],
  // ── 1 Corinthians ────────────────────────────────────────────────────────
  [46,"1 corinthians","1 Corinthians",1,18], [46,"1 corinthians","1 Corinthians",2,9],
  [46,"1 corinthians","1 Corinthians",6,19], [46,"1 corinthians","1 Corinthians",10,13],
  [46,"1 corinthians","1 Corinthians",13,4], [46,"1 corinthians","1 Corinthians",13,7],
  [46,"1 corinthians","1 Corinthians",13,13],[46,"1 corinthians","1 Corinthians",15,22],
  [46,"1 corinthians","1 Corinthians",15,55],[46,"1 corinthians","1 Corinthians",15,57],
  // ── 2 Corinthians ────────────────────────────────────────────────────────
  [47,"2 corinthians","2 Corinthians",1,3],  [47,"2 corinthians","2 Corinthians",4,7],
  [47,"2 corinthians","2 Corinthians",5,17], [47,"2 corinthians","2 Corinthians",5,21],
  [47,"2 corinthians","2 Corinthians",9,7],  [47,"2 corinthians","2 Corinthians",12,9],
  // ── Galatians ────────────────────────────────────────────────────────────
  [48,"galatians","Galatians",2,20], [48,"galatians","Galatians",5,1],
  [48,"galatians","Galatians",5,22], [48,"galatians","Galatians",6,9],
  // ── Ephesians ────────────────────────────────────────────────────────────
  [49,"ephesians","Ephesians",1,7],  [49,"ephesians","Ephesians",2,8],
  [49,"ephesians","Ephesians",2,10], [49,"ephesians","Ephesians",3,20],
  [49,"ephesians","Ephesians",4,32], [49,"ephesians","Ephesians",6,10],
  [49,"ephesians","Ephesians",6,11],
  // ── Philippians ──────────────────────────────────────────────────────────
  [50,"philippians","Philippians",4,4],  [50,"philippians","Philippians",4,6],
  [50,"philippians","Philippians",4,7],  [50,"philippians","Philippians",4,8],
  [50,"philippians","Philippians",4,13],
  // ── Colossians ───────────────────────────────────────────────────────────
  [51,"colossians","Colossians",1,16], [51,"colossians","Colossians",2,6],
  [51,"colossians","Colossians",3,16], [51,"colossians","Colossians",3,23],
  // ── 1 Thessalonians ──────────────────────────────────────────────────────
  [52,"1 thessalonians","1 Thessalonians",5,16],
  [52,"1 thessalonians","1 Thessalonians",5,17],
  [52,"1 thessalonians","1 Thessalonians",5,18],
  // ── 2 Thessalonians ──────────────────────────────────────────────────────
  [53,"2 thessalonians","2 Thessalonians",3,3],
  // ── 1 Timothy ────────────────────────────────────────────────────────────
  [54,"1 timothy","1 Timothy",2,5],  [54,"1 timothy","1 Timothy",4,12],
  [54,"1 timothy","1 Timothy",6,6],  [54,"1 timothy","1 Timothy",6,12],
  // ── 2 Timothy ────────────────────────────────────────────────────────────
  [55,"2 timothy","2 Timothy",1,7],  [55,"2 timothy","2 Timothy",2,15],
  [55,"2 timothy","2 Timothy",3,16], [55,"2 timothy","2 Timothy",4,7],
  // ── Titus ────────────────────────────────────────────────────────────────
  [56,"titus","Titus",2,11], [56,"titus","Titus",3,5],
  // ── Philemon ─────────────────────────────────────────────────────────────
  [57,"philemon","Philemon",1,7],
  // ── Hebrews ──────────────────────────────────────────────────────────────
  [58,"hebrews","Hebrews",1,3],  [58,"hebrews","Hebrews",4,12],
  [58,"hebrews","Hebrews",4,15], [58,"hebrews","Hebrews",4,16],
  [58,"hebrews","Hebrews",10,23],[58,"hebrews","Hebrews",11,1],
  [58,"hebrews","Hebrews",11,6], [58,"hebrews","Hebrews",12,1],
  [58,"hebrews","Hebrews",12,2], [58,"hebrews","Hebrews",13,8],
  // ── James ────────────────────────────────────────────────────────────────
  [59,"james","James",1,5],  [59,"james","James",1,17],
  [59,"james","James",1,19], [59,"james","James",2,17],
  [59,"james","James",4,7],  [59,"james","James",4,8],
  // ── 1 Peter ──────────────────────────────────────────────────────────────
  [60,"1 peter","1 Peter",2,9],  [60,"1 peter","1 Peter",2,24],
  [60,"1 peter","1 Peter",3,15], [60,"1 peter","1 Peter",5,7],
  [60,"1 peter","1 Peter",5,8],
  // ── 2 Peter ──────────────────────────────────────────────────────────────
  [61,"2 peter","2 Peter",1,21], [61,"2 peter","2 Peter",3,9],
  [61,"2 peter","2 Peter",3,18],
  // ── 1 John ───────────────────────────────────────────────────────────────
  [62,"1 john","1 John",1,9],  [62,"1 john","1 John",3,1],
  [62,"1 john","1 John",3,18], [62,"1 john","1 John",4,7],
  [62,"1 john","1 John",4,8],  [62,"1 john","1 John",4,19],
  // ── 2 John ───────────────────────────────────────────────────────────────
  [63,"2 john","2 John",1,6],
  // ── 3 John ───────────────────────────────────────────────────────────────
  [64,"3 john","3 John",1,4],
  // ── Jude ─────────────────────────────────────────────────────────────────
  [65,"jude","Jude",1,24],
  // ── Revelation ───────────────────────────────────────────────────────────
  [66,"revelation","Revelation",1,7],  [66,"revelation","Revelation",1,8],
  [66,"revelation","Revelation",3,20], [66,"revelation","Revelation",4,11],
  [66,"revelation","Revelation",5,12], [66,"revelation","Revelation",7,17],
  [66,"revelation","Revelation",19,16],[66,"revelation","Revelation",21,1],
  [66,"revelation","Revelation",21,3], [66,"revelation","Revelation",21,4],
  [66,"revelation","Revelation",21,5], [66,"revelation","Revelation",22,13],
  [66,"revelation","Revelation",22,20],
];

export const DAILY_VERSES: DailyVerse[] = RAW.map(
  ([bookId, apiName, bookName, chapter, verse]) => ({ bookId, apiName, bookName, chapter, verse })
);

export function getVerseOfDay(): DailyVerse {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now.getTime() - start.getTime()) / 86_400_000);
  return DAILY_VERSES[dayOfYear % DAILY_VERSES.length];
}

export function formatVODDate(): string {
  return new Date().toLocaleDateString("en-US", { month: "long", day: "numeric" }).toUpperCase();
}
