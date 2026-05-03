export type BibleVideo = {
  title: string;
  channel: string;
  query: string;
};

// Key: "bookId:chapter"  |  Key: "bookId" (book-level fallback)
const BIBLE_VIDEOS: Record<string, BibleVideo[]> = {

  // ── GENESIS ────────────────────────────────────────────────────────────────
  "1": [
    { title: "The Book of Genesis Overview", channel: "The Bible Project", query: "Bible Project Genesis overview" },
    { title: "Genesis — The Beginning of Everything", channel: "Spoken Gospel", query: "Spoken Gospel Genesis" },
  ],
  "1:1": [
    { title: "Genesis 1 — The Creation Story", channel: "The Bible Project", query: "Bible Project Genesis 1 creation story" },
    { title: "In the Beginning — Animated Bible", channel: "Saddleback Kids", query: "In the beginning creation story bible animated" },
    { title: "Why Does the Bible Start with Creation?", channel: "BibleProject", query: "Bible Project why does Bible start creation" },
  ],
  "1:2": [
    { title: "The Fall of Man — Adam and Eve", channel: "The Bible Project", query: "Bible Project fall of man Adam Eve Genesis 3" },
    { title: "Adam and Eve — Animated Story", channel: "Saddleback Kids", query: "Adam Eve garden Eden animated bible story" },
  ],
  "1:3": [
    { title: "Cain and Abel — The First Murder", channel: "The Bible Project", query: "Bible Project Cain Abel Genesis 4" },
    { title: "Cain and Abel Bible Story", channel: "Bible Stories", query: "Cain Abel bible story animated children" },
  ],
  "1:6": [
    { title: "Noah and the Flood — God's Promise", channel: "The Bible Project", query: "Bible Project Noah flood Genesis 6" },
    { title: "Noah's Ark — Full Bible Story", channel: "Saddleback Kids", query: "Noah ark bible story animated" },
  ],
  "1:12": [
    { title: "Abraham — Called Out of Ur", channel: "The Bible Project", query: "Bible Project Abraham Genesis 12 call" },
    { title: "The Call of Abraham", channel: "Spoken Gospel", query: "Abraham called by God Genesis 12 story" },
  ],
  "1:22": [
    { title: "Abraham and Isaac — The Ultimate Test", channel: "The Bible Project", query: "Bible Project Abraham Isaac Genesis 22 sacrifice" },
    { title: "The Binding of Isaac", channel: "Bible Stories", query: "Abraham sacrifice Isaac Genesis 22 animated" },
  ],
  "1:37": [
    { title: "Joseph and His Brothers", channel: "The Bible Project", query: "Bible Project Joseph Genesis 37 brothers coat" },
    { title: "Joseph Sold Into Slavery", channel: "Saddleback Kids", query: "Joseph coat many colors brothers bible animated" },
  ],
  "1:41": [
    { title: "Joseph in Egypt — From Prison to Palace", channel: "The Bible Project", query: "Bible Project Joseph Egypt Genesis pharaoh dreams" },
    { title: "Joseph Interprets Pharaoh's Dream", channel: "Bible Stories", query: "Joseph pharaoh dream Egypt bible story animated" },
  ],

  // ── EXODUS ────────────────────────────────────────────────────────────────
  "2": [
    { title: "The Book of Exodus Overview", channel: "The Bible Project", query: "Bible Project Exodus overview" },
    { title: "Exodus — Freedom and the Law", channel: "Spoken Gospel", query: "Spoken Gospel Exodus overview" },
  ],
  "2:1": [
    { title: "The Birth of Moses", channel: "The Bible Project", query: "Bible Project Moses birth Exodus 1 2" },
    { title: "Baby Moses in the Basket", channel: "Saddleback Kids", query: "Moses baby basket Nile river bible animated" },
  ],
  "2:3": [
    { title: "Moses and the Burning Bush", channel: "The Bible Project", query: "Bible Project Moses burning bush Exodus 3" },
    { title: "I Am Who I Am — The Burning Bush", channel: "Bible Stories", query: "Moses burning bush I am who I am animated" },
  ],
  "2:14": [
    { title: "Crossing the Red Sea", channel: "The Bible Project", query: "Bible Project crossing Red Sea Exodus 14" },
    { title: "The Red Sea Parting — Moses", channel: "Saddleback Kids", query: "Red Sea parting Moses Exodus animated bible" },
  ],
  "2:20": [
    { title: "The Ten Commandments", channel: "The Bible Project", query: "Bible Project Ten Commandments Exodus 20" },
    { title: "God Gives Moses the Ten Commandments", channel: "Bible Stories", query: "Ten Commandments Moses Sinai animated bible story" },
  ],

  // ── JOB ──────────────────────────────────────────────────────────────────
  "18": [
    { title: "The Book of Job Overview", channel: "The Bible Project", query: "Bible Project Job overview suffering" },
    { title: "Why Does God Allow Suffering? — Job", channel: "Spoken Gospel", query: "Spoken Gospel Job suffering why" },
  ],
  "18:1": [
    { title: "Job — When Everything Falls Apart", channel: "The Bible Project", query: "Bible Project Job suffering faith" },
    { title: "Job's Story — Patience in Suffering", channel: "Bible Stories", query: "Job bible story suffering patience animated" },
  ],
  "18:38": [
    { title: "God Speaks from the Whirlwind", channel: "The Bible Project", query: "Bible Project Job God whirlwind answer" },
    { title: "The Lord Answers Job", channel: "Spoken Gospel", query: "God answers Job whirlwind chapter 38 explained" },
  ],

  // ── PSALMS ───────────────────────────────────────────────────────────────
  "19": [
    { title: "The Book of Psalms Overview", channel: "The Bible Project", query: "Bible Project Psalms overview poetry" },
    { title: "Understanding the Psalms", channel: "Spoken Gospel", query: "Spoken Gospel Psalms overview" },
  ],
  "19:1": [
    { title: "Psalm 1 — The Two Paths", channel: "The Bible Project", query: "Bible Project Psalm 1 two paths blessed man" },
    { title: "Psalm 1 Explained", channel: "Spoken Gospel", query: "Spoken Gospel Psalm 1 blessed man" },
  ],
  "19:22": [
    { title: "Psalm 22 — My God, Why Have You Forsaken Me", channel: "The Bible Project", query: "Bible Project Psalm 22 forsaken crucifixion" },
    { title: "Psalm 22 and the Crucifixion", channel: "Spoken Gospel", query: "Psalm 22 crucifixion Jesus fulfilled" },
  ],
  "19:23": [
    { title: "The Lord Is My Shepherd — Psalm 23", channel: "The Bible Project", query: "Bible Project Psalm 23 Lord shepherd" },
    { title: "Psalm 23 — Comfort and Trust", channel: "Spoken Gospel", query: "Psalm 23 Lord is my shepherd explained" },
    { title: "Psalm 23 Read Aloud with Reflection", channel: "DailyBibleReading", query: "Psalm 23 read aloud reflection still waters" },
  ],
  "19:51": [
    { title: "Psalm 51 — Create in Me a Clean Heart", channel: "The Bible Project", query: "Bible Project Psalm 51 clean heart David confession" },
    { title: "Psalm 51 Explained — David's Confession", channel: "Spoken Gospel", query: "Psalm 51 David confessions clean heart explained" },
  ],
  "19:91": [
    { title: "Psalm 91 — Under His Wings", channel: "The Bible Project", query: "Psalm 91 under wings almighty protection explained" },
    { title: "Psalm 91 — A Psalm of Protection", channel: "Spoken Gospel", query: "Psalm 91 shadow almighty protection explained" },
  ],
  "19:103": [
    { title: "Psalm 103 — Bless the Lord, O My Soul", channel: "The Bible Project", query: "Bible Project Psalm 103 bless Lord soul" },
    { title: "Psalm 103 Explained", channel: "Spoken Gospel", query: "Psalm 103 bless Lord soul forgives iniquities" },
  ],
  "19:139": [
    { title: "Psalm 139 — Search Me, O God", channel: "The Bible Project", query: "Bible Project Psalm 139 search me God knit together" },
    { title: "Psalm 139 — Fearfully and Wonderfully Made", channel: "Spoken Gospel", query: "Psalm 139 fearfully wonderfully made search me God" },
  ],

  // ── ISAIAH ───────────────────────────────────────────────────────────────
  "23": [
    { title: "The Book of Isaiah Overview", channel: "The Bible Project", query: "Bible Project Isaiah overview" },
    { title: "Isaiah — The Servant King", channel: "Spoken Gospel", query: "Spoken Gospel Isaiah overview servant" },
  ],
  "23:6": [
    { title: "Isaiah 7 & 9 — Unto Us a Child Is Born", channel: "The Bible Project", query: "Bible Project Isaiah 9 child born Prince of Peace" },
    { title: "The Prophecy of the Virgin Birth", channel: "Bible Stories", query: "Isaiah 7 9 prophecy virgin birth Immanuel" },
  ],
  "23:53": [
    { title: "Isaiah 53 — The Suffering Servant Prophecy", channel: "The Bible Project", query: "Bible Project Isaiah 53 suffering servant prophecy" },
    { title: "Isaiah 53 — Pierced for Our Transgressions", channel: "Spoken Gospel", query: "Isaiah 53 pierced transgressions explained Jesus fulfilled" },
    { title: "Who Is Isaiah 53 About?", channel: "InspiringPhilosophy", query: "Isaiah 53 who is about Jesus fulfilled prophecy" },
  ],

  // ── MATTHEW ───────────────────────────────────────────────────────────────
  "40": [
    { title: "The Book of Matthew Overview", channel: "The Bible Project", query: "Bible Project Matthew overview Gospel king" },
    { title: "Matthew — The Fulfillment of the Promise", channel: "Spoken Gospel", query: "Spoken Gospel Matthew overview kingdom" },
  ],
  "40:2": [
    { title: "The Birth of Jesus — Matthew 1-2", channel: "The Bible Project", query: "Bible Project Matthew 1 2 birth Jesus" },
    { title: "The Nativity Story", channel: "Saddleback Kids", query: "birth of Jesus nativity story animated bible" },
    { title: "The LUMO Project — Jesus Is Born", channel: "LUMO Project", query: "LUMO Project Matthew birth Jesus" },
  ],
  "40:3": [
    { title: "John the Baptist Prepares the Way", channel: "The Bible Project", query: "Bible Project John Baptist Matthew 3 prepare way" },
    { title: "John the Baptist — Repent for the Kingdom", channel: "Spoken Gospel", query: "John Baptist repent kingdom heaven Matthew 3" },
  ],
  "40:5": [
    { title: "The Sermon on the Mount — Matthew 5", channel: "The Bible Project", query: "Bible Project Sermon on the Mount Matthew 5" },
    { title: "The Beatitudes Explained", channel: "Spoken Gospel", query: "Beatitudes Sermon Mount Matthew 5 blessed explained" },
    { title: "Jesus Teaches on the Mountain", channel: "LUMO Project", query: "LUMO Project Sermon on the Mount Jesus Matthew 5" },
  ],
  "40:6": [
    { title: "The Lord's Prayer — Matthew 6", channel: "The Bible Project", query: "Bible Project Matthew 6 Lord's Prayer" },
    { title: "Do Not Worry — Jesus on Anxiety", channel: "Spoken Gospel", query: "Matthew 6 do not worry anxious birds lilies explained" },
  ],
  "40:13": [
    { title: "The Parable of the Sower Explained", channel: "The Bible Project", query: "Bible Project parable sower Matthew 13 explained" },
    { title: "Parables of Jesus — Kingdom of Heaven", channel: "Spoken Gospel", query: "Jesus parables kingdom heaven sower Matthew 13" },
  ],
  "40:27": [
    { title: "The Crucifixion of Jesus — Matthew 27", channel: "The LUMO Project", query: "LUMO Project crucifixion Jesus Matthew 27" },
    { title: "Why Did Jesus Have to Die?", channel: "The Bible Project", query: "Bible Project why Jesus die atonement explained" },
    { title: "The Passion of the Christ Documentary", channel: "Bible Stories", query: "crucifixion Jesus passion documentary Matthew 27" },
  ],
  "40:28": [
    { title: "The Resurrection of Jesus — Matthew 28", channel: "The LUMO Project", query: "LUMO Project resurrection Jesus Matthew 28" },
    { title: "Is the Resurrection True?", channel: "The Bible Project", query: "Bible Project resurrection Jesus evidence true" },
    { title: "Easter — Jesus Is Alive!", channel: "Spoken Gospel", query: "resurrection Jesus Easter Sunday alive Matthew 28" },
  ],

  // ── MARK ─────────────────────────────────────────────────────────────────
  "41": [
    { title: "The Book of Mark Overview", channel: "The Bible Project", query: "Bible Project Mark overview servant" },
    { title: "Mark — Action-Packed Gospel", channel: "Spoken Gospel", query: "Spoken Gospel Mark overview servant immediately" },
  ],
  "41:1": [
    { title: "Mark 1 — The Beginning of the Gospel", channel: "The Bible Project", query: "Bible Project Mark 1 beginning gospel Jesus" },
    { title: "Jesus Calls His Disciples — Mark 1", channel: "LUMO Project", query: "LUMO Project Mark 1 Jesus disciples call" },
  ],

  // ── LUKE ─────────────────────────────────────────────────────────────────
  "42": [
    { title: "The Book of Luke Overview", channel: "The Bible Project", query: "Bible Project Luke overview Gospel humanity" },
    { title: "Luke — The Gospel for Everyone", channel: "Spoken Gospel", query: "Spoken Gospel Luke overview humanity outcast" },
  ],
  "42:2": [
    { title: "The Birth of Jesus — Luke 2", channel: "The Bible Project", query: "Bible Project Luke 2 birth Jesus shepherds angels" },
    { title: "The Christmas Story — Luke 2", channel: "Saddleback Kids", query: "Christmas story Luke 2 shepherds manger animated" },
    { title: "Joy to the World — The Nativity", channel: "LUMO Project", query: "LUMO Project Luke 2 nativity shepherds angels" },
  ],
  "42:15": [
    { title: "The Parable of the Lost Sheep — Luke 15", channel: "The Bible Project", query: "Bible Project parable lost sheep Luke 15" },
    { title: "The Lost Son — The Prodigal Returns", channel: "Spoken Gospel", query: "parable prodigal son lost sheep Luke 15 explained" },
  ],
  "42:16": [
    { title: "The Prodigal Son — The Greatest Parable", channel: "The Bible Project", query: "Bible Project prodigal son Luke 16 parable explained" },
    { title: "The Prodigal Son Story", channel: "Saddleback Kids", query: "prodigal son story animated children Bible Luke 15" },
    { title: "The Father Who Runs — Prodigal Son", channel: "Spoken Gospel", query: "prodigal son father runs Luke 15 explained grace" },
  ],
  "42:24": [
    { title: "The Road to Emmaus — Luke 24", channel: "The Bible Project", query: "Bible Project road Emmaus Luke 24 resurrection" },
    { title: "Jesus Appears After Resurrection", channel: "Spoken Gospel", query: "road Emmaus Luke 24 Jesus resurrection appearance" },
  ],

  // ── JOHN ─────────────────────────────────────────────────────────────────
  "43": [
    { title: "The Book of John Overview", channel: "The Bible Project", query: "Bible Project John overview I am Word" },
    { title: "John — The Gospel of Light and Life", channel: "Spoken Gospel", query: "Spoken Gospel John overview light life Word" },
  ],
  "43:1": [
    { title: "In the Beginning Was the Word — John 1", channel: "The Bible Project", query: "Bible Project John 1 beginning Word incarnation" },
    { title: "The Word Became Flesh — John 1", channel: "Spoken Gospel", query: "John 1 Word became flesh incarnation explained" },
    { title: "John the Baptist Sees Jesus — John 1", channel: "LUMO Project", query: "LUMO Project John 1 Baptist Lamb God" },
  ],
  "43:3": [
    { title: "Born Again — Nicodemus and Jesus (John 3)", channel: "The Bible Project", query: "Bible Project John 3 Nicodemus born again" },
    { title: "John 3:16 — God So Loved the World", channel: "Spoken Gospel", query: "John 3 16 God so loved world explained meaning" },
    { title: "For God So Loved the World", channel: "Saddleback Kids", query: "John 3 16 God loved world animated bible children" },
  ],
  "43:4": [
    { title: "The Woman at the Well — John 4", channel: "The Bible Project", query: "Bible Project John 4 woman well Samaria living water" },
    { title: "Living Water — Jesus and the Samaritan Woman", channel: "Spoken Gospel", query: "woman well John 4 Samaria living water explained" },
    { title: "Jesus Meets the Woman at the Well", channel: "LUMO Project", query: "LUMO Project John 4 woman well Samaria" },
  ],
  "43:6": [
    { title: "I Am the Bread of Life — John 6", channel: "The Bible Project", query: "Bible Project John 6 I am bread life feeding 5000" },
    { title: "Jesus Feeds the 5,000 and Walks on Water", channel: "LUMO Project", query: "LUMO Project feeding 5000 walk water John 6" },
  ],
  "43:11": [
    { title: "The Raising of Lazarus — John 11", channel: "The Bible Project", query: "Bible Project John 11 Lazarus resurrection I am resurrection life" },
    { title: "Lazarus Come Forth! — John 11", channel: "LUMO Project", query: "LUMO Project Lazarus raised John 11" },
    { title: "I Am the Resurrection — Jesus Raises Lazarus", channel: "Spoken Gospel", query: "Lazarus resurrection John 11 I am resurrection life explained" },
  ],
  "43:14": [
    { title: "I Am the Way, Truth, Life — John 14", channel: "The Bible Project", query: "Bible Project John 14 way truth life Holy Spirit" },
    { title: "Jesus Promises the Holy Spirit — John 14", channel: "Spoken Gospel", query: "John 14 way truth life Holy Spirit comforter explained" },
  ],
  "43:15": [
    { title: "I Am the True Vine — John 15", channel: "The Bible Project", query: "Bible Project John 15 true vine abide branches" },
    { title: "Abide in Me — John 15 Explained", channel: "Spoken Gospel", query: "John 15 true vine abide me branches fruit explained" },
  ],
  "43:17": [
    { title: "Jesus' High Priestly Prayer — John 17", channel: "The Bible Project", query: "Bible Project John 17 high priestly prayer unity" },
    { title: "John 17 — Jesus Prays for His Disciples", channel: "Spoken Gospel", query: "John 17 Jesus prayer disciples unity explained" },
  ],
  "43:20": [
    { title: "The Resurrection of Jesus — John 20", channel: "The Bible Project", query: "Bible Project John 20 resurrection Mary Magdalene Thomas" },
    { title: "Mary at the Empty Tomb — John 20", channel: "LUMO Project", query: "LUMO Project John 20 resurrection Mary tomb Jesus" },
    { title: "Doubting Thomas Meets the Risen Jesus", channel: "Spoken Gospel", query: "Thomas believes risen Jesus John 20 explained" },
  ],

  // ── ACTS ─────────────────────────────────────────────────────────────────
  "44": [
    { title: "The Book of Acts Overview", channel: "The Bible Project", query: "Bible Project Acts overview Holy Spirit church" },
    { title: "Acts — The Spirit-Powered Church", channel: "Spoken Gospel", query: "Spoken Gospel Acts overview Holy Spirit church" },
  ],
  "44:1": [
    { title: "The Ascension of Jesus — Acts 1", channel: "The Bible Project", query: "Bible Project Acts 1 ascension Jesus Holy Spirit promise" },
    { title: "Jesus Ascends to Heaven — Acts 1", channel: "Spoken Gospel", query: "Acts 1 ascension Jesus Holy Spirit power witness" },
  ],
  "44:2": [
    { title: "Pentecost — The Holy Spirit Comes — Acts 2", channel: "The Bible Project", query: "Bible Project Acts 2 Pentecost Holy Spirit fire tongues" },
    { title: "The Day of Pentecost — Fire and Wind", channel: "Spoken Gospel", query: "Acts 2 Pentecost Holy Spirit tongues fire explained" },
    { title: "Peter's Pentecost Sermon", channel: "Bible Stories", query: "Acts 2 Peter sermon Pentecost 3000 saved" },
  ],
  "44:9": [
    { title: "Saul's Conversion on the Road to Damascus", channel: "The Bible Project", query: "Bible Project Acts 9 Saul Paul conversion Damascus" },
    { title: "From Saul to Paul — The Greatest Turnaround", channel: "Spoken Gospel", query: "Saul Paul conversion Acts 9 Damascus road explained" },
    { title: "Paul's Dramatic Conversion", channel: "Saddleback Kids", query: "Paul Saul conversion Damascus animated bible story" },
  ],

  // ── ROMANS ────────────────────────────────────────────────────────────────
  "45": [
    { title: "The Book of Romans Overview", channel: "The Bible Project", query: "Bible Project Romans overview righteousness gospel" },
    { title: "Romans — The Power of the Gospel", channel: "Spoken Gospel", query: "Spoken Gospel Romans overview righteousness faith" },
  ],
  "45:8": [
    { title: "Romans 8 — No Condemnation in Christ", channel: "The Bible Project", query: "Bible Project Romans 8 no condemnation Spirit life" },
    { title: "Nothing Can Separate Us from God's Love", channel: "Spoken Gospel", query: "Romans 8 nothing separate love God explained" },
    { title: "Romans 8:28 — All Things Work Together", channel: "Bible Study", query: "Romans 8 28 all things work together good explained" },
  ],

  // ── 1 CORINTHIANS ────────────────────────────────────────────────────────
  "46": [
    { title: "The Book of 1 Corinthians Overview", channel: "The Bible Project", query: "Bible Project 1 Corinthians overview church love" },
    { title: "1 Corinthians — The Church Under Construction", channel: "Spoken Gospel", query: "Spoken Gospel 1 Corinthians overview church" },
  ],
  "46:13": [
    { title: "1 Corinthians 13 — The Love Chapter", channel: "The Bible Project", query: "Bible Project 1 Corinthians 13 love agape chapter" },
    { title: "What Is Love? — 1 Corinthians 13 Explained", channel: "Spoken Gospel", query: "1 Corinthians 13 love chapter patient kind explained" },
  ],
  "46:15": [
    { title: "The Resurrection Chapter — 1 Corinthians 15", channel: "The Bible Project", query: "Bible Project 1 Corinthians 15 resurrection gospel death" },
    { title: "Death Is Swallowed Up in Victory — 1 Cor 15", channel: "Spoken Gospel", query: "1 Corinthians 15 resurrection body death victory explained" },
  ],

  // ── GALATIANS ────────────────────────────────────────────────────────────
  "48": [
    { title: "The Book of Galatians Overview", channel: "The Bible Project", query: "Bible Project Galatians overview freedom grace faith" },
    { title: "Galatians — Freedom in Christ", channel: "Spoken Gospel", query: "Spoken Gospel Galatians freedom grace faith" },
  ],
  "48:5": [
    { title: "The Fruit of the Spirit — Galatians 5", channel: "The Bible Project", query: "Bible Project Galatians 5 fruit Spirit love joy peace" },
    { title: "Walk by the Spirit — Galatians 5", channel: "Spoken Gospel", query: "Galatians 5 fruit of Spirit love joy peace explained" },
  ],

  // ── EPHESIANS ────────────────────────────────────────────────────────────
  "49": [
    { title: "The Book of Ephesians Overview", channel: "The Bible Project", query: "Bible Project Ephesians overview church body" },
    { title: "Ephesians — Blessings in Christ", channel: "Spoken Gospel", query: "Spoken Gospel Ephesians overview blessing grace church" },
  ],
  "49:2": [
    { title: "Saved by Grace Through Faith — Ephesians 2", channel: "The Bible Project", query: "Bible Project Ephesians 2 saved grace faith not works" },
    { title: "Ephesians 2:8-9 — Grace Not Works Explained", channel: "Spoken Gospel", query: "Ephesians 2 8 9 saved grace faith not works explained" },
  ],
  "49:6": [
    { title: "The Armor of God — Ephesians 6", channel: "The Bible Project", query: "Bible Project Ephesians 6 armor God spiritual warfare" },
    { title: "Put on the Full Armor of God", channel: "Saddleback Kids", query: "Ephesians 6 armor of God belt truth animated children" },
    { title: "Spiritual Warfare — Armor of God Explained", channel: "Spoken Gospel", query: "Ephesians 6 armor God spiritual warfare explained" },
  ],

  // ── PHILIPPIANS ──────────────────────────────────────────────────────────
  "50": [
    { title: "The Book of Philippians Overview", channel: "The Bible Project", query: "Bible Project Philippians overview joy peace" },
    { title: "Philippians — Joy in Every Circumstance", channel: "Spoken Gospel", query: "Spoken Gospel Philippians joy prison peace" },
  ],
  "50:2": [
    { title: "The Mind of Christ — Philippians 2", channel: "The Bible Project", query: "Bible Project Philippians 2 mind Christ humility kenosis" },
    { title: "Christ Humbled Himself — Phil 2 Explained", channel: "Spoken Gospel", query: "Philippians 2 mind Christ humility equal with God explained" },
  ],
  "50:4": [
    { title: "The Peace of God — Philippians 4", channel: "The Bible Project", query: "Bible Project Philippians 4 peace God all things contentment" },
    { title: "I Can Do All Things — Phil 4:13 Explained", channel: "Spoken Gospel", query: "Philippians 4 13 I can do all things Christ strengthens explained" },
  ],

  // ── HEBREWS ──────────────────────────────────────────────────────────────
  "58": [
    { title: "The Book of Hebrews Overview", channel: "The Bible Project", query: "Bible Project Hebrews overview priest faith" },
    { title: "Hebrews — Jesus Is Better", channel: "Spoken Gospel", query: "Spoken Gospel Hebrews Jesus better priest faith" },
  ],
  "58:11": [
    { title: "The Hall of Faith — Hebrews 11", channel: "The Bible Project", query: "Bible Project Hebrews 11 faith hall heroes" },
    { title: "By Faith — Heroes of Hebrews 11", channel: "Spoken Gospel", query: "Hebrews 11 hall of faith by faith Abel Abraham Moses explained" },
  ],
  "58:12": [
    { title: "Run Your Race — Hebrews 12", channel: "The Bible Project", query: "Bible Project Hebrews 12 run race endurance Jesus" },
    { title: "Fixing Our Eyes on Jesus — Heb 12", channel: "Spoken Gospel", query: "Hebrews 12 run race endurance fixing eyes Jesus explained" },
  ],

  // ── REVELATION ───────────────────────────────────────────────────────────
  "66": [
    { title: "The Book of Revelation Overview", channel: "The Bible Project", query: "Bible Project Revelation overview apocalypse" },
    { title: "Revelation — The Final Victory", channel: "Spoken Gospel", query: "Spoken Gospel Revelation overview victory Lamb" },
  ],
  "66:4": [
    { title: "The Throne Room of Heaven — Revelation 4", channel: "The Bible Project", query: "Bible Project Revelation 4 throne room heaven holy holy" },
    { title: "Heaven's Throne — Revelation 4 Explained", channel: "Spoken Gospel", query: "Revelation 4 throne room heaven elders worship explained" },
  ],
  "66:5": [
    { title: "The Lamb Takes the Scroll — Revelation 5", channel: "The Bible Project", query: "Bible Project Revelation 5 Lamb scroll worthy worship" },
    { title: "Worthy Is the Lamb — Rev 5 Explained", channel: "Spoken Gospel", query: "Revelation 5 Lamb scroll worthy blood explained" },
  ],
  "66:21": [
    { title: "The New Heaven and New Earth — Rev 21", channel: "The Bible Project", query: "Bible Project Revelation 21 new heaven earth city God" },
    { title: "God Makes All Things New — Revelation 21", channel: "Spoken Gospel", query: "Revelation 21 new heaven earth God dwelling tears explained" },
  ],
  "66:22": [
    { title: "The River of Life — Revelation 22", channel: "The Bible Project", query: "Bible Project Revelation 22 river life tree nations" },
    { title: "Come, Lord Jesus — Revelation 22 Explained", channel: "Spoken Gospel", query: "Revelation 22 river life tree nations come Lord Jesus explained" },
  ],
};

export function getVideosForChapter(bookId: number, chapter: number): BibleVideo[] {
  return (
    BIBLE_VIDEOS[`${bookId}:${chapter}`] ??
    BIBLE_VIDEOS[`${bookId}`] ??
    []
  );
}
