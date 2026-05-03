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
  // Core theology
  god: { number: "G2316", pos: "noun", transliteration: "Theos", definition: "God, the supreme divine Being; used of the one true God of Israel and the Father of Jesus Christ" },
  lord: { number: "G2962", pos: "noun", transliteration: "Kyrios", definition: "Lord, master, owner; the supreme authority; title given to Jesus as divine ruler" },
  jesus: { number: "G2424", pos: "proper noun", transliteration: "Iēsous", definition: "Jesus; Greek form of Hebrew 'Yeshua' meaning 'YHWH saves'; the Messiah, Son of God" },
  christ: { number: "G5547", pos: "noun", transliteration: "Christos", definition: "Christ, Anointed One, Messiah; one appointed and anointed by God for His redemptive plan" },
  father: { number: "G3962", pos: "noun", transliteration: "Patēr", definition: "Father; a parent; God as Father of believers and uniquely of Jesus Christ" },
  son: { number: "G5207", pos: "noun", transliteration: "Huios", definition: "Son, male offspring; Jesus as the unique Son of God; believers as adopted sons of God" },
  spirit: { number: "G4151", pos: "noun", transliteration: "Pneuma", definition: "Spirit, wind, breath; the immaterial part of man; the Holy Spirit — the third person of the Trinity" },
  // Salvation & Grace
  love: { number: "G26", pos: "noun", transliteration: "Agapē", definition: "Unconditional, self-sacrificial love; the highest form of love; the very nature of God toward humanity (1 John 4:8)" },
  loved: { number: "G25", pos: "verb", transliteration: "Agapaō", definition: "To love unconditionally; to cherish; used of God's love for the world in John 3:16" },
  faith: { number: "G4102", pos: "noun", transliteration: "Pistis", definition: "Faith, belief, trust; wholehearted reliance on God and His word; the substance of things hoped for" },
  grace: { number: "G5485", pos: "noun", transliteration: "Charis", definition: "Grace, unmerited favor; divine kindness freely given; God's empowering and transforming presence" },
  peace: { number: "G1515", pos: "noun", transliteration: "Eirēnē", definition: "Peace, harmony, wholeness; freedom from strife; the inner tranquility given by God through Christ" },
  salvation: { number: "G4991", pos: "noun", transliteration: "Sōtēria", definition: "Salvation, deliverance, preservation; rescue from sin and its consequences through Christ" },
  gospel: { number: "G2098", pos: "noun", transliteration: "Euangelion", definition: "Gospel, good news; the message of salvation through Jesus Christ's death and resurrection" },
  // Life & World
  life: { number: "G2222", pos: "noun", transliteration: "Zōē", definition: "Life; the vital force of living beings; spiritual and eternal life in Christ; the divine life" },
  world: { number: "G2889", pos: "noun", transliteration: "Kosmos", definition: "World, universe, mankind; the ordered system; often the fallen world system opposed to God" },
  heaven: { number: "G3772", pos: "noun", transliteration: "Ouranos", definition: "Heaven, sky; the abode of God and angels; the place of God's throne and eternal dwelling" },
  heavens: { number: "G3772", pos: "noun", transliteration: "Ouranoi", definition: "Heavens, skies; the plural form referring to the atmospheric and stellar heavens; God's dwelling place" },
  earth: { number: "G1093", pos: "noun", transliteration: "Gē", definition: "Earth, land, ground, soil; the planet; a specific region or country; the material world" },
  // Character & Ethics
  truth: { number: "G225", pos: "noun", transliteration: "Alētheia", definition: "Truth, reality; what is genuine and certain; sincerity; Jesus declared himself 'the Truth' (John 14:6)" },
  righteousness: { number: "G1343", pos: "noun", transliteration: "Dikaiosynē", definition: "Righteousness, justice; conformity to God's will and character; the right standing given through faith in Christ" },
  holy: { number: "G40", pos: "adjective", transliteration: "Hagios", definition: "Holy, sacred, set apart; morally pure; consecrated to God; used of the Holy Spirit and the saints" },
  glory: { number: "G1391", pos: "noun", transliteration: "Doxa", definition: "Glory, honor, splendor; the manifest presence of God; the radiance of divine majesty; praise given to God" },
  sin: { number: "G266", pos: "noun", transliteration: "Hamartia", definition: "Sin, missing the mark; any deviation from God's righteous standard; the sin nature inherited from Adam" },
  // Light & Dark
  light: { number: "G5457", pos: "noun", transliteration: "Phōs", definition: "Light; physical light; spiritual illumination; Jesus declared himself 'the Light of the world' (John 8:12)" },
  darkness: { number: "G4655", pos: "noun", transliteration: "Skotos", definition: "Darkness; absence of light; moral and spiritual darkness; the domain of Satan and evil" },
  // Time & Eternity
  eternal: { number: "G166", pos: "adjective", transliteration: "Aiōnios", definition: "Eternal, everlasting, forever; without beginning or end; belonging to the age to come; used of eternal life" },
  everlasting: { number: "G166", pos: "adjective", transliteration: "Aiōnios", definition: "Everlasting, eternal, without end; used of eternal life given to those who believe in Christ" },
  day: { number: "G2250", pos: "noun", transliteration: "Hēmera", definition: "Day; a literal 24-hour day; the Day of the Lord — the eschatological day of judgment and salvation" },
  time: { number: "G2540", pos: "noun", transliteration: "Kairos", definition: "Time, season, appointed time; a specific moment of divine opportunity; in contrast to chronos (ordinary time)" },
  beginning: { number: "G746", pos: "noun", transliteration: "Archē", definition: "Beginning, origin, first cause; used in John 1:1 'In the beginning was the Word'; also rule and authority" },
  // People & Roles
  man: { number: "G444", pos: "noun", transliteration: "Anthrōpos", definition: "Man, person, human being; used of humanity in general, not necessarily male; mankind" },
  woman: { number: "G1135", pos: "noun", transliteration: "Gynē", definition: "Woman, wife; a female person; used of the church as the bride of Christ" },
  people: { number: "G2992", pos: "noun", transliteration: "Laos", definition: "People, nation; the people of God (Israel and the Church); a crowd of persons" },
  disciples: { number: "G3101", pos: "noun", transliteration: "Mathētēs", definition: "Disciple, learner, follower; the twelve apostles; all who follow and learn from Jesus" },
  disciple: { number: "G3101", pos: "noun", transliteration: "Mathētēs", definition: "Disciple, learner, follower; one who commits to learning from and following a teacher, especially Jesus" },
  prophet: { number: "G4396", pos: "noun", transliteration: "Prophētēs", definition: "Prophet; one who speaks by divine inspiration; foretellers of future events; John the Baptist; Jesus" },
  apostle: { number: "G652", pos: "noun", transliteration: "Apostolos", definition: "Apostle, sent one; one commissioned and sent with authority; the twelve; Paul as apostle to the Gentiles" },
  angel: { number: "G32", pos: "noun", transliteration: "Angelos", definition: "Angel, messenger; a divine messenger sent by God; a spirit being that serves in God's heavenly court" },
  king: { number: "G935", pos: "noun", transliteration: "Basileus", definition: "King, ruler, sovereign; used of earthly kings and of Christ as King of kings (Rev. 17:14)" },
  // Actions
  believe: { number: "G4100", pos: "verb", transliteration: "Pisteuō", definition: "To believe, trust, have faith; to entrust oneself to; to rely on with confidence; key NT salvation word" },
  believed: { number: "G4100", pos: "verb", transliteration: "Episteusen", definition: "Believed, trusted; past tense of pisteuō; the act of entrusting oneself to Christ in faith" },
  believes: { number: "G4100", pos: "verb", transliteration: "Pisteuōn", definition: "Believes, trusts; present active participle of pisteuō; one who currently believes and keeps believing" },
  gave: { number: "G1325", pos: "verb", transliteration: "Edōken", definition: "Gave; past tense of didōmi; God's act of giving His Son for the world's salvation (John 3:16)" },
  give: { number: "G1325", pos: "verb", transliteration: "Didōmi", definition: "To give, grant, permit; used of God's gifts to humanity; giving eternal life to believers" },
  come: { number: "G2064", pos: "verb", transliteration: "Erchomai", definition: "To come, go, arrive; Christ's coming into the world (incarnation); the Second Coming" },
  came: { number: "G2064", pos: "verb", transliteration: "Ēlthen", definition: "Came, arrived; past tense of erchomai; Jesus 'came' into the world on a saving mission" },
  said: { number: "G3004", pos: "verb", transliteration: "Legō", definition: "To say, speak, tell; the most common word for speech in the NT; used of divine declarations" },
  says: { number: "G3004", pos: "verb", transliteration: "Legei", definition: "Says, speaks; present tense of legō; used of Jesus speaking with authority and divine certainty" },
  see: { number: "G991", pos: "verb", transliteration: "Blepō", definition: "To see, look, perceive; physical sight and spiritual perception; to watch, beware" },
  saw: { number: "G1492", pos: "verb", transliteration: "Eidon", definition: "Saw, perceived; past tense of horaō; physical and spiritual seeing; beholding divine reality" },
  heard: { number: "G191", pos: "verb", transliteration: "Ēkousen", definition: "Heard, listened; past tense of akouō; receiving and understanding divine communication" },
  hear: { number: "G191", pos: "verb", transliteration: "Akouō", definition: "To hear, listen, obey; receiving the divine message; those who hear and do the word of God" },
  know: { number: "G1097", pos: "verb", transliteration: "Ginōskō", definition: "To know by experience, perceive, understand; experiential knowledge; used of intimate relationship" },
  known: { number: "G1097", pos: "verb", transliteration: "Egnōsthē", definition: "Known, recognized; being known by God; experiential knowledge of divine reality" },
  made: { number: "G4160", pos: "verb", transliteration: "Epoiēsen", definition: "Made, did, created; past tense of poieō; God's creative activity; doing righteous works" },
  make: { number: "G4160", pos: "verb", transliteration: "Poieō", definition: "To make, do, create, perform; used of creation; doing God's will; bearing spiritual fruit" },
  sent: { number: "G649", pos: "verb", transliteration: "Apesteilen", definition: "Sent, dispatched; God sending Jesus on His redemptive mission; the sending of the apostles" },
  send: { number: "G649", pos: "verb", transliteration: "Apostellō", definition: "To send, dispatch with authority; the Father sending the Son; Jesus sending the disciples" },
  perish: { number: "G622", pos: "verb", transliteration: "Apollymi", definition: "To perish, destroy, lose; eternal ruin and loss; the opposite of eternal life; hell and separation from God" },
  // Body & Soul
  word: { number: "G3056", pos: "noun", transliteration: "Logos", definition: "Word, speech, reason; the divine Logos; Christ as the eternal Word of God made flesh (John 1:1,14)" },
  heart: { number: "G2588", pos: "noun", transliteration: "Kardia", definition: "Heart; the center of human personality; the seat of thoughts, emotions, and will" },
  soul: { number: "G5590", pos: "noun", transliteration: "Psychē", definition: "Soul, life, self; the immaterial inner person; distinct from the body; eternal life of the person" },
  body: { number: "G4983", pos: "noun", transliteration: "Sōma", definition: "Body; the physical body; used of Christ's body in the Lord's Supper; the Church as Christ's body" },
  blood: { number: "G129", pos: "noun", transliteration: "Haima", definition: "Blood; physical blood; the blood of Christ shed for the forgiveness of sins (atoning sacrifice)" },
  flesh: { number: "G4561", pos: "noun", transliteration: "Sarx", definition: "Flesh, body, human nature; the fallen sinful nature; the Incarnation — 'the Word became flesh'" },
  // Places & Things
  bread: { number: "G740", pos: "noun", transliteration: "Artos", definition: "Bread, loaf; physical sustenance; used in the Lord's Supper; Jesus as 'the bread of life' (John 6:35)" },
  water: { number: "G5204", pos: "noun", transliteration: "Hydōr", definition: "Water; physical water; symbol of cleansing, life, and the Holy Spirit; used in baptism" },
  house: { number: "G3624", pos: "noun", transliteration: "Oikos", definition: "House, home, household; a family unit; the house/temple of God; the household of faith" },
  name: { number: "G3686", pos: "noun", transliteration: "Onoma", definition: "Name; a person's identity and character; prayer 'in Jesus' name'; salvation in no other name (Acts 4:12)" },
  // Church & Community
  church: { number: "G1577", pos: "noun", transliteration: "Ekklēsia", definition: "Church, assembly, congregation; the 'called out ones'; the universal body of all believers in Christ" },
  kingdom: { number: "G932", pos: "noun", transliteration: "Basileia", definition: "Kingdom, reign, dominion; the rule and realm of God; the kingdom of heaven; already and not yet" },
  prayer: { number: "G4335", pos: "noun", transliteration: "Proseuche", definition: "Prayer, petition; direct communication with God; an offering of worship, thanksgiving, and requests" },
  // Qualities
  good: { number: "G18", pos: "adjective", transliteration: "Agathos", definition: "Good, beneficial, virtuous; intrinsically good; God alone is truly good (Mark 10:18)" },
  great: { number: "G3173", pos: "adjective", transliteration: "Megas", definition: "Great, large, mighty; of great size or importance; used of the greatness of God's works" },
  new: { number: "G2537", pos: "adjective", transliteration: "Kainos", definition: "New, fresh; qualitatively new, not just recent; the new covenant, new creation, new Jerusalem" },
  only: { number: "G3439", pos: "adjective", transliteration: "Monogenēs", definition: "Only begotten, one of a kind, unique; used exclusively of Jesus as the unique Son of God (John 3:16)" },
  begotten: { number: "G3439", pos: "adjective", transliteration: "Monogenēs", definition: "Only begotten; uniquely generated; Jesus as God's one-of-a-kind Son, different from all others" },
  // Sacraments & Rites
  baptize: { number: "G907", pos: "verb", transliteration: "Baptizō", definition: "To baptize, immerse, dip; Christian baptism as identification with Christ's death and resurrection" },
  baptism: { number: "G908", pos: "noun", transliteration: "Baptisma", definition: "Baptism, immersion; the ordinance of Christian baptism; John's baptism of repentance" },
  cross: { number: "G4716", pos: "noun", transliteration: "Stauros", definition: "Cross, stake; the instrument of Christ's crucifixion; taking up one's cross in discipleship" },
  resurrection: { number: "G386", pos: "noun", transliteration: "Anastasis", definition: "Resurrection, rising from the dead; Christ's bodily resurrection; the future resurrection of all people" },
  // More virtues
  mercy: { number: "G1656", pos: "noun", transliteration: "Eleos", definition: "Mercy, compassion, pity; God's compassionate response to human need and sin" },
  forgive: { number: "G863", pos: "verb", transliteration: "Aphiēmi", definition: "To forgive, pardon, send away; the divine act of releasing sins; the foundation of the gospel" },
  forgiveness: { number: "G859", pos: "noun", transliteration: "Aphesis", definition: "Forgiveness, remission, release; the cancellation of sin's debt through Christ's atoning sacrifice" },
  repent: { number: "G3340", pos: "verb", transliteration: "Metanoeō", definition: "To repent, change one's mind; a fundamental turning from sin toward God; the call of John and Jesus" },
  repentance: { number: "G3341", pos: "noun", transliteration: "Metanoia", definition: "Repentance, change of mind and direction; a complete turning from sin to God; produces lasting change" },
  joy: { number: "G5479", pos: "noun", transliteration: "Chara", definition: "Joy, delight, gladness; deep inner joy from God; the fruit of the Spirit; complete in Christ" },
  hope: { number: "G1680", pos: "noun", transliteration: "Elpis", definition: "Hope, confident expectation; not wishful thinking but certainty based on God's promises" },
  wisdom: { number: "G4678", pos: "noun", transliteration: "Sophia", definition: "Wisdom, skill, understanding; divine wisdom; Christ as the wisdom of God (1 Cor 1:24)" },
  power: { number: "G1411", pos: "noun", transliteration: "Dynamis", definition: "Power, ability, might; miraculous power; the gospel as God's power for salvation; the Holy Spirit's power" },
  covenant: { number: "G1242", pos: "noun", transliteration: "Diathēkē", definition: "Covenant, testament; a binding agreement; the new covenant in Christ's blood; the NT itself means 'new covenant'" },
  promise: { number: "G1860", pos: "noun", transliteration: "Epangelia", definition: "Promise, pledge; God's faithful promises to Abraham and fulfilled in Christ; the promised Holy Spirit" },
  commandment: { number: "G1785", pos: "noun", transliteration: "Entolē", definition: "Commandment, order, instruction; the commands of God and of Christ; the great commandment to love" },
  judgment: { number: "G2920", pos: "noun", transliteration: "Krisis", definition: "Judgment, decision; divine judgment of sin; the last judgment; the crisis of decision before God" },
  death: { number: "G2288", pos: "noun", transliteration: "Thanatos", definition: "Death; physical death; spiritual death (separation from God); death conquered by Christ's resurrection" },
  dead: { number: "G3498", pos: "adjective", transliteration: "Nekros", definition: "Dead, corpse; physically dead; spiritually dead (Eph 2:1); those who have died and await resurrection" },
  priest: { number: "G2409", pos: "noun", transliteration: "Hiereus", definition: "Priest; one who mediates between God and man; Christ as the great High Priest; believers as a royal priesthood" },
  temple: { number: "G3485", pos: "noun", transliteration: "Naos", definition: "Temple, sanctuary, shrine; the inner sanctuary; the believer's body as a temple of the Holy Spirit" },
  witness: { number: "G3144", pos: "noun", transliteration: "Martys", definition: "Witness, martyr; one who gives testimony; those who die for their faith (hence 'martyr')" },
  written: { number: "G1125", pos: "verb", transliteration: "Gegraptai", definition: "Written, it is written; perfect tense signifying permanent authority; 'It is written' — Jesus's citation formula" },
  // Common words with theological significance
  called: { number: "G2564", pos: "verb", transliteration: "Kaleō", definition: "To call, name, invite; God's effectual call to salvation; believers 'called' according to His purpose" },
  chosen: { number: "G1588", pos: "adjective", transliteration: "Eklektos", definition: "Chosen, elect, selected; God's sovereign election of believers for salvation and service" },
  blessed: { number: "G3107", pos: "adjective", transliteration: "Makarios", definition: "Blessed, happy, fortunate; divinely favored; used in the Beatitudes — 'Blessed are the poor in spirit'" },
  went: { number: "G4198", pos: "verb", transliteration: "Eporeuthē", definition: "Went, traveled; past tense of poreuomai; going on a journey with purpose; sent on God's mission" },
  answered: { number: "G611", pos: "verb", transliteration: "Apekrithē", definition: "Answered, responded; used frequently in the Gospels of Jesus responding to questions" },
  therefore: { number: "G3767", pos: "conjunction", transliteration: "Oun", definition: "Therefore, so, consequently; drawing a logical conclusion; Paul's pattern: doctrine then 'therefore' application" },
};

