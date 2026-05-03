export interface RichEntry {
  strongs: string;
  language: "Greek" | "Hebrew" | "Aramaic";
  script: string;
  pronunciation: string;
  transliteration: string;
  pos: string;
  root?: string;
  rootMeaning?: string;
  meanings: string[];
  etymology: string;
  usageNote: string;
  related?: string;
  es?: string[];
  pt?: string[];
  fr?: string[];
}

const RICH: Record<string, RichEntry> = {

  // ─── NT GREEK ─────────────────────────────────────────────────────────────

  love: {
    strongs: "G26", language: "Greek", script: "ἀγάπη",
    pronunciation: "ag-AH-pay", transliteration: "Agapē", pos: "Noun (feminine)",
    root: "ἀγαπάω (agapaō)", rootMeaning: "to esteem highly, to wish well to",
    meanings: [
      "The highest, most selfless form of love — unconditional, sacrificial, volitional",
      "God's own love poured out freely toward sinners, requiring no merit or worthiness",
      "The love Christians are commanded to show one another and even their enemies",
      "Distinguished from phileō (warm friendship-love) and erōs (desire-love) — agapē chooses to love regardless of feeling"
    ],
    etymology: "Rare in classical Greek where philos and erōs dominated. The Septuagint (LXX) adopted agapē to translate Hebrew ʾahavah, elevating it to covenant love. The NT writers seized it to describe something no Greek word fully captured: God's love revealed at the cross.",
    usageNote: "Appears ~116 times in NT. 'God is agapē' (1 John 4:8). Paul's 'love chapter' (1 Cor 13) defines it as the supreme gift. Jesus: 'By this all will know you are my disciples — if you have agapē for one another' (John 13:35). The Great Commandment (Matt 22:37–39) commands it toward God and neighbor.",
    related: "G5368 phileō (friendship love), G2309 thelō (desire)",
    es: ["La forma más alta de amor: desinteresado, incondicional y sacrificial", "El amor de Dios derramado libremente hacia los pecadores sin mérito alguno", "El amor que los creyentes deben mostrarse unos a otros y a sus enemigos"],
    pt: ["A forma mais elevada de amor: abnegado, incondicional e sacrificial", "O amor de Deus derramado livremente sobre os pecadores sem mérito algum"],
    fr: ["La forme d'amour la plus élevée : désintéressé, inconditionnel, sacrificiel", "L'amour de Dieu librement donné aux pécheurs sans mérite aucun"],
  },

  baptize: {
    strongs: "G907", language: "Greek", script: "βαπτίζω",
    pronunciation: "bap-TID-zo", transliteration: "Baptizō", pos: "Verb",
    root: "βάπτω (baptō)", rootMeaning: "to dip, to plunge, to immerse in liquid",
    meanings: [
      "To immerse, submerge, or plunge into water — the primary physical meaning",
      "To ritually wash or purify by immersion — used of Jewish ritual bathing",
      "To administer the rite of Christian baptism as an outward sign of inward rebirth",
      "Figuratively: to be overwhelmed or engulfed — 'baptized with suffering' (Mark 10:38)"
    ],
    etymology: "From baptō (to dip), used in ancient Greek for dyeing cloth by immersion and for sinking ships. John the Baptist chose this word for his rite of repentance in the Jordan. The NT elevates it to the defining initiation rite of the Christian community — the outward seal of inward faith and Spirit-baptism.",
    usageNote: "Jesus was baptized by John to 'fulfill all righteousness' (Matt 3:15). 3,000 were baptized at Pentecost (Acts 2:41). Paul links baptism to union with Christ's death and resurrection (Rom 6:3–4). 'One Lord, one faith, one baptism' (Eph 4:5).",
    related: "G908 baptisma (the act/rite of baptism), G909 baptismos (ceremonial washing)",
    es: ["Sumergir, zambullir o hundir completamente en el agua", "Administrar el bautismo cristiano como señal externa del nacimiento espiritual", "Figurativamente: ser abrumado o inundado por algo"],
    pt: ["Imergir, mergulhar completamente em água", "Administrar o batismo cristão como sinal externo do novo nascimento espiritual"],
    fr: ["Immerger, plonger complètement dans l'eau", "Administrer le baptême chrétien comme signe extérieur de la nouvelle naissance"],
  },

  baptized: {
    strongs: "G907", language: "Greek", script: "ἐβαπτίσθη",
    pronunciation: "e-bap-TIS-thay", transliteration: "Ebaptisthē", pos: "Verb (aorist passive)",
    root: "βάπτω (baptō)", rootMeaning: "to dip, to plunge, to immerse in liquid",
    meanings: [
      "Was immersed, was plunged under water — the aorist passive describes a completed act",
      "Was administered the rite of baptism — received the sacramental washing",
      "Was overwhelmed or engulfed — figurative passive: 'he was baptized with suffering'"
    ],
    etymology: "Aorist passive form of baptizō (G907). The passive voice ('was baptized') is theologically significant — the believer receives baptism; it is done to them, signifying that salvation is God's work, not human achievement. The aorist tense marks it as a definite past event.",
    usageNote: "Jesus 'was baptized' by John in the Jordan — at which the Spirit descended and the Father spoke (Matt 3:16). The 3,000 at Pentecost 'were baptized' (Acts 2:41). Paul: 'as many of you as were baptized into Christ have put on Christ' (Gal 3:27).",
    related: "G908 baptisma, G5493 cheimarrhos (rushing water)",
    es: ["Fue sumergido, fue bautizado — acto completado en el pasado", "Recibió el rito del bautismo cristiano"],
    pt: ["Foi batizado, foi imerso — ato completado no passado"],
    fr: ["A été baptisé, a été immergé — acte accompli dans le passé"],
  },

  baptizing: {
    strongs: "G907", language: "Greek", script: "βαπτίζων",
    pronunciation: "bap-TID-zon", transliteration: "Baptizōn", pos: "Verb (present participle)",
    root: "βάπτω (baptō)", rootMeaning: "to dip, to plunge, to immerse in liquid",
    meanings: [
      "One who is baptizing — an ongoing, continuous action (present participle)",
      "Used as a title: 'the Baptizing One' (ὁ βαπτίζων) — a title of John the Baptist",
      "Continually immersing people — the habitual activity of ritual washing ministry"
    ],
    etymology: "Present active participle of baptizō (G907). John is called 'the Baptizer' (ho baptizōn) throughout the Gospels, distinguishing his ministry of repentance-baptism from all who came before. The present participle captures that this was his defining, ongoing activity.",
    usageNote: "'John also was baptizing in Aenon near to Salim, because there was much water there' (John 3:23). John the Baptizing One stood at the watershed of the old and new covenants, preparing the way for the Messiah.",
    es: ["El que bautiza — acción continua y en curso", "Usado como título de Juan el Bautista: 'el que bautiza'"],
    pt: ["Aquele que batiza — ação contínua e em andamento"],
    fr: ["Celui qui baptise — action continue en cours"],
  },

  word: {
    strongs: "G3056", language: "Greek", script: "λόγος",
    pronunciation: "LOG-os", transliteration: "Logos", pos: "Noun (masculine)",
    root: "λέγω (legō)", rootMeaning: "to speak, to say, to gather/select",
    meanings: [
      "A word spoken or written — the basic unit of rational communication",
      "Reason, rational principle — the underlying logic and order of reality (Greek philosophy)",
      "A message, report, or account — what is said about a matter",
      "The divine Logos: the eternal rational Word of God, the second Person of the Trinity",
      "The incarnate Word: 'The Logos became flesh' (John 1:14) — Jesus Christ himself"
    ],
    etymology: "From legō (to speak, to gather). In Greek philosophy (Heraclitus, Stoics), Logos was the rational principle ordering the universe. Philo of Alexandria applied it to God's agent of creation. John's Gospel opens 'In the beginning was the Logos' — deliberately invoking both Jewish wisdom tradition (Prov 8) and Greek philosophy to declare Jesus surpasses both.",
    usageNote: "John 1:1–14 is the foundational Logos passage. 'The Word was with God, and the Word was God.' Used ~330 times in NT. Also 'the word of God' = scripture (Heb 4:12), the gospel message (Luke 8:11), and Jesus himself (Rev 19:13: 'his name is the Word of God').",
    related: "G4487 rhēma (a specific word spoken aloud), G3004 legō (to say)",
    es: ["Una palabra hablada — la unidad básica de comunicación racional", "El Logos divino: el eterno Verbo de Dios, la segunda Persona de la Trinidad", "El Verbo encarnado: 'el Verbo se hizo carne' (Juan 1:14) — Jesucristo mismo"],
    pt: ["Uma palavra falada — a unidade básica de comunicação racional", "O Logos divino: a eterna Palavra de Deus, a segunda Pessoa da Trindade"],
    fr: ["Un mot prononcé — l'unité de base de la communication rationnelle", "Le Logos divin : la Parole éternelle de Dieu, la deuxième Personne de la Trinité"],
  },

  spirit: {
    strongs: "G4151", language: "Greek", script: "πνεῦμα",
    pronunciation: "PNYOO-mah", transliteration: "Pneuma", pos: "Noun (neuter)",
    root: "πνέω (pneō)", rootMeaning: "to blow, to breathe",
    meanings: [
      "Wind, breath, breeze — the original, physical meaning (John 3:8: 'the wind blows where it wills')",
      "The immaterial, non-physical part of a human being — the human spirit or inner self",
      "An angel, demon, or disembodied spirit — a spiritual being",
      "The Holy Spirit: the third Person of the Trinity, the Spirit of God (always with definite article 'to hagion pneuma')",
      "The divine life-giving breath that raised Christ from the dead and indwells believers"
    ],
    etymology: "From pneō (to breathe). Mirrors Hebrew ruach (H7307) — both mean breath/wind/spirit, connecting the OT and NT understanding of God's animating presence. As God breathed life into Adam (Gen 2:7), the NT shows the Spirit breathing new life into believers at Pentecost (Acts 2).",
    usageNote: "Used ~385 times in NT. Key passages: the Spirit descending like a dove (Matt 3:16); 'born of water and the Spirit' (John 3:5–8); 'the Spirit of truth' (John 14:17); 'the fruit of the Spirit' (Gal 5:22–23); 'the Spirit himself intercedes for us' (Rom 8:26).",
    related: "G417 anemos (wind, as natural phenomenon), G5590 psychē (soul/life)",
    es: ["Viento, aliento, brisa — el significado físico original", "El espíritu humano — la parte inmaterial del ser humano", "El Espíritu Santo: la tercera Persona de la Trinidad"],
    pt: ["Vento, sopro, brisa — o significado físico original", "O espírito humano — a parte imaterial do ser humano", "O Espírito Santo: a terceira Pessoa da Trindade"],
    fr: ["Vent, souffle, brise — le sens physique originel", "L'esprit humain — la partie immatérielle de l'être humain", "L'Esprit Saint : la troisième Personne de la Trinité"],
  },

  grace: {
    strongs: "G5485", language: "Greek", script: "χάρις",
    pronunciation: "KHA-ris", transliteration: "Charis", pos: "Noun (feminine)",
    root: "χαίρω (chairō)", rootMeaning: "to rejoice, to be glad",
    meanings: [
      "A gift freely given without expectation of return — unmerited favor",
      "The goodwill and kindness of a superior toward an inferior",
      "God's unearned, undeserved favor toward sinners — the defining NT concept",
      "The enabling power of God working in and through believers",
      "Gratitude — the response that grace evokes ('thanks' in English comes from this root)"
    ],
    etymology: "From chairō (to rejoice). The Greek world used charis for a gift given freely to create or sustain a relationship. The NT raises it to an absolute: God's charis is given not because humans deserve it (Rom 11:6: 'if by grace, then it is no longer by works'). Paul opens every letter with 'grace and peace' — charis preceding the Hebrew shalom.",
    usageNote: "Used ~156 times in NT, 100 of those in Paul's letters. 'By grace you have been saved through faith — and this is not from yourselves, it is the gift of God' (Eph 2:8). 'The Word became flesh… full of grace and truth' (John 1:14). Also Paul's 'thorn in the flesh': 'My grace is sufficient for you' (2 Cor 12:9).",
    related: "G5486 charisma (gift of grace), G2167 euphrosynē (gladness), G5483 charizomai (to give freely)",
    es: ["Un don dado libremente sin mérito — favor inmerecido", "La bondad de Dios hacia los pecadores — el concepto definitorio del NT", "El poder habilitador de Dios obrando en los creyentes"],
    pt: ["Um dom dado livremente sem mérito — favor imerecido", "A bondade de Deus para com os pecadores — o conceito central do NT"],
    fr: ["Un don donné librement sans mérite — faveur non méritée", "La bonté de Dieu envers les pécheurs — le concept central du NT"],
  },

  faith: {
    strongs: "G4102", language: "Greek", script: "πίστις",
    pronunciation: "PIS-tis", transliteration: "Pistis", pos: "Noun (feminine)",
    root: "πείθω (peithō)", rootMeaning: "to persuade, to convince, to trust",
    meanings: [
      "Conviction, belief — the firm persuasion that something is true",
      "Trust and reliance placed in a person — not merely intellectual belief but committed dependence",
      "Faithfulness, reliability, trustworthiness — the quality of one who keeps their word",
      "The body of Christian doctrine — 'the faith' as the content of belief (Jude 3)",
      "The channel through which salvation is received: 'justified by faith' (Rom 5:1)"
    ],
    etymology: "From peithō (to persuade). Classical Greek used pistis for trust in a person's reliability — a legal and commercial term for a binding pledge. Paul reorients it entirely around the person of Jesus Christ. Faith is not a human virtue earned but the empty hand that receives God's gift of righteousness.",
    usageNote: "Used ~243 times in NT. 'The righteous shall live by faith' (Rom 1:17, quoting Hab 2:4). 'Faith is the substance of things hoped for' (Heb 11:1). James: 'faith without works is dead' (Jas 2:26). 'Without faith it is impossible to please God' (Heb 11:6).",
    related: "G4100 pisteuō (to believe), G570 apistia (unbelief), G4103 pistos (faithful)",
    es: ["Convicción y creencia — la firme persuasión de que algo es verdad", "Confianza en una persona — no solo creencia intelectual, sino dependencia comprometida", "La fe como canal para recibir la salvación: 'justificados por la fe'"],
    pt: ["Convicção e crença — a firme persuasão de que algo é verdade", "Confiança em uma pessoa — não apenas crença intelectual, mas dependência comprometida"],
    fr: ["Conviction et croyance — la ferme persuasion que quelque chose est vrai", "Confiance en une personne — pas seulement croyance intellectuelle, mais dépendance engagée"],
  },

  peace: {
    strongs: "G1515", language: "Greek", script: "εἰρήνη",
    pronunciation: "ay-RAY-nay", transliteration: "Eirēnē", pos: "Noun (feminine)",
    root: "εἴρω (eirō)", rootMeaning: "to join or fasten together, to link",
    meanings: [
      "The absence of conflict — tranquility between persons or nations",
      "The inner tranquility of a soul at rest — freedom from anxiety and fear",
      "The Hebrew concept of shalom carried into Greek — total wholeness and well-being",
      "Right relationship with God through Christ: 'peace with God' (Rom 5:1)",
      "The eschatological peace of the messianic age — the peace that Jesus brings and will consummate"
    ],
    etymology: "From eirō (to join). In classical Greek, eirēnē meant the cessation of war. The NT is saturated with the Hebrew shalom — a far richer concept covering wholeness, health, prosperity, and right relationships. Paul's signature 'grace and peace' (charis kai eirēnē) combines Greek and Hebrew culture into one gospel greeting.",
    usageNote: "Paul opens all 13 letters with 'grace and peace.' 'Peace I leave with you; my peace I give to you' (John 14:27). 'The peace of God which passes all understanding' (Phil 4:7). Jesus is called 'Prince of Peace' (Isa 9:6) and 'our peace' (Eph 2:14). Used ~92 times in NT.",
    related: "G1514 eirēneuō (to be at peace), G1516 eirēnikos (peaceful), Hebrew H7965 shalom",
    es: ["La ausencia de conflicto — tranquilidad entre personas", "La paz interior del alma en reposo — libertad de la ansiedad", "El concepto hebreo de shalom: bienestar total y relación correcta con Dios"],
    pt: ["A ausência de conflito — tranquilidade entre pessoas", "A paz interior da alma em descanso", "O conceito hebraico de shalom: bem-estar total e relação correta com Deus"],
    fr: ["L'absence de conflit — tranquillité entre les personnes", "La paix intérieure de l'âme au repos", "Le concept hébreu de shalom : bien-être total et relation juste avec Dieu"],
  },

  truth: {
    strongs: "G225", language: "Greek", script: "ἀλήθεια",
    pronunciation: "ah-LAY-thay-ah", transliteration: "Alētheia", pos: "Noun (feminine)",
    root: "ἀ- (a-) + λήθη (lēthē)", rootMeaning: "not + forgetfulness/concealment — that which is unconcealed",
    meanings: [
      "That which is unconcealed, unhidden, openly revealed — opposite of falsehood",
      "Objective reality as it actually is — the true state of affairs",
      "Divine truth: the nature and character of God as he truly is",
      "Jesus himself as truth embodied: 'I am the way, the truth, and the life' (John 14:6)",
      "The gospel message as the truth that sets people free (John 8:32)"
    ],
    etymology: "A (privative) + lēthē (forgetfulness, concealment — the river of forgetfulness in Greek mythology). Alētheia is literally 'un-hiddenness.' John's Gospel uses it more than any other NT book (25×) to present Jesus as the ultimate un-hiding of God to humanity — the fullest revelation of divine reality.",
    usageNote: "'Sanctify them by the truth; your word is truth' (John 17:17). 'The truth will set you free' (John 8:32). 'I am the way and the truth and the life' (John 14:6). Paul: 'speaking the truth in love' (Eph 4:15). Jesus before Pilate: 'Everyone on the side of truth listens to me' (John 18:37). Used ~109 times in NT.",
    related: "G227 alēthēs (true, truthful), G230 alēthōs (truly, in truth), H571 emet (Hebrew truth/faithfulness)",
    es: ["Lo que está descubierto, sin ocultar — opuesto a la falsedad", "La realidad objetiva tal como realmente es", "Jesús mismo como la verdad encarnada: 'Yo soy el camino, la verdad y la vida'"],
    pt: ["O que está descoberto, sem ocultamento — oposto à falsidade", "A realidade objetiva tal como realmente é", "Jesus como a verdade encarnada: 'Eu sou o caminho, a verdade e a vida'"],
    fr: ["Ce qui est découvert, non caché — opposé au mensonge", "La réalité objective telle qu'elle est vraiment", "Jésus comme la vérité incarnée : 'Je suis le chemin, la vérité et la vie'"],
  },

  life: {
    strongs: "G2222", language: "Greek", script: "ζωή",
    pronunciation: "dzo-AY", transliteration: "Zōē", pos: "Noun (feminine)",
    root: "ζάω (zaō)", rootMeaning: "to live, to be alive",
    meanings: [
      "Physical, biological life — the state of being alive as an organism",
      "The fullness and quality of life — life lived abundantly (John 10:10: 'life to the full')",
      "Eternal life: the divine, imperishable life of God shared with believers",
      "Union with God as its source — zōē is not merely existence but life in relationship with the living God",
      "The life of the age to come that breaks into the present through Christ and the Spirit"
    ],
    etymology: "From zaō (to live). Greek had two words: bios (physical lifespan, biography) and zōē (the vitality and quality of life). John overwhelmingly uses zōē — especially 'eternal zōē' — to describe not longer life but deeper life, participation in the very life of God. This concept echoes Hebrew chayim (life as fullness of blessing).",
    usageNote: "'I am the resurrection and the life (zōē)' (John 11:25). 'I came that they may have life and have it abundantly' (John 10:10). 'This is eternal life: to know you, the only true God' (John 17:3). 'The gift of God is eternal life in Christ Jesus' (Rom 6:23). Used ~135 times in NT.",
    related: "G979 bios (physical lifespan), G5590 psychē (soul/the living self), G2198 zaō (to be alive)",
    es: ["Vida física — el estado de estar vivo", "La plenitud y calidad de la vida — 'vida en abundancia' (Juan 10:10)", "Vida eterna: la vida divina e imperecedera de Dios compartida con los creyentes"],
    pt: ["Vida física — o estado de estar vivo", "A plenitude e qualidade da vida — 'vida em abundância' (João 10:10)", "Vida eterna: a vida divina e imperecível de Deus compartilhada com os crentes"],
    fr: ["Vie physique — l'état d'être en vie", "La plénitude et la qualité de la vie — 'vie en abondance' (Jean 10:10)", "La vie éternelle : la vie divine et impérissable de Dieu partagée avec les croyants"],
  },

  light: {
    strongs: "G5457", language: "Greek", script: "φῶς",
    pronunciation: "FOSE", transliteration: "Phōs", pos: "Noun (neuter)",
    root: "φάω (phaō)", rootMeaning: "to shine, to give light",
    meanings: [
      "Physical light — radiant energy that illuminates the visible world",
      "That which makes things visible and knowable — revelation and understanding",
      "Moral and spiritual purity — the opposite of darkness and evil",
      "God himself: 'God is light and in him is no darkness at all' (1 John 1:5)",
      "Jesus as the Light of the world: 'I am the light of the world' (John 8:12)"
    ],
    etymology: "From phaō (to shine). In both Greek philosophy and Hebrew scripture, light is the primary metaphor for divine presence, knowledge, goodness, and life. John's prologue weaves phōs through six verses to present Jesus as the true light that was from the beginning and has now come into the world.",
    usageNote: "'In the beginning was the Word…in him was life, and that life was the light (phōs) of men' (John 1:4). 'The true light that enlightens every person was coming into the world' (John 1:9). 'You are the light of the world' — Jesus to his disciples (Matt 5:14). Used ~73 times in NT.",
    related: "G5460 phōteinos (bright, full of light), G5461 phōtizō (to illuminate), H216 or (Hebrew light)",
    es: ["Luz física — energía radiante que ilumina el mundo visible", "Lo que hace visibles y cognoscibles las cosas — revelación y entendimiento", "Dios mismo: 'Dios es luz y en Él no hay ninguna tiniebla' (1 Juan 1:5)", "Jesús como la luz del mundo: 'Yo soy la luz del mundo' (Juan 8:12)"],
    pt: ["Luz física — energia radiante que ilumina o mundo visível", "O próprio Deus: 'Deus é luz e nele não há treva alguma' (1 João 1:5)"],
    fr: ["Lumière physique — énergie rayonnante qui illumine le monde visible", "Dieu lui-même : 'Dieu est lumière et en lui il n'y a aucune ténèbre' (1 Jean 1:5)"],
  },

  holy: {
    strongs: "G40", language: "Greek", script: "ἅγιος",
    pronunciation: "HAG-ee-os", transliteration: "Hagios", pos: "Adjective",
    root: "ἅζομαι (hazomai)", rootMeaning: "to stand in awe of, to venerate",
    meanings: [
      "Set apart, consecrated, dedicated to God — separated from all common use",
      "Morally pure and sinless — the character of God who is utterly separate from evil",
      "Belonging to God as his treasured possession — 'holy people' = the saints",
      "The Holy Spirit: to hagion pneuma — the set-apart, divine Spirit of God",
      "That which inspires awe because it belongs to the sphere of the sacred and divine"
    ],
    etymology: "From hazomai (to stand in awe of, to venerate). Mirrors Hebrew qadosh (H6918) which shares the same core idea: separation from the ordinary into the sphere of God. The thrice-repeated 'holy, holy, holy' (trisagion, Isa 6:3; Rev 4:8) — the repetition in Hebrew is the superlative — means 'incomparably, utterly holy.'",
    usageNote: "Used ~233 times in NT. The phrase 'Holy Spirit' (hagion pneuma or pneuma hagion) appears ~90 times. Believers are called 'hagioi' (holy ones, saints) from the moment of faith — positional holiness in Christ. 'Be holy, for I am holy' (1 Pet 1:16, quoting Lev 11:44). 'Without holiness no one will see the Lord' (Heb 12:14).",
    related: "G37 hagiazō (to sanctify, make holy), G38 hagiasmos (sanctification, holiness), H6918 qadosh (Hebrew holy)",
    es: ["Separado, consagrado, dedicado a Dios", "Moralmente puro y sin pecado — el carácter de Dios completamente separado del mal", "El Espíritu Santo: el Espíritu divino apartado de Dios"],
    pt: ["Separado, consagrado, dedicado a Deus", "Moralmente puro e sem pecado — o caráter de Deus completamente separado do mal"],
    fr: ["Séparé, consacré, dédié à Dieu", "Moralement pur et sans péché — le caractère de Dieu complètement séparé du mal"],
  },

  repent: {
    strongs: "G3340", language: "Greek", script: "μετανοέω",
    pronunciation: "meh-tah-no-EH-o", transliteration: "Metanoeō", pos: "Verb",
    root: "μετά (meta) + νοέω (noeō)", rootMeaning: "after/change + to perceive/think",
    meanings: [
      "To change one's mind — the literal root meaning: a fundamental shift in thinking",
      "To turn around completely — a radical reorientation of life, values, and direction",
      "To feel genuine remorse for sin and turn away from it toward God",
      "To embrace a new way of thinking shaped by the kingdom of God"
    ],
    etymology: "Meta (change/after) + noeō (to think, perceive). Unlike the Latin poenitere (to feel regret/pain — source of 'penance'), the Greek metanoeō is primarily intellectual and volitional: a change of mind that results in a change of life. John the Baptist, Jesus, and the apostles all opened with this word. It is the first word of Jesus' public ministry (Matt 4:17: 'Repent, for the kingdom of heaven is near').",
    usageNote: "'Repent and believe the good news' (Mark 1:15). 'I have not come to call the righteous, but sinners to repentance' (Luke 5:32). 'God commands all people everywhere to repent' (Acts 17:30). 'Godly sorrow brings repentance (metanoia) that leads to salvation' (2 Cor 7:10). Used ~34 times in NT.",
    related: "G3341 metanoia (repentance, the noun), G3338 metamellomai (to regret, feel remorse — different from metanoeō)",
    es: ["Cambiar de mente — un giro fundamental en el pensamiento y la vida", "Alejarse del pecado y volverse hacia Dios — una reorientación radical de la vida"],
    pt: ["Mudar de mente — uma virada fundamental no pensamento e na vida", "Afastar-se do pecado e voltar-se para Deus"],
    fr: ["Changer d'avis — un retournement fondamental dans la pensée et la vie", "Se détourner du péché et se tourner vers Dieu"],
  },

  gospel: {
    strongs: "G2098", language: "Greek", script: "εὐαγγέλιον",
    pronunciation: "yoo-ang-GEL-ee-on", transliteration: "Euangelion", pos: "Noun (neuter)",
    root: "εὖ (eu) + ἄγγελος (angelos)", rootMeaning: "good + messenger/message",
    meanings: [
      "Good news, glad tidings — the joyful announcement of a great event",
      "The specific good news about Jesus Christ: his life, death, and resurrection",
      "The royal proclamation that the long-awaited King has arrived and his kingdom has come",
      "The saving message that requires a response of faith and repentance"
    ],
    etymology: "Eu (good, well) + angelos (messenger, angel). In the ancient world, euangelion was the announcement of a military victory or the birth of a new emperor — world-changing news. Paul uses it to declare Jesus' resurrection is the ultimate 'victory announcement' that changes everything. Our word 'angel' comes from the same root.",
    usageNote: "'The beginning of the good news (euangelion) about Jesus the Messiah, the Son of God' (Mark 1:1). 'I am not ashamed of the gospel, for it is the power of God for salvation' (Rom 1:16). Paul: 'I want you to know, brothers, the gospel I preached…Christ died for our sins…was buried…rose on the third day' (1 Cor 15:1–4). Used ~76 times in NT.",
    related: "G2097 euangelizō (to preach good news), G32 angelos (messenger, angel)",
    es: ["Buenas noticias — el anuncio gozoso de un gran acontecimiento", "Las buenas noticias específicas sobre Jesucristo: su vida, muerte y resurrección"],
    pt: ["Boas novas — o anúncio alegre de um grande acontecimento", "As boas novas específicas sobre Jesus Cristo: sua vida, morte e ressurreição"],
    fr: ["Bonne nouvelle — l'annonce joyeuse d'un grand événement", "La bonne nouvelle spécifique sur Jésus-Christ : sa vie, sa mort et sa résurrection"],
  },

  righteousness: {
    strongs: "G1343", language: "Greek", script: "δικαιοσύνη",
    pronunciation: "dee-kye-oh-SOO-nay", transliteration: "Dikaiosynē", pos: "Noun (feminine)",
    root: "δίκη (dikē)", rootMeaning: "custom, right order, justice — what is fitting",
    meanings: [
      "Conformity to the right standard — meeting the requirements of God's moral law",
      "Rightness in God's eyes — being in a right, accepted standing before God",
      "Justness and equity in dealings with other people",
      "Imputed righteousness: the perfect righteousness of Christ credited to the believer",
      "Practical righteousness: living and acting according to God's revealed will"
    ],
    etymology: "From dikē (right, justice). Greek legal language: to be dikaios was to be in the right before a judge. Paul transforms this into the gospel's central gift: dikaiosynē theou — 'the righteousness of God' (Rom 1:17, 3:21–22) — which is both God's own righteous character and his act of freely declaring sinners righteous in Christ.",
    usageNote: "Romans and Galatians revolve around dikaiosynē. 'The righteousness of God is revealed from faith to faith' (Rom 1:17). 'Abraham believed God, and it was credited to him as righteousness' (Rom 4:3). 'God made him who had no sin to be sin for us, so that in him we might become the righteousness of God' (2 Cor 5:21). Used ~92 times in NT.",
    related: "G1344 dikaioō (to justify, to declare righteous), G1342 dikaios (righteous, just), H6664 tsedeq (Hebrew righteousness)",
    es: ["Conformidad con el estándar correcto — cumplir los requisitos de la ley moral de Dios", "La justicia de Cristo imputada al creyente por la fe"],
    pt: ["Conformidade com o padrão correto — cumprir os requisitos da lei moral de Deus", "A justiça de Cristo imputada ao crente pela fé"],
    fr: ["Conformité au juste standard — satisfaire les exigences de la loi morale de Dieu", "La justice de Christ imputée au croyant par la foi"],
  },

  salvation: {
    strongs: "G4991", language: "Greek", script: "σωτηρία",
    pronunciation: "so-tay-REE-ah", transliteration: "Sōtēria", pos: "Noun (feminine)",
    root: "σῴζω (sōzō)", rootMeaning: "to save, rescue, preserve, make whole",
    meanings: [
      "Rescue from physical danger — safety and deliverance from harm",
      "Healing and restoration to wholeness — sōzō is also the word for 'healing'",
      "Deliverance from sin, guilt, and spiritual death",
      "Comprehensive rescue: past (justification), present (sanctification), future (glorification)",
      "The total saving work of God through Jesus Christ — his name means 'YHWH saves' (Matt 1:21)"
    ],
    etymology: "From sōzō (to save, heal, preserve). Hebrew equivalent: yeshua (H3444) — the root of the name 'Jesus.' In the OT, God repeatedly 'saves' (yasha) Israel from enemies. The NT declares Jesus is the ultimate fulfillment of all those salvations — rescuing humanity from the ultimate enemies: sin, death, and separation from God.",
    usageNote: "'Salvation is found in no one else, for there is no other name under heaven given to mankind by which we must be saved' (Acts 4:12). 'By grace you have been saved through faith' (Eph 2:8). 'The gospel…is the power of God for the salvation of everyone who believes' (Rom 1:16). Used ~46 times in NT.",
    related: "G4982 sōzō (to save, to heal), G4990 sōtēr (Savior), H3444 yeshua (Hebrew salvation)",
    es: ["Rescate del peligro — seguridad y liberación del daño", "Liberación del pecado, la culpa y la muerte espiritual", "La obra salvadora total de Dios a través de Jesucristo"],
    pt: ["Resgate do perigo — segurança e libertação do dano", "Libertação do pecado, culpa e morte espiritual"],
    fr: ["Sauvetage du danger — sécurité et délivrance du mal", "Délivrance du péché, de la culpabilité et de la mort spirituelle"],
  },

  church: {
    strongs: "G1577", language: "Greek", script: "ἐκκλησία",
    pronunciation: "ek-klay-SEE-ah", transliteration: "Ekklēsia", pos: "Noun (feminine)",
    root: "ἐκ (ek) + καλέω (kaleō)", rootMeaning: "out of + to call — the called-out ones",
    meanings: [
      "An assembly of citizens called together for civic governance — the pre-Christian Greek meaning",
      "The gathered assembly of God's people — Israel assembled before God (Acts 7:38 uses it of Israel)",
      "The local congregation of Christian believers meeting in a specific place",
      "The universal body of all believers worldwide — 'the church which is his body' (Eph 1:22–23)",
      "The bride of Christ — the people of God called out of the world to belong to him"
    ],
    etymology: "Ek (out of) + kaleō (to call). In Athens, the ekklēsia was the democratic assembly of citizens called out from their homes to govern the city. The early Christians adopted this loaded political term to describe themselves: a new polis, a new assembly — the community of those called out of the world and into God's kingdom. Not a building but a people.",
    usageNote: "Jesus: 'I will build my church (ekklēsia) and the gates of Hades will not prevail against it' (Matt 16:18 — the only two times Jesus uses the word). Paul: the church is Christ's body (1 Cor 12), his bride (Eph 5:25–27), his building (Eph 2:19–22). Used ~115 times in NT.",
    related: "G2564 kaleō (to call), G1537 ek (out of), H6951 qahal (Hebrew assembly/congregation)",
    es: ["Los convocados — los llamados a salir del mundo y a pertenecer a Dios", "La congregación local de creyentes", "El cuerpo universal de todos los creyentes en el mundo — 'la iglesia que es su cuerpo'"],
    pt: ["Os convocados — chamados para sair do mundo e pertencer a Deus", "A congregação local de crentes", "O corpo universal de todos os crentes no mundo"],
    fr: ["Les appelés — ceux qui sont appelés hors du monde pour appartenir à Dieu", "La congrégation locale de croyants", "Le corps universel de tous les croyants dans le monde"],
  },

  glory: {
    strongs: "G1391", language: "Greek", script: "δόξα",
    pronunciation: "DOX-ah", transliteration: "Doxa", pos: "Noun (feminine)",
    root: "δοκέω (dokeō)", rootMeaning: "to seem, to appear, to have a reputation",
    meanings: [
      "Opinion, reputation — how one is regarded by others (classical Greek sense)",
      "Splendor, radiance, brightness — the dazzling visible manifestation of divine presence",
      "Honor, praise, and renown given to God or to persons",
      "The shekinah glory of God — his weighty, overwhelming, visible presence",
      "The eschatological glory: the glorified state of believers and of Christ's resurrection body"
    ],
    etymology: "From dokeō (to seem, to have an opinion about). The word transformed dramatically: classical Greek 'doxa' meant opinion; the Septuagint used it to translate Hebrew kabod (H3519) — weight, heaviness, honor, splendor. This gave doxa a completely new register: not what seems but what IS — the manifest, weighty reality of God's presence. Our word 'doxology' comes from it.",
    usageNote: "'The Word became flesh and dwelt among us, and we beheld his glory (doxa)' (John 1:14). 'We beheld his glory on the mount of transfiguration' (2 Pet 1:17). 'All have sinned and fall short of the glory of God' (Rom 3:23). 'The sufferings of this present time are not worth comparing with the glory that will be revealed' (Rom 8:18). Used ~166 times in NT.",
    related: "G1392 doxazō (to glorify, to honor), H3519 kabod (Hebrew glory/weight/honor)",
    es: ["Esplendor, brillo, resplandor — la manifestación visible de la presencia divina", "El honor y la alabanza dados a Dios", "La gloria shekiná de Dios — su presencia aplastante y visible"],
    pt: ["Esplendor, brilho, resplandor — a manifestação visível da presença divina", "A honra e louvor dados a Deus"],
    fr: ["Splendeur, éclat, rayonnement — la manifestation visible de la présence divine", "L'honneur et la louange donnés à Dieu"],
  },

  kingdom: {
    strongs: "G932", language: "Greek", script: "βασιλεία",
    pronunciation: "bas-il-EYE-ah", transliteration: "Basileia", pos: "Noun (feminine)",
    root: "βασιλεύς (basileus)", rootMeaning: "king, sovereign",
    meanings: [
      "Royal rule, reign, dominion — the exercise of kingly authority (not primarily a territory)",
      "The sphere in which a king's rule is exercised — his realm or domain",
      "The Kingdom of God/Heaven: God's sovereign rule breaking into history through Jesus",
      "Both present reality ('the kingdom is among you,' Luke 17:21) and future hope (Matt 6:10)"
    ],
    etymology: "From basileus (king). Jesus' central proclamation was 'Repent, for the kingdom of heaven has come near' (Matt 4:17). Basileia is primarily about dynamic rule and reign rather than static territory. God has always been King; the kingdom is where his reign is acknowledged and obeyed — breaking into the present through Jesus and consummating at his return.",
    usageNote: "The phrase 'kingdom of God/heaven' appears ~120 times in the Gospels. Jesus' parables almost all begin 'The kingdom of heaven is like…' Sermon on the Mount opens: 'Blessed are the poor in spirit, for theirs is the kingdom of heaven' (Matt 5:3). Paul: 'the kingdom of God is…righteousness and peace and joy in the Holy Spirit' (Rom 14:17).",
    related: "G935 basileus (king), G936 basileuō (to reign), H4438 malkuth (Hebrew kingdom/reign)",
    es: ["El reinado real — el ejercicio de la autoridad del Rey", "El Reino de Dios: el gobierno soberano de Dios que irrumpe en la historia a través de Jesús"],
    pt: ["O reinado real — o exercício da autoridade do Rei", "O Reino de Deus: o governo soberano de Deus irrupindo na história por meio de Jesus"],
    fr: ["Le règne royal — l'exercice de l'autorité royale", "Le Royaume de Dieu : le règne souverain de Dieu s'introduisant dans l'histoire par Jésus"],
  },

  // ─── OT HEBREW ────────────────────────────────────────────────────────────

  shalom: {
    strongs: "H7965", language: "Hebrew", script: "שָׁלוֹם",
    pronunciation: "shah-LOME", transliteration: "Shālôm", pos: "Noun (masculine)",
    root: "שָׁלֵם (shālem)", rootMeaning: "to be complete, whole, to make payment/restitution",
    meanings: [
      "Wholeness and completeness — a state in which nothing essential is missing",
      "Harmony in all relationships — with God, people, and creation",
      "Prosperity, well-being, health, safety — the full flourishing of a person or community",
      "The absence of war and conflict — the political dimension of peace",
      "The messianic peace: the reign of the coming Prince of Shalom (Isa 9:6)"
    ],
    etymology: "From shālem (to be whole, to make restitution). English 'peace' is too thin — shalom covers every dimension of flourishing. The Aaronic blessing (Num 6:24–26) culminates in shalom. 'Jerusalem' (Yerushalayim) contains shalom — 'foundation of peace.' Shalom is both a greeting and the comprehensive vision of what God's redemption restores.",
    usageNote: "'Peace, peace to him who is far and to him who is near' (Isa 57:19). 'Great shalom have they who love your law' (Ps 119:165). 'I know the plans I have for you…plans to give you a future and a hope' — literally 'shalom and not evil' (Jer 29:11). Used ~237 times in OT. The NT eirēnē inherits shalom's full depth.",
    related: "H7999 shālem (to be complete, to repay), H4919 meshillēm (one who pays), Greek G1515 eirēnē",
    es: ["Plenitud y totalidad — un estado en el que nada esencial falta", "Armonía en todas las relaciones — con Dios, las personas y la creación", "Prosperidad, bienestar, salud y seguridad — el florecimiento completo"],
    pt: ["Plenitude e totalidade — um estado em que nada essencial falta", "Harmonia em todos os relacionamentos — com Deus, as pessoas e a criação"],
    fr: ["Plénitude et complétude — un état où rien d'essentiel ne manque", "Harmonie dans toutes les relations — avec Dieu, les hommes et la création"],
  },

  hesed: {
    strongs: "H2617", language: "Hebrew", script: "חֶסֶד",
    pronunciation: "KHEH-sed", transliteration: "Ḥesed", pos: "Noun (masculine)",
    root: "חָסַד (ḥāsad)", rootMeaning: "to show kindness, to be loyal to a covenant partner",
    meanings: [
      "Steadfast love — love that does not give up regardless of circumstances",
      "Loyal covenant love — the faithfulness of a party to their covenant obligations",
      "Lovingkindness — warm, compassionate, tender affection in action",
      "Mercy, goodness, kindness shown to those in need",
      "God's hesed is the great OT theme: his unfailing, persistent, pursuing love for his people"
    ],
    etymology: "One of the OT's most untranslatable words. It combines love, loyalty, duty, and grace — hesed is love that obligates itself, that makes promises and keeps them against all odds. The Septuagint usually translates it eleos (mercy) or charis (grace). Many English translations vary: 'mercy,' 'kindness,' 'love,' 'steadfast love,' 'lovingkindness' — no single English word captures it.",
    usageNote: "'His steadfast love (hesed) endures forever' — the refrain of Psalm 136, repeated 26 times. 'The LORD, the LORD, a God merciful and gracious, abounding in steadfast love (hesed)' (Exod 34:6). 'What does the LORD require of you but to do justice, love hesed, and walk humbly with your God' (Mic 6:8). Ruth exemplifies hesed toward Naomi. Used ~247 times in OT.",
    related: "H2616 ḥāsad (to show hesed), H2623 ḥāsîd (godly one, one who shows hesed), Greek G1656 eleos (mercy)",
    es: ["Amor leal e inquebrantable — amor que no abandona sin importar las circunstancias", "El amor del pacto de Dios: su amor persistente y perseguidor por su pueblo", "Misericordia y bondad mostradas a los necesitados"],
    pt: ["Amor leal e inabalável — amor que não abandona independentemente das circunstâncias", "O amor do pacto de Deus: seu amor persistente e perseguidor por seu povo"],
    fr: ["Amour loyal et inébranlable — amour qui n'abandonne pas quelles que soient les circonstances", "L'amour d'alliance de Dieu : son amour persistant et poursuivant pour son peuple"],
  },

  mercy: {
    strongs: "H2617", language: "Hebrew", script: "חֶסֶד",
    pronunciation: "KHEH-sed", transliteration: "Ḥesed", pos: "Noun (masculine)",
    root: "חָסַד (ḥāsad)", rootMeaning: "to show kindness, to be loyal to a covenant partner",
    meanings: [
      "Steadfast love — love that does not give up regardless of circumstances",
      "Loyal covenant love — the faithfulness of a party to their covenant obligations",
      "Lovingkindness — warm, compassionate, tender affection in action",
      "Mercy, goodness, kindness shown to those in need",
      "God's hesed is the great OT theme: his unfailing, persistent, pursuing love for his people"
    ],
    etymology: "One of the OT's most untranslatable words. It combines love, loyalty, duty, and grace — hesed is love that obligates itself, that makes promises and keeps them against all odds. The Septuagint usually translates it eleos (mercy) or charis (grace). Many English translations vary: 'mercy,' 'kindness,' 'love,' 'steadfast love,' 'lovingkindness' — no single English word captures it.",
    usageNote: "'His steadfast love (hesed) endures forever' — the refrain of Psalm 136, repeated 26 times. 'The LORD, the LORD, a God merciful and gracious, abounding in steadfast love (hesed)' (Exod 34:6). 'What does the LORD require of you but to do justice, love hesed, and walk humbly with your God' (Mic 6:8). Used ~247 times in OT.",
    related: "H2616 ḥāsad (to show hesed), H2623 ḥāsîd (godly one), Greek G1656 eleos (mercy)",
    es: ["Amor leal — amor que no abandona sin importar las circunstancias", "El gran tema del AT: el amor inquebrantable de Dios por su pueblo"],
    pt: ["Amor leal — amor que não abandona independentemente das circunstâncias"],
    fr: ["Amour loyal — amour qui n'abandonne pas quelles que soient les circonstances"],
  },

  ruach: {
    strongs: "H7307", language: "Hebrew", script: "רוּחַ",
    pronunciation: "ROO-akh", transliteration: "Rûaḥ", pos: "Noun (feminine)",
    root: "רוּחַ (rûaḥ)", rootMeaning: "to breathe, to blow",
    meanings: [
      "Wind — the natural phenomenon of moving air (Gen 8:1: 'God sent a wind over the earth')",
      "Breath — the breath of life that God breathed into Adam (Gen 2:7)",
      "The human spirit — the immaterial life-force within a person",
      "The Spirit of God — God's own animating, creative, prophetic presence and power",
      "The Holy Spirit — ruach haqqodesh — who empowered prophets, judges, and kings"
    ],
    etymology: "The same Hebrew word covers breath, wind, and spirit — these are not three separate concepts but one continuum: the invisible, moving, life-giving power that comes from God. The Septuagint translates ruach as pneuma (Greek), which carries the same three-fold meaning. Both languages saw breath, wind, and spirit as expressions of the same divine life-force.",
    usageNote: "'The Spirit (ruach) of God was hovering over the face of the waters' (Gen 1:2). 'The LORD God formed man from the dust…breathed into his nostrils the breath (ruach) of life' (Gen 2:7). 'The Spirit (ruach) of the LORD will rest on him' — the promised Messiah (Isa 11:2). Used ~389 times in OT.",
    related: "H5397 neshamah (breath of life, breathing), Greek G4151 pneuma (Greek spirit/breath/wind)",
    es: ["Viento — el fenómeno natural del aire en movimiento", "Aliento — el soplo de vida que Dios sopló en Adán", "El espíritu humano — la fuerza vital inmaterial dentro de una persona", "El Espíritu de Dios — su presencia animadora, creativa y profética"],
    pt: ["Vento — o fenômeno natural do ar em movimento", "Sopro — o sopro de vida que Deus soprou em Adão", "O Espírito de Deus — sua presença animadora, criativa e profética"],
    fr: ["Vent — le phénomène naturel de l'air en mouvement", "Souffle — le souffle de vie que Dieu a insufflé à Adam", "L'Esprit de Dieu — sa présence animatrice, créatrice et prophétique"],
  },

  covenant: {
    strongs: "H1285", language: "Hebrew", script: "בְּרִית",
    pronunciation: "beh-REET", transliteration: "Bərît", pos: "Noun (feminine/masculine)",
    root: "בָּרָה (bārāh)", rootMeaning: "to cut — covenants were 'cut' with sacrificial animals",
    meanings: [
      "A solemn, binding agreement between two parties — sealed with an oath and often a sacrifice",
      "An unconditional divine promise — God's one-sided commitments to Noah, Abraham, David",
      "A conditional agreement — where both parties have obligations (Sinai covenant)",
      "The New Covenant (Jer 31:31–34): written on the heart, sealed by Christ's blood"
    ],
    etymology: "From bārāh (to cut). Ancient covenants were 'cut' (kārat bərît — 'to cut a covenant') by killing animals and walking between the pieces — symbolizing 'may this happen to me if I break this agreement' (Gen 15). God alone walked through in Gen 15, making the Abrahamic covenant unconditional. The Lord's Supper: 'this cup is the new covenant in my blood' (Luke 22:20).",
    usageNote: "The entire Bible is structured around covenants: Adam (Gen 2–3), Noah (Gen 9), Abraham (Gen 12–17), Moses/Sinai (Exod 19–24), David (2 Sam 7), New Covenant (Jer 31; Luke 22:20; Heb 8–10). 'The LORD remembers his covenant forever' (Ps 105:8). Used ~287 times in OT.",
    related: "H3772 kārat (to cut — used in 'cutting a covenant'), Hebrew H6 abad (perish, fail), Greek G1242 diathēkē (covenant/testament)",
    es: ["Un acuerdo solemne y vinculante sellado con juramento y sacrificio", "Una promesa divina incondicional — los compromisos de Dios con Noé, Abraham y David", "El Nuevo Pacto: escrito en el corazón, sellado por la sangre de Cristo"],
    pt: ["Um acordo solene e vinculante selado com juramento e sacrifício", "Uma promessa divina incondicional — os compromissos de Deus com Noé, Abraão e Davi"],
    fr: ["Un accord solennel et contraignant scellé par serment et sacrifice", "Une promesse divine inconditionnelle — les engagements de Dieu envers Noé, Abraham et David"],
  },

  holy2: {
    strongs: "H6918", language: "Hebrew", script: "קָדוֹשׁ",
    pronunciation: "kah-DOSH", transliteration: "Qādôsh", pos: "Adjective",
    root: "קָדַשׁ (qādash)", rootMeaning: "to be set apart, to be consecrated, to be separate",
    meanings: [
      "Set apart from all that is common or profane — consecrated exclusively to God",
      "Morally and ethically pure — utterly separate from all evil and uncleanness",
      "Possessing an otherness that evokes awe and reverence — the mysterium tremendum",
      "That which belongs to God's own sphere — his very nature and essence",
      "Used of God, his name, his places, his times, his people, and his objects"
    ],
    etymology: "From qādash (to separate, to consecrate). The concept of holiness begins not with morality but with separation — the sacred is that which is set apart from ordinary use. God's holiness is the source of all other holiness: things, places, days, and people become holy only when brought into God's sphere. The trisagion — 'Holy, holy, holy' (Isa 6:3) — uses the Hebrew superlative: incomparably, overwhelmingly, most holy.",
    usageNote: "'Holy, holy, holy is the LORD of Hosts; the whole earth is full of his glory' (Isa 6:3 — Isaiah's vision). 'You shall be holy, for I the LORD your God am holy' (Lev 19:2 — the holiness code). 'There is no one holy like the LORD' (1 Sam 2:2). Used ~117 times in OT. The NT hagios (G40) directly inherits qādôsh's meaning.",
    related: "H6942 qādash (to sanctify, to set apart), H4720 miqdāsh (sanctuary, holy place), Greek G40 hagios",
    es: ["Apartado de todo lo común o profano — consagrado exclusivamente a Dios", "Moralmente puro — completamente separado de todo mal e impureza", "'Santo, santo, santo es el Señor de los ejércitos' (Isaías 6:3)"],
    pt: ["Separado de tudo o que é comum ou profano — consagrado exclusivamente a Deus", "Moralmente puro — completamente separado de todo mal e impureza"],
    fr: ["Séparé de tout ce qui est ordinaire ou profane — consacré exclusivement à Dieu", "Moralement pur — complètement séparé du mal et de l'impureté"],
  },

  glory2: {
    strongs: "H3519", language: "Hebrew", script: "כָּבוֹד",
    pronunciation: "kah-VODE", transliteration: "Kābôd", pos: "Noun (masculine)",
    root: "כָּבֵד (kābēd)", rootMeaning: "to be heavy, to be weighty, to be honored",
    meanings: [
      "Weight, heaviness — the root metaphor: glory is something of immense substance and reality",
      "Honor, esteem, reputation — the weight that a great person carries",
      "Splendor, radiance, visible magnificence — the visible brightness of God's presence",
      "The shekinah: the manifest glory of God — the cloud and fire that filled the tabernacle/temple",
      "The eschatological glory: God's kabod that will fill the whole earth (Num 14:21)"
    ],
    etymology: "From kābēd (to be heavy). Glory in Hebrew is not merely brightness or beauty — it is weight. The glorious thing has substance, gravitas, reality. This is why sin is so serious: 'all have sinned and fall short of the kabod/doxa of God' (Rom 3:23) — they have fallen short of God's weighty reality. The NT doxa (G1391) inherits this depth through the Septuagint.",
    usageNote: "'The glory (kabod) of the LORD settled on Mount Sinai' (Exod 24:16). 'The whole earth is full of his glory' (Isa 6:3). Moses: 'Show me your glory' — God's goodness passes before him (Exod 33:18–23). Ezekiel's chariot vision (Ezek 1:28): 'the appearance of the likeness of the glory of the LORD.' Used ~200 times in OT.",
    related: "H3513 kābēd (to honor, to make heavy), H3520 kəbūdāh (glorious things), Greek G1391 doxa",
    es: ["Peso, sustancia, gravitas — la metáfora raíz: la gloria tiene peso e inmensa realidad", "Esplendor, resplandor, magnificencia visible — el brillo de la presencia de Dios", "La shekiná: la gloria manifiesta de Dios que llenó el tabernáculo y el templo"],
    pt: ["Peso, substância, gravitas — a metáfora raiz: a glória tem peso e realidade imensa", "Esplendor, resplandor, magnificência visível — o brilho da presença de Deus"],
    fr: ["Poids, substance, gravitas — la métaphore racine : la gloire a un poids et une immense réalité", "Splendeur, éclat, magnificence visible — l'éclat de la présence de Dieu"],
  },

  create: {
    strongs: "H1254", language: "Hebrew", script: "בָּרָא",
    pronunciation: "bah-RAH", transliteration: "Bārāʾ", pos: "Verb (Qal)",
    root: "בָּרָא (bārāʾ)", rootMeaning: "to shape, to fashion — but used exclusively of divine creative action",
    meanings: [
      "To create — used exclusively when God is the subject; never used of human making",
      "To create out of nothing (ex nihilo) — Gen 1:1 implies creation without pre-existing material",
      "To do something new and unprecedented — God's bara always implies novelty and wonder",
      "To cut out, to separate — some scholars link it to shaping from existing material (Isa 45:7)"
    ],
    etymology: "A uniquely theological Hebrew verb. In the entire OT, God is ALWAYS the subject of bārāʾ — no human being, no other deity is ever said to 'bara.' This is grammatically significant: the Bible reserves this word for divine creative activity that surpasses all human making. 'Bereshit bara Elohim' — 'In the beginning God created' — is the foundational sentence of all Scripture.",
    usageNote: "'In the beginning God (Elohim) created (bara) the heavens and the earth' (Gen 1:1). 'God created man in his own image, in the image of God he created him' (Gen 1:27 — bara used three times for emphasis). 'Create (bara) in me a clean heart, O God' (Ps 51:10). Isaiah 45:7: God bara darkness and evil — sovereign even over these. Used ~50 times in OT.",
    related: "H6213 ʿāsāh (to make, to do — used of both God and humans), H3335 yāṣar (to form, mold — used of a potter), H1255 bārāʾ (same root — a personal name meaning 'created by God')",
    es: ["Crear — usado exclusivamente cuando Dios es el sujeto; nunca de la acción humana", "Crear de la nada (ex nihilo) — Génesis 1:1 implica creación sin material preexistente", "'En el principio creó Dios los cielos y la tierra' (Génesis 1:1)"],
    pt: ["Criar — usado exclusivamente quando Deus é o sujeito; nunca de ação humana", "Criar do nada (ex nihilo) — Gênesis 1:1 implica criação sem material pré-existente"],
    fr: ["Créer — utilisé exclusivement quand Dieu est le sujet ; jamais d'une action humaine", "Créer à partir de rien (ex nihilo) — Genèse 1:1 implique une création sans matière préexistante"],
  },

  torah: {
    strongs: "H8451", language: "Hebrew", script: "תּוֹרָה",
    pronunciation: "to-RAH", transliteration: "Tôrāh", pos: "Noun (feminine)",
    root: "יָרָה (yārāh)", rootMeaning: "to throw, to shoot, to point the way — to instruct",
    meanings: [
      "Instruction, teaching, direction — the primary meaning before it became 'law'",
      "The specific divine instructions given to Moses at Sinai",
      "The Pentateuch — the five books of Moses as a whole",
      "The entire Hebrew scriptures — 'Torah, Prophets, and Writings'",
      "God's revealed will for human life — not burden but gift, lamp, and delight (Ps 119)"
    ],
    etymology: "From yārāh (to shoot, to point, to direct). Torah is better understood as 'direction' or 'teaching' than 'law.' The Western concept of law as legal code misses Torah's relational character — it is a father's instruction to his beloved son, showing the way of life. Psalm 119 (the longest psalm, 176 verses) is entirely devoted to celebrating Torah as God's precious gift.",
    usageNote: "'Blessed is the man who walks not in the counsel of the wicked…but his delight is in the Torah of the LORD, and on his Torah he meditates day and night' (Ps 1:1–2). 'Your Torah is a lamp to my feet and a light to my path' (Ps 119:105). Jesus: 'I have not come to abolish the Torah but to fulfill it' (Matt 5:17). Used ~220 times in OT.",
    related: "H3384 yārāh (to teach, to point the way), H4687 mitsvah (commandment, specific command), H2706 ḥōq (statute, fixed decree)",
    es: ["Instrucción, enseñanza, dirección — el significado primario antes de 'ley'", "Las instrucciones divinas específicas dadas a Moisés en el Sinaí", "El Pentateuco — los cinco libros de Moisés como un todo"],
    pt: ["Instrução, ensino, direção — o significado primário antes de 'lei'", "As instruções divinas específicas dadas a Moisés no Sinai"],
    fr: ["Instruction, enseignement, direction — le sens premier avant 'loi'", "Les instructions divines spécifiques données à Moïse au Sinaï"],
  },

  truth2: {
    strongs: "H571", language: "Hebrew", script: "אֱמֶת",
    pronunciation: "eh-MET", transliteration: "ʾEmet", pos: "Noun (feminine)",
    root: "אָמַן (ʾāman)", rootMeaning: "to be firm, to be reliable, to be trustworthy",
    meanings: [
      "Firmness, stability, reliability — what can be counted on to hold",
      "Faithfulness and trustworthiness — the quality of one who keeps their commitments",
      "Truth as correspondence to reality — what is actually the case",
      "Divine truth: God's absolute reliability — he never breaks his word",
      "The Hebrew confession: the last word of the Jewish daily prayer is emet — 'God is truth'"
    ],
    etymology: "From ʾāman (to be firm, to be established — root of our word 'amen'). When we say 'Amen' we are saying 'this is emet — firm, reliable, true.' Hebrew emet is not merely intellectual correctness but relational reliability. God's emet means he will do what he has said. 'All his commandments are emet' (Ps 111:7).",
    usageNote: "'The LORD, a God merciful and gracious, abounding in steadfast love (hesed) and faithfulness (emet)' (Exod 34:6 — the great divine self-revelation). 'Your word is truth (emet)' (Ps 119:160). 'The truth (emet) of the LORD endures forever' (Ps 117:2). 'Lead me in your truth (emet) and teach me' (Ps 25:5). Used ~127 times in OT.",
    related: "H529 ʾēmûn (faithfulness), H530 ʾemûnāh (steadfast faithfulness), H539 ʾāman (to believe, to trust — root of 'amen'), Greek G225 alētheia",
    es: ["Firmeza, estabilidad, fiabilidad — lo que se puede contar que se mantendrá", "Fidelidad y confiabilidad — la calidad de quien cumple sus compromisos", "La verdad divina: la absoluta confiabilidad de Dios — nunca rompe su palabra"],
    pt: ["Firmeza, estabilidade, confiabilidade — o que se pode contar que vai se manter", "Fidelidade e confiabilidade — a qualidade de quem cumpre seus compromissos"],
    fr: ["Fermeté, stabilité, fiabilité — ce sur quoi on peut compter", "Fidélité et fiabilité — la qualité de celui qui tient ses engagements"],
  },
};

export function getRichEntry(word: string, testament: "OT" | "NT"): RichEntry | null {
  const clean = word.toLowerCase().replace(/[^a-z]/g, "");
  if (RICH[clean]) return RICH[clean];
  // suffix stripping for common forms
  if (clean.endsWith("s") && RICH[clean.slice(0, -1)]) return RICH[clean.slice(0, -1)];
  if (clean.endsWith("ed") && RICH[clean.slice(0, -2)]) return RICH[clean.slice(0, -2)];
  if (clean.endsWith("ing") && RICH[clean.slice(0, -3)]) return RICH[clean.slice(0, -3)];
  if (clean.endsWith("ly") && RICH[clean.slice(0, -2)]) return RICH[clean.slice(0, -2)];
  return null;
}
