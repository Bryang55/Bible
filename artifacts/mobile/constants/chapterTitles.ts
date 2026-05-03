// Curated chapter titles for well-known passages.
// Key format: `${bookId}:${chapter}`  (bookId matches BOOKS[].id)

const CHAPTER_TITLES: Record<string, string> = {
  // ── Genesis ─────────────────────────────────────────────────────────────
  "1:1":   "In the Beginning",
  "1:2":   "The Fall",
  "1:3":   "Cain and Abel",
  "1:6":   "Noah and the Flood",
  "1:12":  "The Tower of Babel",
  "1:15":  "The Call of Abram",
  "1:17":  "Abraham and Isaac",
  "1:22":  "Jacob and Esau",
  "1:37":  "Joseph and His Brothers",
  "1:41":  "Joseph in Egypt",

  // ── Exodus ───────────────────────────────────────────────────────────────
  "2:1":   "The Birth of Moses",
  "2:3":   "Moses and the Burning Bush",
  "2:7":   "The Plagues of Egypt",
  "2:12":  "The Passover",
  "2:14":  "The Red Sea Crossing",
  "2:15":  "Song of Moses",
  "2:16":  "Manna in the Wilderness",
  "2:19":  "Water from the Rock",
  "2:20":  "The Ten Commandments",
  "2:24":  "The Covenant Confirmed",
  "2:32":  "The Golden Calf",
  "2:34":  "The Second Tables of Stone",

  // ── Leviticus ────────────────────────────────────────────────────────────
  "3:16":  "The Day of Atonement",

  // ── Numbers ──────────────────────────────────────────────────────────────
  "4:6":   "The Aaronic Blessing",
  "4:14":  "The Bronze Serpent",

  // ── Deuteronomy ──────────────────────────────────────────────────────────
  "5:6":   "The Shema: Hear O Israel",
  "5:28":  "Moses' Final Blessing",
  "5:30":  "Moses Views the Promised Land",
  "5:31":  "The Death of Moses",
  "5:34":  "Moses' Farewell Song",

  // ── Joshua ───────────────────────────────────────────────────────────────
  "6:1":   "Be Strong and Courageous",
  "6:3":   "Rahab and the Spies",
  "6:6":   "The Jordan River Crossing",

  // ── Judges ───────────────────────────────────────────────────────────────
  "7:4":   "Deborah the Judge",
  "7:16":  "Samson and Delilah",

  // ── Ruth ─────────────────────────────────────────────────────────────────
  "8:1":   "Ruth and Naomi",
  "8:2":   "Ruth and Boaz",
  "8:4":   "The Kinsman-Redeemer",

  // ── 1 Samuel ─────────────────────────────────────────────────────────────
  "9:1":   "The Birth of Samuel",
  "9:3":   "The Lord Calls Samuel",
  "9:16":  "David and Goliath",
  "9:17":  "David's Triumph",
  "9:24":  "David Spares Saul",

  // ── 2 Samuel ─────────────────────────────────────────────────────────────
  "10:7":  "The Davidic Covenant",
  "10:11": "David and Bathsheba",
  "10:12": "Nathan's Rebuke of David",

  // ── 1 Kings ──────────────────────────────────────────────────────────────
  "11:3":  "Solomon's Wisdom",
  "11:8":  "Solomon Builds the Temple",
  "11:18": "Elijah and the Prophets of Baal",
  "11:19": "The Still Small Voice",

  // ── 2 Kings ──────────────────────────────────────────────────────────────
  "12:2":  "Elijah Taken Up to Heaven",
  "12:5":  "Naaman Healed of Leprosy",

  // ── Job ──────────────────────────────────────────────────────────────────
  "18:1":  "The Suffering of Job",
  "18:19": "The Lord Speaks from the Whirlwind",
  "18:38": "The Lord's Answer",
  "18:42": "Job Restored",

  // ── Psalms ───────────────────────────────────────────────────────────────
  "19:1":  "The Way of the Righteous",
  "19:2":  "The Lord Is My Shepherd",
  "19:8":  "A Psalm of Confession",
  "19:16": "God Is Our Refuge and Strength",
  "19:19": "The Heavens Declare His Glory",
  "19:22": "My God, My God, Why Hast Thou Forsaken Me",
  "19:23": "The Lord Is My Shepherd",
  "19:24": "Lift Up Your Heads",
  "19:27": "The Lord Is My Light and Salvation",
  "19:32": "The Heart's Longing for God",
  "19:33": "A Psalm of David in Distress",
  "19:34": "Praise for God's Goodness",
  "19:37": "The Law of the Lord Is Perfect",
  "19:40": "As the Deer Pants",
  "19:46": "God Is the King of All the Earth",
  "19:51": "Create in Me a Clean Heart",
  "19:63": "In the Shadow of Thy Wings",
  "19:84": "How Lovely Is Thy Dwelling Place",
  "19:90": "From Everlasting to Everlasting",
  "19:91": "Under the Shadow of the Almighty",
  "19:100": "Make a Joyful Noise",
  "19:103": "Bless the Lord, O My Soul",
  "19:104": "The Lord Clothes Himself with Light",
  "19:107": "Give Thanks to the Lord",
  "19:110": "The Lord Said to My Lord",
  "19:117": "Praise the Lord, All Nations",
  "19:118": "The Stone the Builders Rejected",
  "19:119": "Thy Word Is a Lamp to My Feet",
  "19:121": "My Help Comes from the Lord",
  "19:122": "I Was Glad",
  "19:127": "Unless the Lord Builds the House",
  "19:130": "Out of the Depths",
  "19:133": "How Good and Pleasant",
  "19:136": "His Steadfast Love Endures Forever",
  "19:139": "Search Me, O God",
  "19:145": "Great Is the Lord",
  "19:150": "Praise the Lord!",

  // ── Proverbs ─────────────────────────────────────────────────────────────
  "20:3":  "The Value of Wisdom",
  "20:8":  "Wisdom's Call in the Streets",
  "20:31": "The Virtuous Woman",

  // ── Ecclesiastes ─────────────────────────────────────────────────────────
  "21:3":  "A Time for Everything",
  "21:12": "Remember Your Creator",

  // ── Isaiah ───────────────────────────────────────────────────────────────
  "23:1":  "The Vision of Isaiah",
  "23:6":  "The Birth of the Messiah Foretold",
  "23:7":  "The Prince of Peace",
  "23:9":  "The Peaceable Kingdom",
  "23:11": "The Shoot from the Stump of Jesse",
  "23:25": "A Song of Salvation",
  "23:35": "Comfort, Comfort My People",
  "23:40": "They Shall Mount Up with Wings",
  "23:42": "The Servant of the Lord",
  "23:49": "The Servant's Mission",
  "23:52": "The Suffering Servant",
  "23:53": "He Was Pierced for Our Transgressions",
  "23:55": "Come, Everyone Who Thirsts",
  "23:61": "The Spirit of the Lord Is upon Me",

  // ── Jeremiah ─────────────────────────────────────────────────────────────
  "24:1":  "The Call of Jeremiah",
  "24:29": "The New Covenant",
  "24:31": "The Valley of Dry Bones",

  // ── Ezekiel ──────────────────────────────────────────────────────────────
  "26:1":  "The Glory of the Lord",
  "26:36": "The Valley of Dry Bones",
  "26:37": "The New Covenant of Peace",

  // ── Daniel ───────────────────────────────────────────────────────────────
  "27:1":  "Daniel in Babylon",
  "27:3":  "The Fiery Furnace",
  "27:6":  "The Writing on the Wall",
  "27:7":  "Daniel in the Lion's Den",

  // ── Jonah ────────────────────────────────────────────────────────────────
  "32:2":  "Jonah Swallowed by the Great Fish",
  "32:3":  "Jonah's Prayer",

  // ── Micah ────────────────────────────────────────────────────────────────
  "33:5":  "Bethlehem: Birth of the Ruler",
  "33:6":  "What Does the Lord Require?",

  // ── Habakkuk ─────────────────────────────────────────────────────────────
  "35:3":  "The Just Shall Live by Faith",

  // ── Malachi ──────────────────────────────────────────────────────────────
  "39:3":  "Will a Man Rob God?",
  "39:4":  "The Coming Day of the Lord",

  // ── Matthew ──────────────────────────────────────────────────────────────
  "40:1":  "The Genealogy of Jesus Christ",
  "40:2":  "The Birth of Jesus",
  "40:3":  "John the Baptist",
  "40:4":  "The Temptation of Jesus",
  "40:5":  "The Sermon on the Mount",
  "40:6":  "More of the Sermon on the Mount",
  "40:7":  "Ask, Seek, Knock",
  "40:13": "The Parable of the Sower",
  "40:14": "The Parable of the Weeds",
  "40:16": "The Feeding of the Five Thousand",
  "40:17": "Peter's Confession of Christ",
  "40:18": "The Transfiguration",
  "40:21": "Triumphal Entry into Jerusalem",
  "40:24": "Signs of the End of the Age",
  "40:25": "The Parable of the Ten Virgins",
  "40:26": "The Last Supper",
  "40:27": "The Crucifixion",
  "40:28": "The Resurrection",

  // ── Mark ─────────────────────────────────────────────────────────────────
  "41:1":  "The Beginning of the Gospel",
  "41:4":  "The Calling of Levi",
  "41:9":  "The Feeding of the Five Thousand",
  "41:10": "Peter's Confession",
  "41:14": "Triumphal Entry",
  "41:15": "The Greatest Commandment",
  "41:16": "The Resurrection of Jesus",

  // ── Luke ─────────────────────────────────────────────────────────────────
  "42:1":  "The Announcement to Mary",
  "42:2":  "The Birth of Jesus",
  "42:3":  "The Baptism of Jesus",
  "42:4":  "The Temptation of Jesus",
  "42:10": "The Lord's Prayer",
  "42:12": "A Woman Lost and Found",
  "42:15": "The Parable of the Lost Sheep",
  "42:16": "The Prodigal Son",
  "42:22": "The Last Supper",
  "42:23": "The Crucifixion",
  "42:24": "The Road to Emmaus",

  // ── John ─────────────────────────────────────────────────────────────────
  "43:1":  "The Word Became Flesh",
  "43:2":  "Water Turned to Wine",
  "43:3":  "The New Birth",
  "43:4":  "The Woman at the Well",
  "43:6":  "I Am the Bread of Life",
  "43:8":  "I Am the Light of the World",
  "43:9":  "I Am the Door and the Good Shepherd",
  "43:10": "I Am the Good Shepherd",
  "43:11": "The Raising of Lazarus",
  "43:13": "The Farewell Discourse Begins",
  "43:14": "I Am the Way, the Truth, and the Life",
  "43:15": "I Am the True Vine",
  "43:17": "The High Priestly Prayer",
  "43:18": "The Betrayal and Arrest",
  "43:19": "The Trial and Crucifixion",
  "43:20": "The Resurrection",
  "43:21": "Breakfast by the Sea",

  // ── Acts ─────────────────────────────────────────────────────────────────
  "44:1":  "The Ascension of Jesus",
  "44:2":  "The Day of Pentecost",
  "44:3":  "The Lame Man Healed",
  "44:7":  "Stephen Before the Council",
  "44:8":  "The Martyrdom of Stephen",
  "44:9":  "The Conversion of Saul",
  "44:10": "Peter's Vision",
  "44:16": "Paul's Vision of Macedonia",

  // ── Romans ───────────────────────────────────────────────────────────────
  "45:1":  "The Righteousness of God",
  "45:3":  "Justified by Faith",
  "45:5":  "More Than Conquerors",
  "45:6":  "Life in the Spirit",
  "45:8":  "Nothing Separates Us from God's Love",
  "45:12": "Living Sacrifices",
  "45:13": "Governing Authorities",

  // ── 1 Corinthians ────────────────────────────────────────────────────────
  "46:1":  "The Message of the Cross",
  "46:2":  "Wisdom from the Spirit",
  "46:11": "The Lord's Supper",
  "46:12": "The Body of Christ",
  "46:13": "The Way of Love",
  "46:15": "The Resurrection of the Dead",

  // ── 2 Corinthians ────────────────────────────────────────────────────────
  "47:4":  "Treasure in Jars of Clay",
  "47:5":  "Ambassadors for Christ",

  // ── Galatians ────────────────────────────────────────────────────────────
  "48:3":  "Justified by Faith Alone",
  "48:5":  "The Fruit of the Spirit",

  // ── Ephesians ────────────────────────────────────────────────────────────
  "49:1":  "Every Spiritual Blessing in Christ",
  "49:2":  "Saved by Grace Through Faith",
  "49:6":  "The Full Armor of God",

  // ── Philippians ──────────────────────────────────────────────────────────
  "50:2":  "The Mind of Christ",
  "50:4":  "The Peace of God",

  // ── Colossians ───────────────────────────────────────────────────────────
  "51:1":  "The Supremacy of Christ",
  "51:3":  "Set Your Minds on Things Above",

  // ── 1 Thessalonians ──────────────────────────────────────────────────────
  "52:4":  "The Day of the Lord",
  "52:5":  "Children of Light",

  // ── 2 Timothy ────────────────────────────────────────────────────────────
  "55:3":  "All Scripture Is God-Breathed",

  // ── Hebrews ──────────────────────────────────────────────────────────────
  "58:1":  "God Has Spoken Through His Son",
  "58:11": "The Hall of Faith",
  "58:12": "Run with Endurance",

  // ── James ────────────────────────────────────────────────────────────────
  "59:1":  "Wisdom in Trials",
  "59:2":  "Faith Without Works Is Dead",

  // ── 1 Peter ──────────────────────────────────────────────────────────────
  "60:1":  "Born Again to a Living Hope",
  "60:5":  "Humble Yourselves",

  // ── 1 John ───────────────────────────────────────────────────────────────
  "62:1":  "The Word of Life",
  "62:3":  "God Is Light",
  "62:4":  "God Is Love",

  // ── Revelation ───────────────────────────────────────────────────────────
  "66:1":  "The Vision of John",
  "66:2":  "Letters to the Seven Churches",
  "66:4":  "The Throne Room of Heaven",
  "66:5":  "The Lamb Takes the Scroll",
  "66:12": "The Seventh Seal",
  "66:19": "The Fall of Babylon",
  "66:20": "The Millennium",
  "66:21": "The New Heaven and New Earth",
  "66:22": "The River of Life",
};

export function getChapterTitle(bookId: number, chapter: number): string | undefined {
  return CHAPTER_TITLES[`${bookId}:${chapter}`];
}
