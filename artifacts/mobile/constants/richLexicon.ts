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

// ─── NT GREEK ─────────────────────────────────────────────────────────────────

const NT_RICH: Record<string, RichEntry> = {

  love: {
    strongs: "G26", language: "Greek", script: "ἀγάπη",
    pronunciation: "ag-AH-pay", transliteration: "Agapē", pos: "Noun (feminine)",
    root: "ἀγαπάω (agapaō)", rootMeaning: "to esteem highly, to wish well to",
    meanings: [
      "The highest, most selfless form of love — unconditional, sacrificial, volitional",
      "God's own love poured out freely toward sinners, requiring no merit or worthiness",
      "The love Christians are commanded to show one another and even their enemies",
      "Distinguished from phileō (friendship-love) and erōs (desire-love) — agapē chooses to love regardless of feeling"
    ],
    etymology: "Rare in classical Greek where philos and erōs dominated. The Septuagint adopted agapē to translate Hebrew ʾahavah, elevating it to covenant love. The NT writers seized it to describe something no Greek word fully captured: God's love revealed at the cross.",
    usageNote: "Used ~116 times in NT. 'God is agapē' (1 John 4:8). Paul's 'love chapter' (1 Cor 13) defines it fully. Jesus: 'By this all will know you are my disciples — if you have agapē for one another' (John 13:35).",
    related: "G5368 phileō (friendship love), G25 agapaō (to love), Hebrew H157 ʾāhab",
    es: ["La forma más alta de amor: desinteresado, incondicional y sacrificial", "El amor de Dios derramado libremente hacia los pecadores sin mérito alguno"],
    pt: ["A forma mais elevada de amor: abnegado, incondicional e sacrificial"],
    fr: ["La forme d'amour la plus élevée : désintéressé, inconditionnel, sacrificiel"],
  },

  baptize: {
    strongs: "G907", language: "Greek", script: "βαπτίζω",
    pronunciation: "bap-TID-zo", transliteration: "Baptizō", pos: "Verb",
    root: "βάπτω (baptō)", rootMeaning: "to dip, to plunge, to immerse in liquid",
    meanings: [
      "To immerse, submerge, or plunge into water — the primary physical meaning",
      "To ritually wash or purify by immersion — used of Jewish ritual bathing",
      "To administer the rite of Christian baptism as the outward sign of inward rebirth",
      "Figuratively: to be overwhelmed or engulfed — 'baptized with suffering' (Mark 10:38)"
    ],
    etymology: "From baptō (to dip), used in ancient Greek for dyeing cloth and sinking ships. John chose this word for his rite of repentance in the Jordan. The NT elevates it to the defining initiation rite of the Christian community.",
    usageNote: "Jesus was baptized 'to fulfill all righteousness' (Matt 3:15). 3,000 baptized at Pentecost (Acts 2:41). Paul links baptism to union with Christ's death and resurrection (Rom 6:3–4). 'One Lord, one faith, one baptism' (Eph 4:5).",
    related: "G908 baptisma (the rite of baptism), G909 baptismos (ceremonial washing)",
    es: ["Sumergir completamente en el agua", "Administrar el bautismo cristiano como señal del nacimiento espiritual"],
    pt: ["Imergir completamente em água", "Administrar o batismo cristão como sinal do novo nascimento"],
    fr: ["Immerger complètement dans l'eau", "Administrer le baptême chrétien comme signe de la nouvelle naissance"],
  },

  baptized: {
    strongs: "G907", language: "Greek", script: "ἐβαπτίσθη",
    pronunciation: "e-bap-TIS-thay", transliteration: "Ebaptisthē", pos: "Verb (aorist passive)",
    root: "βάπτω (baptō)", rootMeaning: "to dip, to plunge, to immerse in liquid",
    meanings: [
      "Was immersed, was plunged under water — the aorist passive marks a completed act",
      "Was administered the rite of Christian baptism — received the sacramental washing",
      "Was overwhelmed or engulfed — figurative passive: 'he was baptized with suffering'"
    ],
    etymology: "Aorist passive form of baptizō (G907). The passive voice ('was baptized') is theologically significant — the believer receives baptism; it is done to them, declaring that salvation is God's work, not human achievement.",
    usageNote: "Jesus 'was baptized' by John in the Jordan (Matt 3:16). The 3,000 at Pentecost 'were baptized' (Acts 2:41). Paul: 'as many of you as were baptized into Christ have put on Christ' (Gal 3:27).",
    related: "G908 baptisma, G2596 kata (down into)",
    es: ["Fue sumergido, fue bautizado — acto completado en el pasado", "Recibió el rito del bautismo cristiano"],
    pt: ["Foi batizado, foi imerso — ato completado no passado"],
    fr: ["A été baptisé — acte accompli dans le passé"],
  },

  baptizing: {
    strongs: "G907", language: "Greek", script: "βαπτίζων",
    pronunciation: "bap-TID-zon", transliteration: "Baptizōn", pos: "Verb (present participle)",
    root: "βάπτω (baptō)", rootMeaning: "to dip, to plunge, to immerse in liquid",
    meanings: [
      "One who is baptizing — a continuous, ongoing action (present participle)",
      "The title 'the Baptizing One' (ὁ βαπτίζων) applied to John the Baptist",
      "Continually immersing people — the habitual activity of a ritual washing ministry"
    ],
    etymology: "Present active participle of baptizō (G907). John is called 'the Baptizer' (ho baptizōn) throughout the Gospels, marking this as his defining, ongoing ministry. He stood at the watershed between the old and new covenants.",
    usageNote: "'John also was baptizing in Aenon near to Salim, because there was much water there' (John 3:23).",
    related: "G907 baptizō, G4314 pros (at, toward)",
    es: ["El que bautiza — acción continua en curso", "Título de Juan el Bautista"],
    pt: ["Aquele que batiza — ação contínua em andamento"],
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
    etymology: "From legō (to speak, to gather). In Greek philosophy (Heraclitus, Stoics), Logos was the rational principle ordering the universe. John opens 'In the beginning was the Logos' — deliberately invoking both Jewish wisdom tradition (Prov 8) and Greek philosophy to declare Jesus surpasses both.",
    usageNote: "John 1:1–14 is the foundational Logos passage: 'The Word was with God, and the Word was God.' Used ~330 times in NT. Also 'the word of God' = scripture (Heb 4:12); Jesus himself (Rev 19:13).",
    related: "G4487 rhēma (a specific word spoken aloud), G3004 legō (to say)",
    es: ["Una palabra hablada — la unidad básica de comunicación racional", "El Logos divino: el eterno Verbo de Dios, la segunda Persona de la Trinidad"],
    pt: ["Uma palavra falada — a unidade básica de comunicação racional", "O Logos divino: a eterna Palavra de Deus, a segunda Pessoa da Trindade"],
    fr: ["Un mot prononcé — l'unité de base de la communication rationnelle", "Le Logos divin : la Parole éternelle de Dieu, la deuxième Personne de la Trinité"],
  },

  spirit: {
    strongs: "G4151", language: "Greek", script: "πνεῦμα",
    pronunciation: "PNYOO-mah", transliteration: "Pneuma", pos: "Noun (neuter)",
    root: "πνέω (pneō)", rootMeaning: "to blow, to breathe",
    meanings: [
      "Wind, breath, breeze — the original physical meaning (John 3:8: 'the wind blows where it wills')",
      "The immaterial, non-physical part of a human being — the human spirit or inner self",
      "An angel, demon, or disembodied spirit — a spiritual being without a body",
      "The Holy Spirit: the third Person of the Trinity (always with the article 'to hagion pneuma')",
      "The divine life-giving breath that raised Christ from the dead and indwells believers"
    ],
    etymology: "From pneō (to breathe). Mirrors Hebrew ruach (H7307) — both mean breath/wind/spirit. As God breathed life into Adam (Gen 2:7), the NT shows the Spirit breathing new life into believers at Pentecost (Acts 2).",
    usageNote: "Used ~385 times in NT. Spirit descending as a dove (Matt 3:16); 'born of water and the Spirit' (John 3:5–8); 'the Spirit of truth' (John 14:17); 'the fruit of the Spirit' (Gal 5:22–23); 'the Spirit himself intercedes for us' (Rom 8:26).",
    related: "G417 anemos (wind, natural), G5590 psychē (soul/life), Hebrew H7307 rûaḥ",
    es: ["Viento, aliento — el significado físico original", "El Espíritu Santo: la tercera Persona de la Trinidad"],
    pt: ["Vento, sopro — o significado físico original", "O Espírito Santo: a terceira Pessoa da Trindade"],
    fr: ["Vent, souffle — le sens physique originel", "L'Esprit Saint : la troisième Personne de la Trinité"],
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
      "Gratitude — the response that grace evokes (our word 'thanks' shares this root)"
    ],
    etymology: "From chairō (to rejoice). The Greek world used charis for a gift given freely to create a relationship. The NT raises it to an absolute: 'if by grace, then it is no longer by works' (Rom 11:6). Paul opens every letter with 'grace and peace' — charis preceding the Hebrew shalom.",
    usageNote: "Used ~156 times in NT, 100 in Paul. 'By grace you have been saved through faith — not from yourselves, it is the gift of God' (Eph 2:8). 'The Word became flesh…full of grace and truth' (John 1:14). 'My grace is sufficient for you' (2 Cor 12:9).",
    related: "G5486 charisma (gift of grace), G5483 charizomai (to give freely), Hebrew H2580 chen",
    es: ["Un don dado libremente sin mérito — favor inmerecido", "El poder habilitador de Dios obrando en los creyentes"],
    pt: ["Um dom dado livremente sem mérito — favor imerecido"],
    fr: ["Un don donné librement sans mérite — faveur non méritée"],
  },

  faith: {
    strongs: "G4102", language: "Greek", script: "πίστις",
    pronunciation: "PIS-tis", transliteration: "Pistis", pos: "Noun (feminine)",
    root: "πείθω (peithō)", rootMeaning: "to persuade, to convince, to trust",
    meanings: [
      "Conviction, belief — the firm persuasion that something is true",
      "Trust and reliance placed in a person — not merely intellectual assent but committed dependence",
      "Faithfulness, reliability, trustworthiness — the quality of one who keeps their word",
      "The body of Christian doctrine — 'the faith' as the content of belief (Jude 3)",
      "The channel through which salvation is received: 'justified by faith' (Rom 5:1)"
    ],
    etymology: "From peithō (to persuade). Classical Greek used pistis for trust in a person's reliability — a legal and commercial term for a pledge. Paul reorients it around the person of Jesus Christ. Faith is not a human virtue but the empty hand that receives God's gift of righteousness.",
    usageNote: "Used ~243 times in NT. 'The righteous shall live by faith' (Rom 1:17, from Hab 2:4). 'Faith is the substance of things hoped for' (Heb 11:1). James: 'faith without works is dead' (Jas 2:26). 'Without faith it is impossible to please God' (Heb 11:6).",
    related: "G4100 pisteuō (to believe), G570 apistia (unbelief), G4103 pistos (faithful), Hebrew H530 ʾemûnāh",
    es: ["Convicción y creencia — la firme persuasión de que algo es verdad", "Confianza en una persona — no solo creencia intelectual, sino dependencia comprometida"],
    pt: ["Convicção e crença — a firme persuasão de que algo é verdade"],
    fr: ["Conviction et croyance — la ferme persuasion que quelque chose est vrai"],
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
      "The eschatological peace of the messianic age — what Jesus brings and will consummate"
    ],
    etymology: "From eirō (to join). In classical Greek, eirēnē meant cessation of war. The NT is saturated with the Hebrew shalom — a far richer concept covering wholeness, health, and right relationships. Paul's signature 'grace and peace' combines Greek and Hebrew culture into one gospel greeting.",
    usageNote: "Paul opens all 13 letters with 'grace and peace.' 'Peace I leave with you; my peace I give to you' (John 14:27). 'The peace of God which passes all understanding' (Phil 4:7). Jesus is 'Prince of Peace' (Isa 9:6) and 'our peace' (Eph 2:14). Used ~92 times in NT.",
    related: "G1514 eirēneuō (to be at peace), G1516 eirēnikos (peaceful), Hebrew H7965 shālôm",
    es: ["La ausencia de conflicto — tranquilidad entre personas", "La paz interior del alma — libertad de la ansiedad", "Relación correcta con Dios a través de Cristo"],
    pt: ["A ausência de conflito — tranquilidade entre pessoas", "A paz interior da alma — liberdade da ansiedade"],
    fr: ["L'absence de conflit — tranquillité entre les personnes", "La paix intérieure de l'âme — liberté de l'anxiété"],
  },

  truth: {
    strongs: "G225", language: "Greek", script: "ἀλήθεια",
    pronunciation: "ah-LAY-thay-ah", transliteration: "Alētheia", pos: "Noun (feminine)",
    root: "ἀ- (a-) + λήθη (lēthē)", rootMeaning: "not + forgetfulness — that which is unconcealed",
    meanings: [
      "That which is unconcealed, unhidden, openly revealed — the literal root: 'un-hiddenness'",
      "Objective reality as it actually is — the true state of affairs",
      "Divine truth: the nature and character of God as he truly is",
      "Jesus himself as truth embodied: 'I am the way, the truth, and the life' (John 14:6)",
      "The gospel message as the truth that sets people free (John 8:32)"
    ],
    etymology: "A (privative) + lēthē (forgetfulness — the river of forgetfulness in Greek mythology). Alētheia is literally 'un-hiddenness.' John uses it 25× — more than any other NT book — to present Jesus as the ultimate revelation of God to humanity.",
    usageNote: "'Sanctify them by the truth; your word is truth' (John 17:17). 'The truth will set you free' (John 8:32). 'I am the way and the truth and the life' (John 14:6). 'Speaking the truth in love' (Eph 4:15). Used ~109 times in NT.",
    related: "G227 alēthēs (true, truthful), G230 alēthōs (truly), Hebrew H571 ʾemet",
    es: ["Lo que está descubierto, sin ocultar — opuesto a la falsedad", "Jesús mismo como la verdad encarnada: 'Yo soy el camino, la verdad y la vida'"],
    pt: ["O que está descoberto, sem ocultamento", "Jesus como a verdade encarnada: 'Eu sou o caminho, a verdade e a vida'"],
    fr: ["Ce qui est découvert, non caché", "Jésus comme la vérité incarnée : 'Je suis le chemin, la vérité et la vie'"],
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
    etymology: "From zaō (to live). Greek had two words: bios (physical lifespan, biography) and zōē (the vitality and quality of life). John overwhelmingly uses zōē — especially 'eternal zōē' — to describe not longer life but deeper life: participation in the very life of God.",
    usageNote: "'I am the resurrection and the life (zōē)' (John 11:25). 'I came that they may have life and have it abundantly' (John 10:10). 'This is eternal life: to know you, the only true God' (John 17:3). 'The gift of God is eternal life in Christ Jesus' (Rom 6:23). Used ~135 times in NT.",
    related: "G979 bios (physical lifespan), G5590 psychē (soul/the living self), G2198 zaō (to be alive)",
    es: ["Vida física — el estado de estar vivo", "Vida eterna: la vida divina e imperecedera de Dios compartida con los creyentes"],
    pt: ["Vida física — o estado de estar vivo", "Vida eterna: a vida divina e imperecível de Deus compartilhada com os crentes"],
    fr: ["Vie physique — l'état d'être en vie", "La vie éternelle : la vie divine et impérissable de Dieu partagée avec les croyants"],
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
    etymology: "From phaō (to shine). In both Greek philosophy and Hebrew scripture, light is the primary metaphor for divine presence, knowledge, goodness, and life. John weaves phōs through six verses of the prologue to present Jesus as the true light present from creation.",
    usageNote: "'In him was life, and that life was the light (phōs) of men' (John 1:4). 'The true light that enlightens every person was coming into the world' (John 1:9). 'You are the light of the world' (Matt 5:14). Used ~73 times in NT.",
    related: "G5460 phōteinos (bright), G5461 phōtizō (to illuminate), Hebrew H216 ʾôr",
    es: ["Luz física — energía radiante que ilumina el mundo visible", "Dios mismo: 'Dios es luz y en Él no hay ninguna tiniebla'", "Jesús como la luz del mundo: 'Yo soy la luz del mundo'"],
    pt: ["Luz física — energia radiante que ilumina o mundo visível", "O próprio Deus: 'Deus é luz e nele não há treva alguma'"],
    fr: ["Lumière physique — énergie rayonnante qui illumine le monde visible", "Dieu lui-même : 'Dieu est lumière et en lui il n'y a aucune ténèbre'"],
  },

  holy: {
    strongs: "G40", language: "Greek", script: "ἅγιος",
    pronunciation: "HAG-ee-os", transliteration: "Hagios", pos: "Adjective",
    root: "ἅζομαι (hazomai)", rootMeaning: "to stand in awe of, to venerate",
    meanings: [
      "Set apart, consecrated, dedicated to God — separated from all common use",
      "Morally pure and sinless — the character of God utterly separate from evil",
      "Belonging to God as his treasured possession — 'holy people' = the saints",
      "The Holy Spirit: to hagion pneuma — the set-apart, divine Spirit of God",
      "That which inspires awe because it belongs to the sphere of the sacred and divine"
    ],
    etymology: "From hazomai (to stand in awe of). Mirrors Hebrew qadosh (H6918) — both share the same core idea: separation from the ordinary into God's sphere. The trisagion — 'holy, holy, holy' (Isa 6:3; Rev 4:8) — the Hebrew superlative meaning 'incomparably, utterly holy.'",
    usageNote: "Used ~233 times in NT. 'Holy Spirit' (hagion pneuma) appears ~90 times. Believers are called 'hagioi' (holy ones, saints). 'Be holy, for I am holy' (1 Pet 1:16). 'Without holiness no one will see the Lord' (Heb 12:14).",
    related: "G37 hagiazō (to sanctify), G38 hagiasmos (sanctification), Hebrew H6918 qādôsh",
    es: ["Separado, consagrado, dedicado a Dios", "Moralmente puro — el carácter de Dios completamente separado del mal", "El Espíritu Santo: el Espíritu divino apartado de Dios"],
    pt: ["Separado, consagrado, dedicado a Deus", "Moralmente puro — o caráter de Deus completamente separado do mal"],
    fr: ["Séparé, consacré, dédié à Dieu", "Moralement pur — le caractère de Dieu complètement séparé du mal"],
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
    etymology: "From dokeō (to seem, to have an opinion). The word transformed: classical Greek 'doxa' meant opinion; the Septuagint used it to translate Hebrew kabod (H3519) — weight, heaviness, splendor. This gave doxa a new register: the manifest, weighty reality of God's presence. 'Doxology' comes from this word.",
    usageNote: "'The Word became flesh and we beheld his glory (doxa)' (John 1:14). 'All have sinned and fall short of the glory of God' (Rom 3:23). 'The sufferings of this present time are not worth comparing with the glory that will be revealed' (Rom 8:18). Used ~166 times in NT.",
    related: "G1392 doxazō (to glorify, to honor), Hebrew H3519 kābôd",
    es: ["Esplendor, brillo — la manifestación visible de la presencia divina", "El honor y la alabanza dados a Dios"],
    pt: ["Esplendor, brilho — a manifestação visível da presença divina"],
    fr: ["Splendeur, éclat — la manifestation visible de la présence divine"],
  },

  repent: {
    strongs: "G3340", language: "Greek", script: "μετανοέω",
    pronunciation: "meh-tah-no-EH-o", transliteration: "Metanoeō", pos: "Verb",
    root: "μετά (meta) + νοέω (noeō)", rootMeaning: "change/after + to perceive/think",
    meanings: [
      "To change one's mind — the literal root meaning: a fundamental shift in thinking",
      "To turn around completely — a radical reorientation of life, values, and direction",
      "To feel genuine remorse for sin and turn away from it toward God",
      "To embrace a new way of thinking shaped by the kingdom of God"
    ],
    etymology: "Meta (change/after) + noeō (to think, perceive). Unlike the Latin poenitere (to feel regret — source of 'penance'), the Greek metanoeō is primarily volitional: a change of mind that results in a change of life. It is the first word of Jesus' public ministry (Matt 4:17).",
    usageNote: "'Repent and believe the good news' (Mark 1:15). 'God commands all people everywhere to repent' (Acts 17:30). 'Godly sorrow brings repentance (metanoia) that leads to salvation' (2 Cor 7:10). Used ~34 times in NT.",
    related: "G3341 metanoia (repentance, noun), G3338 metamellomai (to regret — different word)",
    es: ["Cambiar de mente — un giro fundamental en el pensamiento y la vida", "Alejarse del pecado y volverse hacia Dios"],
    pt: ["Mudar de mente — uma virada fundamental no pensamento e na vida"],
    fr: ["Changer d'avis — un retournement fondamental dans la pensée et la vie"],
  },

  gospel: {
    strongs: "G2098", language: "Greek", script: "εὐαγγέλιον",
    pronunciation: "yoo-ang-GEL-ee-on", transliteration: "Euangelion", pos: "Noun (neuter)",
    root: "εὖ (eu) + ἄγγελος (angelos)", rootMeaning: "good + messenger/message",
    meanings: [
      "Good news, glad tidings — the joyful announcement of a world-changing event",
      "The specific good news about Jesus Christ: his life, death, and resurrection",
      "The royal proclamation that the long-awaited King has arrived and his kingdom has come",
      "The saving message that requires a response of faith and repentance"
    ],
    etymology: "Eu (good, well) + angelos (messenger, angel). In the ancient world, euangelion announced a military victory or the birth of a new emperor. Paul declares Jesus' resurrection is the ultimate 'victory announcement.' Our word 'angel' comes from the same root.",
    usageNote: "'The beginning of the good news (euangelion) about Jesus the Messiah' (Mark 1:1). 'I am not ashamed of the gospel, for it is the power of God for salvation' (Rom 1:16). The core gospel: 'Christ died for our sins…was buried…rose on the third day' (1 Cor 15:3–4). Used ~76 times in NT.",
    related: "G2097 euangelizō (to preach good news), G32 angelos (messenger, angel)",
    es: ["Buenas noticias — el anuncio gozoso de un acontecimiento que cambia el mundo", "Las buenas noticias específicas sobre Jesucristo: su vida, muerte y resurrección"],
    pt: ["Boas novas — o anúncio alegre de um acontecimento que muda o mundo"],
    fr: ["Bonne nouvelle — l'annonce joyeuse d'un événement qui change le monde"],
  },

  righteousness: {
    strongs: "G1343", language: "Greek", script: "δικαιοσύνη",
    pronunciation: "dee-kye-oh-SOO-nay", transliteration: "Dikaiosynē", pos: "Noun (feminine)",
    root: "δίκη (dikē)", rootMeaning: "custom, right order, justice — what is fitting",
    meanings: [
      "Conformity to the right standard — meeting the requirements of God's moral law",
      "Rightness in God's eyes — being in an accepted standing before God",
      "Justness and equity in dealings with other people",
      "Imputed righteousness: the perfect righteousness of Christ credited to the believer",
      "Practical righteousness: living and acting according to God's revealed will"
    ],
    etymology: "From dikē (right, justice). Greek legal language: to be dikaios was to be in the right before a judge. Paul transforms this into the gospel's central gift: dikaiosynē theou — 'the righteousness of God' (Rom 1:17, 3:21–22) — which is both God's own righteous character and his act of freely declaring sinners righteous in Christ.",
    usageNote: "'The righteousness of God is revealed from faith to faith' (Rom 1:17). 'Abraham believed God, and it was credited to him as righteousness' (Rom 4:3). 'God made him who had no sin to be sin for us, so that we might become the righteousness of God' (2 Cor 5:21). Used ~92 times in NT.",
    related: "G1344 dikaioō (to justify), G1342 dikaios (righteous, just), Hebrew H6664 tsedeq",
    es: ["Conformidad con el estándar correcto", "La justicia de Cristo imputada al creyente por la fe"],
    pt: ["Conformidade com o padrão correto", "A justiça de Cristo imputada ao crente pela fé"],
    fr: ["Conformité au juste standard", "La justice de Christ imputée au croyant par la foi"],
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
      "The total saving work of God through Jesus — his name means 'YHWH saves' (Matt 1:21)"
    ],
    etymology: "From sōzō (to save, heal, preserve). Hebrew equivalent: yeshua (H3444) — the root of the name 'Jesus.' In the OT, God repeatedly 'saves' (yasha) Israel from enemies. The NT declares Jesus is the ultimate fulfillment of all those salvations.",
    usageNote: "'Salvation is found in no one else' (Acts 4:12). 'By grace you have been saved through faith' (Eph 2:8). 'The gospel…is the power of God for the salvation of everyone who believes' (Rom 1:16). Used ~46 times in NT.",
    related: "G4982 sōzō (to save, to heal), G4990 sōtēr (Savior), Hebrew H3444 yəšûʿāh",
    es: ["Rescate del peligro — seguridad y liberación del daño", "La obra salvadora total de Dios a través de Jesucristo"],
    pt: ["Resgate do perigo — segurança e libertação do dano"],
    fr: ["Sauvetage du danger — sécurité et délivrance du mal"],
  },

  church: {
    strongs: "G1577", language: "Greek", script: "ἐκκλησία",
    pronunciation: "ek-klay-SEE-ah", transliteration: "Ekklēsia", pos: "Noun (feminine)",
    root: "ἐκ (ek) + καλέω (kaleō)", rootMeaning: "out of + to call — the called-out ones",
    meanings: [
      "An assembly of citizens called together for civic governance — the pre-Christian Greek meaning",
      "The gathered assembly of God's people — Israel assembled before God (Acts 7:38)",
      "The local congregation of Christian believers meeting in a specific place",
      "The universal body of all believers worldwide — 'the church which is his body' (Eph 1:22–23)",
      "The bride of Christ — a people called out of the world to belong to him"
    ],
    etymology: "Ek (out of) + kaleō (to call). In Athens, the ekklēsia was the democratic assembly of citizens called out from their homes to govern. The early Christians adopted this loaded political term: a new assembly — the community of those called out of the world and into God's kingdom. Not a building but a people.",
    usageNote: "Jesus: 'I will build my church (ekklēsia)' (Matt 16:18 — only 2× Jesus uses the word). Paul: the church is Christ's body (1 Cor 12), his bride (Eph 5:25–27), his building (Eph 2:19–22). Used ~115 times in NT.",
    related: "G2564 kaleō (to call), G1537 ek (out of), Hebrew H6951 qāhāl (assembly/congregation)",
    es: ["Los convocados — llamados a salir del mundo y pertenecer a Dios", "El cuerpo universal de todos los creyentes en el mundo"],
    pt: ["Os convocados — chamados para sair do mundo e pertencer a Deus"],
    fr: ["Les appelés — ceux qui sont appelés hors du monde pour appartenir à Dieu"],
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
    etymology: "From basileus (king). Basileia is primarily about dynamic rule and reign rather than static territory. Jesus' central proclamation was 'Repent, for the kingdom of heaven has come near' (Matt 4:17). The kingdom is where God's reign is acknowledged — breaking in through Jesus and consummating at his return.",
    usageNote: "'Kingdom of God/heaven' appears ~120 times in the Gospels. Jesus' parables almost all begin 'The kingdom of heaven is like…' 'Blessed are the poor in spirit, for theirs is the kingdom of heaven' (Matt 5:3). Paul: 'the kingdom of God is righteousness and peace and joy in the Holy Spirit' (Rom 14:17).",
    related: "G935 basileus (king), G936 basileuō (to reign), Hebrew H4438 malkût",
    es: ["El reinado real — el ejercicio de la autoridad del Rey", "El Reino de Dios: el gobierno soberano de Dios que irrumpe en la historia a través de Jesús"],
    pt: ["O reinado real — o exercício da autoridade do Rei", "O Reino de Deus: o governo soberano de Deus irrupindo na história por meio de Jesus"],
    fr: ["Le règne royal — l'exercice de l'autorité royale", "Le Royaume de Dieu : le règne souverain de Dieu s'introduisant dans l'histoire par Jésus"],
  },

  covenant: {
    strongs: "G1242", language: "Greek", script: "διαθήκη",
    pronunciation: "dee-ah-THAY-kay", transliteration: "Diathēkē", pos: "Noun (feminine)",
    root: "διατίθημι (diatithēmi)", rootMeaning: "to arrange, to dispose, to make a will",
    meanings: [
      "A will or testament — a one-sided legal disposition by a person for their heirs",
      "A covenant or agreement between parties — often used of God's covenant with his people",
      "The 'new covenant' (Luke 22:20; Heb 8) — the Jeremiah 31 promise fulfilled by Christ's blood",
      "The 'old' and 'new' testaments — the two divisions of scripture derive their names from this word"
    ],
    etymology: "From diatithēmi (to arrange, to make a will). Unlike Hebrew berit (which emphasizes a mutual binding oath), Greek diathēkē suggests a unilateral arrangement by a superior — capturing the grace dimension: God's covenant is his sovereign, unconditional promise. 'Testament' in 'New Testament' is this word.",
    usageNote: "'This cup is the new covenant (diathēkē) in my blood' (Luke 22:20; 1 Cor 11:25). Hebrews 8–10 contrasts the old and new covenants at length. 'Jesus is the mediator of a new covenant' (Heb 9:15). 'A will (diathēkē) takes effect only when the testator has died' (Heb 9:17). Used ~33 times in NT.",
    related: "G1303 diatithēmi (to make a will/covenant), Hebrew H1285 bərît",
    es: ["Un testamento o acuerdo — la disposición soberana de Dios para su pueblo", "El nuevo pacto — la promesa de Jeremías 31 cumplida por la sangre de Cristo"],
    pt: ["Um testamento ou acordo — a disposição soberana de Deus para seu povo"],
    fr: ["Un testament ou accord — la disposition souveraine de Dieu pour son peuple"],
  },

  create: {
    strongs: "G2936", language: "Greek", script: "κτίζω",
    pronunciation: "KTID-zo", transliteration: "Ktizō", pos: "Verb",
    root: "κτίσις (ktisis)", rootMeaning: "creation, founding, founding act",
    meanings: [
      "To create, to found, to bring into existence — used of God's original creation",
      "To make something new that did not previously exist",
      "To create a new state or condition — 'a new creation in Christ' (2 Cor 5:17)"
    ],
    etymology: "From ktizō (to found, to create). Used in NT exclusively of divine creation, though less absolute than Hebrew bara (which only ever has God as subject). In NT, Paul uses ktizō to speak both of original creation and the new creation — the re-making of human beings in Christ.",
    usageNote: "'God who created (ktisas) all things' (Eph 3:9). 'For we are God's handiwork, created (ktisthentes) in Christ Jesus' (Eph 2:10). 'All things were created (ektisthē) through him and for him' — Christ as the agent of creation (Col 1:16). Used ~15 times in NT.",
    related: "G2937 ktisis (creation), G2938 ktisma (creature), Hebrew H1254 bārāʾ",
    es: ["Crear, fundar, traer a la existencia", "Crear un nuevo estado o condición — 'una nueva creación en Cristo'"],
    pt: ["Criar, fundar, trazer à existência"],
    fr: ["Créer, fonder, amener à l'existence"],
  },

  created: {
    strongs: "G2936", language: "Greek", script: "ἐκτίσθη",
    pronunciation: "ek-TIS-thay", transliteration: "Ektisthē", pos: "Verb (aorist passive)",
    root: "κτίζω (ktizō)", rootMeaning: "to create, to found",
    meanings: [
      "Was created — the aorist passive marks creation as a definite completed divine act",
      "Was brought into existence from nothing by God's word and will",
      "Were made — 'all things were created through him and for him' (Col 1:16)"
    ],
    etymology: "Aorist passive of ktizō (G2936). The passive voice ('was created') attributes all existence to God's creative act — nothing exists by its own power or initiative. Col 1:16 uses this to declare Christ as the agent through whom all of creation came into being.",
    usageNote: "'All things were created (ektisthē) through him and for him' (Col 1:16). 'For we are his handiwork, created (ktisthentes) in Christ Jesus for good works' (Eph 2:10).",
    related: "G2937 ktisis (creation), Hebrew H1254 bārāʾ",
    es: ["Fue creado — la voz pasiva marca que todo existente fue traído a la existencia por Dios"],
    pt: ["Foi criado — a voz passiva marca que tudo foi trazido à existência por Deus"],
    fr: ["A été créé — la voix passive marque que tout a été amené à l'existence par Dieu"],
  },

  law: {
    strongs: "G3551", language: "Greek", script: "νόμος",
    pronunciation: "NO-mos", transliteration: "Nomos", pos: "Noun (masculine)",
    root: "νέμω (nemō)", rootMeaning: "to distribute, to assign — what is apportioned",
    meanings: [
      "A rule, statute, or principle — any established norm or custom",
      "The Mosaic law — the Torah given through Moses at Sinai",
      "The entire Hebrew scriptures — 'the Law and the Prophets' (Matt 5:17)",
      "A principle or governing force: 'the law of sin and death' vs 'the law of the Spirit' (Rom 8:2)",
      "Christ is the fulfillment (telos) of the law for righteousness to all who believe (Rom 10:4)"
    ],
    etymology: "From nemō (to distribute, assign). Classical Greek: nomos was the established custom or law of a community. Paul uses it chiefly for the Mosaic Torah, wrestling with its role in salvation history. The law cannot save but reveals sin and points to Christ as its fulfillment.",
    usageNote: "'Do not think that I have come to abolish the Law (nomos) or the Prophets' (Matt 5:17). 'All who rely on the works of the law are under a curse' (Gal 3:10). 'The law was our guardian (paidagogos) until Christ came' (Gal 3:24). Used ~194 times in NT.",
    related: "G3544 nomikos (lawyer, legal expert), G3549 nomothetēs (lawgiver), Hebrew H8451 tôrāh",
    es: ["La ley mosaica — la Torá dada por Moisés en el Sinaí", "Cristo es el cumplimiento de la ley para justicia a todos los que creen"],
    pt: ["A lei mosaica — a Torá dada por Moisés no Sinai", "Cristo é o cumprimento da lei para justiça a todos os que creem"],
    fr: ["La loi mosaïque — la Torah donnée par Moïse au Sinaï", "Christ est l'accomplissement de la loi pour la justice de tous ceux qui croient"],
  },

  teacher: {
    strongs: "G1320", language: "Greek", script: "διδάσκαλος",
    pronunciation: "did-AS-ka-los", transliteration: "Didaskalos", pos: "Noun (masculine)",
    root: "διδάσκω (didaskō)", rootMeaning: "to teach, to instruct",
    meanings: [
      "A teacher, instructor — one who imparts knowledge and wisdom",
      "The Greek translation of the Hebrew 'Rabbi' — used interchangeably in John 1:38",
      "A title of honor given to Jesus by disciples, opponents, and crowds alike",
      "In the church: the gift of teaching — one of the ministries Christ gives to the body (Eph 4:11)"
    ],
    etymology: "From didaskō (to teach). The Greek equivalent of the Hebrew 'Rabbi.' John 1:38 explicitly equates the two: 'Rabbi (which means Teacher, didaskalos).' Jesus was acknowledged as a teacher by all — even those who rejected his claims could not deny his extraordinary teaching authority.",
    usageNote: "'No one could come and do these signs unless God were with him' — Nicodemus calls Jesus 'a teacher (didaskalos) come from God' (John 3:2). 'You call me Teacher and Lord…and you are right, for so I am' (John 13:13). Used ~59 times in NT.",
    related: "G1321 didaskō (to teach), G1322 didachē (teaching, doctrine), G1319 didaskalía (teaching)",
    es: ["Un maestro — alguien que imparte conocimiento y sabiduría", "El equivalente griego de 'Rabí' — título de honor dado a Jesús"],
    pt: ["Um mestre — alguém que transmite conhecimento e sabedoria", "O equivalente grego de 'Rabi' — título de honra dado a Jesus"],
    fr: ["Un maître — quelqu'un qui transmet la connaissance et la sagesse"],
  },

  born: {
    strongs: "G1080", language: "Greek", script: "γεννάω",
    pronunciation: "gen-NAH-o", transliteration: "Gennaō", pos: "Verb",
    root: "γένος (genos)", rootMeaning: "race, kind, offspring, birth",
    meanings: [
      "To beget, to give birth to — the physical act of procreation and birth",
      "To be born — from a father's or mother's perspective",
      "To be born again (gennaō anōthen) — the new birth from God the Spirit (John 3:3–8)",
      "To be regenerated — the divine act of bringing a dead soul to spiritual life"
    ],
    etymology: "From genos (race, offspring). Jesus' conversation with Nicodemus turns on a Greek wordplay: anōthen means both 'again' and 'from above.' To be 'born again' is also to be 'born from above' — a birth that only God the Spirit can produce, as real and decisive as physical birth.",
    usageNote: "'You must be born again (gennaō anōthen)' (John 3:7). 'No one can enter the kingdom of God unless they are born of water and the Spirit' (John 3:5). 'Everyone who loves has been born of God' (1 John 4:7). Used ~97 times in NT.",
    related: "G313 anagennaō (to regenerate, born again), G1085 genos (race/kind), G1078 genesis (origin/birth)",
    es: ["Nacer, dar a luz — el acto físico del nacimiento", "Nacer de nuevo — el nuevo nacimiento del Espíritu de Dios (Juan 3:3–8)"],
    pt: ["Nascer, dar à luz — o ato físico do nascimento", "Nascer de novo — o novo nascimento do Espírito de Deus"],
    fr: ["Naître, donner naissance — l'acte physique de la naissance", "Naître de nouveau — la nouvelle naissance de l'Esprit de Dieu"],
  },

  answered: {
    strongs: "G611", language: "Greek", script: "ἀπεκρίθη",
    pronunciation: "ah-peh-KREE-thay", transliteration: "Apekrithē", pos: "Verb (aorist passive)",
    root: "ἀπό (apo) + κρίνω (krinō)", rootMeaning: "from + to judge, to decide, to separate",
    meanings: [
      "Answered, replied — a response to something said or done",
      "Spoke in response — the aorist marks a definite, completed statement",
      "Judged/decided and declared — the root krinō implies a considered, deliberate response"
    ],
    etymology: "Apo (from, away) + krinō (to judge, to decide). The compound suggests a response that emerges from judgment — not a reflex but a considered reply. This is the standard Greek idiom for 'Jesus answered and said' (apokritheis eipen) that appears throughout the Gospels, marking Jesus' authoritative responses.",
    usageNote: "'Jesus answered (apekrithē) and said to him, Truly, truly I say to you, unless one is born again he cannot see the kingdom of God' (John 3:3). The formula 'Jesus answered and said' appears ~70 times in John's Gospel alone.",
    related: "G575 apo (from), G2919 krinō (to judge), G612 apokrisis (an answer)",
    es: ["Respondió — una respuesta considerada a algo dicho o hecho", "Habló en respuesta — el aoristo marca una declaración definitiva y completada"],
    pt: ["Respondeu — uma resposta considerada a algo dito ou feito"],
    fr: ["Répondit — une réponse considérée à quelque chose de dit ou fait"],
  },

  verily: {
    strongs: "G281", language: "Greek", script: "ἀμήν",
    pronunciation: "ah-MANE", transliteration: "Amēn", pos: "Hebrew particle (transliterated)",
    root: "אָמַן (ʾāman)", rootMeaning: "to be firm, reliable, certain — the Hebrew root",
    meanings: [
      "Truly, certainly, so be it — a strong affirmation of what follows or precedes",
      "Jesus' unique 'Amen, amen I say to you' (double 'verily verily') — utterly unprecedented",
      "A solemn declaration by the speaker of their own authority — no prophet before Jesus spoke this way",
      "In liturgical use: the congregation's affirmation of a prayer or doxology"
    ],
    etymology: "Directly transliterated from Hebrew ʾāman (firm, reliable). Jesus' double 'Amen' (amēn amēn legō hymin — 'Verily, verily I say to you') is unique in all ancient literature. Every prophet said 'Thus says the LORD'; Jesus said 'Truly, truly I say to you' — claiming divine authority to speak on his own.",
    usageNote: "Used 25 times in John's Gospel as the double 'Amen, amen' (KJV: 'Verily, verily'). Jesus in John 3:3: 'Amen, amen I say to you, unless one is born again…' Jesus in John 3:5: 'Amen, amen I say to you, unless one is born of water and Spirit…' The double amen appears in John only.",
    related: "G281 amēn (same word), Hebrew H539 ʾāman (to believe, confirm, trust)",
    es: ["De cierto, de cierto — una fuerte afirmación solemne de lo que sigue", "El 'De cierto, de cierto os digo' de Jesús — sin precedente en la literatura antigua"],
    pt: ["Em verdade, em verdade — uma forte afirmação solene do que se segue"],
    fr: ["En vérité, en vérité — une forte affirmation solennelle de ce qui suit"],
  },

};