export const STRONGS_HEBREW: Record<string, StrongEntry> = {
  // Names of God
  god: { number: "H430", pos: "noun", transliteration: "Elohim", definition: "God, gods; plural of majesty for the one true God of Israel; used nearly 2,600 times in the OT" },
  lord: { number: "H3068", pos: "proper noun", transliteration: "YHWH (Yahweh)", definition: "The LORD; the personal covenant name of God; the self-existent, eternal One; rendered 'LORD' in most English Bibles" },
  god2: { number: "H410", pos: "noun", transliteration: "El", definition: "God, mighty one, power; the most basic Hebrew word for deity; used in compound names like Elijah, Elisha, Israel" },
  // Creation words (Genesis 1)
  beginning: { number: "H7225", pos: "noun", transliteration: "Re'shith", definition: "Beginning, first, chief; the very start; 'In the beginning (bereshit) God created' — the first word of the Bible" },
  created: { number: "H1254", pos: "verb", transliteration: "Bara", definition: "To create, shape; used only of divine creation; to bring something entirely new into existence; God alone is the subject of bara" },
  create: { number: "H1254", pos: "verb", transliteration: "Bara", definition: "To create from nothing; exclusively divine activity; the word used in Genesis 1:1 for God's original creation" },
  heavens: { number: "H8064", pos: "noun", transliteration: "Shamayim", definition: "Heavens, sky; always plural in Hebrew; the atmosphere, outer space, and God's dwelling place; Genesis 1:1" },
  heaven: { number: "H8064", pos: "noun", transliteration: "Shamayim", definition: "Heaven, sky; the celestial realm; God's throne; the stars and sky above; eternal home of God and His angels" },
  earth: { number: "H776", pos: "noun", transliteration: "Erets", definition: "Earth, land, ground, territory; the entire planet; a specific land (e.g., land of Israel); Genesis 1:1" },
  void: { number: "H922", pos: "adjective", transliteration: "Bohu", definition: "Void, empty, waste; paired with 'tohu' in Genesis 1:2 — the formless and empty pre-creation state" },
  darkness: { number: "H2822", pos: "noun", transliteration: "Choshek", definition: "Darkness, obscurity; physical darkness; moral evil; Genesis 1:2 — darkness over the deep before creation" },
  deep: { number: "H8415", pos: "noun", transliteration: "Tehom", definition: "Deep, abyss, the deep waters; the primordial waters in Genesis 1:2; the deep sea" },
  light: { number: "H216", pos: "noun", transliteration: "Or", definition: "Light; God's first spoken creation (Gen. 1:3 'Let there be light'); symbol of God's presence and goodness" },
  // Common verbs
  said: { number: "H559", pos: "verb", transliteration: "Amar", definition: "To say, speak, tell; the most common Hebrew verb of speech; God speaking creation into existence" },
  saw: { number: "H7200", pos: "verb", transliteration: "Ra'ah", definition: "To see, look, perceive; God 'saw that it was good'; also to understand and discern spiritual reality" },
  called: { number: "H7121", pos: "verb", transliteration: "Qara", definition: "To call, name, proclaim, read aloud; God naming His creation; calling on the name of the LORD" },
  made: { number: "H6213", pos: "verb", transliteration: "Asah", definition: "To do, make, create, accomplish; general word for making; different from bara (to create from nothing)" },
  formed: { number: "H3335", pos: "verb", transliteration: "Yatsar", definition: "To form, mold, fashion; used of God forming man from the dust and a potter shaping clay (Jer. 18)" },
  blessed: { number: "H1288", pos: "verb", transliteration: "Barak", definition: "To bless, kneel; God bestowing His favor; the Aaronic blessing; related to berekah (blessing)" },
  // People
  man: { number: "H120", pos: "noun", transliteration: "Adam", definition: "Man, human, Adam; humanity in general; the first man; the name Adam meaning 'from red earth'" },
  woman: { number: "H802", pos: "noun", transliteration: "Ishshah", definition: "Woman, wife; taken from man (ish); formed from the rib of Adam in Genesis 2" },
  son: { number: "H1121", pos: "noun", transliteration: "Ben", definition: "Son, child, descendant; used of physical and spiritual sonship; Israel as God's firstborn son (Ex. 4:22)" },
  daughter: { number: "H1323", pos: "noun", transliteration: "Bat", definition: "Daughter, girl, female descendant; used of cities as 'daughter Zion'; women of noble character" },
  father: { number: "H1", pos: "noun", transliteration: "Av (Ab)", definition: "Father, ancestor, forefather; God as Father; Abraham as father of the faithful; patriarchal authority" },
  mother: { number: "H517", pos: "noun", transliteration: "Em", definition: "Mother; a woman who has borne children; used metaphorically of cities and the source of life" },
  brother: { number: "H251", pos: "noun", transliteration: "Ach", definition: "Brother, kinsman, fellow; a fellow Israelite; brotherly love and covenant relationship" },
  people: { number: "H5971", pos: "noun", transliteration: "Am", definition: "People, nation, folk; Israel as the people of God; a gathered community with shared identity and covenant" },
  king: { number: "H4428", pos: "noun", transliteration: "Melek", definition: "King, ruler, sovereign; earthly kings; the LORD as King of Israel; the coming Messianic King" },
  // Core theology
  love: { number: "H160", pos: "noun", transliteration: "Ahavah", definition: "Love, affection; deep personal attachment; both human love and God's love for His people" },
  covenant: { number: "H1285", pos: "noun", transliteration: "Berith", definition: "Covenant, binding agreement; the sacred bond between God and His people; the Noahic, Abrahamic, Mosaic, Davidic covenants" },
  righteousness: { number: "H6666", pos: "noun", transliteration: "Tsedaqah", definition: "Righteousness, justice; conformity to God's righteous standard; right standing before God" },
  sin: { number: "H2403", pos: "noun", transliteration: "Chata'ah", definition: "Sin, sin offering; missing the mark; transgression against God's law; also the sacrificial offering for sin" },
  peace: { number: "H7965", pos: "noun", transliteration: "Shalom", definition: "Peace, completeness, wholeness, wellbeing; total harmony with God and others; the Jewish greeting and blessing" },
  heart: { number: "H3820", pos: "noun", transliteration: "Lev", definition: "Heart; the inner person; the seat of mind, will, emotion, and volition; 'guard your heart' (Prov. 4:23)" },
  spirit: { number: "H7307", pos: "noun", transliteration: "Ruach", definition: "Spirit, wind, breath; the breath of life; the Spirit of God; God's creative and empowering presence" },
  word: { number: "H1697", pos: "noun", transliteration: "Dabar", definition: "Word, thing, matter; a spoken word or deed; the word of God as powerful and effective; the Law" },
  name: { number: "H8034", pos: "noun", transliteration: "Shem", definition: "Name, reputation, fame; a person's essential character; the Name of God — His revealed identity and presence" },
  salvation: { number: "H3444", pos: "noun", transliteration: "Yeshu'ah", definition: "Salvation, deliverance; rescue from danger, enemies, and sin; shares root with 'Yeshua' — Jesus's Hebrew name" },
  mercy: { number: "H2617", pos: "noun", transliteration: "Chesed", definition: "Loving-kindness, steadfast love, covenant faithfulness; God's unfailing loyal love; the richest OT word for God's love" },
  truth: { number: "H571", pos: "noun", transliteration: "Emet", definition: "Truth, faithfulness, reliability; what is firm and dependable; God's unchanging and trustworthy character" },
  holy: { number: "H6918", pos: "adjective", transliteration: "Qadosh", definition: "Holy, sacred, set apart; fundamentally different from the common and profane; morally pure; consecrated to God" },
  glory: { number: "H3519", pos: "noun", transliteration: "Kavod", definition: "Glory, honor, weight, abundance; the manifest presence of God; the Shekinah glory; divine radiance" },
  faith: { number: "H530", pos: "noun", transliteration: "Emunah", definition: "Faithfulness, firmness, steadiness; trustworthiness; the quality of being reliable; 'the righteous shall live by his faith'" },
  wisdom: { number: "H2451", pos: "noun", transliteration: "Chokmah", definition: "Wisdom, skill; the ability to live skillfully and righteously; personified as a woman in Proverbs 8" },
  fear: { number: "H3374", pos: "noun", transliteration: "Yirah", definition: "Fear, reverence, awe; the fear of the LORD is the beginning of wisdom; reverent submission and devotion to God" },
  blessing: { number: "H1293", pos: "noun", transliteration: "Berakah", definition: "Blessing, benediction, gift; divine favor bestowed by God; the Aaronic blessing (Num. 6:24-26)" },
  prayer: { number: "H8605", pos: "noun", transliteration: "Tepillah", definition: "Prayer, supplication; communication directed to God; the title of Psalm 17, 86, 90 and others" },
  torah: { number: "H8451", pos: "noun", transliteration: "Torah", definition: "Law, instruction, teaching; the Mosaic Law; the Pentateuch; divine instruction for righteous living" },
  messiah: { number: "H4899", pos: "noun", transliteration: "Mashiach", definition: "Anointed One, Messiah; set apart by anointing for a special purpose; the promised deliverer; fulfilled in Jesus" },
  // Time
  day: { number: "H3117", pos: "noun", transliteration: "Yom", definition: "Day; a literal 24-hour day or an age/period; 'the day of the LORD' — the eschatological day of judgment" },
  night: { number: "H3915", pos: "noun", transliteration: "Layil", definition: "Night; the dark hours; associated with danger, but also divine visitations; 'weeping may endure for the night'" },
  morning: { number: "H1242", pos: "noun", transliteration: "Boqer", definition: "Morning, dawn; the start of a new day; 'His mercies are new every morning' (Lam. 3:23)" },
  evening: { number: "H6153", pos: "noun", transliteration: "Erev", definition: "Evening, dusk; the end of the day; in Hebrew reckoning the day begins at evening (sunset)" },
  // Body
  blood: { number: "H1818", pos: "noun", transliteration: "Dam", definition: "Blood; the life force ('the life is in the blood' Lev. 17:11); the blood of covenant sacrifice; shed in atonement" },
  voice: { number: "H6963", pos: "noun", transliteration: "Qol", definition: "Voice, sound, thunder; God's voice at Sinai; the 'still small voice' to Elijah; the voice of the LORD" },
  hand: { number: "H3027", pos: "noun", transliteration: "Yad", definition: "Hand, power, side; the hand of God — His power and action in history; the hand of the LORD was upon the prophets" },
  face: { number: "H6440", pos: "noun", transliteration: "Panim", definition: "Face, presence; always plural in Hebrew; the face/presence of God; 'seek my face'; the Aaronic blessing" },
  eye: { number: "H5869", pos: "noun", transliteration: "Ayin", definition: "Eye, spring, appearance; the eyes of the LORD range throughout the earth; watchfulness and awareness" },
  // Actions
  walk: { number: "H1980", pos: "verb", transliteration: "Halak", definition: "To walk, go, live; the primary Hebrew word for lifestyle and conduct; 'walk before me and be blameless' (Gen. 17:1)" },
  hear: { number: "H8085", pos: "verb", transliteration: "Shama", definition: "To hear, listen, obey; the Shema — 'Hear O Israel' (Deut. 6:4); hearing implies obedience in Hebrew thought" },
  know: { number: "H3045", pos: "verb", transliteration: "Yada", definition: "To know, understand, experience; intimate, experiential knowledge; 'Adam knew his wife'; God knows His people" },
  remember: { number: "H2142", pos: "verb", transliteration: "Zakar", definition: "To remember, recall, commemorate; God 'remembering' His covenant means acting on it; memorial stones" },
  seek: { number: "H1245", pos: "verb", transliteration: "Baqash", definition: "To seek, search, inquire; seeking God's face and presence; the spiritual pursuit of God" },
  praise: { number: "H1984", pos: "verb", transliteration: "Halal", definition: "To praise, boast, shine; the root of 'Hallelujah' (praise the LORD); exuberant worship of God" },
  worship: { number: "H7812", pos: "verb", transliteration: "Shachah", definition: "To bow down, worship, prostrate; the primary Hebrew word for worship through physical reverence before God" },
  trust: { number: "H982", pos: "verb", transliteration: "Batach", definition: "To trust, rely, have confidence; trusting in God rather than in human strength; 'Trust in the LORD with all your heart'" },
  rejoice: { number: "H8055", pos: "verb", transliteration: "Samach", definition: "To rejoice, be glad, be joyful; deep inner joy; 'Rejoice in the LORD always'; the joy of salvation" },
  // Places & things
  water: { number: "H4325", pos: "noun", transliteration: "Mayim", definition: "Water; always plural in Hebrew; the primordial waters of creation; life-giving water; 'living water'" },
  bread: { number: "H3899", pos: "noun", transliteration: "Lechem", definition: "Bread, food, grain; physical sustenance; the bread of the Presence; God providing bread (manna) in the wilderness" },
  house: { number: "H1004", pos: "noun", transliteration: "Bayit", definition: "House, home, palace, temple; the house of God (temple); a household or dynasty; 'the house of Israel'" },
  land: { number: "H776", pos: "noun", transliteration: "Erets", definition: "Land, earth, ground; the Promised Land; a specific territory; all the earth belonging to God" },
  shepherd: { number: "H7462", pos: "noun", transliteration: "Ro'eh", definition: "Shepherd; one who tends and leads a flock; the LORD as shepherd (Psalm 23); the coming Good Shepherd" },
  stone: { number: "H68", pos: "noun", transliteration: "Eben", definition: "Stone, rock; memorial stones; altar stones; 'the stone the builders rejected' (Ps. 118:22)" },
  fire: { number: "H784", pos: "noun", transliteration: "Esh", definition: "Fire; God's presence as fire (burning bush, pillar of fire); purifying fire; the fire of judgment" },
  altar: { number: "H4196", pos: "noun", transliteration: "Mizbeach", definition: "Altar, place of sacrifice; where offerings are made to God; the bronze altar for burnt offerings" },
  angel: { number: "H4397", pos: "noun", transliteration: "Malak", definition: "Angel, messenger; a divine messenger; the Angel of the LORD — often a theophany of God Himself" },
  prophet: { number: "H5030", pos: "noun", transliteration: "Nabi", definition: "Prophet; one called and appointed to speak God's word; Moses as the model prophet; the writing prophets" },
  priest: { number: "H3548", pos: "noun", transliteration: "Kohen", definition: "Priest; one who mediates between God and man; Aaron and the Levitical priesthood; Christ as the great High Priest" },
  temple: { number: "H1964", pos: "noun", transliteration: "Hekal", definition: "Temple, palace; the dwelling place of God; Solomon's Temple; Zerubbabel's temple; God's holy dwelling" },
  // Virtues & abstract
  good: { number: "H2896", pos: "adjective", transliteration: "Tob", definition: "Good, pleasant, excellent; God declared creation 'very good' (Gen. 1:31); the goodness and beauty of God" },
  great: { number: "H1419", pos: "adjective", transliteration: "Gadol", definition: "Great, large, mighty; the greatness of God; 'How great is our God'; great and mighty works of the LORD" },
  power: { number: "H1369", pos: "noun", transliteration: "Gevurah", definition: "Power, might, strength; divine omnipotence; God's mighty acts in history; the right hand of God" },
  strength: { number: "H5797", pos: "noun", transliteration: "Oz", definition: "Strength, power, might; the LORD is my strength; the power of God to deliver and save His people" },
  judgment: { number: "H4941", pos: "noun", transliteration: "Mishpat", definition: "Judgment, justice, ordinance; God's righteous decrees; doing justice as a covenantal requirement" },
  commandment: { number: "H4687", pos: "noun", transliteration: "Mitzvah", definition: "Commandment; a divine command; the 613 commandments of the Torah; the Great Commandment to love" },
  death: { number: "H4194", pos: "noun", transliteration: "Maveth", definition: "Death, the realm of death; the inevitable end of physical life; Sheol as the realm of the dead; conquered by God" },
  life: { number: "H2416", pos: "noun", transliteration: "Chay", definition: "Living, alive, life; vitality; the living God; 'choose life' (Deut. 30:19); eternal life with God" },
  create2: { number: "H6213", pos: "verb", transliteration: "Asah", definition: "To make, do, create, accomplish; God making the firmament, lights, etc. in the creation narrative" },
  joy: { number: "H8342", pos: "noun", transliteration: "Simchah", definition: "Joy, gladness, mirth; rejoicing before the LORD; the joy of salvation; feasting in God's presence" },
};

