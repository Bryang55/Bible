export type CrossRefType =
  | "fulfillment"   // NT fulfills OT prophecy
  | "prophecy"      // OT passage pointing forward
  | "parallel"      // Same event in another book
  | "allusion"      // Direct quote or close echo
  | "theme"         // Shared theological theme
  | "type";         // OT type / shadow of NT reality

export interface CrossRef {
  bookId: number;
  bookName: string;
  apiName: string;
  chapter: number;
  verse: number;
  type: CrossRefType;
  note: string;
}

export const TYPE_LABELS: Record<CrossRefType, string> = {
  fulfillment: "Prophecy fulfilled",
  prophecy:    "Foreshadows",
  parallel:    "Parallel account",
  allusion:    "Direct reference",
  theme:       "Related theme",
  type:        "OT foreshadowing",
};

// Key: "bookId:chapter:verse"
const CROSS_REFS: Record<string, CrossRef[]> = {

  // ── Genesis ──────────────────────────────────────────────────────────────

  "1:1:1": [
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 1,  verse: 1,  type: "allusion",  note: "The Word was with God in the beginning — same opening" },
    { bookId: 58, bookName: "Hebrews",  apiName: "hebrews",  chapter: 11, verse: 3,  type: "theme",     note: "Through faith we understand God framed the worlds by his word" },
    { bookId: 19, bookName: "Psalms",   apiName: "psalms",   chapter: 33, verse: 6,  type: "theme",     note: "By the word of the LORD the heavens were made" },
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 40, verse: 26, type: "theme",     note: "Lift up your eyes: who hath created these?" },
  ],
  "1:1:26": [
    { bookId: 46, bookName: "1 Corinthians", apiName: "1 corinthians", chapter: 11, verse: 7,  type: "allusion", note: "Man is the image and glory of God" },
    { bookId: 59, bookName: "James",    apiName: "james",    chapter: 3,  verse: 9,  type: "allusion",  note: "Men are made in the likeness of God" },
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 19, verse: 4,  type: "allusion",  note: "Jesus affirms male and female from the creation account" },
  ],
  "1:2:24": [
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 19, verse: 5,  type: "allusion",  note: "Jesus quotes this in his teaching on marriage" },
    { bookId: 49, bookName: "Ephesians",apiName: "ephesians",chapter: 5,  verse: 31, type: "allusion",  note: "Paul quotes this as a mystery pointing to Christ and the church" },
    { bookId: 46, bookName: "1 Corinthians", apiName: "1 corinthians", chapter: 6, verse: 16, type: "allusion", note: "The two shall be one flesh" },
  ],
  "1:3:15": [
    { bookId: 48, bookName: "Galatians",apiName: "galatians",chapter: 4,  verse: 4,  type: "fulfillment", note: "God sent his Son, born of a woman — seed of the woman" },
    { bookId: 45, bookName: "Romans",   apiName: "romans",   chapter: 16, verse: 20, type: "theme",     note: "God will bruise Satan under your feet — the promise echoes" },
    { bookId: 66, bookName: "Revelation",apiName: "revelation",chapter: 12,verse: 17, type: "theme",    note: "The dragon wages war against the offspring of the woman" },
  ],
  "1:15:6": [
    { bookId: 45, bookName: "Romans",   apiName: "romans",   chapter: 4,  verse: 3,  type: "allusion",  note: "Paul quotes this to prove justification by faith apart from works" },
    { bookId: 48, bookName: "Galatians",apiName: "galatians",chapter: 3,  verse: 6,  type: "allusion",  note: "Abraham believed God and it was credited to him as righteousness" },
    { bookId: 59, bookName: "James",    apiName: "james",    chapter: 2,  verse: 23, type: "allusion",  note: "Abraham was called the friend of God — faith shown by works" },
  ],
  "1:22:2": [
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 3,  verse: 16, type: "type",      note: "God giving his only Son — as Abraham offered his only son" },
    { bookId: 58, bookName: "Hebrews",  apiName: "hebrews",  chapter: 11, verse: 17, type: "allusion",  note: "Abraham offered his only begotten son — accounting God able to raise him" },
  ],

  // ── Exodus ───────────────────────────────────────────────────────────────

  "2:12:46": [
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 19, verse: 36, type: "fulfillment", note: "Jesus' bones not broken — the Passover ordinance fulfilled exactly" },
    { bookId: 19, bookName: "Psalms",   apiName: "psalms",   chapter: 34, verse: 20, type: "prophecy",  note: "He keepeth all his bones: not one of them is broken" },
  ],

  // ── Numbers ──────────────────────────────────────────────────────────────

  "4:21:9": [
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 3,  verse: 14, type: "type",      note: "As Moses lifted up the serpent, so must the Son of Man be lifted up" },
  ],

  // ── Deuteronomy ──────────────────────────────────────────────────────────

  "5:6:5": [
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 22, verse: 37, type: "allusion",  note: "Jesus quotes this as the greatest commandment" },
    { bookId: 41, bookName: "Mark",     apiName: "mark",     chapter: 12, verse: 30, type: "allusion",  note: "Love the Lord your God with all your heart, soul, mind, and strength" },
    { bookId: 42, bookName: "Luke",     apiName: "luke",     chapter: 10, verse: 27, type: "allusion",  note: "The lawyer correctly summarises both commandments" },
  ],
  "5:18:15": [
    { bookId: 44, bookName: "Acts",     apiName: "acts",     chapter: 3,  verse: 22, type: "fulfillment", note: "Peter declares Jesus fulfils Moses' prophecy of a coming prophet" },
    { bookId: 44, bookName: "Acts",     apiName: "acts",     chapter: 7,  verse: 37, type: "fulfillment", note: "Stephen references this prophecy pointing forward to Jesus" },
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 6,  verse: 14, type: "fulfillment", note: "The people say: this is of a truth that prophet that should come" },
  ],

  // ── Psalms ───────────────────────────────────────────────────────────────

  "19:2:7": [
    { bookId: 44, bookName: "Acts",     apiName: "acts",     chapter: 13, verse: 33, type: "fulfillment", note: "Paul applies this to Jesus' resurrection in Antioch" },
    { bookId: 58, bookName: "Hebrews",  apiName: "hebrews",  chapter: 1,  verse: 5,  type: "fulfillment", note: "God never said to any angel: thou art my Son" },
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 3,  verse: 17, type: "fulfillment", note: "The Father's voice at Jesus' baptism echoes this very psalm" },
  ],
  "19:16:10": [
    { bookId: 44, bookName: "Acts",     apiName: "acts",     chapter: 2,  verse: 27, type: "fulfillment", note: "Peter quotes this to prove Jesus rose before his body decayed" },
    { bookId: 44, bookName: "Acts",     apiName: "acts",     chapter: 13, verse: 35, type: "fulfillment", note: "Paul quotes this in Antioch synagogue, applying it to the resurrection" },
  ],
  "19:22:1": [
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 27, verse: 46, type: "fulfillment", note: "Jesus cries these exact words from the cross — 1000 years later" },
    { bookId: 41, bookName: "Mark",     apiName: "mark",     chapter: 15, verse: 34, type: "fulfillment", note: "Mark records the same cry — Eloi, Eloi, lama sabachthani" },
  ],
  "19:22:18": [
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 19, verse: 24, type: "fulfillment", note: "John notes the soldiers cast lots to fulfil this scripture exactly" },
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 27, verse: 35, type: "fulfillment", note: "Matthew records the soldiers parting his garments" },
  ],
  "19:23:1": [
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 10, verse: 11, type: "fulfillment", note: "I am the good shepherd — Jesus claims this role directly" },
    { bookId: 26, bookName: "Ezekiel",  apiName: "ezekiel",  chapter: 34, verse: 11, type: "prophecy",   note: "I, even I, will both search my sheep and seek them out" },
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 40, verse: 11, type: "theme",      note: "He shall feed his flock like a shepherd" },
  ],
  "19:34:20": [
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 19, verse: 36, type: "fulfillment", note: "John explicitly notes Jesus' unbroken bones fulfilled this psalm" },
    { bookId: 2,  bookName: "Exodus",   apiName: "exodus",   chapter: 12, verse: 46, type: "prophecy",   note: "The Passover ordinance: a bone of him shall not be broken" },
  ],
  "19:110:1": [
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 22, verse: 44, type: "fulfillment", note: "Jesus uses this psalm to show the Messiah is David's Lord, not only his son" },
    { bookId: 44, bookName: "Acts",     apiName: "acts",     chapter: 2,  verse: 34, type: "fulfillment", note: "Peter quotes this to prove Jesus is exalted at the Father's right hand" },
    { bookId: 46, bookName: "1 Corinthians", apiName: "1 corinthians", chapter: 15, verse: 25, type: "theme", note: "He must reign until he has put all enemies under his feet" },
    { bookId: 58, bookName: "Hebrews",  apiName: "hebrews",  chapter: 1,  verse: 13, type: "fulfillment", note: "To which angel did God ever say: sit at my right hand?" },
  ],
  "19:118:22": [
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 21, verse: 42, type: "fulfillment", note: "Jesus quotes this after the parable of the vineyard tenants" },
    { bookId: 44, bookName: "Acts",     apiName: "acts",     chapter: 4,  verse: 11, type: "fulfillment", note: "Peter declares Jesus is the stone which was rejected by the builders" },
    { bookId: 60, bookName: "1 Peter",  apiName: "1 peter",  chapter: 2,  verse: 7,  type: "fulfillment", note: "Unto believers he is precious; to the disobedient, a stumbling stone" },
  ],
  "19:139:7": [
    { bookId: 45, bookName: "Romans",   apiName: "romans",   chapter: 8,  verse: 38, type: "theme",      note: "Nothing in all creation can separate us from the love of God" },
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 10, verse: 28, type: "theme",      note: "None shall pluck them out of my Father's hand" },
  ],

  // ── Isaiah ───────────────────────────────────────────────────────────────

  "23:7:14": [
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 1,  verse: 23, type: "fulfillment", note: "Matthew quotes this prophecy and applies it directly to Jesus' birth" },
  ],
  "23:9:2": [
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 4,  verse: 16, type: "fulfillment", note: "Matthew quotes this when Jesus begins his ministry in Galilee" },
    { bookId: 42, bookName: "Luke",     apiName: "luke",     chapter: 1,  verse: 79, type: "theme",      note: "Give light to them that sit in darkness and in the shadow of death" },
  ],
  "23:9:6": [
    { bookId: 42, bookName: "Luke",     apiName: "luke",     chapter: 1,  verse: 32, type: "fulfillment", note: "He shall be great, and shall be called the Son of the Highest" },
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 3,  verse: 16, type: "theme",      note: "God gave his only begotten Son — the Son given in Isaiah 9" },
  ],
  "23:25:8": [
    { bookId: 46, bookName: "1 Corinthians", apiName: "1 corinthians", chapter: 15, verse: 54, type: "fulfillment", note: "Then shall be brought to pass: death is swallowed up in victory" },
    { bookId: 66, bookName: "Revelation",apiName: "revelation",chapter: 21, verse: 4,  type: "fulfillment", note: "God shall wipe away all tears — the promise fulfilled at last" },
  ],
  "23:40:3": [
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 3,  verse: 3,  type: "fulfillment", note: "Matthew identifies John the Baptist as this voice" },
    { bookId: 41, bookName: "Mark",     apiName: "mark",     chapter: 1,  verse: 3,  type: "fulfillment", note: "Mark opens his gospel with this prophecy" },
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 1,  verse: 23, type: "fulfillment", note: "John the Baptist says: I am the voice in the wilderness" },
  ],
  "23:40:11": [
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 10, verse: 11, type: "fulfillment", note: "I am the good shepherd — Jesus is this very shepherd" },
    { bookId: 19, bookName: "Psalms",   apiName: "psalms",   chapter: 23, verse: 1,  type: "theme",      note: "The LORD is my shepherd — the same divine care" },
  ],
  "23:53:3": [
    { bookId: 42, bookName: "Luke",     apiName: "luke",     chapter: 23, verse: 18, type: "fulfillment", note: "Away with this man! — the crowd rejects Jesus" },
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 1,  verse: 11, type: "fulfillment", note: "He came unto his own, and his own received him not" },
  ],
  "23:53:4": [
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 8,  verse: 17, type: "fulfillment", note: "Matthew says Jesus' healings fulfilled this very word" },
    { bookId: 60, bookName: "1 Peter",  apiName: "1 peter",  chapter: 2,  verse: 24, type: "fulfillment", note: "Who his own self bare our sins in his own body on the tree" },
  ],
  "23:53:5": [
    { bookId: 45, bookName: "Romans",   apiName: "romans",   chapter: 4,  verse: 25, type: "fulfillment", note: "Delivered for our offences and raised for our justification" },
    { bookId: 60, bookName: "1 Peter",  apiName: "1 peter",  chapter: 2,  verse: 24, type: "fulfillment", note: "By whose stripes ye were healed — Peter quotes this prophecy directly" },
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 3,  verse: 16, type: "theme",      note: "God so loved — the wounds of Isaiah 53 are the measure of that love" },
  ],
  "23:53:6": [
    { bookId: 60, bookName: "1 Peter",  apiName: "1 peter",  chapter: 2,  verse: 25, type: "allusion",   note: "Ye were as sheep going astray, but now returned to the Shepherd" },
    { bookId: 45, bookName: "Romans",   apiName: "romans",   chapter: 3,  verse: 23, type: "theme",      note: "All have sinned and fall short of the glory of God" },
  ],
  "23:53:7": [
    { bookId: 44, bookName: "Acts",     apiName: "acts",     chapter: 8,  verse: 32, type: "fulfillment", note: "The Ethiopian eunuch was reading this passage when Philip found him" },
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 1,  verse: 29, type: "fulfillment", note: "Behold the Lamb of God, which taketh away the sin of the world" },
    { bookId: 60, bookName: "1 Peter",  apiName: "1 peter",  chapter: 1,  verse: 19, type: "fulfillment", note: "Redeemed with the precious blood of Christ, as of a lamb without blemish" },
  ],
  "23:53:9": [
    { bookId: 60, bookName: "1 Peter",  apiName: "1 peter",  chapter: 2,  verse: 22, type: "fulfillment", note: "Who did no sin, neither was guile found in his mouth" },
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 27, verse: 57, type: "fulfillment", note: "Buried in a rich man's tomb — Joseph of Arimathea" },
  ],
  "23:53:12": [
    { bookId: 41, bookName: "Mark",     apiName: "mark",     chapter: 15, verse: 28, type: "fulfillment", note: "Numbered with transgressors — crucified between two thieves" },
    { bookId: 42, bookName: "Luke",     apiName: "luke",     chapter: 22, verse: 37, type: "fulfillment", note: "Jesus himself says this scripture must be fulfilled in him" },
  ],
  "23:61:1": [
    { bookId: 42, bookName: "Luke",     apiName: "luke",     chapter: 4,  verse: 18, type: "fulfillment", note: "Jesus reads this scroll in Nazareth and declares: today it is fulfilled" },
  ],

  // ── Micah ────────────────────────────────────────────────────────────────

  "33:5:2": [
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 2,  verse: 6,  type: "fulfillment", note: "Chief priests cite this when Herod asks where Christ would be born" },
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 7,  verse: 42, type: "fulfillment", note: "Scripture says Christ cometh from Bethlehem, the city of David" },
  ],

  // ── Zechariah ────────────────────────────────────────────────────────────

  "38:9:9": [
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 21, verse: 5,  type: "fulfillment", note: "Matthew explicitly quotes this prophecy at the triumphal entry" },
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 12, verse: 15, type: "fulfillment", note: "John also quotes this prophecy at the same event" },
  ],
  "38:12:10": [
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 19, verse: 37, type: "fulfillment", note: "John notes the piercing of Jesus' side fulfilled this very prophecy" },
    { bookId: 66, bookName: "Revelation",apiName: "revelation",chapter: 1, verse: 7,  type: "fulfillment", note: "Every eye shall see him, even they which pierced him" },
  ],

  // ── Malachi ──────────────────────────────────────────────────────────────

  "39:3:1": [
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 11, verse: 10, type: "fulfillment", note: "Jesus identifies John the Baptist as this messenger before his face" },
    { bookId: 41, bookName: "Mark",     apiName: "mark",     chapter: 1,  verse: 2,  type: "fulfillment", note: "Mark opens his gospel quoting Malachi and Isaiah together" },
  ],

  // ── Matthew ──────────────────────────────────────────────────────────────

  "40:1:23": [
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 7,  verse: 14, type: "prophecy",   note: "Isaiah's 700-year-old prophecy: a virgin shall conceive and bear a son" },
  ],
  "40:3:17": [
    { bookId: 19, bookName: "Psalms",   apiName: "psalms",   chapter: 2,  verse: 7,  type: "allusion",   note: "You are my Son — God's eternal declaration over the Messiah" },
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 42, verse: 1,  type: "allusion",   note: "Behold my servant, in whom my soul delighteth" },
  ],
  "40:5:3": [
    { bookId: 42, bookName: "Luke",     apiName: "luke",     chapter: 6,  verse: 20, type: "parallel",   note: "Luke's version of the Beatitudes — blessed are ye poor" },
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 57, verse: 15, type: "theme",      note: "God dwells with the contrite and humble in spirit to revive them" },
  ],
  "40:5:17": [
    { bookId: 45, bookName: "Romans",   apiName: "romans",   chapter: 3,  verse: 31, type: "theme",      note: "Do we make void the law through faith? God forbid — we establish it" },
    { bookId: 45, bookName: "Romans",   apiName: "romans",   chapter: 10, verse: 4,  type: "theme",      note: "Christ is the end (telos/fulfillment) of the law for righteousness" },
  ],
  "40:21:42": [
    { bookId: 19, bookName: "Psalms",   apiName: "psalms",   chapter: 118,verse: 22, type: "prophecy",   note: "The stone the builders rejected became the chief cornerstone" },
    { bookId: 44, bookName: "Acts",     apiName: "acts",     chapter: 4,  verse: 11, type: "theme",      note: "Peter declares Jesus is this rejected stone, now the head of the corner" },
  ],
  "40:22:37": [
    { bookId: 5,  bookName: "Deuteronomy", apiName: "deuteronomy", chapter: 6, verse: 5, type: "allusion", note: "The source commandment Jesus quotes — the Shema of Israel" },
    { bookId: 41, bookName: "Mark",     apiName: "mark",     chapter: 12, verse: 30, type: "parallel",   note: "Mark's version of the same exchange" },
  ],
  "40:27:46": [
    { bookId: 19, bookName: "Psalms",   apiName: "psalms",   chapter: 22, verse: 1,  type: "prophecy",   note: "Psalm 22 opens with these exact words — written 1000 years before the cross" },
    { bookId: 41, bookName: "Mark",     apiName: "mark",     chapter: 15, verse: 34, type: "parallel",   note: "Mark records the same cry from the cross in Aramaic" },
  ],
  "40:28:19": [
    { bookId: 41, bookName: "Mark",     apiName: "mark",     chapter: 16, verse: 15, type: "parallel",   note: "Go ye into all the world and preach the gospel to every creature" },
    { bookId: 44, bookName: "Acts",     apiName: "acts",     chapter: 1,  verse: 8,  type: "theme",      note: "Ye shall be witnesses — the Spirit enables the commission" },
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 20, verse: 21, type: "parallel",   note: "As the Father hath sent me, even so send I you" },
  ],

  // ── Mark ─────────────────────────────────────────────────────────────────

  "41:15:34": [
    { bookId: 19, bookName: "Psalms",   apiName: "psalms",   chapter: 22, verse: 1,  type: "prophecy",   note: "This cry was written as prophecy 1000 years before the crucifixion" },
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 27, verse: 46, type: "parallel",   note: "Matthew records the same cry from the cross" },
  ],

  // ── Luke ─────────────────────────────────────────────────────────────────

  "42:4:18": [
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 61, verse: 1,  type: "prophecy",   note: "Jesus reads this scroll aloud and then declares: today it is fulfilled" },
  ],
  "42:6:20": [
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 5,  verse: 3,  type: "parallel",   note: "Matthew's fuller version of the Beatitudes from the Sermon on the Mount" },
  ],

  // ── John ─────────────────────────────────────────────────────────────────

  "43:1:1": [
    { bookId: 1,  bookName: "Genesis",  apiName: "genesis",  chapter: 1,  verse: 1,  type: "allusion",   note: "In the beginning — the same opening words as Genesis" },
    { bookId: 66, bookName: "Revelation",apiName: "revelation",chapter: 19,verse: 13, type: "theme",     note: "His name is called The Word of God" },
    { bookId: 58, bookName: "Hebrews",  apiName: "hebrews",  chapter: 1,  verse: 3,  type: "theme",      note: "The Son is the brightness of God's glory and the express image of his person" },
  ],
  "43:1:14": [
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 1,  verse: 23, type: "fulfillment", note: "Immanuel, which being interpreted is, God with us" },
    { bookId: 58, bookName: "Hebrews",  apiName: "hebrews",  chapter: 2,  verse: 14, type: "theme",      note: "He partook of flesh and blood — fully human to destroy the one who had the power of death" },
  ],
  "43:1:29": [
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 53, verse: 7,  type: "prophecy",   note: "He is brought as a lamb to the slaughter — written 700 years before" },
    { bookId: 2,  bookName: "Exodus",   apiName: "exodus",   chapter: 12, verse: 3,  type: "type",       note: "Take a lamb without blemish — the Passover type" },
    { bookId: 66, bookName: "Revelation",apiName: "revelation",chapter: 5, verse: 12, type: "theme",     note: "Worthy is the Lamb that was slain to receive all power and glory" },
  ],
  "43:3:14": [
    { bookId: 4,  bookName: "Numbers",  apiName: "numbers",  chapter: 21, verse: 9,  type: "type",       note: "Moses lifted up the bronze serpent — whoever looked at it lived" },
  ],
  "43:3:16": [
    { bookId: 45, bookName: "Romans",   apiName: "romans",   chapter: 5,  verse: 8,  type: "theme",      note: "God commendeth his love — while we were yet sinners, Christ died" },
    { bookId: 62, bookName: "1 John",   apiName: "1 john",   chapter: 4,  verse: 9,  type: "theme",      note: "God sent his only begotten Son that we might live through him" },
    { bookId: 1,  bookName: "Genesis",  apiName: "genesis",  chapter: 22, verse: 2,  type: "type",       note: "Abraham offering his only son — the clearest OT type of this gift" },
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 9,  verse: 6,  type: "prophecy",   note: "Unto us a Son is given — the ancient promise of this giving" },
  ],
  "43:3:36": [
    { bookId: 45, bookName: "Romans",   apiName: "romans",   chapter: 1,  verse: 18, type: "theme",      note: "The wrath of God is revealed from heaven against all ungodliness" },
    { bookId: 49, bookName: "Ephesians",apiName: "ephesians",chapter: 5,  verse: 6,  type: "theme",      note: "The wrath of God cometh upon the children of disobedience" },
  ],
  "43:8:12": [
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 9,  verse: 2,  type: "prophecy",   note: "The people that walked in darkness have seen a great light" },
    { bookId: 19, bookName: "Psalms",   apiName: "psalms",   chapter: 27, verse: 1,  type: "theme",      note: "The LORD is my light and my salvation" },
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 4,  verse: 16, type: "fulfillment", note: "Matthew connects Jesus' Galilean ministry to Isaiah's prophecy of light" },
  ],
  "43:10:11": [
    { bookId: 19, bookName: "Psalms",   apiName: "psalms",   chapter: 23, verse: 1,  type: "prophecy",   note: "The LORD is my shepherd — David's psalm of divine shepherding" },
    { bookId: 26, bookName: "Ezekiel",  apiName: "ezekiel",  chapter: 34, verse: 11, type: "prophecy",   note: "God promised: I myself will search for my sheep and look after them" },
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 40, verse: 11, type: "prophecy",   note: "He shall feed his flock like a shepherd; he shall carry the lambs" },
  ],
  "43:14:6": [
    { bookId: 44, bookName: "Acts",     apiName: "acts",     chapter: 4,  verse: 12, type: "theme",      note: "Neither is there salvation in any other name under heaven" },
    { bookId: 54, bookName: "1 Timothy",apiName: "1 timothy",chapter: 2,  verse: 5,  type: "theme",      note: "There is one God and one mediator between God and men, Christ Jesus" },
  ],
  "43:19:24": [
    { bookId: 19, bookName: "Psalms",   apiName: "psalms",   chapter: 22, verse: 18, type: "prophecy",   note: "They part my garments among them and cast lots — written 1000 years before" },
  ],
  "43:19:36": [
    { bookId: 2,  bookName: "Exodus",   apiName: "exodus",   chapter: 12, verse: 46, type: "prophecy",   note: "Passover ordinance: neither shall ye break a bone thereof" },
    { bookId: 19, bookName: "Psalms",   apiName: "psalms",   chapter: 34, verse: 20, type: "prophecy",   note: "He keepeth all his bones; not one of them is broken" },
  ],
  "43:19:37": [
    { bookId: 38, bookName: "Zechariah",apiName: "zechariah",chapter: 12, verse: 10, type: "prophecy",   note: "They shall look on me whom they have pierced — written 500 years before" },
  ],

  // ── Acts ─────────────────────────────────────────────────────────────────

  "44:2:17": [
    { bookId: 29, bookName: "Joel",     apiName: "joel",     chapter: 2,  verse: 28, type: "fulfillment", note: "Peter quotes Joel: I will pour out my Spirit on all flesh in the last days" },
  ],
  "44:8:32": [
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 53, verse: 7,  type: "prophecy",   note: "The very passage Philip used to preach Jesus to the Ethiopian" },
  ],

  // ── Romans ───────────────────────────────────────────────────────────────

  "45:3:23": [
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 53, verse: 6,  type: "theme",      note: "All we like sheep have gone astray, turned every one to his own way" },
    { bookId: 19, bookName: "Psalms",   apiName: "psalms",   chapter: 14, verse: 3,  type: "allusion",   note: "There is none that doeth good, no not one" },
    { bookId: 21, bookName: "Ecclesiastes",apiName: "ecclesiastes",chapter: 7,verse: 20, type: "theme", note: "There is not a just man upon earth that sinneth not" },
  ],
  "45:4:3": [
    { bookId: 1,  bookName: "Genesis",  apiName: "genesis",  chapter: 15, verse: 6,  type: "prophecy",   note: "Paul quotes this OT passage to prove justification by faith" },
    { bookId: 48, bookName: "Galatians",apiName: "galatians",chapter: 3,  verse: 6,  type: "parallel",   note: "Paul makes the same argument to the Galatians" },
  ],
  "45:5:8": [
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 3,  verse: 16, type: "theme",      note: "For God so loved — love that went first, before we turned to him" },
    { bookId: 62, bookName: "1 John",   apiName: "1 john",   chapter: 4,  verse: 10, type: "theme",      note: "Not that we loved God, but that he loved us first" },
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 53, verse: 5,  type: "prophecy",   note: "He was wounded for our transgressions — 700 years before the cross" },
  ],
  "45:8:1": [
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 5,  verse: 24, type: "theme",      note: "He that heareth my word is passed from death unto life" },
    { bookId: 48, bookName: "Galatians",apiName: "galatians",chapter: 5,  verse: 16, type: "theme",      note: "Walk in the Spirit and ye shall not fulfil the lust of the flesh" },
  ],
  "45:8:28": [
    { bookId: 1,  bookName: "Genesis",  apiName: "genesis",  chapter: 50, verse: 20, type: "theme",      note: "Joseph to his brothers: ye thought evil against me, but God meant it for good" },
    { bookId: 49, bookName: "Ephesians",apiName: "ephesians",chapter: 1,  verse: 11, type: "theme",      note: "Predestinated according to his purpose who worketh all things" },
  ],
  "45:8:38": [
    { bookId: 19, bookName: "Psalms",   apiName: "psalms",   chapter: 139,verse: 7,  type: "theme",      note: "Whither shall I go from thy spirit? Even there thy hand shall hold me" },
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 10, verse: 28, type: "theme",      note: "None shall pluck them out of my Father's hand" },
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 28, verse: 20, type: "theme",      note: "Lo, I am with you alway, even unto the end of the world" },
  ],
  "45:10:13": [
    { bookId: 29, bookName: "Joel",     apiName: "joel",     chapter: 2,  verse: 32, type: "prophecy",   note: "Whosoever shall call on the name of the LORD shall be delivered" },
    { bookId: 44, bookName: "Acts",     apiName: "acts",     chapter: 2,  verse: 21, type: "fulfillment", note: "Peter quotes this same Joel passage at Pentecost" },
  ],

  // ── 1 Corinthians ────────────────────────────────────────────────────────

  "46:15:3": [
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 53, verse: 5,  type: "prophecy",   note: "He was wounded for our transgressions — his death prophesied in full" },
    { bookId: 19, bookName: "Psalms",   apiName: "psalms",   chapter: 16, verse: 10, type: "prophecy",   note: "Thou wilt not suffer thine Holy One to see corruption — resurrection foretold" },
    { bookId: 28, bookName: "Hosea",    apiName: "hosea",    chapter: 6,  verse: 2,  type: "type",       note: "After two days will he revive us; in the third day he will raise us up" },
  ],
  "46:15:54": [
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 25, verse: 8,  type: "prophecy",   note: "He will swallow up death in victory — the ancient promise" },
    { bookId: 28, bookName: "Hosea",    apiName: "hosea",    chapter: 13, verse: 14, type: "prophecy",   note: "O death, where is thy sting? O grave, where is thy victory?" },
  ],

  // ── Hebrews ──────────────────────────────────────────────────────────────

  "58:1:3": [
    { bookId: 51, bookName: "Colossians",apiName: "colossians",chapter: 1, verse: 15, type: "theme",     note: "Who is the image of the invisible God, the firstborn of every creature" },
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 1,  verse: 14, type: "theme",      note: "The glory of the only begotten of the Father, full of grace and truth" },
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 14, verse: 9,  type: "theme",      note: "He that hath seen me hath seen the Father" },
  ],
  "58:11:8": [
    { bookId: 1,  bookName: "Genesis",  apiName: "genesis",  chapter: 12, verse: 1,  type: "allusion",   note: "The call of Abraham: get thee out of thy country, unto a land I will show thee" },
  ],

  // ── 1 Peter ──────────────────────────────────────────────────────────────

  "60:2:22": [
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 53, verse: 9,  type: "prophecy",   note: "Neither was any deceit in his mouth — Peter quotes this directly" },
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 8,  verse: 46, type: "theme",      note: "Jesus challenges: which of you convinceth me of sin?" },
  ],
  "60:2:24": [
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 53, verse: 5,  type: "prophecy",   note: "With his stripes we are healed — Peter quotes this prophecy directly" },
    { bookId: 45, bookName: "Romans",   apiName: "romans",   chapter: 4,  verse: 25, type: "theme",      note: "Delivered for our offences and raised for our justification" },
  ],

  // ── Revelation ───────────────────────────────────────────────────────────

  "66:1:7": [
    { bookId: 38, bookName: "Zechariah",apiName: "zechariah",chapter: 12, verse: 10, type: "prophecy",   note: "They shall look on me whom they have pierced — the 500-year-old prophecy" },
    { bookId: 40, bookName: "Matthew",  apiName: "matthew",  chapter: 24, verse: 30, type: "parallel",   note: "The Son of Man coming in the clouds with power and great glory" },
  ],
  "66:1:8": [
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 44, verse: 6,  type: "allusion",   note: "I am the first and the last; beside me there is no God" },
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 41, verse: 4,  type: "allusion",   note: "I the LORD, the first, and with the last; I am he" },
  ],
  "66:21:3": [
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 25, verse: 8,  type: "prophecy",   note: "He will wipe away tears from all faces — the ancient promise now fulfilled" },
    { bookId: 26, bookName: "Ezekiel",  apiName: "ezekiel",  chapter: 37, verse: 27, type: "prophecy",   note: "My tabernacle also shall be with them — the covenant at last fulfilled" },
    { bookId: 43, bookName: "John",     apiName: "john",     chapter: 14, verse: 3,  type: "theme",      note: "I will come again and receive you unto myself — the promise kept" },
  ],
  "66:21:4": [
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 25, verse: 8,  type: "prophecy",   note: "He will swallow up death in victory and wipe away all tears" },
    { bookId: 45, bookName: "Romans",   apiName: "romans",   chapter: 8,  verse: 18, type: "theme",      note: "The sufferings of this present time are not worth comparing to the coming glory" },
  ],
  "66:22:13": [
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 44, verse: 6,  type: "allusion",   note: "I am the first and the last; beside me there is no God" },
    { bookId: 23, bookName: "Isaiah",   apiName: "isaiah",   chapter: 48, verse: 12, type: "allusion",   note: "I am he; I am the first, I also am the last" },
    { bookId: 66, bookName: "Revelation",apiName: "revelation",chapter: 1, verse: 8,  type: "parallel",  note: "I am Alpha and Omega, the beginning and the ending — the first use" },
  ],
};

export function getCrossRefs(bookId: number, chapter: number, verse: number): CrossRef[] {
  return CROSS_REFS[`${bookId}:${chapter}:${verse}`] ?? [];
}

export function hasCrossRefs(bookId: number, chapter: number, verse: number): boolean {
  return `${bookId}:${chapter}:${verse}` in CROSS_REFS;
}