// ─── OT HEBREW ────────────────────────────────────────────────────────────────

const OT_RICH: Record<string, RichEntry> = {

  peace: {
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
    etymology: "From shālem (to be whole, to make restitution). English 'peace' is too thin — shalom covers every dimension of flourishing. 'Jerusalem' (Yerushalayim) contains shalom — 'foundation of peace.' The Aaronic blessing (Num 6:24–26) culminates in shalom. The NT eirēnē inherits shalom's full depth.",
    usageNote: "'Peace, peace to him who is far and to him who is near' (Isa 57:19). 'Great shalom have they who love your law' (Ps 119:165). 'Plans to give you a future and a hope' — literally 'shalom and not evil' (Jer 29:11). Used ~237 times in OT.",
    related: "H7999 shālem (to be complete, to repay), Greek G1515 eirēnē",
    es: ["Plenitud y totalidad — un estado en el que nada esencial falta", "Prosperidad, bienestar, salud — el florecimiento completo"],
    pt: ["Plenitude e totalidade — um estado em que nada essencial falta"],
    fr: ["Plénitude et complétude — un état où rien d'essentiel ne manque"],
  },

  mercy: {
    strongs: "H2617", language: "Hebrew", script: "חֶסֶד",
    pronunciation: "KHEH-sed", transliteration: "Ḥesed", pos: "Noun (masculine)",
    root: "חָסַד (ḥāsad)", rootMeaning: "to show kindness, to be loyal to a covenant partner",
    meanings: [
      "Steadfast love — love that does not give up regardless of circumstances",
      "Loyal covenant love — the faithfulness of a party to their covenant obligations",
      "Lovingkindness — warm, compassionate, tender affection in action",
      "Mercy and goodness shown to those in need",
      "God's hesed is the great OT theme: his unfailing, persistent, pursuing love for his people"
    ],
    etymology: "One of the OT's most untranslatable words, combining love, loyalty, duty, and grace. Hesed is love that obligates itself. The Septuagint translates it eleos (mercy) or charis (grace). English translations vary: 'mercy,' 'lovingkindness,' 'steadfast love,' 'covenant loyalty' — none fully captures it.",
    usageNote: "'His steadfast love (hesed) endures forever' — repeated 26 times in Psalm 136. 'The LORD, abounding in steadfast love (hesed)' (Exod 34:6). 'What does the LORD require…but to love hesed' (Mic 6:8). Ruth exemplifies hesed toward Naomi. Used ~247 times in OT.",
    related: "H2616 ḥāsad (to show hesed), H2623 ḥāsîd (godly one), Greek G1656 eleos",
    es: ["Amor leal e inquebrantable — amor que no abandona sin importar las circunstancias", "El gran tema del AT: el amor del pacto de Dios por su pueblo"],
    pt: ["Amor leal e inabalável — amor que não abandona independentemente das circunstâncias"],
    fr: ["Amour loyal et inébranlable — amour qui n'abandonne pas quelles que soient les circonstances"],
  },

  lovingkindness: {
    strongs: "H2617", language: "Hebrew", script: "חֶסֶד",
    pronunciation: "KHEH-sed", transliteration: "Ḥesed", pos: "Noun (masculine)",
    root: "חָסַד (ḥāsad)", rootMeaning: "to show kindness, to be loyal to a covenant partner",
    meanings: [
      "Steadfast love — love that does not give up regardless of circumstances",
      "Loyal covenant love — the faithfulness of a party to their covenant obligations",
      "Lovingkindness — warm, compassionate, tender affection in action",
      "God's unfailing, persistent, pursuing love for his people"
    ],
    etymology: "One of the OT's most untranslatable words, combining love, loyalty, duty, and grace. The Septuagint translates it eleos (mercy) or charis (grace). 'Lovingkindness' (KJV) attempts to capture both the love and the loyal action.",
    usageNote: "'His lovingkindness (hesed) endures forever' — Psalm 136, 26 times. 'I have loved you with an everlasting love; therefore I have continued my lovingkindness to you' (Jer 31:3). Used ~247 times in OT.",
    related: "H2616 ḥāsad (to show hesed), H2623 ḥāsîd (godly one), Greek G1656 eleos",
    es: ["Amor fiel e inquebrantable — el gran tema del Antiguo Testamento"],
    pt: ["Amor fiel e inabalável — o grande tema do Antigo Testamento"],
    fr: ["Amour fidèle et inébranlable — le grand thème de l'Ancien Testament"],
  },

  spirit: {
    strongs: "H7307", language: "Hebrew", script: "רוּחַ",
    pronunciation: "ROO-akh", transliteration: "Rûaḥ", pos: "Noun (feminine/masculine)",
    root: "רוּחַ (rûaḥ)", rootMeaning: "to breathe, to blow",
    meanings: [
      "Wind — the natural phenomenon of moving air (Gen 8:1: 'God sent a wind over the earth')",
      "Breath — the breath of life that God breathed into Adam (Gen 2:7)",
      "The human spirit — the immaterial life-force within a person",
      "The Spirit of God — God's own animating, creative, prophetic presence and power",
      "The Holy Spirit — ruach haqqodesh — who empowered prophets, judges, and kings"
    ],
    etymology: "The same Hebrew word covers breath, wind, and spirit — these are not three separate concepts but one continuum: the invisible, moving, life-giving power from God. The Septuagint translates ruach as pneuma (Greek), which carries the same threefold meaning. God breathes (ruach) life into Adam; God's Spirit (ruach) brooded over creation.",
    usageNote: "'The Spirit (ruach) of God was hovering over the face of the waters' (Gen 1:2). 'The LORD God…breathed into his nostrils the breath (ruach) of life' (Gen 2:7). 'The Spirit (ruach) of the LORD will rest on him' — the Messiah (Isa 11:2). Used ~389 times in OT.",
    related: "H5397 neshamah (breath of life), Greek G4151 pneuma",
    es: ["Viento, aliento, espíritu — la misma palabra hebrea cubre los tres", "El Espíritu de Dios — su presencia animadora, creativa y profética"],
    pt: ["Vento, sopro, espírito — a mesma palavra hebraica cobre os três", "O Espírito de Deus — sua presença animadora, criativa e profética"],
    fr: ["Vent, souffle, esprit — le même mot hébreu couvre les trois", "L'Esprit de Dieu — sa présence animatrice, créatrice et prophétique"],
  },

  holy: {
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
    etymology: "From qādash (to separate, to consecrate). The concept of holiness begins not with morality but with separation — the sacred is that which is set apart from ordinary use. God's holiness is the source of all other holiness. The trisagion — 'Holy, holy, holy' (Isa 6:3) — uses the Hebrew superlative: incomparably, overwhelmingly, utterly holy.",
    usageNote: "'Holy, holy, holy is the LORD of Hosts; the whole earth is full of his glory' (Isa 6:3). 'You shall be holy, for I the LORD your God am holy' (Lev 19:2). 'There is no one holy like the LORD' (1 Sam 2:2). Used ~117 times in OT. The NT hagios (G40) inherits qādôsh's meaning directly.",
    related: "H6942 qādash (to sanctify, to set apart), H4720 miqdāsh (sanctuary), Greek G40 hagios",
    es: ["Apartado de todo lo común — consagrado exclusivamente a Dios", "'Santo, santo, santo es el Señor de los ejércitos' (Isaías 6:3)"],
    pt: ["Separado de tudo o que é comum — consagrado exclusivamente a Deus"],
    fr: ["Séparé de tout ce qui est ordinaire — consacré exclusivement à Dieu"],
  },

  glory: {
    strongs: "H3519", language: "Hebrew", script: "כָּבוֹד",
    pronunciation: "kah-VODE", transliteration: "Kābôd", pos: "Noun (masculine)",
    root: "כָּבֵד (kābēd)", rootMeaning: "to be heavy, to be weighty, to be honored",
    meanings: [
      "Weight, heaviness — the root metaphor: glory is something of immense substance and reality",
      "Honor, esteem, reputation — the weight that a great person carries",
      "Splendor, radiance, visible magnificence — the visible brightness of God's presence",
      "The shekinah: the manifest glory of God — the cloud and fire that filled the tabernacle and temple",
      "The eschatological glory: God's kabod that will fill the whole earth (Num 14:21)"
    ],
    etymology: "From kābēd (to be heavy). Glory in Hebrew is not merely brightness or beauty — it is weight, substance, gravitas. 'All have sinned and fall short of the kabod/doxa of God' (Rom 3:23) — they have fallen short of God's weighty, substantive reality. The NT doxa (G1391) inherits this depth through the Septuagint.",
    usageNote: "'The glory (kabod) of the LORD settled on Mount Sinai' (Exod 24:16). 'The whole earth is full of his glory' (Isa 6:3). Moses: 'Show me your glory' (Exod 33:18). Ezekiel's vision (Ezek 1:28): 'the appearance of the likeness of the glory of the LORD.' Used ~200 times in OT.",
    related: "H3513 kābēd (to honor, to make heavy), H3520 kəbûdāh (glorious things), Greek G1391 doxa",
    es: ["Peso, sustancia, gravitas — la gloria tiene peso e inmensa realidad", "El esplendor visible de la presencia de Dios — la shekiná"],
    pt: ["Peso, substância, gravitas — a glória tem peso e realidade imensa"],
    fr: ["Poids, substance, gravitas — la gloire a un poids et une immense réalité"],
  },

  truth: {
    strongs: "H571", language: "Hebrew", script: "אֱמֶת",
    pronunciation: "eh-MET", transliteration: "ʾEmet", pos: "Noun (feminine)",
    root: "אָמַן (ʾāman)", rootMeaning: "to be firm, to be reliable, to be trustworthy",
    meanings: [
      "Firmness, stability, reliability — what can be counted on to hold",
      "Faithfulness and trustworthiness — the quality of one who keeps their commitments",
      "Truth as correspondence to reality — what is actually the case",
      "Divine truth: God's absolute reliability — he never breaks his word",
      "The Hebrew confession: 'God is emet' — the last word of the Jewish daily prayer"
    ],
    etymology: "From ʾāman (to be firm — root of our word 'amen'). When we say 'Amen' we affirm emet — firm, reliable, true. Hebrew emet is not merely intellectual correctness but relational reliability. God's emet means he will do what he has said.",
    usageNote: "'The LORD, abounding in steadfast love (hesed) and faithfulness (emet)' (Exod 34:6). 'Your word is truth (emet)' (Ps 119:160). 'The truth (emet) of the LORD endures forever' (Ps 117:2). 'Lead me in your truth (emet) and teach me' (Ps 25:5). Used ~127 times in OT.",
    related: "H530 ʾemûnāh (steadfast faithfulness), H539 ʾāman (to believe, trust — root of 'amen'), Greek G225 alētheia",
    es: ["Firmeza y fiabilidad — lo que se puede contar que se mantendrá", "La absoluta confiabilidad de Dios — nunca rompe su palabra"],
    pt: ["Firmeza e confiabilidade — o que se pode contar que vai se manter"],
    fr: ["Fermeté et fiabilité — ce sur quoi on peut compter"],
  },

  light: {
    strongs: "H216", language: "Hebrew", script: "אוֹר",
    pronunciation: "ORE", transliteration: "ʾÔr", pos: "Noun (masculine)",
    root: "אוֹר (ʾôr)", rootMeaning: "to be luminous, to give light",
    meanings: [
      "Physical light — the luminosity God created on the first day (Gen 1:3)",
      "God himself as the source of light: 'The LORD is my light and my salvation' (Ps 27:1)",
      "The light of God's word and commandments: 'Your word is a lamp' (Ps 119:105)",
      "Life, prosperity, and salvation — light as a metaphor for God's blessing",
      "The prophetic light of the Messiah: 'a great light to those walking in darkness' (Isa 9:2)"
    ],
    etymology: "From ʾôr (to shine). The first thing God creates is ʾôr (Gen 1:3) — 'Let there be light.' Before sun, moon, or stars, God creates light. This establishes light as the foundational metaphor for God's creative and redemptive presence throughout all of scripture.",
    usageNote: "'And God said, Let there be light (ʾôr): and there was light' (Gen 1:3). 'The LORD is my light and my salvation' (Ps 27:1). 'The people walking in darkness have seen a great light' (Isa 9:2 — messianic). 'Your word is a lamp to my feet and a light (ʾôr) to my path' (Ps 119:105). Used ~123 times in OT.",
    related: "H215 ʾāwar (to give light, to shine), H217 ûr (flame, fire), Greek G5457 phōs",
    es: ["Luz física — la luminosidad que Dios creó el primer día", "Dios mismo como fuente de luz: 'El Señor es mi luz y mi salvación'"],
    pt: ["Luz física — a luminosidade que Deus criou no primeiro dia", "Deus mesmo como fonte de luz: 'O Senhor é minha luz e minha salvação'"],
    fr: ["Lumière physique — la luminosité que Dieu créa le premier jour", "Dieu lui-même comme source de lumière : 'L'Éternel est ma lumière et mon salut'"],
  },

  love: {
    strongs: "H157", language: "Hebrew", script: "אָהַב",
    pronunciation: "ah-HAV", transliteration: "ʾĀhab", pos: "Verb",
    root: "אָהַב (ʾāhab)", rootMeaning: "to love — with deep affection and loyal commitment",
    meanings: [
      "To love a person — the covenant love between God and his people",
      "To love a thing or activity — 'he loves righteousness and justice' (Ps 33:5)",
      "God's election love — 'I have loved you with an everlasting love' (Jer 31:3)",
      "The horizontal love commanded — 'love your neighbor as yourself' (Lev 19:18)",
      "Root of the noun ʾahavah (H160) — the great OT love word"
    ],
    etymology: "The primary OT word for love. Unlike Greek which had multiple distinct love words (agapē, phileō, erōs), Hebrew ʾāhab covers all dimensions: divine-human, human-human, person-object. The Septuagint primarily translates it as agapaō/agapē, elevating the Greek word to carry the full weight of Hebrew covenant love.",
    usageNote: "'I have loved you with an everlasting love; therefore I have continued my faithfulness to you' (Jer 31:3). Hosea's marriage to Gomer embodies God's ʾāhab for unfaithful Israel. 'Love (ʾāhab) the LORD your God with all your heart' (Deut 6:5). Used ~217 times in OT.",
    related: "H160 ʾahavah (love, the noun), H2617 ḥesed (covenant loyalty), Greek G25 agapaō",
    es: ["Amar a una persona — el amor del pacto entre Dios y su pueblo", "'Te he amado con amor eterno' (Jeremías 31:3)"],
    pt: ["Amar uma pessoa — o amor do pacto entre Deus e seu povo"],
    fr: ["Aimer une personne — l'amour d'alliance entre Dieu et son peuple"],
  },

  covenant: {
    strongs: "H1285", language: "Hebrew", script: "בְּרִית",
    pronunciation: "beh-REET", transliteration: "Bərît", pos: "Noun (feminine/masculine)",
    root: "בָּרָה (bārāh)", rootMeaning: "to cut — covenants were 'cut' with sacrificial animals",
    meanings: [
      "A solemn, binding agreement between two parties — sealed with an oath and a sacrifice",
      "An unconditional divine promise — God's one-sided commitments to Noah, Abraham, David",
      "A conditional agreement where both parties have obligations (Sinai covenant)",
      "The New Covenant (Jer 31:31–34): written on the heart, sealed by Christ's blood"
    ],
    etymology: "From bārāh (to cut). Ancient covenants were 'cut' (kārat bərît — 'to cut a covenant') by killing animals and walking between the pieces — 'may this happen to me if I break this agreement' (Gen 15). God alone walked through in Gen 15, making the Abrahamic covenant unconditional. The entire Bible is structured around covenants.",
    usageNote: "Covenants: Adam (Gen 2–3), Noah (Gen 9), Abraham (Gen 12–17), Moses/Sinai (Exod 19–24), David (2 Sam 7), New Covenant (Jer 31). 'The LORD remembers his covenant forever' (Ps 105:8). Jeremiah 31:31–34: 'I will make a new covenant…I will write it on their hearts.' Used ~287 times in OT.",
    related: "H3772 kārat (to cut — used in 'cutting a covenant'), Greek G1242 diathēkē",
    es: ["Un acuerdo solemne sellado con juramento y sacrificio", "El Nuevo Pacto: escrito en el corazón, sellado por la sangre de Cristo"],
    pt: ["Um acordo solene selado com juramento e sacrifício", "A Nova Aliança: escrita no coração, selada pelo sangue de Cristo"],
    fr: ["Un accord solennel scellé par serment et sacrifice", "La nouvelle alliance : écrite sur le cœur, scellée par le sang du Christ"],
  },

  create: {
    strongs: "H1254", language: "Hebrew", script: "בָּרָא",
    pronunciation: "bah-RAH", transliteration: "Bārāʾ", pos: "Verb (Qal)",
    root: "בָּרָא (bārāʾ)", rootMeaning: "to shape, to fashion — used exclusively of God's creative action",
    meanings: [
      "To create — used exclusively when God is the subject; never used of human making",
      "To create out of nothing (ex nihilo) — Gen 1:1 implies creation without pre-existing material",
      "To do something new and unprecedented — God's bara always implies novelty and wonder",
      "To form or cut out — some scholars link to shaping/separating from existing material (Isa 45:7)"
    ],
    etymology: "A uniquely theological Hebrew verb. In the entire OT, God is ALWAYS the subject of bārāʾ — no human being is ever said to 'bara.' This grammatically restricts the word to divine creative activity surpassing all human making. 'Bereshit bara Elohim' — the foundational sentence of all Scripture.",
    usageNote: "'In the beginning God (Elohim) created (bara) the heavens and the earth' (Gen 1:1). 'God created man in his own image, in the image of God he created him' (Gen 1:27 — bara three times for emphasis). 'Create (bara) in me a clean heart, O God' (Ps 51:10). Used ~50 times in OT.",
    related: "H6213 ʿāsāh (to make — used of both God and humans), H3335 yāṣar (to form as a potter), Greek G2936 ktizō",
    es: ["Crear — usado exclusivamente cuando Dios es el sujeto; nunca de la acción humana", "'En el principio creó Dios los cielos y la tierra' (Génesis 1:1)"],
    pt: ["Criar — usado exclusivamente quando Deus é o sujeito; nunca de ação humana"],
    fr: ["Créer — utilisé exclusivement quand Dieu est le sujet ; jamais d'une action humaine"],
  },

  created: {
    strongs: "H1254", language: "Hebrew", script: "בָּרָא",
    pronunciation: "bah-RAH", transliteration: "Bārāʾ", pos: "Verb (perfect/past)",
    root: "בָּרָא (bārāʾ)", rootMeaning: "to create — exclusively divine action",
    meanings: [
      "Created — God's completed creative act; the perfect tense implies a finished reality",
      "Was brought into existence from nothing by God's word and will alone",
      "Formed/made — with the nuance that only God can be the agent of this creating"
    ],
    etymology: "Perfect form of bārāʾ (H1254). The perfect tense in Hebrew conveys a completed, definitive action. 'In the beginning God created' — this is presented as settled, absolute, non-negotiable fact. Everything that exists owes its existence to this single foundational divine act.",
    usageNote: "'In the beginning God created (bara) the heavens and the earth' (Gen 1:1). 'Male and female he created (bara) them' (Gen 1:27). 'God saw all that he had made (ʿāsāh), and it was very good' (Gen 1:31).",
    related: "H6213 ʿāsāh (to make), H3335 yāṣar (to form), Greek G2936 ktizō",
    es: ["Creó — el acto creativo completado y definitivo de Dios"],
    pt: ["Criou — o ato criativo completado e definitivo de Deus"],
    fr: ["Créa — l'acte créatif accompli et définitif de Dieu"],
  },

  law: {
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
    etymology: "From yārāh (to shoot, to point, to direct). Torah is better understood as 'direction' or 'teaching' than 'law.' It is a father's instruction to his beloved son, showing the way of life. The Western concept of 'law' as a legal code misses Torah's relational character. Psalm 119 (176 verses) celebrates Torah as God's precious gift.",
    usageNote: "'Blessed is the man…whose delight is in the Torah of the LORD' (Ps 1:1–2). 'Your Torah is a lamp to my feet and a light to my path' (Ps 119:105). Jesus: 'I have not come to abolish the Torah but to fulfill it' (Matt 5:17). Used ~220 times in OT.",
    related: "H3384 yārāh (to teach, to point the way), H4687 mitsvah (commandment), H2706 ḥōq (statute)",
    es: ["Instrucción, enseñanza, dirección — el significado primario antes de 'ley'", "Los cinco libros de Moisés — la Torá sagrada de Israel"],
    pt: ["Instrução, ensino, direção — o significado primário antes de 'lei'"],
    fr: ["Instruction, enseignement, direction — le sens premier avant 'loi'"],
  },

  salvation: {
    strongs: "H3444", language: "Hebrew", script: "יְשׁוּעָה",
    pronunciation: "yeh-shoo-AH", transliteration: "Yəšûʿāh", pos: "Noun (feminine)",
    root: "יָשַׁע (yāshaʿ)", rootMeaning: "to save, to deliver, to bring into a spacious place",
    meanings: [
      "Deliverance, rescue — God's act of saving from physical enemies or danger",
      "Victory and liberation — salvation expressed in military and political contexts",
      "Spiritual salvation — deliverance from sin and its consequences",
      "The name of God's promise: this is the Hebrew root of the name 'Jesus' (Yeshua — YHWH saves)"
    ],
    etymology: "From yāshaʿ (to save, to bring into a wide, open place — opposite of being trapped). The OT constantly celebrates God as Savior (Moshia). The name 'Joshua' (Yehoshua) means 'YHWH saves.' The Greek form is 'Iēsous' — 'Jesus.' Matthew 1:21: 'you shall call his name Jesus, for he will save his people from their sins.'",
    usageNote: "'The LORD is my strength and my song; he has become my salvation (yeshua)' (Exod 15:2 — after the Red Sea). 'My soul glorifies the Lord, my spirit rejoices in God my Savior' (Luke 1:46–47 — Mary echoing Hannah). 'Salvation belongs to the LORD' (Ps 3:8). Used ~78 times in OT.",
    related: "H3467 yāshaʿ (to save, verb), H3442 Yēshûa (Joshua/Jesus), Greek G4991 sōtēria",
    es: ["Liberación, rescate — el acto de Dios de salvar del peligro", "La raíz hebrea del nombre 'Jesús' (Yeshua — YHWH salva)"],
    pt: ["Libertação, resgate — o ato de Deus de salvar do perigo", "A raiz hebraica do nome 'Jesus' (Yeshua — YHWH salva)"],
    fr: ["Délivrance, sauvetage — l'acte de Dieu de sauver du danger", "La racine hébraïque du nom 'Jésus' (Yeshua — YHWH sauve)"],
  },

  righteousness: {
    strongs: "H6664", language: "Hebrew", script: "צֶדֶק",
    pronunciation: "TSEH-dek", transliteration: "Tsedeq", pos: "Noun (masculine)",
    root: "צָדַק (tsādak)", rootMeaning: "to be straight, to be right, to be in order",
    meanings: [
      "Rightness, justice, conformity to the standard of God's own character",
      "Equity in dealings — treating others as they deserve",
      "The righteousness of God himself — his absolute moral integrity",
      "Vindication — being proven right by God in a legal or moral dispute",
      "Covenant faithfulness — acting rightly toward one's covenant partner"
    ],
    etymology: "From tsādak (to be straight, to be right). Hebrew tsedeq is both a quality of God (his absolute moral rightness) and a demand on his people (live in accordance with his standard). The NT dikaiosynē (G1343) inherits this from the Septuagint's translation.",
    usageNote: "'The LORD is righteous (tsaddiq) in all his ways' (Ps 145:17). 'Righteousness (tsedaqah) and justice are the foundation of your throne' (Ps 89:14). 'Seek first the kingdom of God and his righteousness (tsedaqah)' — Jesus quoting the OT category. Used ~119 times in OT.",
    related: "H6663 tsādak (to be righteous, to justify), H6662 tsaddîq (righteous person), Greek G1343 dikaiosynē",
    es: ["Rectitud, justicia — conformidad con el carácter de Dios", "La integridad moral absoluta de Dios mismo"],
    pt: ["Retidão, justiça — conformidade com o caráter de Deus"],
    fr: ["Droiture, justice — conformité avec le caractère de Dieu"],
  },

  faith: {
    strongs: "H530", language: "Hebrew", script: "אֱמוּנָה",
    pronunciation: "eh-moo-NAH", transliteration: "ʾEmûnāh", pos: "Noun (feminine)",
    root: "אָמַן (ʾāman)", rootMeaning: "to be firm, reliable, steady — 'amen'",
    meanings: [
      "Steadfastness, firmness, reliability — the quality of what does not waver",
      "Faithfulness and fidelity — keeping one's commitments without fail",
      "The foundational prophetic verse: 'the righteous shall live by his ʾemûnāh' (Hab 2:4)",
      "Trust and dependence — placing one's weight on God's reliability",
      "God's own faithfulness — his never-failing commitment to his word and people"
    ],
    etymology: "From ʾāman (to be firm, to be established — root of 'amen'). Emunah is primarily about steadiness and reliability — it describes a quality of action and character, not just mental belief. When Paul quotes Hab 2:4 in Romans 1:17 and Galatians 3:11, he translates ʾemûnāh as pistis (G4102), connecting OT faithfulness and NT faith.",
    usageNote: "'The LORD, the faithful (ʾemûnāh) God who keeps covenant' (Deut 7:9). 'The righteous shall live by his faithfulness (ʾemûnāh)' (Hab 2:4 — quoted 3× in NT as the foundation of the doctrine of faith). 'Your faithfulness (ʾemûnāh) endures to all generations' (Ps 119:90). Used ~49 times in OT.",
    related: "H571 ʾemet (truth/faithfulness), H539 ʾāman (to believe, trust, say amen), Greek G4102 pistis",
    es: ["Firmeza y fidelidad — la calidad de quien no vacila", "'El justo por su fe vivirá' (Habacuc 2:4) — la raíz del tema de la fe en el NT"],
    pt: ["Firmeza e fidelidade — a qualidade de quem não vacila", "'O justo viverá pela sua fidelidade' (Habacuque 2:4)"],
    fr: ["Fermeté et fidélité — la qualité de celui qui ne vacille pas", "'Le juste vivra par sa foi' (Habacuc 2:4)"],
  },

  glory2: {
    strongs: "H1984", language: "Hebrew", script: "הָלַל",
    pronunciation: "hah-LAL", transliteration: "Hālal", pos: "Verb",
    root: "הָלַל (hālal)", rootMeaning: "to be clear/bright, to shine — hence to boast, to praise",
    meanings: [
      "To praise, to commend loudly — the boisterous, exuberant praise of God",
      "To shine, to be bright — the root metaphor: to make someone or something shine",
      "To boast in God — the positive boasting that directs all attention to his greatness",
      "Hallel — the name of the great praise psalms (Ps 113–118) sung at Passover",
      "Root of 'Hallelujah' — Hallelu-Yah: 'Praise YHWH!'"
    ],
    etymology: "The root of the Hebrew word Hallelujah — the most universal word in all human languages. Hālal (to shine, to be brilliant) gives rise to the concept of loud, enthusiastic praise that makes God shine in human sight. The Hallel psalms were sung by Jesus and his disciples at the Last Supper (Matt 26:30).",
    usageNote: "'Praise (hallelu) the LORD! Praise God in his sanctuary' (Ps 150:1). The Hallel psalms (Ps 113–118) were sung at Passover — the ones Jesus would have sung before his crucifixion. 'Hallelujah! Salvation and glory and power belong to our God' (Rev 19:1). Used ~165 times in OT.",
    related: "H1974 hillûlîm (praise, song of praise), H8416 tehillah (praise, song — Tehillim = the Psalms)",
    es: ["Alabar, elogiar con voz alta — la alabanza exuberante de Dios", "La raíz de 'Halleluyah' — Hallelu-Yah: '¡Alabad a YHWH!'"],
    pt: ["Louvar, elogiar em voz alta — o louvor exuberante a Deus", "A raiz de 'Aleluia' — Hallelu-Yah: 'Louvai a YHWH!'"],
    fr: ["Louer, acclamer — la louange exubérante de Dieu", "La racine d'«Alléluia» — Hallelu-Yah : «Louez l'Éternel !»"],
  },

};