export function getBookById(id: number): BibleBook | undefined {
  return BOOKS.find((b) => b.id === id);
}

export function getBookByName(name: string): BibleBook | undefined {
  return BOOKS.find((b) => b.name.toLowerCase() === name.toLowerCase() || b.apiName === name.toLowerCase());
}

export function lookupWordDefinition(word: string, testament: "OT" | "NT"): StrongEntry | null {
  const clean = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!clean) return null;
  const dict = testament === "NT" ? STRONGS_GREEK : STRONGS_HEBREW;
  // Exact match first
  if (dict[clean]) return dict[clean];
  // Try singular/plural variants
  if (clean.endsWith("s") && dict[clean.slice(0, -1)]) return dict[clean.slice(0, -1)];
  if (clean.endsWith("es") && dict[clean.slice(0, -2)]) return dict[clean.slice(0, -2)];
  if (clean.endsWith("ed") && dict[clean.slice(0, -2)]) return dict[clean.slice(0, -2)];
  if (clean.endsWith("ing") && dict[clean.slice(0, -3)]) return dict[clean.slice(0, -3)];
  if (clean.endsWith("ness") && dict[clean.slice(0, -4)]) return dict[clean.slice(0, -4)];
  if (clean.endsWith("ly") && dict[clean.slice(0, -2)]) return dict[clean.slice(0, -2)];
  return null;
}

export function isCommonWord(word: string): boolean {
  const common = new Set([
    "the","a","an","and","or","but","in","on","at","to","for","of","with","by","from",
    "is","was","are","were","be","been","being","have","has","had","do","does","did",
    "will","would","could","should","may","might","shall","can","must",
    "i","you","he","she","it","we","they","me","him","her","us","them",
    "my","your","his","its","our","their","this","that","these","those",
    "not","no","so","as","if","then","than","also","just","up","out","into","about",
    "all","who","which","what","when","where","how","there","here",
    "his","her","its","their","our","your","my",
  ]);
  return common.has(word.toLowerCase().replace(/[^a-z]/g, ""));
}