// ── Public lookup — ALWAYS uses the correct map for the testament ──────────

function stripAndLookup(clean: string, map: Record<string, RichEntry>): RichEntry | null {
  if (map[clean]) return map[clean];
  // -s plural
  if (clean.endsWith("s") && map[clean.slice(0, -1)]) return map[clean.slice(0, -1)];
  // -ed
  if (clean.endsWith("ed") && clean.length > 4) {
    const b = clean.slice(0, -2);
    if (map[b]) return map[b];
    if (map[b + "e"]) return map[b + "e"];
  }
  // -ing
  if (clean.endsWith("ing") && clean.length > 5) {
    const b = clean.slice(0, -3);
    if (map[b]) return map[b];
    if (map[b + "e"]) return map[b + "e"];
  }
  // -ly
  if (clean.endsWith("ly") && clean.length > 4 && map[clean.slice(0, -2)]) return map[clean.slice(0, -2)];
  // -ness
  if (clean.endsWith("ness") && clean.length > 6 && map[clean.slice(0, -4)]) return map[clean.slice(0, -4)];
  return null;
}

export function getRichEntry(word: string, testament: "OT" | "NT"): RichEntry | null {
  const clean = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!clean) return null;
  const map = testament === "NT" ? NT_RICH : OT_RICH;
  return stripAndLookup(clean, map);
}
