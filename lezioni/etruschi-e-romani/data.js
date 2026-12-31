/* Contenuti della lezione. m = immagini o widget della slide; hs = punti da toccare [x%, y%, titolo, testo]; pa = immagine su carta (disegni e schemi) */
const CH = ["Introduzione", "Il modello antico", "Gli Etruschi", "L’arte etrusca", "Roma: le origini", "Augusta Taurinorum", "Costruire come i Romani", "Strade, ponti e acque", "Terme e spettacoli", "Pantheon e basiliche", "Il ritratto romano", "Pittura e mosaico", "Un impero sul Mediterraneo", "Costantino", "Colonne istoriate", "I primi cristiani", "Monaci e miniature", "Bisanzio", "Santa Sofia", "Dopo Santa Sofia", "Santa Costanza", "Galla Placidia"];

const S = [
/* ---------------- 0. Introduzione ---------------- */
{ cover: 1, ch: 0, h: "Etruschi e Romani", chip: "Un quadro per cominciare: che cosa succede?",
  strip: [{ f: "s028_1.webp", d: "480 a.C.", n: "Tomba dei Leopardi" }, { f: "s050_1.webp", d: "400 a.C.", n: "Chimera di Arezzo" }, { f: "s133_1.webp", d: "I sec. d.C.", n: "Augusto di Prima Porta" },
    { f: "s119_1.webp", d: "125 d.C.", n: "Pantheon" }, { f: "s288_1.webp", d: "V sec.", n: "Mausoleo di Galla Placidia" }, { f: "s225_1.webp", d: "537", n: "Santa Sofia" }],
  p: "Dalle tombe dipinte degli Etruschi alle strade, ai ponti e alle cupole dei Romani, fino ai mosaici d’oro di Bisanzio e di Ravenna: più di mille anni di arte intorno al Mediterraneo.",
  m: [{ f: "s001_1.webp", c: "Scena di vita romana, dipinto dell’Ottocento.",
  i: "Un gruppo di donne in abiti romani si avvicina a un tavolo dove siede un uomo che scrive. I pittori dell’Ottocento amavano immaginare la vita degli antichi Romani: case, vesti, gesti. Che cosa staranno facendo, secondo te?" }] },

{ ch: 0, h: "I luoghi della lezione", p: "Questa lezione è un viaggio: dall’Etruria a Roma, da Torino al Marocco e all’Egitto, da Istanbul a Ravenna. Tocca i punti sulla carta per scoprire che cosa c’è in ogni luogo. Riesci a trovare la tua città, o quella da cui viene la tua famiglia?",
  m: [{ w: "worldmap", r: 1.9, th: "s097_1.webp" }] },

{ ch: 0, h: "Mille anni in una linea", p: "Etruschi, Romani, primi cristiani, Bizantini: le loro storie si intrecciano per più di mille anni. Usa la lente per avvicinarti e tocca i punti per scoprire quando sono nate le opere che vedremo.",
  m: [{ w: "lt", t: "lesson", r: 2.1, th: "s119_1.webp" }] },

/* ---------------- 1. Il modello antico ---------------- */
{ sec: 1, ch: 1, h: "Il modello antico", p: "Per più di duemila anni gli artisti sono tornati alle statue greche. Quando cercavano ordine e armonia guardavano al Doriforo; nei momenti di crisi se ne allontanavano. Seguiamo questo filo.",
  m: [{ f: "s059_1.webp", c: "Doriforo (particolare), copia romana da Policleto, Napoli, Museo Archeologico Nazionale.",
  i: "Il Doriforo è la statua che più di ogni altra ha insegnato agli artisti come costruire un corpo umano." }] },

{ ch: 1, h: "Lo scheletro della storia dell’arte", p: "Otto statue, da leggere da sinistra a destra. In alto, corpi calmi nella posa del Doriforo, nati in epoche di pace e di ordine. In basso, corpi sproporzionati o in movimento, nati in epoche di crisi. In mezzo, mille anni di Medioevo. Questo continuo ritorno all’arte greca è lo scheletro della nostra storia dell’arte.",
  m: [{ w: "statue8", fill: 1, th: "s002_4.webp" }] },

{ ch: 1, h: "Classico ed ellenistico", p: "Il Doriforo nasce nella Grecia del V secolo a.C., nel suo momento di massimo equilibrio: è calmo e misurato, ogni parte del corpo risponde a un’altra. Il Laocoonte nasce secoli dopo, in un mondo greco diviso in regni in guerra: i corpi si torcono, i muscoli sono tesi, le bocche gridano. Quale ti colpisce di più?",
  m: [{ f: "s002_4.webp", c: "Doriforo, copia romana da Policleto (originale del 450-440 a.C. circa), Napoli, Museo Archeologico Nazionale.",
  i: "Il “portatore di lancia” è la statua delle regole: Policleto la costruì con proporzioni precise, misurando ogni parte del corpo. Il peso poggia su una gamba sola, l’altra è rilassata: è la ponderazione. A un braccio teso corrisponde una gamba rilassata, e viceversa: questo incrocio si chiama chiasmo, dalla lettera greca X (chi). L’originale in bronzo è perduto; questa copia in marmo viene da Pompei." },
  { f: "s003_3.webp", c: "Laocoonte, Agesandro, Atanodoro e Polidoro di Rodi, I secolo a.C. circa, Città del Vaticano, Musei Vaticani.",
  i: "Il sacerdote troiano Laocoonte e i suoi figli vengono stritolati da due serpenti marini. Niente è più in equilibrio: il corpo si inarca, i muscoli si gonfiano, il volto è deformato dal dolore. Il gruppo fu ritrovato a Roma nel 1506 e Michelangelo andò subito a vederlo: da allora gli artisti non smisero più di studiarlo." }] },

{ ch: 1, h: "Augusteo e costantiniano", p: "Augusto riporta la pace dopo anni di guerre civili e si fa ritrarre come il Doriforo: giovane, perfetto, in equilibrio. Tre secoli dopo l’impero è in crisi: di Costantino resta una testa enorme, alta più di due metri e mezzo, con gli occhi spalancati. Le proporzioni dei Greci non contano più: conta mostrare un potere quasi sacro.",
  m: [{ f: "s002_2.webp", c: "Augusto di Prima Porta, inizio del I secolo d.C., Città del Vaticano, Musei Vaticani.",
  i: "L’imperatore alza il braccio come un generale che parla ai soldati. La posa riprende quella del Doriforo, ma la corazza è piena di immagini che raccontano le sue vittorie. Il piccolo Cupido sul delfino ricorda che la famiglia di Augusto diceva di discendere da Venere." },
  { f: "s006_1.webp", c: "Augusto di Prima Porta (particolare), inizio del I secolo d.C., Città del Vaticano, Musei Vaticani.",
  i: "Il volto è giovane e senza rughe: Augusto voleva essere ricordato così per sempre, anche quando era anziano." },
  { f: "s006_2.webp", c: "Testa colossale di Costantino, 313-324 d.C., Roma, Musei Capitolini.",
  i: "La testa è alta più di due metri e mezzo. Gli occhi enormi guardano lontano, oltre chi osserva: l’imperatore non è più un uomo come gli altri, ma quasi una figura sacra." }] },

{ ch: 1, h: "Rinascimento e Manierismo", p: "Dopo mille anni, a Firenze gli artisti riscoprono le statue antiche: il David di Donatello è il primo nudo a tutto tondo dai tempi dei Romani, quello di Michelangelo riprende la posa del Doriforo. Poi arrivano il sacco di Roma del 1527 e le guerre di religione: con il Manierismo i corpi si allungano e ruotano, come il Mercurio di Giambologna, che sembra spiccare il volo.",
  m: [{ f: "s009_3.webp", c: "David, Donatello, 1440 circa, Firenze, Museo Nazionale del Bargello.",
  i: "Un ragazzo giovanissimo, con il cappello da pastore e la testa di Golia sotto i piedi. La sua forza non viene dai muscoli, ma dal coraggio e dall’astuzia." },
  { f: "s002_3.webp", c: "David, Michelangelo Buonarroti, 1501-1504, Firenze, Galleria dell’Accademia.",
  i: "Alto più di cinque metri, è scolpito in un unico blocco di marmo. Michelangelo mostra David prima della lotta con Golia: lo sguardo è teso, il peso su una gamba, proprio come negli atleti antichi. I Fiorentini lo misero davanti a Palazzo Vecchio come simbolo della loro città." },
  { f: "s003_2.webp", c: "Mercurio, Giambologna, 1580 circa, Firenze, Museo Nazionale del Bargello.",
  i: "Il messaggero degli dèi tocca terra con la punta di un piede, appoggiato al soffio di vento che esce dalla bocca di Zefiro. Il corpo è allungato e gira su sé stesso: si chiama figura serpentinata, ed è tipica del Manierismo." }] },

{ ch: 1, h: "Neoclassico e romantico", p: "Alla fine del Settecento Antonio Canova torna alla calma delle statue greche: il suo Perseo imita l’Apollo del Belvedere e il marmo è liscio come seta. Il Romanticismo cerca invece il sentimento: questa fanciulla in ginocchio, raccolta in preghiera, non vuole essere perfetta ma commuovere. Avvicinati ai volti con lo zoom.",
  m: [{ f: "s058_2.webp", c: "Apollo del Belvedere, copia romana da un originale greco del 330 a.C. circa, Città del Vaticano, Musei Vaticani.",
  i: "Per secoli fu considerata la statua antica più bella di tutte. Canova la studiò a lungo prima di scolpire il suo Perseo: confronta le due pose." },
  { f: "s002_1.webp", c: "Perseo trionfante, Antonio Canova, 1797-1801, Città del Vaticano, Musei Vaticani.",
  i: "Perseo solleva la testa di Medusa appena tagliata, ma il suo volto è calmo, quasi senza emozioni: per i neoclassici la vera bellezza è serena. Quando Napoleone portò in Francia molte opere vaticane, il papa acquistò il Perseo e lo mise al posto dell’Apollo del Belvedere." },
  { f: "s011_2.webp", c: "Fanciulla inginocchiata, scultura, XIX secolo.",
  i: "Una giovane in ginocchio su un cuscino, con un libro tra le mani intrecciate e una lunga treccia sulla spalla. Non è un’eroina: è una ragazza qualunque, colta in un momento intimo. Conta il sentimento, non la regola." }] },

{ ch: 1, h: "Atleti di marmo", p: "Doriforo, Augusto, David, Perseo: la stessa posa attraversa più di duemila anni. Nel Novecento il modello classico torna ancora, ma per un altro scopo. Negli anni Trenta, a Roma, lo Stadio dei Marmi fu circondato da sessanta statue di atleti giganti: il regime fascista voleva collegarsi alla grandezza di Roma antica e usò il corpo classico come propaganda. Un modello può cambiare significato a seconda di chi lo usa.",
  m: [{ f: "s002_4.webp", c: "Doriforo, copia romana da Policleto, Napoli, Museo Archeologico Nazionale.",
  i: "L’atleta di Policleto era un modello di misura e di equilibrio." },
  { f: "s002_2.webp", c: "Augusto di Prima Porta, inizio del I secolo d.C., Città del Vaticano, Musei Vaticani." },
  { f: "s002_3.webp", c: "David, Michelangelo Buonarroti, 1501-1504, Firenze, Galleria dell’Accademia." },
  { f: "s002_1.webp", c: "Perseo trionfante, Antonio Canova, 1797-1801, Città del Vaticano, Musei Vaticani." },
  { f: "s014_5.webp", c: "Statua di atleta, anni Trenta del Novecento, Roma, Stadio dei Marmi (Foro Italico).",
  i: "Ogni statua fu offerta da una provincia italiana e rappresenta uno sport. Qui l’arte antica è usata per un messaggio politico: corpi forti, perfetti, tutti uguali." }] },

{ ch: 1, h: "Una lunga catena", p: "Ecco le statue in ordine di tempo, dall’antica Grecia al Novecento. Quelle con il segno ocra sono nate in epoche di ordine, quelle con il segno grigio in epoche di crisi. Guarda il grande spazio del Medioevo: per circa mille anni il modello greco fu quasi dimenticato. Tocca ogni statua per sapere quando è nata.",
  m: [{ w: "lt", t: "statue", r: 2.1, th: "s003_3.webp" }] },

/* ---------------- 2. Gli Etruschi ---------------- */
{ sec: 1, ch: 2, h: "Gli Etruschi", p: "Prima di Roma, nell’Italia centrale vivevano gli Etruschi: navigatori, mercanti e artisti. Le loro città, le tombe dipinte e i bronzi raccontano una civiltà raffinata, che insegnò molto ai Romani.",
  m: [{ f: "s015_1.webp", c: "Antefissa etrusca con volto, terracotta dipinta.",
  i: "Le antefisse erano tegole decorate che chiudevano il bordo del tetto dei templi. Questa conserva ancora i colori originali." }] },

{ ch: 2, h: "Dove vivevano gli Etruschi", p: "Gli Etruschi abitavano l’Etruria, tra i fiumi Arno e Tevere: oggi Toscana, Lazio del nord e parte dell’Umbria. Tra l’VIII e il VI secolo a.C. si espansero verso nord, nella Pianura Padana, e verso sud, in Campania. Le città più importanti formavano una lega di dodici, la dodecapoli.",
  m: [{ w: "hmap", id: "etruria", fill: 1, th: "s016_1.webp" }],
  o: [{ f: "s016_1.webp", c: "L’Etruria e le espansioni etrusche, carta storica.",
  i: "In giallo l’Etruria intorno al 750 a.C., in verde le terre raggiunte tra il 750 e il 500 a.C. I pallini neri sono le città della Lega etrusca: tra queste Tarquinia, Cerveteri, Veio, Volterra, Arezzo e Chiusi." },
  { f: "s022_1.webp", c: "Gli Etruschi e i popoli dell’Italia antica, carta storica.",
  i: "Gli Etruschi confinavano con molti popoli: i Latini a sud, dove nascerà Roma, e le colonie greche e fenicie sul mare. Commerciavano con tutti." }] },

{ ch: 2, h: "Tre civiltà a confronto", p: "Mentre gli Etruschi costruivano le loro città, in Grecia fiorivano le póleis, e in Mesopotamia erano già esistiti Sumeri, Babilonesi e Assiri. Confronta le tre carte: queste civiltà sono nate vicino al mare o lungo grandi fiumi. Perché, secondo te?",
  m: [{ w: "hmap", id: "tre", fill: 1, th: "s016_2.webp" }],
  o: [{ f: "s016_1.webp", c: "L’Etruria, carta storica.", i: "Una terra di colline, fiumi e coste, ricca di metalli: rame e ferro, soprattutto all’isola d’Elba." },
  { f: "s016_2.webp", c: "La Grecia antica, carta.", i: "Una terra di montagne e di isole: le città greche erano piccole e indipendenti e comunicavano soprattutto via mare." },
  { f: "s016_3.webp", c: "La Mesopotamia, carta.", i: "“Mesopotamia” significa “terra tra i fiumi”: il Tigri e l’Eufrate. Qui nacquero città come Ur, Uruk, Babilonia e Ninive." }] },

{ ch: 2, h: "Il tempio etrusco", p: "Il tempio etrusco stava su un alto podio, con una scalinata solo sul davanti e un portico profondo di colonne. Era costruito in legno e mattoni crudi, con un grande tetto di tegole e decorazioni di terracotta dipinta: per questo ne restano quasi solo le fondamenta. Lo conosciamo anche grazie ai modellini.",
  m: [{ f: "s017_1.webp", pa: 1, c: "Tempio etrusco, ricostruzione, disegno.",
  i: "Dietro il portico c’erano tre celle, una per ciascuna delle tre divinità principali: Tinia, Uni e Menrva, che i Romani chiameranno Giove, Giunone e Minerva." },
  { f: "s021_1.webp", c: "Modellino di tempio, terracotta, arte etrusca.",
  i: "Piccoli modelli come questo venivano offerti agli dèi nei santuari. Si vedono il frontone, il tetto a due spioventi e le colonne del portico." }] },

{ ch: 2, h: "Tempio etrusco e tempio greco", p: "Confronta i due templi. Quello greco è circondato da colonne su tutti i lati e ci si può girare intorno. Quello etrusco ha una facciata principale: è fatto per essere guardato da davanti, dal basso. Osserva anche le piante, cioè i disegni dell’edificio visto dall’alto.",
  m: [{ f: "s018_1.webp", c: "Tempio etrusco, ricostruzione.", i: "Podio alto, scalinata frontale, colonne lisce e un grande tetto sporgente, con statue di terracotta in cima." },
  { f: "s018_2.webp", c: "Tempio greco, ricostruzione.", i: "Le colonne girano tutto intorno alla cella, dove si trovava la statua della divinità." },
  { f: "s018_4.webp", pa: 1, c: "Pianta di un tempio etrusco.", i: "La metà posteriore è occupata da tre celle affiancate; la metà anteriore è un portico profondo di colonne." },
  { f: "s018_3.webp", pa: 1, c: "Pianta di un tempio greco.", i: "Il tempio greco è periptero: un colonnato corre su tutti e quattro i lati della cella." }] },

{ ch: 2, h: "Gli ordini architettonici", p: "Gli architetti antichi seguivano gli ordini: regole per le proporzioni e le decorazioni di colonne e trabeazioni. I Greci inventarono il dorico, lo ionico e il corinzio; gli Etruschi il tuscanico, semplice e robusto; i Romani aggiunsero il composito. Sai riconoscerli dal capitello?",
  m: [{ f: "s019_1.webp", pa: 1, c: "Gli ordini: dorico, tuscanico, ionico, corinzio e composito, disegno.",
  i: "Tocca i numeri per conoscere i cinque ordini, da sinistra a destra.",
  hs: [[9, 9, "Dorico", "Greco. Il più antico: colonna senza base, capitello a cuscino semplice, scanalature a spigolo vivo."],
       [30, 9, "Tuscanico", "Etrusco. Colonna liscia con base, capitello semplice: robusto e senza decorazioni."],
       [51, 9, "Ionico", "Greco. Il capitello ha due volute, come riccioli; la colonna è più snella."],
       [72, 9, "Corinzio", "Greco. Il capitello è un cesto di foglie d’acanto: il più ricco ed elegante."],
       [92, 9, "Composito", "Romano. Unisce le volute dello ionico e le foglie del corinzio."]] },
  { f: "s019_2.webp", c: "Capitelli e trabeazioni dei diversi ordini.",
  i: "Il capitello è la parte più alta della colonna: il nome viene dal latino caput, “testa”. Sopra poggia la trabeazione." },
  { f: "s020_1.webp", c: "Tre tipi di capitello? Molti di più!, collage fotografico.",
  i: "In ogni epoca i capitelli sono stati reinventati mille volte: con foglie, animali, figure, colori. L’ordine è una regola, ma ogni artista l’ha interpretata a modo suo." }] },

{ ch: 2, h: "Le città dei morti", p: "Gli Etruschi seppellivano i defunti in grandi necropoli, vere “città dei morti” con strade e case. A Cerveteri, nella necropoli della Banditaccia, le tombe sono coperte da enormi tumuli di terra: colline rotonde dove oggi crescono erba e alberi. Dal 2004 Cerveteri e Tarquinia sono patrimonio dell’UNESCO.",
  m: [{ f: "s023_1.webp", c: "Necropoli della Banditaccia vista dall’alto, Cerveteri (Roma).",
  i: "Dall’alto i tumuli sembrano grandi cerchi verdi: ce ne sono centinaia, lungo vie scavate nel tufo." },
  { f: "s024_1.webp", c: "Un tumulo della Banditaccia, Cerveteri.",
  i: "Il tumulo ha una base di tufo scolpito e una copertura di terra. Una porta conduce alle camere sotterranee." },
  { f: "s024_2.webp", c: "La via sepolcrale, necropoli della Banditaccia, Cerveteri.",
  i: "Le strade della necropoli sono tagliate nella roccia; in alcuni punti si vedono ancora i solchi lasciati dalle ruote dei carri." },
  { f: "s025_1.webp", c: "Tumulo etrusco, necropoli della Banditaccia, Cerveteri." }] },

{ ch: 2, h: "Una casa per l’eternità", p: "Dentro, le tombe di Cerveteri imitano le case dei vivi: stanze, porte, colonne, letti scolpiti nella roccia. Nella Tomba dei Rilievi le pareti sono coperte di oggetti in stucco dipinto: armi, pentole, attrezzi, animali. Perché, secondo te, gli Etruschi mettevano tutto questo nelle tombe?",
  m: [{ f: "s027_1.webp", c: "Tomba dei Rilievi, seconda metà del IV secolo a.C., Cerveteri, necropoli della Banditaccia.",
  i: "I letti funebri lungo le pareti accoglievano i membri della famiglia. Sui pilastri sono riprodotti gli oggetti di tutti i giorni: per gli Etruschi la vita continuava anche dopo la morte." }] },

{ ch: 2, h: "La Tomba dei Leopardi", p: "A Tarquinia le tombe sono dipinte. Nella Tomba dei Leopardi, sotto due leopardi affrontati, uomini e donne banchettano sdraiati sui letti, serviti da giovani coppieri. I colori sono vivaci: rosso, giallo, azzurro, verde. Il soffitto a scacchi imita il tessuto di una tenda.",
  m: [{ f: "s028_1.webp", c: "Tomba dei Leopardi, 480-470 a.C. circa, Tarquinia, necropoli dei Monterozzi.",
  i: "La parete di fondo: sopra, nel frontone, due leopardi; sotto, le coppie distese sui letti del banchetto. Gli uomini hanno la pelle scura, le donne chiara: era una convenzione dell’arte antica." },
  { f: "s029_1.webp", c: "Tomba dei Leopardi (particolare del frontone), Tarquinia.",
  i: "I leopardi fanno la guardia alla tomba. Tra loro cresce un alberello." }] },

{ ch: 2, h: "Banchetti etruschi e greci", p: "Gli Etruschi amavano l’arte greca: compravano vasi dipinti ad Atene e ne riprendevano i temi. Confronta il banchetto etrusco con gli dèi seduti del Partenone e con le figure dei vasi greci. Che cosa è simile? Che cosa è diverso?",
  m: [{ f: "s030_1.webp", c: "Scena di banchetto, pittura di una tomba etrusca, Tarquinia.",
  i: "Banchettanti sdraiati, piante, gesti eleganti: il banchetto era il momento più importante della vita sociale." },
  { f: "s030_2.webp", c: "Dèi seduti, fregio del Partenone, 438-432 a.C. circa, Atene.",
  i: "Nel fregio del Partenone gli dèi dell’Olimpo assistono seduti alla processione in onore di Atena. Le figure sono scolpite a bassorilievo nel marmo." },
  { f: "s030_3.webp", c: "Cratere di Eufronio, 515 a.C. circa, ceramica attica trovata a Cerveteri.",
  i: "Ipno, il Sonno, e Thanatos, la Morte, sollevano il corpo dell’eroe Sarpedonte. Il vaso fu dipinto ad Atene e finì in una tomba etrusca: gli Etruschi erano grandi collezionisti di ceramica greca." },
  { f: "s030_4.webp", c: "Cratere a volute a figure rosse, ceramica greca.",
  i: "Il cratere serviva a mescolare il vino con l’acqua durante il banchetto." }] },

{ ch: 2, h: "La Tomba del Tuffatore", p: "Questa tomba non è etrusca ma greca: si trova a Paestum, in Campania, una città fondata dai Greci. Sulle pareti c’è un banchetto molto simile a quelli di Tarquinia; sul coperchio un giovane si tuffa in acqua: forse è il passaggio dalla vita alla morte.",
  m: [{ f: "s031_1.webp", c: "Tomba del Tuffatore, lastra con il banchetto, 480-470 a.C. circa, Paestum, Museo Archeologico Nazionale.",
  i: "Sui letti gli uomini bevono, suonano e giocano al kottabos: un gioco in cui si lanciava l’ultimo goccio di vino contro un bersaglio." },
  { f: "s032_1.webp", c: "Tomba del Tuffatore, ricostruzione delle cinque lastre, Paestum.",
  i: "Le quattro pareti e il coperchio formavano una cassa di pietra. Il tuffatore era dipinto all’interno del coperchio, sopra il corpo del defunto." }] },

{ ch: 2, h: "Dentro la tomba dipinta", p: "Entriamo nella Tomba dei Leopardi: una piccola stanza scavata nella roccia, con le pitture stese direttamente sull’intonaco. È un banchetto pieno di musica e di gesti. Tocca i punti sull’immagine per scoprire i particolari.",
  m: [{ f: "s033_1.webp", c: "Tomba dei Leopardi, veduta della camera, Tarquinia.",
  i: "Sulle pareti laterali sfilano suonatori di flauto e di lira: la festa continua per l’eternità." },
  { f: "s034_1.webp", c: "Tomba dei Leopardi, parete di fondo, Tarquinia.",
  i: "Tocca i numeri per scoprire i particolari.",
  hs: [[50, 8, "Il soffitto", "Scacchi colorati e grandi cerchi sulla trave centrale: sembra la stoffa di una tenda montata per la festa."],
       [50, 36, "I leopardi", "Due leopardi affrontati nel frontone, ai lati di un alberello: proteggono la tomba."],
       [25, 66, "Le coppie", "Uomini e donne sono distesi insieme sui letti: nel mondo etrusco le donne partecipavano ai banchetti, cosa rara presso i Greci."],
       [36, 74, "Il coppiere", "Un ragazzo nudo serve da bere ai banchettanti."],
       [60, 88, "Il letto", "Sotto i letti si vedono le gambe dei mobili e le coperte: tutto è dipinto con cura."]] }] },

{ ch: 2, h: "L’arco etrusco", p: "Gli Etruschi usavano già l’arco: lo vediamo nelle porte delle loro città. A Volterra la Porta all’Arco è ancora in piedi; tre teste scolpite sporgono dalla chiave di volta e dai lati. I blocchi si reggono a vicenda, senza bisogno di malta.",
  m: [{ f: "s035_1.webp", c: "Porta all’Arco, IV-III secolo a.C. (arco rifatto nel I secolo a.C.), Volterra (Pisa).",
  i: "La porta faceva parte delle mura etrusche della città. Durante la Seconda guerra mondiale gli abitanti di Volterra la riempirono di pietre per salvarla dalla distruzione." },
  { f: "s036_1.webp", c: "Porta all’Arco (particolare delle teste), Volterra.",
  i: "Le tre teste, consumate dal tempo, forse rappresentavano divinità protettrici della città." },
  { f: "s063_2.webp", c: "Porta ad arco nelle mura di una città etrusca.",
  i: "I blocchi a forma di cuneo, chiamati conci, sono disposti a raggiera: ognuno spinge contro i vicini e l’arco sta in piedi." }] },

{ ch: 2, h: "Prima dell’arco", p: "L’arco non è un’invenzione etrusca: lo usavano già in Mesopotamia, come nella Porta di Ishtar a Babilonia. I Greci invece preferivano il sistema trilitico: due sostegni verticali e un architrave orizzontale, come nella Porta dei Leoni di Micene e nel Partenone.",
  m: [{ f: "s037_1.webp", c: "Porta di Ishtar, 575 a.C. circa, Babilonia (ricostruzione a Berlino, Pergamonmuseum).",
  i: "Era coperta di mattoni smaltati blu, con draghi e tori in rilievo. L’apertura è un arco a tutto sesto." },
  { f: "s040_1.webp", c: "Porta dei Leoni, 1250 a.C. circa, Micene (Grecia).",
  i: "Due grandi pietre verticali reggono un architrave enorme. Sopra, un triangolo di pietra con due leoni alleggerisce il peso." },
  { f: "s039_1.webp", c: "Partenone, 447-432 a.C., Atene, ricostruzione.",
  i: "Colonne e architravi: è il sistema trilitico, lo stesso dei dolmen preistorici, portato alla perfezione." }] },

{ ch: 2, h: "Arco o architrave?", p: "Perché l’arco è così importante? L’architrave porta tutto il peso al centro e, se è troppo lungo, si spezza. Nell’arco il peso scorre lungo i blocchi curvi, i conci, e scende sui sostegni ai lati. Prova tu: carica l’architrave, poi costruisci l’arco blocco dopo blocco.",
  m: [{ w: "arch", fill: 1, th: "s038_1.webp", thumbs: [{ f: "s038_1.webp", pa: 1, c: "Sistema trilitico e arco: come si scarica il peso, schema.",
  i: "A sinistra l’architrave sopporta tutto il peso degli elementi sopra e rischia di spezzarsi; a destra, nell’arco, il peso si scarica lungo i sostegni laterali." }] }] },

{ ch: 2, h: "Dall’arco etrusco al Colosseo", p: "I Romani impararono l’arco dagli Etruschi e lo usarono ovunque: porte, ponti, acquedotti, anfiteatri. Il Colosseo è una montagna di archi sovrapposti. E gli archi di trionfo celebravano le vittorie degli imperatori.",
  m: [{ f: "s041_1.webp", c: "Modello del Colosseo (particolare), ricostruzione.",
  i: "Ogni arco è inquadrato da semicolonne; negli archi dei piani alti c’erano statue." },
  { f: "s042_1.webp", c: "Modello del Colosseo, ricostruzione.",
  i: "Tre piani di archi, uno sopra l’altro, e in cima un muro pieno con piccole finestre." },
  { f: "s042_2.webp", c: "Arco di Costantino, 315 d.C., Roma.",
  i: "Tre aperture ad arco, i fornici: una grande al centro e due più piccole ai lati. Lo ritroveremo nel capitolo su Costantino." }] },

/* ---------------- 3. L’arte etrusca ---------------- */
{ sec: 1, ch: 3, h: "L’arte etrusca", p: "Vasi neri e lucidi, urne con la testa, sposi sorridenti, bronzi feroci: gli Etruschi erano artisti originali, capaci di imparare dai Greci senza copiarli.",
  m: [{ f: "s049_1.webp", c: "Sarcofago degli Sposi, 520 a.C. circa, Roma, Museo Nazionale Etrusco di Villa Giulia.",
  i: "Due sposi distesi insieme sul letto del banchetto, per l’eternità." }] },

{ ch: 3, h: "Vasi greci nelle tombe etrusche", p: "Nelle tombe etrusche sono stati trovati migliaia di vasi greci dipinti: anfore, crateri, coppe. Gli Etruschi li usavano nei banchetti e li mettevano accanto ai defunti. Per questo, per molto tempo, i vasi greci furono chiamati per errore “vasi etruschi”.",
  m: [{ f: "s043_1.webp", c: "Vasi da Cerveteri in una vetrina di museo.",
  i: "Vasi a figure nere e a figure rosse: nei primi le figure sono nere su fondo arancio, nei secondi è il contrario." },
  { f: "s044_1.webp", c: "Vasi a figure rosse in una sala di museo.",
  i: "Ogni forma aveva un uso: l’anfora per conservare, il cratere per mescolare, la coppa per bere." }] },

{ ch: 3, h: "Il bucchero", p: "Il bucchero è la ceramica tipica degli Etruschi: nera e lucida, sembra metallo. Il colore si otteneva cuocendo l’argilla in un forno chiuso, con pochissimo ossigeno. Si usava a tavola: brocche, coppe, calici.",
  m: [{ f: "s045_1.webp", c: "Vasi in bucchero, VII-VI secolo a.C., arte etrusca.",
  i: "La superficie veniva lucidata prima della cottura. A volte è decorata con incisioni o piccoli rilievi." }] },

{ ch: 3, h: "I canopi", p: "A Chiusi le ceneri dei morti si mettevano in vasi speciali, i canopi, con il coperchio a forma di testa umana. A volte il vaso era sistemato su un piccolo trono: il defunto “sedeva” ancora tra i suoi oggetti. Il nome viene dai vasi canopi egizi, che però servivano a conservare gli organi delle mummie.",
  m: [{ f: "s046_1.webp", c: "Canopo con testa maschile, fine del VII secolo a.C., Chiusi (Siena).",
  i: "I manici fanno da braccia e il coperchio è il volto: il vaso diventa un ritratto del defunto." },
  { f: "s047_1.webp", c: "Canopo su trono con il corredo, ricostruzione di una tomba di Chiusi.",
  i: "Intorno al canopo sono disposti i vasi del corredo, come per un banchetto." },
  { f: "s048_1.webp", c: "Vasi canopi egizi.",
  i: "In Egitto i quattro vasi canopi custodivano gli organi della mummia. I coperchi rappresentano i quattro figli di Horus: un uomo, un babbuino, uno sciacallo e un falco." }] },

{ ch: 3, h: "Il Sarcofago degli Sposi", p: "Due sposi sono distesi insieme sul letto del banchetto, come se fossero ancora vivi. Lei è davanti, lui la abbraccia. Sorridono: è il sorriso arcaico. È fatto di terracotta, cioè di argilla cotta, ed è lungo quasi due metri.",
  m: [{ f: "s049_1.webp", c: "Sarcofago degli Sposi, 520 a.C. circa, Roma, Museo Nazionale Etrusco di Villa Giulia.",
  i: "Fu trovato a Cerveteri nel 1881, rotto in centinaia di frammenti. In realtà è un’urna per le ceneri a forma di letto. Un altro molto simile si trova al Louvre di Parigi.",
  hs: [[62, 15, "I volti", "Occhi a mandorla, capelli a treccine e il sorriso arcaico: lo stesso stile delle statue greche dell’epoca."],
       [64, 33, "Le mani", "Le mani reggevano forse qualcosa: una coppa, un vasetto di profumo, un uovo. Oggi gli oggetti sono perduti."],
       [80, 22, "L’abbraccio", "Il braccio dello sposo circonda le spalle della moglie: un gesto di affetto raro nell’arte antica."],
       [28, 45, "Le gambe", "Il corpo è appena accennato sotto la coperta: lo scultore ha concentrato l’attenzione sulla parte superiore."],
       [55, 62, "Il letto", "Ha i cuscini, la coperta che ricade e le gambe scolpite: imita un vero letto da banchetto."]] }] },

{ ch: 3, h: "La Chimera di Arezzo", p: "La Chimera è un mostro della mitologia greca: corpo e testa di leone, una testa di capra sulla schiena e un serpente al posto della coda. Il bronzo fu trovato ad Arezzo nel 1553. Guarda la bocca spalancata e la criniera irta: è ferita e pronta a combattere.",
  m: [{ f: "s050_1.webp", c: "Chimera di Arezzo, bronzo, 400 a.C. circa, Firenze, Museo Archeologico Nazionale.",
  i: "Su una zampa anteriore c’è un’iscrizione in etrusco: TINSCVIL, “dono a Tinia”, il dio supremo. La coda a forma di serpente fu rifatta nel Settecento." }] },

{ ch: 3, h: "La Lupa Capitolina", p: "È il simbolo di Roma: la lupa che allattò i gemelli Romolo e Remo. Per secoli è stata considerata un bronzo etrusco del V secolo a.C. Ma le analisi scientifiche hanno scoperto che fu fusa nel Medioevo, tra l’XI e il XII secolo! I gemelli furono aggiunti nel Quattrocento.",
  m: [{ f: "s051_1.webp", c: "Lupa Capitolina, bronzo, XI-XII secolo (gemelli del XV secolo), Roma, Musei Capitolini.",
  i: "Il dibattito sulla sua età è durato secoli. La datazione con il radiocarbonio dei residui della fusione ha indicato il Medioevo. Anche se non è antica, imita così bene lo stile etrusco da aver ingannato gli studiosi per tanto tempo." },
  { f: "s052_1.webp", c: "Lupa Capitolina (particolare della testa).",
  i: "Orecchie tese, denti scoperti: una madre che protegge i suoi piccoli." },
  { f: "s053_1.webp", c: "Lupa Capitolina (particolare della criniera).",
  i: "Il pelo del collo è reso con riccioli regolari, quasi geometrici, come un ornamento." }] },

{ ch: 3, h: "L’Apollo di Veio", p: "L’Apollo di Veio stava sul tetto di un tempio, insieme ad altre statue di dèi. È di terracotta dipinta ed è alto quasi come un uomo. Avanza deciso, con un sorriso misterioso: sta sfidando Eracle per il possesso di una cerva sacra.",
  m: [{ f: "s054_1.webp", c: "Apollo di Veio, terracotta, 510-500 a.C. circa, Roma, Museo Nazionale Etrusco di Villa Giulia.",
  i: "È attribuito alla bottega di Vulca, l’unico scultore etrusco di cui conosciamo il nome: secondo le fonti lavorò anche per il tempio di Giove sul Campidoglio a Roma. Il sostegno decorato tra le gambe serviva a reggere il peso della statua." },
  { f: "s056_1.webp", c: "Apollo di Veio (particolare del volto).",
  i: "Occhi a mandorla, labbra sottili sollevate agli angoli: è il sorriso arcaico, comune nella scultura greca ed etrusca del VI secolo a.C." }] },

{ ch: 3, h: "Sorrisi arcaici", p: "Confronta l’Apollo di Veio con una kore greca, una statua di fanciulla. Hanno lo stesso sorriso, gli stessi capelli a treccine, lo stesso abito a pieghe sottili. Gli Etruschi conoscevano l’arte greca, ma la reinterpretavano: l’Apollo è più dinamico, sembra camminare davvero.",
  m: [{ f: "s055_2.webp", c: "Kore di Chio, marmo, 520-510 a.C. circa, Atene, Museo dell’Acropoli.",
  i: "Le korai erano offerte alla dea Atena. Questa conserva tracce dei colori originali sui capelli e sull’abito." },
  { f: "s054_1.webp", c: "Apollo di Veio, terracotta, 510-500 a.C. circa, Roma, Museo Nazionale Etrusco di Villa Giulia." },
  { f: "s056_2.webp", c: "Volto di una kore, VI secolo a.C., Atene, Museo dell’Acropoli.",
  i: "Il sorriso arcaico non esprime allegria: è un modo per rendere il volto vivo e luminoso." }] },

{ ch: 3, h: "Dall’Egitto alla Grecia", p: "Guarda la fila: una statua egizia, un kouros greco, una kore e l’Apollo di Veio. La statua egizia è rigida e frontale; il kouros la imita, con un piede in avanti. Poco a poco le figure si sciolgono e cominciano a muoversi. L’arte antica è una lunga catena di scambi.",
  m: [{ f: "s057_3.webp", c: "Statua egizia di sovrano, Egitto.",
  i: "Le braccia stanno lungo i fianchi, il piede sinistro è avanti: una posa che resterà uguale per migliaia di anni." },
  { f: "s057_2.webp", c: "Kouros, marmo, 530 a.C. circa, Grecia.",
  i: "Il kouros è un giovane nudo in piedi, con le braccia lungo i fianchi e la gamba sinistra avanti: la stessa posa delle statue egizie, ma senza vestiti." },
  { f: "s055_2.webp", c: "Kore di Chio, 520-510 a.C. circa, Atene, Museo dell’Acropoli." },
  { f: "s057_4.webp", c: "Apollo di Veio, 510-500 a.C. circa, Roma, Museo Nazionale Etrusco di Villa Giulia." }] },

{ ch: 3, h: "Due Apolli", p: "Tra l’Apollo di Veio e l’Apollo del Belvedere passano quasi due secoli. Il primo avanza rigido, con il sorriso arcaico; il secondo è sciolto, elegante, sicuro di sé. Quale ti sembra più vivo?",
  m: [{ f: "s054_1.webp", c: "Apollo di Veio, 510-500 a.C. circa, Roma, Museo Nazionale Etrusco di Villa Giulia." },
  { f: "s058_2.webp", c: "Apollo del Belvedere, copia romana da un originale greco del 330 a.C. circa, Città del Vaticano, Musei Vaticani.",
  i: "L’originale in bronzo è attribuito allo scultore Leocare. Nel Settecento lo studioso Winckelmann lo considerava la statua più perfetta dell’antichità." }] },

{ ch: 3, h: "Volti di bronzo", p: "Mettiamo a confronto il volto ideale del Doriforo con alcune teste etrusche in bronzo. Il Doriforo è perfetto, ma non è nessuno in particolare. Le teste etrusche sembrano persone vere, ognuna con il suo carattere: è un passo verso il ritratto.",
  m: [{ f: "s059_1.webp", c: "Doriforo (particolare), copia romana da Policleto, Napoli, Museo Archeologico Nazionale." },
  { f: "s060_1.webp", c: "Testa maschile in bronzo, arte etrusca.",
  i: "Gli Etruschi erano abilissimi nella fusione del bronzo: le loro opere erano famose anche a Roma." },
  { f: "s060_2.webp", c: "Testa di giovane in bronzo, arte etrusca.",
  i: "Capelli a ciocche, labbra serrate, sguardo intenso: un volto individuale." }] },

{ ch: 3, h: "Ideale e realtà", p: "A sinistra il Doriforo, a destra un anziano romano: rughe, guance scavate, naso storto. I Greci cercavano la bellezza ideale, costruita con le misure. I Romani volevano ritratti fedeli, anche impietosi, perché il volto raccontava la vita e l’esperienza di una persona.",
  m: [{ f: "s063_1.webp", pa: 1, c: "Il canone di Policleto: le proporzioni del Doriforo, schema.",
  i: "Policleto scrisse un libro, il Canone, per spiegare le misure ideali del corpo: ogni parte è in rapporto con le altre. Le linee colorate mostrano il chiasmo: braccio teso con gamba rilassata, e viceversa." },
  { f: "s059_1.webp", c: "Doriforo (particolare), copia romana da Policleto." },
  { f: "s062_3.webp", c: "Ritratto di anziano, marmo, I secolo a.C., arte romana.",
  i: "È un ritratto “verista”: non abbellisce nulla. Le famiglie nobili romane conservavano in casa le maschere di cera degli antenati e le portavano in processione durante i funerali." }] },
];

;
S.push(
/* ---------------- 4. Roma: le origini ---------------- */
{ sec: 1, ch: 4, h: "Roma: le origini", p: "Roma nacque da un piccolo villaggio sul colle del Palatino. Secondo la tradizione fu fondata da Romolo il 21 aprile 753 a.C., tracciando un solco con l’aratro. I Romani raccontavano di discendere da Enea, un eroe fuggito da Troia in fiamme. La storia di Roma si divide in tre periodi: l’Età regia (753-509 a.C.), la Repubblica (509-27 a.C.) e l’Impero (27 a.C.-476 d.C.).",
  m: [{ f: "s069_1.webp", c: "Cicerone denuncia Catilina, Cesare Maccari, 1882-1888, Roma, Palazzo Madama.",
  i: "Una seduta del Senato romano immaginata da un pittore dell’Ottocento." }] },

{ ch: 4, h: "Enea fugge da Troia", p: "Enea fugge da Troia in fiamme portando sulle spalle il vecchio padre Anchise e tenendo per mano il figlio Ascanio. Arriverà nel Lazio: da lui, dicevano i Romani, discende Romolo. Bernini scolpì la scena a vent’anni; Raffaello la inserì in un affresco in Vaticano.",
  m: [{ f: "s064_1.webp", c: "Enea, Anchise e Ascanio, Gian Lorenzo Bernini, 1618-1619, Roma, Galleria Borghese.",
  i: "Tre generazioni in una sola colonna di corpi: il vecchio pesante, l’uomo forte, il bambino. Anchise stringe i Penati, le statuette degli dèi protettori della casa." },
  { f: "s065_1.webp", c: "Incendio di Borgo, Raffaello e bottega, 1514, Città del Vaticano, Stanze Vaticane.",
  i: "L’affresco racconta un incendio scoppiato a Roma nell’847, ma a sinistra Raffaello inserì un gruppo che ricorda Enea con il padre sulle spalle: la storia antica si mescola a quella cristiana.",
  hs: [[12, 55, "Come Enea", "Un giovane porta in salvo il vecchio padre sulle spalle, seguito da un bambino: è la citazione della fuga da Troia."],
       [50, 30, "Il papa", "In fondo, dalla loggia, il papa Leone IV spegne l’incendio con una benedizione."],
       [88, 60, "L’acqua", "A destra donne portano brocche d’acqua per spegnere le fiamme."]] }] },

{ ch: 4, h: "I sette colli", p: "Roma nacque su un gruppo di colli vicino al Tevere, in un punto dove era facile attraversare il fiume. Il nucleo più antico era un villaggio sul Palatino; poi la città si allargò agli altri colli. Secondo la leggenda Romolo e Remo, abbandonati sul fiume, furono salvati e allattati da una lupa. Quali colli riconosci nella carta?",
  m: [{ f: "s066_1.webp", c: "I sette colli di Roma, ricostruzione del paesaggio antico.",
  i: "Palatino, Campidoglio, Quirinale, Viminale, Esquilino, Celio e Aventino. Sul Palatino, secondo la tradizione, Romolo tracciò il solco della città." },
  { f: "s067_1.webp", c: "Romolo e Remo allattati dalla lupa, dipinto.",
  i: "Nella leggenda, oltre alla lupa, anche un picchio, uccello sacro al dio Marte, aiutò i gemelli. Poi il pastore Faustolo li trovò e li crebbe." }] },

{ ch: 4, h: "Gli dèi di Roma", p: "I Romani adottarono gli dèi dei Greci cambiando loro il nome: Zeus diventò Giove, Era Giunone, Atena Minerva, Afrodite Venere, Ares Marte. Alcuni nomi sono rimasti nei giorni della settimana: martedì viene da Marte, mercoledì da Mercurio, venerdì da Venere.",
  m: [{ f: "s068_1.webp", pa: 1, c: "Gli dèi greci e i loro nomi romani, tavola illustrata: Zeus/Giove, Ade/Plutone, Poseidone/Nettuno, Demetra/Cerere, Apollo/Febo, Ermes/Mercurio, Afrodite/Venere, Ares/Marte, Dioniso/Bacco, Persefone/Proserpina, Artemide/Diana, Efesto/Vulcano, Atena/Minerva, Eros/Cupido, Era/Giunone.",
  i: "Ogni divinità ha i suoi attributi, cioè gli oggetti che la fanno riconoscere: il fulmine di Giove, il tridente di Nettuno, l’elmo di Minerva, l’arco di Diana." }] },

{ ch: 4, h: "Il Senato di Roma", p: "Nell’Età regia Roma fu governata da sette re: i primi di origine latina e sabina, gli ultimi tre etruschi. Nel 509 a.C., cacciato l’ultimo re, Tarquinio il Superbo, nacque la Repubblica, guidata da magistrati eletti e dal Senato. Roma sottomise i popoli italici, poi Cartaginesi e Macedoni. Nel 146 a.C. conquistò la Grecia: da allora i Romani cominciarono ad apprezzare la pittura e la scultura greche e a collezionarle.",
  m: [{ f: "s069_1.webp", c: "Cicerone denuncia Catilina, Cesare Maccari, 1882-1888, Roma, Palazzo Madama.",
  i: "Il grande oratore Cicerone accusa davanti al Senato Catilina, che stava organizzando una congiura (63 a.C.). Catilina siede da solo: tutti si sono allontanati da lui. L’affresco decora la sede del Senato italiano." },
  { f: "s070_1.webp", c: "Collezionisti romani, dipinto dell’Ottocento.",
  i: "I Romani ricchi collezionavano statue greche, portate a Roma come bottino di guerra o copiate dagli artisti. Avere un’opera greca in casa era segno di cultura e di potere." }] },

{ ch: 4, h: "I popoli dell’Italia antica", p: "Mentre Roma cresceva, l’Italia era abitata da tanti popoli: gli Etruschi al centro, i Greci nelle colonie del Sud, i Celti, che i Romani chiamavano Galli, al Nord. Anche dalle nostre parti vivevano i Taurini, un popolo celto-ligure: da loro prende il nome Torino.",
  m: [{ w: "hmap", id: "popoli", fill: 1, th: "s071_1.webp" }],
  o: [{ f: "s071_1.webp", c: "Le colonie greche nel Mediterraneo, carta.",
  i: "Tra l’VIII e il VI secolo a.C. i Greci fondarono città in Sicilia e nel Sud Italia, la Magna Grecia: Napoli, Taranto, Siracusa e Paestum erano città greche." },
  { f: "s016_1.webp", c: "L’Etruria e le espansioni etrusche, carta storica." },
  { f: "s073_1.webp", c: "I popoli celtici dell’Italia del Nord, carta.",
  i: "Insubri intorno a Milano, Cenomani intorno a Brescia, Boi intorno a Bologna, Senoni sull’Adriatico. A ovest, i Taurini." }] },

{ ch: 4, h: "I Taurini", p: "I Taurini vivevano in villaggi di capanne e combattevano con lunghe spade di ferro. Nel 218 a.C. il generale cartaginese Annibale, sceso dalle Alpi con il suo esercito e i suoi elefanti, assediò e distrusse il loro villaggio principale. Forse si trovava vicino alla confluenza tra la Dora e il Po.",
  m: [{ f: "s074_1.webp", c: "Un villaggio celtico, illustrazione.",
  i: "Capanne di legno e paglia, carri, guerrieri con scudi ovali: così i disegnatori immaginano i villaggi dei Galli." },
  { f: "s075_1.webp", c: "Vanchiglia e la confluenza tra Po e Dora, Torino, mappa.",
  i: "Qui, tra i due fiumi, alcune ipotesi collocano l’antico villaggio dei Taurini." }] },

/* ---------------- 5. Augusta Taurinorum ---------------- */
{ sec: 1, ch: 5, h: "Augusta Taurinorum", p: "I Romani amavano l’ordine e la funzionalità: tutte le città fondate nei territori conquistati seguono lo stesso schema. Anche Torino è nata così: un rettangolo diviso da strade dritte che si incrociano ad angolo retto. Quella pianta si vede ancora oggi, dall’alto, nel centro della città.",
  m: [{ f: "s084_1.webp", c: "Porte Palatine, I secolo a.C., Torino.",
  i: "La porta nord della città romana, una delle meglio conservate al mondo." }] },

{ ch: 5, h: "Il castrum", p: "Il castrum era l’accampamento dei soldati romani: un rettangolo circondato da un fossato e da una palizzata, con quattro porte. Due strade principali, il cardo e il decumano, lo attraversavano incrociandosi al centro. Molte città romane nacquero proprio così. Tocca i numeri per scoprire le parti.",
  m: [{ f: "s076_1.webp", c: "Il castrum romano, illustrazione.",
  i: "Tocca i numeri per scoprire le parti dell’accampamento.",
  hs: [[26, 32, "Porta pretoria", "La porta principale, rivolta verso il nemico."],
       [40, 38, "Pretorio", "L’edificio del comandante, al centro del campo."],
       [52, 40, "Foro", "La piazza centrale, dove si radunavano i soldati."],
       [58, 29, "Cardo e decumano", "Le due strade principali, che si incrociano ad angolo retto."],
       [83, 53, "Porta decumana", "La porta opposta a quella pretoria."],
       [14, 66, "Palizzata", "Un muro di pali di legno appuntiti; nelle città diventerà un muro di pietra o di mattoni."],
       [40, 81, "Fossato", "Il fosso scavato intorno al campo: la terra serviva per alzare un terrapieno."],
       [67, 82, "Torri", "Dalle torri le sentinelle controllavano i dintorni."]] }] },

{ ch: 5, h: "Come nasce una città romana", p: "Una città romana nuova si progettava come un accampamento. Due strade principali la dividevano in quattro parti: il cardo, da nord a sud, e il decumano, da est a ovest. All’incrocio c’era il foro, la piazza principale; alle estremità, quattro porte nelle mura. Tutte le altre strade erano parallele ai due assi e formavano una maglia a quadretti di isolati regolari. Guarda come nasce Augusta Taurinorum, la Torino romana.",
  m: [{ w: "castrum", r: 1.25, th: "s083_1.webp" }] },

{ ch: 5, h: "Città a scacchiera", p: "Lo schema romano si riconosce ancora in tante città italiane. Questa è Pavia: le vie si incrociano ad angolo retto come in un quaderno a quadretti. A Firenze la parte più antica, quadrangolare, corrisponde alla città romana di Florentia: si vedono ancora il cardo, il decumano e, al loro incrocio, il foro. Prova a trovarli! Cerca gli stessi elementi anche ad Aosta.",
  m: [{ f: "s077_1.webp", c: "Il centro di Pavia, immagine satellitare.",
  i: "L’antica Ticinum: il reticolo di strade romane è ancora la base del centro storico." },
  { f: "s078_1.webp", c: "Il centro di Firenze con il perimetro della città romana, mappa.",
  i: "La linea rossa segue le mura dell’antica Florentia, fondata dai Romani nel I secolo a.C. Il cerchio scuro vicino a Santa Croce è l’anfiteatro: le case di via Torta ne seguono ancora la curva." }] },

{ ch: 5, h: "Torino vista dall’alto", p: "Avviciniamoci a Torino come se scendessimo dal cielo. Nel centro, intorno a via Garibaldi, le strade formano una griglia regolare: è la pianta di Augusta Taurinorum, fondata dai Romani nel I secolo a.C. Riesci a trovare il rettangolo?",
  m: [{ f: "s079_1.webp", c: "Torino e i dintorni, immagine satellitare.", i: "Da lontano si vedono la città, i fiumi e le colline." },
  { f: "s080_1.webp", c: "Il centro di Torino, immagine satellitare.", i: "Avvicinandosi, si notano zone con strade regolari e zone più disordinate." },
  { f: "s081_1.webp", c: "Il quadrilatero romano di Torino, immagine satellitare.", i: "Le vie del centro si incrociano ad angolo retto: la griglia romana è sopravvissuta per duemila anni." }] },

{ ch: 5, h: "La Torino romana", p: "Ecco come poteva essere la città romana: un rettangolo di circa 700 metri per lato, con mura, torri e quattro porte, e circa 72 isolati quasi quadrati. Negli isolati c’erano gli edifici pubblici (teatri, terme, basiliche, mercati) e le case. I ricchi vivevano nella domus, una casa a un piano chiusa verso la strada, con l’atrio, il giardino e pareti affrescate. La gente comune viveva nelle insulae, palazzi di quattro o cinque piani in mattoni e legno, affollati, rumorosi e a rischio di crolli e incendi.",
  m: [{ f: "s082_1.webp", c: "Augusta Taurinorum, ricostruzione digitale.",
  i: "In alto a destra si vede la Porta Sinistra, o Porta Palatina: la porta nord, ancora in piedi." },
  { f: "s083_1.webp", c: "Plastico di Augusta Taurinorum, ricostruzione.",
  i: "Ogni isolato misurava circa 70-80 metri per lato. Le strade erano lastricate e sotto correvano le fognature." }] },

{ ch: 5, h: "Le Porte Palatine", p: "La Porta Palatina era la porta nord di Augusta Taurinorum ed è una delle porte romane meglio conservate al mondo. Ha due torri a sedici lati e quattro passaggi: i due centrali per i carri e i due laterali per i pedoni. Davanti ci sono le copie in bronzo delle statue di Giulio Cesare e di Augusto.",
  m: [{ f: "s084_1.webp", c: "Porte Palatine, I secolo a.C., Torino.",
  i: "Le torri furono rialzate nel Medioevo, quando la porta diventò parte di un castello. Sulla strada davanti si vedono ancora lastre del selciato antico." },
  { f: "s085_1.webp", c: "Porte Palatine e resti delle mura, Torino.", i: "Le mura erano di mattoni, con torri a intervalli regolari." },
  { f: "s087_1.webp", c: "Statua imperiale davanti alle Porte Palatine, Torino.", i: "Le due statue sono copie moderne in bronzo di statue antiche." },
  { f: "s087_2.webp", c: "Le Porte Palatine con una statua imperiale, Torino." }] },

{ ch: 5, h: "Una porta dentro un palazzo", p: "Anche la porta est della città romana è ancora a Torino, ma non si vede subito: è nascosta dentro Palazzo Madama, in piazza Castello. Nel Medioevo fu trasformata in castello; nel Settecento l’architetto Filippo Juvarra le aggiunse la facciata barocca.",
  m: [{ f: "s086_1.webp", c: "Palazzo Madama, piazza Castello, Torino.",
  i: "Dentro il palazzo si vedono ancora le torri della porta romana. Oggi ospita il Museo Civico d’Arte Antica." }] },

{ ch: 5, h: "Torino nel tempo", p: "Bernardo Bellotto dipinse Torino nel Settecento, quando era la capitale dei Savoia. Oggi lo skyline è cambiato: ci sono anche i grattacieli. Ma la città continua a crescere sopra le sue radici romane.",
  m: [{ f: "s088_1.webp", c: "Veduta di Torino con il Palazzo Reale, Bernardo Bellotto, 1745, Torino, Galleria Sabauda.",
  i: "Bellotto, nipote del Canaletto, dipingeva le città con la precisione di un fotografo." },
  { f: "s089_1.webp", c: "Il grattacielo della Regione Piemonte, Torino.", i: "Progettato dall’architetto Massimiliano Fuksas, è l’edificio più alto di Torino." },
  { f: "s089_2.webp", c: "Torino di sera, con il grattacielo della Regione Piemonte." }] },

/* ---------------- 6. Costruire come i Romani ---------------- */
{ sec: 1, ch: 6, h: "Costruire come i Romani", p: "I Romani usavano l’arte prima di tutto per scopi pratici: creare strade e città. Grazie all’arco, imparato dagli Etruschi, costruirono ponti e acquedotti colossali. Con la volta e il calcestruzzo innalzarono cupole e archi di trionfo ancora in piedi dopo duemila anni: edifici maestosi, espressione della potenza di Roma.",
  m: [{ f: "s094_1.webp", c: "Arco di Tito, 81 d.C. circa, Roma, Foro Romano.", i: "Un arco di trionfo illuminato di notte." }] },

{ ch: 6, h: "Vitruvio", p: "Vitruvio era un architetto romano del I secolo a.C. Scrisse il De architectura, l’unico trattato di architettura antica arrivato fino a noi. Diceva che un edificio deve essere solido, utile e bello. Leonardo da Vinci disegnò l’uomo nel cerchio e nel quadrato seguendo le sue misure: lo trovi anche sulla moneta italiana da un euro!",
  m: [{ f: "s090_1.webp", c: "Vitruvio, ritratto immaginario, incisione.", i: "Non sappiamo che aspetto avesse Vitruvio: questo è un ritratto inventato secoli dopo." },
  { f: "s090_2.webp", c: "De architectura di Vitruvio, frontespizio di un’edizione del Cinquecento.", i: "Il trattato fu riscoperto nel Quattrocento e stampato molte volte: gli architetti del Rinascimento lo studiavano come una guida." },
  { f: "s091_1.webp", c: "Un’edizione illustrata del De architectura.", i: "Le edizioni a stampa aggiunsero disegni per spiegare il testo, che in origine non aveva illustrazioni giunte fino a noi." },
  { f: "s091_2.webp", c: "Uomo vitruviano, Leonardo da Vinci, 1490 circa, Venezia, Gallerie dell’Accademia.", i: "Vitruvio scriveva che un uomo con braccia e gambe aperte si può inscrivere in un cerchio e in un quadrato. Leonardo provò a disegnarlo davvero." },
  { f: "s091_3.webp", c: "Moneta italiana da un euro con l’Uomo vitruviano." }] },

{ ch: 6, h: "Il capitello corinzio", p: "I Greci usavano tre ordini: dorico, ionico e corinzio. I Romani usarono soprattutto il tuscanico (un dorico semplificato, di origine etrusca), lo ionico e il corinzio. Vitruvio racconta una leggenda: a Corinto la nutrice di una ragazza morta portò sulla sua tomba un cesto coperto da una tegola. Sotto crebbe una pianta d’acanto, le cui foglie si piegarono contro la tegola. Lo scultore Callimaco la vide e inventò il capitello corinzio.",
  m: [{ f: "s092_1.webp", c: "Callimaco osserva il cesto con l’acanto, incisione." },
  { f: "s092_2.webp", c: "Il cesto e le foglie d’acanto, incisione." },
  { f: "s092_3.webp", pa: 1, c: "La pianta d’acanto che cresce intorno al cesto, incisione." },
  { f: "s092_4.webp", pa: 1, c: "Il cesto coperto dalla tegola, incisione." },
  { f: "s092_5.webp", c: "Capitello corinzio.", i: "Le foglie d’acanto si arricciano sotto un abaco quadrato: ecco la tegola della leggenda." }] },

{ ch: 6, h: "Come si costruisce un arco", p: "L’arco non è un’invenzione dei Romani: i primi archi, piccoli, compaiono già presso i Sumeri, e gli Etruschi costruirono grandi archi in pietra per le porte delle città. I Romani lo usarono ovunque. L’arco è fatto di blocchi a forma di trapezio, i conci, disposti a semicerchio; il concio centrale è la chiave di volta. Poggia su piedritti (colonne o pilastri): la distanza tra i piedritti è la luce, l’altezza interna la freccia. Per costruirlo serve un’impalcatura di legno, la centina, che si toglie solo dopo aver messo la chiave di volta. L’arco copre aperture molto più ampie di un architrave, ma spinge di lato sui piedritti: ha bisogno di una base solida.",
  m: [{ w: "arch", mode: "parti", fill: 1, th: "s093_1.webp", thumbs: [{ f: "s093_1.webp", pa: 1, c: "Le parti dell’arco, schema.",
  i: "Tocca i numeri per conoscere le parti dell’arco.",
  hs: [[55, 10, "Chiave di volta", "Il concio centrale, l’ultimo a essere messo: blocca tutti gli altri."],
       [74, 30, "Concio", "Ogni blocco a forma di cuneo che forma l’arco."],
       [52, 40, "Freccia", "L’altezza dell’arco, dal piano d’imposta alla chiave."],
       [52, 70, "Luce", "La larghezza dell’apertura, da un sostegno all’altro."],
       [79, 72, "Piedritto", "Il sostegno verticale su cui poggia l’arco."]] },
  { f: "s093_2.webp", c: "La centina e la chiave di volta, schema dal libro di testo." },
  { f: "s093_3.webp", pa: 1, c: "Che cosa succede a un architrave troppo carico, schema." }] }] },

{ ch: 6, h: "L’Arco di Tito", p: "I Romani inventarono un nuovo monumento basato sull’arco: l’arco di trionfo, che celebrava le vittorie di generali e imperatori. L’Arco di Tito ricorda la conquista di Gerusalemme nel 70 d.C. Sotto un arco come questo passava il corteo del trionfo: soldati, prigionieri, bottino e il vincitore su un carro.",
  m: [{ f: "s094_1.webp", c: "Arco di Tito, 81 d.C. circa, Roma, Foro Romano.",
  i: "Nei rilievi all’interno si vedono i soldati che portano via dal Tempio di Gerusalemme il grande candelabro a sette braccia, la menorah." },
  { f: "s094_2.webp", c: "Un trionfo romano, ricostruzione illustrata.", i: "Il corteo partiva dal Campo Marzio e saliva fino al tempio di Giove sul Campidoglio." }] },

{ ch: 6, h: "Archi e volte", p: "I Romani usavano archi di tanti tipi: a tutto sesto, cioè a semicerchio; ribassato, solo una parte del semicerchio, per porte e finestre; cieco, chiuso dentro il muro per rinforzarlo. Dall’arco nascono le volte, coperture curve in mattoni o calcestruzzo. Tanti archi uno dietro l’altro formano la volta a botte, per ambienti stretti e lunghi (se gira in tondo, come sotto le gradinate, si chiama anulare). Due volte a botte incrociate formano la volta a crociera, per grandi sale come terme e mercati. Un arco che ruota su sé stesso forma la cupola, a volte con un’apertura in alto, l’oculo.",
  m: [{ w: "volte", fill: 1, th: "s095_1.webp", thumbs: [{ f: "s095_1.webp", pa: 1, c: "Arco semplice, volta a crociera e volta a botte, schema.",
  i: "Le volte permettevano di coprire grandi spazi senza colonne in mezzo." }] }] },

{ ch: 6, h: "Le murature romane", p: "Il segreto delle costruzioni romane sta nelle tecniche murarie, le opere (in latino opus). I blocchi non erano più messi a secco o con perni di metallo, come in Grecia, ma uniti con la malta, un impasto di calce, sabbia e acqua. Per i muri più spessi i Romani inventarono il calcestruzzo, una pietra artificiale di calce, sabbia, ghiaia e acqua: veniva versato tra due sottili pareti di pietra o mattoni e in pochi giorni diventava un blocco unico. Opus quadratum: blocchi squadrati di pietra, la tecnica più antica. Opus reticulatum: piccole piramidi di pietra disposte a rete. Opus latericium: mattoni sottili di argilla cotta.",
  m: [{ f: "s096_1.webp", c: "Opus incertum, opus reticulatum e opus latericium, fotografie.",
  i: "Incertum: pietre irregolari. Reticulatum: blocchetti quadrati messi di punta, come una rete. Latericium: mattoni cotti." },
  { f: "s096_2.webp", pa: 1, c: "I tipi di muratura romana, disegni.",
  i: "Dentro il muro c’è sempre il calcestruzzo; cambia solo il rivestimento esterno." }] },

/* ---------------- 7. Strade, ponti e acque ---------------- */
{ sec: 1, ch: 7, h: "Strade, ponti e acque", p: "Strade dritte per migliaia di chilometri, ponti, acquedotti, fogne: per controllare un impero immenso i Romani costruirono una rete che lo teneva unito e portarono l’acqua anche dove la natura non l’aveva messa.",
  m: [{ f: "s105_1.webp", c: "Acquedotto di Segovia, fine del I - inizio del II secolo d.C., Segovia (Spagna).", i: "Un fiume d’acqua portato in città sopra file di archi." }] },

{ ch: 7, h: "L’impero più grande", p: "Augusto e i suoi successori allargarono i confini conquistando gran parte dell’Europa, il Nord Africa e il Vicino Oriente. Nel 117 d.C., sotto Traiano, l’impero raggiunse la massima estensione, dalla Scozia alla Mesopotamia, dal Marocco alle sorgenti del Nilo. Nel IV secolo i barbari entrarono nei territori romani e l’impero fu diviso in due: quello d’Occidente crollò nel 476, quello d’Oriente durò fino al 1453.",
  m: [{ w: "hmap", id: "impero", fill: 1, th: "s097_1.webp" }],
  o: [{ f: "s097_1.webp", c: "L’impero romano nel 117 d.C., carta.", i: "Cerca le province: Britannia, Gallia, Hispania, Africa, Aegyptus, Asia… Quanti Paesi di oggi riconosci?" },
  { f: "s327_1.webp", c: "L’impero romano nel 117 d.C., carta.", i: "Il confine seguiva spesso grandi fiumi, come il Reno e il Danubio, o i deserti." }] },

{ ch: 7, h: "Tutte le strade portano a Roma", p: "Per controllare tutti i territori i Romani costruirono un’immensa rete di strade: oltre 100.000 chilometri, due volte e mezzo la circonferenza della Terra. Nessun popolo prima di loro aveva fatto tanto: per questo diciamo ancora “tutte le strade portano a Roma”. Alcuni grafici hanno disegnato tutti i percorsi possibili verso una città: sembrano le radici di un albero o le vene di una foglia.",
  m: [{ w: "hmap", id: "strade", th: "s098_1.webp" },
  { f: "s099_1.webp", c: "Tutte le strade portano a Roma, visualizzazione grafica.", i: "Ogni linea è un percorso che, da un punto dell’Europa, arriva a Roma." },
  { f: "s100_1.webp", c: "Tutte le strade portano a Magonza (Germania), visualizzazione grafica.", i: "Lo stesso calcolo fatto per un’altra città: il risultato assomiglia a un sistema di fiumi." }],
  o: [{ f: "s098_1.webp", pa: 1, c: "La rete delle strade romane, carta.", i: "Il punto rosso al centro è Roma." }] },

{ ch: 7, h: "Come si costruisce una strada", p: "Molte strade romane, come la Via Appia Antica (dal 312 a.C.), sono arrivate fino a noi grazie alla loro tecnica. Si scavava molto in profondità e si riempiva il solco con strati di pietre sempre più piccole: pietre grandi (statumen), pietrisco e calce (rudus), ghiaia fine (nucleus). Sopra si posava il lastricato di pietra (summum dorsum), un po’ bombato perché l’acqua piovana scivolasse ai lati.",
  m: [{ f: "s101_1.webp", c: "Via Appia Antica, Roma.", i: "Iniziata nel 312 a.C. da Appio Claudio, collegava Roma a Capua e poi a Brindisi: i Romani la chiamavano regina viarum, “la regina delle strade”." },
  { f: "s101_3.webp", c: "La costruzione di una strada romana, illustrazione.", i: "Ogni strato ha un nome latino, dal fondo verso l’alto: statumen, rudus, nucleus, summum dorsum." },
  { f: "s101_2.webp", pa: 1, c: "Sezione di una strada romana, schema." },
  { f: "s102_1.webp", pa: 1, c: "Gli strati di una strada romana, disegno." }] },

{ ch: 7, h: "Ponti", p: "Quando una strada doveva attraversare un fiume bisognava “sospenderla” tra le due sponde: i Romani usarono l’arco e nacquero così i primi ponti della storia. A seconda della larghezza del fiume avevano un solo grande arco o più archi in fila, come il Ponte di Augusto e Tiberio a Rimini (14-21 d.C.). I piloni nel fiume avevano una punta, il rostro, che divideva la corrente. Molti ponti romani si usano ancora oggi.",
  m: [{ f: "s103_1.webp", c: "Ponte di Tiberio, 14-21 d.C., Rimini.", i: "Cinque arcate di pietra d’Istria: dopo duemila anni ci passavano ancora le auto." },
  { f: "s103_2.webp", pa: 1, c: "Ponte romano, disegno." },
  { f: "s103_3.webp", c: "Un ponte ad archi sul Tevere, Roma." }] },

{ ch: 7, h: "Gli acquedotti", p: "Le prime città nacquero vicino ai fiumi, perché l’acqua è un bisogno primario. I Romani portarono l’acqua anche dove non c’era, con gli acquedotti: strutture lunghe decine di chilometri, su cui correva un canale in leggera pendenza. L’acqua scorreva da sola, per gravità. Per attraversare una valle il canale correva su file di archi sovrapposti, a volte altissimi: a Segovia, in Spagna, arrivano a 28 metri, come un palazzo di nove piani.",
  m: [{ f: "s104_1.webp", pa: 1, c: "Come funzionava un acquedotto, schema.", i: "Dalla sorgente l’acqua passava in vasche di decantazione, dove si depositavano terra e sabbia, poi arrivava alle vasche di distribuzione della città." },
  { f: "s105_1.webp", c: "Acquedotto di Segovia, fine del I - inizio del II secolo d.C., Segovia (Spagna).", i: "Non c’è malta: i blocchi di granito stanno su grazie al loro peso e alla forma degli archi. Nel punto più alto supera i 28 metri." },
  { f: "s105_2.webp", c: "Resti di un acquedotto nella campagna romana." }] },

{ ch: 7, h: "Cisterne e fogne", p: "Le scorte d’acqua si conservavano in grandi cisterne sotterranee. Le acque “usate” venivano raccolte sottoterra e scaricate nei fiumi con una fitta rete di fognature. La più famosa è la Cloaca Maxima di Roma (IV-III secolo a.C.), nata per prosciugare la valle del Foro: è la più antica fogna ancora funzionante del mondo.",
  m: [{ f: "s106_1.webp", c: "Cisterne romane, I secolo d.C., Fermo.", i: "Trenta stanze sotterranee comunicanti, coperte da volte a botte." },
  { f: "s107_1.webp", c: "Condotto di una fognatura romana." },
  { f: "s107_2.webp", c: "Latrine e condotti sotto una strada romana, ricostruzione." },
  { f: "s107_3.webp", pa: 1, c: "Sezione di una strada con le fognature sotterranee, disegno." }] },

/* ---------------- 8. Terme e spettacoli ---------------- */
{ sec: 1, ch: 8, h: "Terme e spettacoli", p: "Teatri, anfiteatri, corse dei carri, bagni caldi e freddi: nelle città romane il tempo libero era una cosa seria. I Romani impararono dai Greci a costruire edifici per gli spettacoli, ma inventarono anche edifici del tutto nuovi, enormi, grazie all’arco.",
  m: [{ f: "s113_1.webp", c: "Il Colosseo, ricostruzione.", i: "L’Anfiteatro Flavio nel cuore di Roma." }] },

{ ch: 8, h: "Le terme", p: "Le terme erano bagni pubblici: ci si andava per lavarsi, fare sport, chiacchierare, leggere. Si passava dal calidarium, caldo, al tepidarium, tiepido, fino al frigidarium, freddo. Il pavimento era scaldato da aria calda che circolava sotto, nell’ipocausto.",
  m: [{ f: "s108_1.webp", c: "Terme romane, Bath (Inghilterra).", i: "La città inglese di Bath prende il nome proprio dai suoi bagni romani, costruiti su una sorgente di acqua calda." },
  { f: "s108_2.webp", c: "Le terme romane, illustrazione." },
  { f: "s108_3.webp", c: "Le terme, ricostruzione." }] },

{ ch: 8, h: "Il teatro", p: "Come quello greco, il teatro romano ha forma semicircolare e gradinate per il pubblico, la cavea. Ma i Greci lo scavavano nel fianco di una collina; i Romani, grazie agli archi in sequenza, lo costruivano tutto fuori terra, anche in pianura. La parete dietro il palcoscenico, la scaenae frons, diventa un’enorme scenografia fissa di colonne e statue, con tre porte, come a Mérida. In alto si poteva tendere il velarium, un telo che riparava dal sole. Molti teatri romani si usano ancora oggi, come quello di Aspendos, in Turchia (155 d.C.), che ospitava 8000 spettatori.",
  m: [{ f: "s115_3.webp", c: "Teatro di Epidauro, IV secolo a.C., Grecia.", i: "Il più famoso teatro greco: l’acustica è così buona che dal centro si sente fino all’ultima fila." },
  { f: "s109_1.webp", pa: 1, c: "Teatro greco e teatro romano, disegni." },
  { f: "s110_1.webp", c: "Teatro romano, ricostruzione." },
  { f: "s111_1.webp", c: "Teatro romano, I secolo a.C., Mérida (Spagna).", i: "La scena, con due piani di colonne, è stata ricostruita. Ancora oggi d’estate si fanno spettacoli." }] },

{ ch: 8, h: "L’anfiteatro", p: "L’anfiteatro è un edificio originale romano: il nome significa “doppio teatro”. È ellittico, con gradinate intorno all’arena, sostenute da file di archi. Il più grande è l’Anfiteatro Flavio, detto Colosseo per una statua colossale di Nerone che gli stava accanto. Costruito tra il 70 e l’80 d.C., misura 188 per 156 metri ed è alto 50: ospitava 70.000 spettatori. Per la prima volta arco e architrave stanno insieme: gli 80 archi di ogni piano sono incorniciati da semicolonne tuscaniche, ioniche e corinzie. Contro il sole si tendeva il velarium.",
  m: [{ f: "s112_1.webp", c: "Anfiteatro romano, ricostruzione." },
  { f: "s113_1.webp", c: "Il Colosseo, ricostruzione.", i: "Sotto l’arena c’erano corridoi, gabbie e montacarichi per far apparire all’improvviso animali e scenografie." },
  { f: "s114_1.webp", c: "Il Colosseo con il velario, ricostruzione.", i: "Il telone era manovrato da marinai della flotta romana, esperti di vele e funi." }] },

{ ch: 8, h: "Gladiatori", p: "Nell’arena si svolgevano gli spettacoli più cruenti: lotte tra gladiatori, combattimenti con animali feroci e perfino battaglie navali, le naumachie, dopo aver riempito d’acqua lo spazio centrale. Il Colosseo fu inaugurato con 100 giorni di spettacoli senza sosta. Oggi questi spettacoli ci sembrano crudeli: che cosa ne pensi?",
  m: [{ f: "s115_1.webp", c: "Pollice verso, Jean-Léon Gérôme, 1872, Phoenix (Stati Uniti), Phoenix Art Museum.",
  i: "Il gladiatore vincitore guarda il pubblico, che con il pollice decide la sorte dello sconfitto. In realtà non sappiamo con certezza quale gesto usassero i Romani: l’idea del “pollice verso” deve molto a questo quadro." },
  { f: "s115_2.webp", c: "Uno spettacolo nell’arena, incisione." },
  { f: "s116_1.webp", c: "Una naumachia nel Colosseo, ricostruzione." }] },

{ ch: 8, h: "Corse di carri", p: "Le corse dei carri si correvano nel circo, una pista lunghissima con una barriera al centro. Il Circo Massimo di Roma poteva ospitare forse 150.000 spettatori. E piazza Navona? Ha la forma dello stadio di Domiziano: le case sono costruite sopra le sue gradinate!",
  m: [{ f: "s117_1.webp", c: "Circo Massimo, ricostruzione.", i: "I carri dovevano fare sette giri intorno alla barriera centrale, la spina." },
  { f: "s118_1.webp", c: "Lo stadio di Domiziano e piazza Navona, Roma, confronto.", i: "A sinistra la ricostruzione dello stadio (86 d.C.), a destra piazza Navona oggi: la piazza ha la stessa forma allungata della pista." }] },

/* ---------------- 9. Pantheon e basiliche ---------------- */
{ sec: 1, ch: 9, h: "Pantheon e basiliche", p: "Una cupola perfetta e grandi sale piene di colonne: il Pantheon e le basiliche sono tra le invenzioni più imitate dell’architettura romana.",
  m: [{ f: "s122_1.webp", c: "L’interno del Pantheon, 112-124 d.C., Roma.", i: "La luce entra solo dall’oculo, in cima alla cupola." }] },

{ ch: 9, h: "Il Pantheon", p: "Pantheon significa “dedicato a tutti gli dèi”. È il tempio più straordinario dell’antica Roma, voluto dall’imperatore Adriano tra il 112 e il 124 d.C. L’ingresso ha la forma di un tempio con otto colonne e un frontone triangolare; dietro c’è un’unica grande sala circolare, decorata con marmi, nicchie e colonne e coperta da una cupola. Sulla facciata c’è ancora il nome di Agrippa, che aveva costruito il primo tempio.",
  m: [{ f: "s119_1.webp", c: "Pantheon, 112-124 d.C., Roma.", i: "L’iscrizione dice: M·AGRIPPA·L·F·COS·TERTIVM·FECIT, “Marco Agrippa, figlio di Lucio, console per la terza volta, lo fece”. Adriano la rimise in onore del primo costruttore." },
  { f: "s120_1.webp", c: "Il Pantheon visto dall’alto, Roma." },
  { f: "s120_2.webp", c: "La cupola del Pantheon vista dall’alto, Roma.", i: "Dall’esterno la cupola è più bassa e schiacciata: in basso è molto spessa, in alto più sottile e leggera." }] },

{ ch: 9, h: "La cupola del Pantheon", p: "La cupola è un blocco unico di calcestruzzo largo 43,44 metri, cioè 150 piedi romani. Rimase la più grande del mondo per 1300 anni, finché Brunelleschi non costruì quella del Duomo di Firenze. In cima si apre l’oculo, largo 9 metri, da cui entra un fascio di luce. I cassettoni alleggeriscono la cupola e la rendono più resistente. Nel 609 il Pantheon diventò una chiesa: per questo è arrivato fino a noi quasi intatto.",
  m: [{ f: "s121_1.webp", c: "La cupola del Pantheon con l’oculo, Roma.", i: "Per circa 1300 anni è stata la cupola più grande del mondo; ancora oggi è la più grande in calcestruzzo non armato." },
  { f: "s122_1.webp", c: "L’interno del Pantheon, Roma.", i: "Dal VII secolo il Pantheon è una chiesa: per questo si è conservato così bene." }] },

{ ch: 9, h: "Una sfera perfetta", p: "Il Pantheon nasconde un segreto geometrico: l’altezza della sala è uguale al diametro della base, 43,44 metri. Dentro ci starebbe esattamente una sfera gigante: per questo lo spazio sembra avvolgere chi guarda da ogni parte. Guarda l’animazione, poi confronta il Pantheon con la cupola di Santa Sofia, che incontreremo più avanti.",
  m: [{ w: "pantheon", r: 1.15, th: "s123_1.webp" },
  { f: "s123_1.webp", pa: 1, c: "Pantheon, prospetto, sezione, pianta e spaccato, disegni.",
  i: "Tocca i numeri per leggere i disegni.",
  hs: [[30, 8, "Il prospetto", "La facciata con il portico e, dietro, la cupola."],
       [80, 24, "La sezione", "Un taglio verticale: il cerchio rosso mostra la sfera di 43,44 metri che sta esattamente dentro."],
       [27, 75, "La pianta", "Un cerchio preceduto da un portico rettangolare: nei muri si aprono nicchie."],
       [79, 78, "Lo spaccato", "Il disegno è tagliato per mostrare insieme l’esterno e l’interno."]] }] },

{ ch: 9, h: "La basilica", p: "Per i Romani la basilica non era una chiesa: era un grande edificio pubblico coperto, vicino al foro, dove si tenevano processi e affari. Una sala rettangolare divisa da file di colonne in navate. Quando i cristiani costruirono le loro chiese, presero proprio questo modello.",
  m: [{ f: "s124_1.webp", c: "Basilica romana, ricostruzione." },
  { f: "s125_1.webp", c: "L’interno di una basilica romana, ricostruzione.", i: "La navata centrale era più alta delle laterali: dalle finestre in alto entrava la luce." },
  { f: "s126_1.webp", c: "Il foro e la basilica, ricostruzione.", i: "La basilica chiudeva un lato della piazza del foro." }] },

/* ---------------- 10. Il ritratto romano ---------------- */
{ sec: 1, ch: 10, h: "Il ritratto romano", p: "Le statue greche avevano volti ideali, senza difetti né segni dell’età. I Romani invece volevano ricordare il volto vero delle persone: rughe, cicatrici, espressioni. Il ritratto diventò anche uno strumento di potere, su statue e monete.",
  m: [{ f: "s129_1.webp", c: "Busto di Caracalla, 212-217 d.C. circa.", i: "L’imperatore gira la testa di scatto, con la fronte aggrottata." }] },

{ ch: 10, h: "Il ritratto verista", p: "In Età repubblicana i ritratti romani sono così realistici da sembrare fotografie tridimensionali: si chiamano ritratti veristi. Mostrano tutti i difetti del volto: rughe, guance scavate, labbra sottili. C’è una ragione: tra il II e il I secolo a.C. le famiglie nobili facevano fare maschere di cera sul volto dei morti, per conservarne il ricordo. Per i Romani le rughe erano anche un segno di saggezza e di esperienza.",
  m: [{ f: "s127_1.webp", c: "Ritratto di anziano, visto di fronte e di profilo, I secolo a.C., arte romana.",
  i: "Lo scultore ha osservato ogni piega della pelle. Prova a descrivere il carattere di quest’uomo solo guardando il suo volto." }] },

{ ch: 10, h: "Ideale e carattere", p: "A sinistra il volto del Doriforo, greco: calmo, giovane, perfetto, senza espressione. A destra l’imperatore Caracalla: fronte aggrottata, testa girata di scatto, sguardo minaccioso. In Età imperiale il ritratto è fedele ai tratti reali, ma li idealizza con un’aria di superiorità e di potenza: un naso grosso o una fronte corrucciata non sono più difetti, ma segni del carattere. Che cosa esprime il volto di Caracalla?",
  m: [{ f: "s128_1.webp", c: "Doriforo (particolare), copia romana da Policleto." },
  { f: "s128_2.webp", c: "Ritratto di Caracalla, 212-217 d.C. circa, marmo.", i: "Caracalla regnò dal 211 al 217 d.C. Nel 212 concesse la cittadinanza romana a quasi tutti gli abitanti liberi dell’impero." }] },

{ ch: 10, h: "Un volto per tutti", cols: [[0], [1, 2, 3]], p: "Il ritratto dell’imperatore era copiato e diffuso ovunque: statue nelle piazze, busti negli edifici pubblici, monete in tasca a tutti. Così anche chi non lo aveva mai visto sapeva com’era fatto. Le monete idealizzano l’imperatore ma ne mostrano i veri tratti: se il volto cambia, cambiano anche le monete. Guarda Nerone: da giovane è magro, negli ultimi anni ha il collo massiccio e le guance piene. Le monete erano i “social” dell’antichità.",
  m: [{ f: "s129_1.webp", c: "Busto di Caracalla, 212-217 d.C. circa." },
  { f: "s130_1.webp", c: "Sesterzio di Caracalla, 214-217 d.C., bronzo.", i: "Sul dritto il ritratto e il nome dell’imperatore; sul rovescio una divinità." },
  { f: "s131_1.webp", c: "Nerone giovane, denaro d’argento, 54-68 d.C.", i: "Il volto è magro, il collo sottile." },
  { f: "s131_2.webp", c: "Nerone negli ultimi anni, denaro d’argento, 54-68 d.C.", i: "Il collo è massiccio, le guance piene: l’imperatore è ingrassato." }] },

{ ch: 10, h: "Facce da monete", p: "Le monete con il ritratto dell’imperatore viaggiavano con i mercanti e i soldati in tutto l’impero, e anche molto più lontano: ne sono state trovate in Scandinavia, in Arabia, in Africa orientale e perfino nel Sud dell’India e a Sri Lanka. Ogni moneta portava con sé il volto e il nome dell’imperatore: così anche chi viveva ai confini del mondo sapeva chi comandava a Roma. Guarda la carta: dove sono stati fatti i ritrovamenti più lontani?",
  m: [{ w: "hmap", id: "monete", fill: 1, th: "s132_1.webp" }],
  o: [{ f: "s132_1.webp", c: "Carta dei ritrovamenti di epoca romana.", i: "Ogni punto arancione indica un ritrovamento: la maggior parte si trova dentro i confini dell’impero, ma alcuni sono molto più lontani." }] },

{ ch: 10, h: "Augusto, il primo imperatore", p: "Gaio Giulio Cesare Ottaviano Augusto prese il potere nel 27 a.C.: fu il primo imperatore. Nell’Augusto di Prima Porta alza il braccio con un gesto di comando, come un generale che parla alle truppe. Il peso sulla gamba destra ricorda il Doriforo, ma Augusto sembra muoversi verso il suo esercito. È vestito con la corazza, dove è scolpito un re barbaro che si sottomette. E un tempo non era bianco: le statue erano dipinte. Ti piace di più bianca o colorata?",
  m: [{ f: "s133_1.webp", c: "Augusto di Prima Porta (particolare), inizio del I secolo d.C., Città del Vaticano, Musei Vaticani." },
  { f: "s134_1.webp", c: "Augusto di Prima Porta e la ricostruzione dei suoi colori.", i: "Rosso, blu, oro: la corazza era vivacissima. La statua fu trovata nel 1863 nella villa di Livia, la moglie di Augusto, a Prima Porta, vicino a Roma." },
  { f: "s135_1.webp", c: "Augusto di Prima Porta e Doriforo a confronto.", i: "Stessa ponderazione, stesse proporzioni: lo scultore di Augusto conosceva bene il canone di Policleto." }] },

/* ---------------- 11. Pittura e mosaico ---------------- */
{ sec: 1, ch: 11, h: "Pittura e mosaico", p: "Le case dei Romani ricchi erano piene di colori: pareti dipinte come finestre aperte su giardini e paesaggi, pavimenti fatti con milioni di pietruzze. La pittura romana è arrivata fino a noi soprattutto grazie a Pompei ed Ercolano, sepolte dal Vesuvio nel 79 d.C.",
  m: [{ f: "s139_1.webp", c: "Villa dei Misteri (particolare), 60 a.C. circa, Pompei.", i: "Il famoso rosso pompeiano." }] },

{ ch: 11, h: "La Villa dei Misteri", p: "Il 24 ottobre del 79 d.C. il Vesuvio eruttò e coprì Pompei con sei metri di cenere e lapilli: morirono oltre duemila persone, ma la città si è conservata quasi intatta. Nella Villa dei Misteri il triclinium, la sala da pranzo, è dipinto per 17 metri su un fondo rosso diviso da pilastri neri. Racconta un rito segreto, forse la preparazione di una donna al matrimonio: al centro Dioniso, dio del vino, è sdraiato su Arianna, sua sposa. Le figure sono più grandi del vero, con volti espressivi: è pittura del secondo stile.",
  m: [{ f: "s138_1.webp", c: "Sala del grande fregio, Villa dei Misteri, 60 a.C. circa, Pompei.", i: "Le figure camminano lungo le pareti come su un palcoscenico, sopra uno zoccolo che imita il marmo." },
  { f: "s139_1.webp", c: "Villa dei Misteri (particolare), Pompei.", i: "Le donne si preparano al rito; al centro una sacerdotessa siede di spalle." }] },

{ ch: 11, h: "Due pitture a confronto", lay: [[2], [0, 1]], p: "A sinistra la Tomba del Tuffatore, dipinta dai Greci di Paestum nel V secolo a.C.; a destra la Villa dei Misteri, del I secolo a.C. La pittura greca è grafica e bidimensionale: figure sottili, su fondo chiaro. Quella romana è pittorica e tridimensionale: figure grandi, piene di volume e di ombre. In quattro secoli la pittura ha imparato a fingere lo spazio.",
  m: [{ f: "s140_2.webp", c: "Tomba del Tuffatore, lastra laterale, 480-470 a.C. circa, Paestum, Museo Archeologico Nazionale." },
  { f: "s139_1.webp", c: "Villa dei Misteri (particolare), 60 a.C. circa, Pompei." },
  { f: "tuffatore_tomba.webp", c: "Tomba del Tuffatore, le lastre ricomposte, 480-470 a.C. circa, Paestum, Museo Archeologico Nazionale.", i: "Sulle pareti un banchetto, sul coperchio il giovane che si tuffa: forse il passaggio dalla vita alla morte. Figure di contorno, colori piatti, fondo chiaro." }] },

{ ch: 11, h: "I quattro stili", p: "I dipinti di Pompei si dividono in quattro stili. Il primo (II-I secolo a.C.) non ha immagini: imita lastre di marmo colorato, in modo economico. Il secondo, “dell’architettura in prospettiva”, apre la parete su colonne e paesaggi, come nel giardino dipinto della Villa di Livia. Il terzo, “ornamentale”, ha un fondo di un solo colore, spesso scuro, con figure e decorazioni sottili. Il quarto, “dell’illusionismo prospettico”, il più ricco, aggiunge figure in stucco e scene fantastiche. Il rosso dei Romani è così famoso da chiamarsi “rosso pompeiano”.",
  m: [{ f: "s141_1.webp", pa: 1, c: "I quattro stili della pittura pompeiana, schema.",
  i: "Tocca i numeri per conoscere i quattro stili.",
  hs: [[12, 55, "I stile", "Detto “a incrostazione”: lo stucco dipinto imita blocchi di marmo colorato."],
       [37, 55, "II stile", "Detto “architettonico”: finte colonne e finestre aprono la parete su spazi immaginari."],
       [62, 55, "III stile", "Detto “ornamentale”: pareti piatte di colore, sottili decorazioni e piccoli quadri al centro."],
       [87, 55, "IV stile", "Detto “fantastico”: architetture irreali, prospettive ardite, mescolanza di tutto."]] }] },

{ ch: 11, h: "Il mosaico", p: "Il mosaico si fa con piccoli pezzi di pietra, vetro o terracotta, le tessere, fissati nella malta. I Romani lo usavano soprattutto per i pavimenti, perché resiste al passaggio e all’acqua. Guarda il volto: con tante tessere colorate si possono creare sfumature, come in un dipinto.",
  m: [{ f: "s142_1.webp", c: "Un mosaicista romano al lavoro, illustrazione.", i: "Il disegno veniva tracciato sulla malta fresca; poi si posavano le tessere una alla volta." },
  { f: "s143_1.webp", c: "Tessere di mosaico in vetro." },
  { f: "s144_1.webp", c: "Volto femminile, mosaico romano." }] },

{ ch: 11, h: "Il mosaico di Alessandro", p: "Nella Casa del Fauno a Pompei c’era un pavimento straordinario: la battaglia tra Alessandro Magno e il re persiano Dario. È fatto con più di un milione di tessere minuscole. Alessandro avanza a cavallo da sinistra; Dario, sul carro, si volta spaventato e sta per fuggire.",
  m: [{ f: "s145_1.webp", c: "Mosaico di Alessandro, 100 a.C. circa, Napoli, Museo Archeologico Nazionale.",
  i: "Probabilmente copia un famoso dipinto greco perduto e raffigura forse la battaglia di Isso (333 a.C.). A sinistra Alessandro, senza elmo, punta la lancia contro il nemico; a destra il re persiano Dario si volta sul carro e sta per fuggire. Al centro un cavallo visto da dietro, di scorcio: un’audacia straordinaria per l’epoca. Le lunghe lance riempiono il cielo; le zone chiare senza figure sono parti perdute." },
  { f: "s146_1.webp", c: "Mosaico di Alessandro (particolare di Alessandro).", i: "Il volto è fatto con tessere piccolissime, di pochi millimetri." },
  { f: "s147_1.webp", c: "Il restauro del Mosaico di Alessandro, Napoli.", i: "Negli ultimi anni il mosaico è stato restaurato davanti al pubblico del museo." }] },
);

;
S.push(
/* ---------------- 12. Un impero sul Mediterraneo ---------------- */
{ sec: 1, ch: 12, h: "Un impero sul Mediterraneo", p: "Alessandro Magno aveva sognato un impero dalla Grecia all’India. I Romani lo ammiravano e ne costruirono un altro intorno al Mediterraneo: dall’Europa al Nord Africa, fino all’Egitto.",
  m: [{ f: "s154_1.webp", c: "Rovine di Volubilis, Marocco.", i: "Una città romana ai piedi delle montagne del Marocco." }] },

{ ch: 12, h: "Il mito di Alessandro", lay: [[0, 2, 1], [3, 4]], p: "I Romani erano affascinati da Alessandro Magno. Si racconta che Giulio Cesare pianse davanti a una sua statua, perché alla sua età Alessandro aveva già conquistato il mondo. Augusto andò a visitare la sua tomba ad Alessandria d’Egitto. Anche gli artisti di epoche successive hanno amato raccontarne la storia.",
  m: [{ f: "s148_1.webp", c: "Cesare davanti alla statua di Alessandro, incisione dell’Ottocento." },
  { f: "s148_2.webp", c: "Omaggio alla tomba di Alessandro, dipinto." },
  { f: "s149_1.webp", c: "Testa di Alessandro Magno, marmo, arte ellenistica.", i: "Capelli mossi come una criniera, sguardo rivolto verso l’alto: è il ritratto di un eroe ispirato." },
  { f: "s149_2.webp", c: "Scena della vita di Alessandro, dipinto." },
  { f: "s149_3.webp", c: "Scena della vita di Alessandro, dipinto." }] },

{ ch: 12, h: "Due imperi a confronto", p: "Confronta l’impero di Alessandro (IV secolo a.C.) con quello romano. Alessandro conquistò in pochi anni un territorio immenso verso oriente, fino all’India, ma dopo la sua morte, nel 323 a.C., l’impero si divise. Quello romano crebbe lentamente e durò secoli.",
  m: [{ w: "hmap", id: "alessandro", fill: 1, th: "s151_1.webp" }],
  o: [{ f: "s151_1.webp", c: "L’impero di Alessandro Magno, carta.", i: "Dalla Grecia all’Egitto, dalla Persia fino al fiume Indo, in poco più di dieci anni." },
  { f: "s152_1.webp", c: "L’impero romano e l’impero di Alessandro, carta di confronto.", i: "In rosso l’impero romano, in viola quello di Alessandro: si sovrappongono solo in parte." }] },

{ ch: 12, h: "Volubilis, in Marocco", p: "Anche il Marocco era romano! Volubilis era una città della provincia della Mauretania Tingitana, vicino all’attuale Meknès. Ci sono ancora un arco di trionfo, una basilica, il foro e bellissimi mosaici. È patrimonio dell’UNESCO dal 1997. Qualcuno di voi c’è stato?",
  o: [{ f: "s153_1.webp", c: "Il sito archeologico di Volubilis, Marocco, carta." }],
  m: [{ w: "hmap", id: "volubilis", th: "s153_1.webp", flag: { f: "s153_2.webp", c: "Bandiera del Marocco." } },
  { f: "s154_1.webp", c: "Rovine di Volubilis, Marocco.", i: "Le colonne della basilica e l’arco di Caracalla si vedono da lontano, nella pianura." },
  { f: "s155_1.webp", c: "Pavimento a mosaico in una casa di Volubilis." }] },

{ ch: 12, h: "Tesori di Volubilis", p: "Nelle case di Volubilis i pavimenti erano coperti di mosaici con scene mitologiche, come nelle ville d’Italia. Nella città sono stati trovati anche splendidi bronzi, oggi conservati a Rabat.",
  m: [{ f: "s156_1.webp", c: "Mosaico con scena mitologica, arte romana." },
  { f: "s157_1.webp", c: "Busto in bronzo da Volubilis, Rabat, Museo Archeologico.", i: "Un giovane dai capelli ricci: alcuni studiosi pensano che rappresenti Giuba II, re di Mauretania, cresciuto a Roma alla corte di Augusto." }] },

{ ch: 12, h: "Alessandria d’Egitto", p: "Alessandria fu fondata da Alessandro Magno nel 331 a.C. e diventò la città più colta del mondo antico, con il Faro e la grande Biblioteca. Dal 30 a.C. l’Egitto fu una provincia romana. Nelle sue case e nelle sue tombe si mescolano arte egizia, greca e romana.",
  o: [{ f: "s158_1.webp", c: "Alessandria d’Egitto, carta." }],
  m: [{ w: "hmap", id: "alessandria", th: "s158_1.webp", flag: { f: "s158_2.webp", c: "Bandiera dell’Egitto." } },
  { f: "s159_1.webp", pa: 1, c: "Tomba sotterranea, disegno ricostruttivo.", i: "Le famiglie ricche si facevano scavare nella roccia tombe con stanze per il banchetto funebre." },
  { f: "s160_1.webp", c: "Mosaico con testa di Medusa, Alessandria d’Egitto.", i: "La testa di Medusa, con i capelli di serpenti, serviva a tenere lontano il male." },
  { f: "s160_2.webp", c: "Mosaico con testa di Medusa (particolare)." }] },

{ ch: 12, h: "Iside, una dea egizia a Roma", lay: [[0, 1, 2]], p: "I Romani accoglievano anche gli dèi dei popoli conquistati. La dea egizia Iside ebbe templi in tutto l’impero, anche a Pompei e a Roma. A destra la vediamo come la dipingevano gli Egizi, con le ali aperte; a sinistra con un volto romano.",
  m: [{ f: "s161_1.webp", c: "Testa di Iside, marmo, epoca romana.", i: "Sulla testa una corona di foglie o di piume, simbolo della dea." },
  { f: "s161_2.webp", c: "Cerimonia in onore di Iside, affresco da Ercolano, Napoli, Museo Archeologico Nazionale.", i: "Sacerdoti vestiti di bianco celebrano un rito davanti al tempio; ai lati, sfingi e ibis." },
  { f: "s161_3.webp", c: "Iside alata, pittura egizia." }] },

{ ch: 12, h: "I ritratti del Fayum", lay: [[0, 1]], p: "In Egitto, in epoca romana, sulle mummie si metteva un ritratto dipinto su una tavoletta di legno: il volto del defunto, che ci guarda con grandi occhi. Questi ritratti, del I-III secolo d.C., sono tra i primi veri ritratti dipinti della storia. Sembrano fotografie di persone di duemila anni fa.",
  m: [{ f: "s162_1.webp", nocrop: 1, c: "Ritratti del Fayum, I-III secolo d.C., Egitto.", i: "La tecnica era l’encausto: colori mescolati con cera calda, stesi sul legno." },
  { f: "s162_2.webp", nocrop: 1, c: "Mummia con ritratto, epoca romana, Egitto.", i: "Il ritratto era inserito tra le bende, all’altezza del volto." }] },

/* ---------------- 13. Costantino ---------------- */
{ sec: 1, ch: 13, h: "Costantino", p: "Costantino fu l’imperatore che cambiò la storia: diede libertà ai cristiani e fondò una nuova capitale, Costantinopoli. Le sue statue erano gigantesche.",
  m: [{ f: "s164_1.webp", c: "Frammenti del Colosso di Costantino, Roma, Musei Capitolini.", i: "La testa, la mano, il piede: pezzi di un gigante." }] },

{ ch: 13, h: "Il colosso di Costantino", p: "Nel cortile dei Musei Capitolini ci sono pezzi enormi: una testa, una mano con il dito alzato, un piede, un ginocchio. Appartenevano a una statua seduta alta circa 13 metri, che stava nella Basilica di Massenzio. Le parti nude erano di marmo; il corpo forse di legno e bronzo dorato.",
  m: [{ f: "s163_1.webp", c: "Testa del Colosso di Costantino, 313-324 d.C., Roma, Musei Capitolini.", i: "Da sola è alta più di due metri e mezzo." },
  { f: "s164_1.webp", c: "Frammenti del Colosso di Costantino nel cortile del Palazzo dei Conservatori, Roma." },
  { f: "s165_1.webp", c: "Testa, mano e piede del Colosso di Costantino, Roma, Musei Capitolini.", i: "Prova a confrontare la grandezza del dito con quella di una persona!" }] },

{ ch: 13, h: "Statue giganti", p: "Costantino si fece ritrarre come Giove, il re degli dèi, seduto su un trono. Questo tipo di statua ricorda una delle sette meraviglie del mondo antico: lo Zeus di Olimpia, scolpito da Fidia in oro e avorio, alto circa 12 metri.",
  m: [{ f: "s166_1.webp", c: "Il Colosso di Costantino nella Basilica di Massenzio, ricostruzione.", i: "La statua stava in fondo alla basilica, dentro un’abside coperta da cassettoni." },
  { f: "s166_2.webp", c: "Lo Zeus di Olimpia di Fidia, ricostruzione.", i: "Fidia lo realizzò intorno al 435 a.C. La statua è andata perduta: la conosciamo da descrizioni e monete." }] },

{ ch: 13, h: "Il colosso rinasce", p: "Nel 2022 la Factum Foundation ha ricostruito il colosso a grandezza naturale, con scansioni 3D dei frammenti originali, per una mostra alla Fondazione Prada di Milano. Dal 2024 la copia è esposta a Roma, nel giardino di Villa Caffarelli, ai Musei Capitolini. Finalmente possiamo capire quanto era grande!",
  m: [{ f: "s167_1.webp", c: "La ricostruzione del Colosso di Costantino in laboratorio, Factum Foundation." },
  { f: "s168_1.webp", c: "Il Colosso di Costantino ricostruito, mostra Recycling Beauty, 2022-2023, Milano, Fondazione Prada." },
  { f: "s169_1.webp", c: "Il Colosso di Costantino ricostruito, dal 2024, Roma, giardino di Villa Caffarelli.", i: "Il giardino si trova dove sorgeva il tempio di Giove Capitolino." }] },

{ ch: 13, h: "Tre imperatori, tre volti", p: "Augusto, Caracalla, Costantino: tre secoli di ritratti imperiali. Augusto è giovane e ideale; Caracalla aggressivo e realistico; Costantino ha occhi enormi e lineamenti geometrici, quasi astratti. Il ritratto smette di imitare la natura e comincia a esprimere un’idea: il potere che viene dal cielo.",
  m: [{ f: "s170_1.webp", c: "Ritratto di Augusto, marmo, fine del I secolo a.C. - inizio del I secolo d.C." },
  { f: "s170_2.webp", c: "Ritratto di Caracalla, marmo, 212-217 d.C. circa." },
  { f: "s171_2.webp", c: "Testa colossale di Costantino, 313-324 d.C., Roma, Musei Capitolini." }] },

{ ch: 13, h: "Con questo segno vincerai", p: "Nel 312 d.C., prima della battaglia di Ponte Milvio contro il rivale Massenzio, Costantino avrebbe visto in sogno, o nel cielo, una croce con la scritta “In hoc signo vinces”, “con questo segno vincerai”. Vinse, e nel 313, con l’Editto di Milano, concesse ai cristiani la libertà di culto.",
  m: [{ f: "s172_1.webp", c: "Sogno di Costantino, Piero della Francesca, 1452-1466 circa, Arezzo, basilica di San Francesco.", i: "Di notte, nella tenda, Costantino dorme; un angelo scende dall’alto con una piccola croce. È una delle prime scene notturne della pittura italiana." },
  { f: "s173_1.webp", c: "Visione della Croce, Giulio Romano e bottega di Raffaello, 1520-1524, Città del Vaticano, Sala di Costantino.", i: "Costantino parla ai soldati; in cielo appare la croce tra gli angeli." }] },

{ ch: 13, h: "L’Arco di Costantino", p: "L’arco fu dedicato a Costantino nel 315 d.C. per la vittoria su Massenzio. Molte sculture furono prese da monumenti più antichi, di Traiano, Adriano e Marco Aurelio, e riusate: un riciclo di lusso. Confronta i tondi del II secolo con il fregio di Costantino sotto: figure tozze, frontali, in fila.",
  m: [{ f: "s174_1.webp", c: "Arco di Costantino, 315 d.C., Roma." },
  { f: "s175_1.webp", c: "Arco di Costantino, facciata, Roma.",
  i: "Tocca i numeri per scoprire da dove vengono le sculture.",
  hs: [[47, 20, "L’iscrizione", "Dedica il monumento a Costantino, che ha liberato la città dal “tiranno” Massenzio."],
       [32, 18, "I Daci prigionieri", "Statue di prigionieri barbari, prese da un monumento dell’età di Traiano."],
       [20, 21, "I pannelli", "Rilievi dell’età di Marco Aurelio; il volto dell’imperatore fu rilavorato."],
       [21, 64, "I tondi", "Scene di caccia e di sacrificio dell’età dell’imperatore Adriano (II secolo d.C.)."],
       [21, 74, "Il fregio di Costantino", "Il racconto della guerra contro Massenzio, scolpito nel 315: figure tozze e frontali."],
       [50, 80, "Il fornice centrale", "Il passaggio più grande, dove sfilava il corteo."]] },
  { f: "s176_1.webp", c: "Arco di Costantino (particolare dei tondi e del fregio)." },
  { f: "s177_1.webp", c: "Arco di Costantino (particolare dei tondi e del fregio)." }] },

/* ---------------- 14. Colonne istoriate ---------------- */
{ sec: 1, ch: 14, h: "Colonne istoriate", p: "Due colonne di marmo, a Roma, raccontano le guerre di due imperatori come in un lungo fumetto che sale a spirale verso il cielo. E due statue celebri mostrano come gli imperatori volevano essere visti: Augusto che parla ai soldati e Marco Aurelio a cavallo.",
  m: [{ f: "s181_1.webp", c: "Colonna di Marco Aurelio (particolare), Roma.", i: "Soldati, cavalli, battaglie scolpite nel marmo." }] },

{ ch: 14, h: "La Colonna Traiana", p: "Per celebrare la conquista della Dacia (l’attuale Romania) Traiano fece innalzare nel 113 d.C. una colonna onoraria: alta 100 piedi romani, quasi 30 metri, larga 3,80, fatta di 18 blocchi di marmo con dentro una scala a chiocciola. Intorno al fusto un fregio lungo 220 metri fa 23 giri e racconta in 154 scene, dal basso verso l’alto, le due guerre del 101-106 d.C. In cima c’era la statua di Traiano, sostituita nel 1587 da san Pietro; nella base, la stanza per la sepoltura dell’imperatore.",
  m: [{ f: "s136_1.webp", c: "Colonna Traiana, 113 d.C., Roma, Foro di Traiano.", i: "In cima oggi c’è una statua di san Pietro, messa nel 1587 al posto di quella di Traiano. Nella base erano conservate le ceneri dell’imperatore." },
  { f: "s136_2.webp", c: "Colonna Traiana, ricostruzione dei colori." },
  { f: "s137_1.webp", c: "Colonna Traiana (particolare dei rilievi)." }] },

{ ch: 14, h: "Una storia a spirale", p: "Le figure, un tempo colorate, mostrano battaglie ma anche la vita dei soldati: costruiscono mura, ponti e accampamenti, caricano barche di viveri sul Danubio, fanno sacrifici agli dèi. Sono disposte su più livelli per dare profondità, tra colline e alberi, in pose naturali. Traiano compare 59 volte: lo riconosci perché è un po’ più in rilievo, sta in alto, nessuno lo copre e tutti lo guardano. In otto scene parla ai soldati per incitarli: è l’adlocutio.",
  m: [{ f: "s178_1.webp", c: "Colonna Traiana, Roma." },
  { f: "s178_2.webp", c: "Colonna Traiana, ricostruzione dei colori (particolare)." },
  { f: "s179_1.webp", c: "Colonna Traiana (particolare del fregio).", i: "Le figure sono scolpite a bassorilievo, poco sporgenti: sembrano disegnate nel marmo." }] },

{ ch: 14, h: "La Colonna di Marco Aurelio", p: "Pochi decenni dopo, in piazza Colonna, fu innalzata la colonna di Marco Aurelio, che racconta le guerre contro Germani e Sarmati. Qui i rilievi sono più profondi, con ombre forti, e le figure più drammatiche: la guerra non è più gloriosa, è dura e piena di dolore. Dello stesso imperatore resta la statua equestre in bronzo dorato (176-180 d.C.), l’unica arrivata fino a noi: si salvò perché nel Medioevo fu scambiata per Costantino. Michelangelo la mise al centro della piazza del Campidoglio ed è sulla moneta italiana da 50 centesimi.",
  m: [{ f: "s180_1.webp", c: "Colonna di Marco Aurelio, 180-193 d.C., Roma, piazza Colonna." },
  { f: "s180_2.webp", pa: 1, c: "Colonna di Marco Aurelio, prospetto e sezione, disegno.", i: "Dentro, una scala a chiocciola sale fino in cima, illuminata da piccole finestre." },
  { f: "s181_1.webp", c: "Colonna di Marco Aurelio (particolare)." }] },

{ ch: 14, h: "Rilievi a confronto", p: "Metti a confronto i due fregi. Nella Colonna di Marco Aurelio le figure sporgono di più, i solchi sono profondi e scuri, i corpi si accalcano. Nella Colonna Traiana il rilievo è più basso e ordinato. Quale ti sembra più facile da leggere da lontano?",
  m: [{ f: "s182_1.webp", c: "Rilievi della Colonna di Marco Aurelio, Roma." },
  { f: "s182_2.webp", c: "Rilievi della Colonna Traiana, Roma." }] },

{ ch: 14, h: "Il miracolo della pioggia", p: "Uno degli episodi più famosi della Colonna di Marco Aurelio: l’esercito romano, assetato e circondato dai nemici, viene salvato da un temporale improvviso. Un enorme dio della pioggia, con le ali aperte e la barba che gronda acqua, stende le braccia sopra i soldati.",
  m: [{ f: "s183_1.webp", c: "Il miracolo della pioggia, Colonna di Marco Aurelio, 180-193 d.C., Roma.", i: "Sotto la pioggia, i nemici e i loro cavalli vengono travolti dall’acqua." }] },

/* ---------------- 15. I primi cristiani ---------------- */
{ sec: 1, ch: 15, h: "I primi cristiani", p: "Prima di Costantino i cristiani erano spesso perseguitati. Si riunivano nelle case e seppellivano i loro morti nelle catacombe, dove dipingevano e incidevano simboli.",
  m: [{ f: "s185_1.webp", c: "Catacombe di Priscilla, II-V secolo, Roma.", i: "Gallerie scavate nel tufo, con le tombe nelle pareti." }] },

{ ch: 15, h: "Le catacombe", p: "Le catacombe sono cimiteri sotterranei scavati nel tufo: chilometri di gallerie su più piani, con le tombe nelle pareti, i loculi. Non erano nascondigli: erano cimiteri, dove i cristiani andavano a seppellire e a ricordare i loro morti. Alcune stanze sono dipinte.",
  m: [{ f: "s185_1.webp", c: "Catacombe di Priscilla, II-V secolo, Roma, via Salaria." },
  { f: "s186_1.webp", c: "Catacombe di Commodilla, cubicolo dipinto, IV secolo, Roma.", i: "Un cubicolo era una piccola stanza di famiglia, con le pareti e il soffitto affrescati." }] },

{ ch: 15, h: "Gesù e la Palestina", p: "Il cristianesimo nacque in Palestina, allora provincia romana, con la predicazione di Gesù di Nazareth nel I secolo d.C. I suoi discepoli diffusero il messaggio in tutto l’impero, lungo le strade e le rotte del Mediterraneo.",
  o: [{ f: "s187_2.webp", c: "La Palestina al tempo di Gesù, carta.", i: "Galilea, Samaria, Giudea: le regioni dove Gesù visse e predicò." }],
  m: [{ w: "hmap", id: "palestina", th: "s187_2.webp" },
  { f: "s187_1.webp", c: "Il discorso della montagna, Carl Heinrich Bloch, 1877, Hillerød (Danimarca), Castello di Frederiksborg.", i: "Un pittore dell’Ottocento immagina Gesù che parla alla folla seduta sulla collina." }] },

{ ch: 15, h: "Il monogramma di Cristo", p: "Uno dei simboli più antichi è il Chi-Rho: le prime due lettere del nome greco di Cristo, ΧΡΙΣΤΟΣ (Christós), cioè la X (chi) e la P (rho), sovrapposte. Spesso ai lati ci sono α e ω, la prima e l’ultima lettera dell’alfabeto greco: Cristo è il principio e la fine. Costantino lo fece mettere sugli scudi dei soldati.",
  m: [{ f: "s189_1.webp", pa: 1, c: "Il Chi-Rho, monogramma di Cristo." },
  { f: "s192_1.webp", c: "Chi-Rho dentro una corona, rilievo." },
  { f: "s192_2.webp", c: "Chi-Rho inciso su una lastra." },
  { f: "s192_3.webp", c: "Chi-Rho dentro una corona, rilievo su sarcofago." },
  { f: "s192_4.webp", c: "Chi-Rho su una moneta." },
  { f: "s192_5.webp", c: "Chi-Rho con alfa e omega, rilievo." },
  { f: "s192_6.webp", c: "Iscrizione funeraria con il Chi-Rho." }] },

{ ch: 15, h: "Il pesce", p: "In greco “pesce” si dice ΙΧΘΥΣ (ichthýs). Le sue lettere sono le iniziali di una frase: Iēsoûs Christòs Theoû Yiòs Sōtḗr, “Gesù Cristo, Figlio di Dio, Salvatore”. Per questo il pesce divenne un segno di riconoscimento tra i cristiani. Ricordava anche i miracoli e gli apostoli pescatori.",
  m: [{ f: "s193_1.webp", pa: 1, c: "ICHTHYS, il segno del pesce, schema." },
  { f: "s194_2.webp", c: "Pesce con la scritta ΙΧΘΥC, iscrizione dipinta." },
  { f: "s194_1.webp", c: "Pesce e croce, rilievo." },
  { f: "s194_3.webp", c: "Pesce e scritta ΙΧΘΥC, iscrizione incisa." },
  { f: "s194_4.webp", c: "Il segno del pesce inciso nella pietra." },
  { f: "s194_5.webp", c: "Pesce e ancora su una lastra." }] },

{ ch: 15, h: "L’ancora", p: "L’ancora tiene ferma la nave nella tempesta: per i cristiani è il simbolo della speranza. La sua forma, con il braccio orizzontale, ricorda anche una croce nascosta. Nella lastra a destra, due pesci nuotano verso un’ancora.",
  m: [{ f: "s195_1.webp", c: "Ancora incisa, catacombe di Roma." },
  { f: "s195_2.webp", c: "Ancora incisa su una lapide." },
  { f: "s196_1.webp", c: "Lapide con due pesci e un’ancora." }] },

{ ch: 15, h: "Il glossario dei simboli", p: "Le immagini delle catacombe parlano con i simboli. Tocca le carte per girarle e scoprire che cosa significa ciascuno.",
  m: [{ w: "symbols", r: 1.6, th: "s198_2.webp" }] },

{ ch: 15, h: "Noè e la colomba", p: "Noè si salva dal diluvio nell’arca; una colomba torna con un ramoscello d’ulivo nel becco: la tempesta è finita. Per i cristiani l’arca era la Chiesa che salva, e la colomba con l’ulivo è ancora oggi il simbolo della pace.",
  m: [{ f: "s197_1.webp", c: "Noè nell’arca, mosaico.", i: "L’arca è disegnata come una casetta di legno che galleggia; in alto si vede l’arcobaleno." }] },

{ ch: 15, h: "L’agnello e il buon pastore", p: "L’agnello ricorda Cristo che si sacrifica, come gli agnelli offerti a Dio nell’Antico Testamento: è l’Agnus Dei, l’agnello di Dio. Il buon pastore porta sulle spalle una pecorella: è Cristo che si prende cura di ogni persona. L’immagine deriva da statue pagane di pastori, ma assume un significato nuovo.",
  m: [{ f: "s198_1.webp", c: "Agnello con la croce, rilievo." },
  { f: "s198_2.webp", c: "Agnello, rilievo in un tondo." },
  { f: "s198_3.webp", c: "Agnello con la croce, rilievo." },
  { f: "s199_1.webp", c: "Il buon pastore, rilievo." },
  { f: "s199_2.webp", c: "Il buon pastore tra gli animali, lastra incisa." }] },

{ ch: 15, h: "Pavoni e vasi", p: "Si credeva che la carne del pavone non si decomponesse mai: per questo è il simbolo dell’immortalità e della resurrezione. Spesso due pavoni o due colombe bevono da un vaso, il kantharos: è l’acqua della vita.",
  m: [{ f: "s200_1.webp", c: "Pavone, affresco, catacombe di Roma." },
  { f: "s200_2.webp", pa: 1, c: "Pavone, disegno da un’incisione." },
  { f: "s200_3.webp", c: "Sarcofago con Chi-Rho e pavoni." },
  { f: "s200_4.webp", c: "Pavone e colomba, affresco in un cubicolo." },
  { f: "s200_5.webp", c: "Pavone, affresco." },
  { f: "s200_6.webp", c: "Uccelli ai lati di un vaso, lastra scolpita." },
  { f: "s201_1.webp", c: "Pavoni e vaso, affresco, catacombe di Roma." }] },

{ ch: 15, h: "Il pellicano e gli uccelli", p: "Una leggenda medievale racconta che il pellicano, per nutrire i piccoli, si ferisce il petto con il becco e dà loro il proprio sangue. Divenne così il simbolo di Cristo che dona la vita. Nelle catacombe compaiono anche tanti altri uccelli, immagine delle anime in paradiso.",
  m: [{ f: "s202_1.webp", c: "Il pellicano che nutre i piccoli, pittura medievale." },
  { f: "s203_1.webp", c: "Pavone inciso su una lapide." },
  { f: "s203_2.webp", c: "Uccello, affresco." }] },

{ ch: 15, h: "Segni incisi", p: "Le lapidi delle catacombe sono piene di piccoli segni incisi o dipinti: la luna e le stelle, vasi, colombe con il ramo d’ulivo, palme. Sono disegni semplici, a volte un po’ goffi, fatti da persone comuni per ricordare chi amavano. La palma è il segno della vittoria: quella dei martiri sulla morte.",
  m: [{ f: "s204_1.webp", c: "Luna e stella incise su una lapide." },
  { f: "s204_2.webp", c: "Vaso dipinto." },
  { f: "s205_1.webp", c: "Colomba con ramo, incisione." },
  { f: "s205_2.webp", c: "Ramo di palma inciso." },
  { f: "s205_3.webp", c: "Colomba con ramo e Chi-Rho, pittura." }] },

/* ---------------- 16. Monaci e miniature ---------------- */
{ sec: 1, ch: 16, h: "Monaci e miniature", p: "Alcuni cristiani scelsero di lasciare il mondo per vivere in preghiera: nel deserto, in cima a una colonna, o in comunità chiamate monasteri. Nei monasteri si copiavano e decoravano i libri.",
  m: [{ f: "s213_1.webp", c: "Sacra di San Michele, Sant’Ambrogio di Torino (Torino).", i: "Un’abbazia aggrappata alla roccia, all’imbocco della Val di Susa." }] },

{ ch: 16, h: "Gli eremiti del deserto", p: "Sant’Antonio abate visse da eremita nel deserto d’Egitto, tra il III e il IV secolo. Secondo la tradizione i demoni lo tormentavano con visioni spaventose, ma lui resisteva. Michelangelo, a circa tredici anni, copiò una stampa con questa scena: forse è il suo primo dipinto.",
  m: [{ f: "s206_1.webp", c: "Il tormento di sant’Antonio, attribuito a Michelangelo, 1487-1488 circa, Fort Worth (Stati Uniti), Kimbell Art Museum.", i: "I demoni, metà pesci e metà rettili, sollevano il santo in aria e lo tirano da ogni parte; sotto, un paesaggio calmo." },
  { f: "s207_1.webp", c: "Sant’Antonio abate nel deserto, dipinto del Quattrocento.", i: "Il santo cammina da solo tra colline spoglie: il deserto è il luogo del silenzio e della prova." }] },

{ ch: 16, h: "Gli stiliti", p: "Alcuni monaci della Siria scelsero una vita ancora più estrema: vivere in cima a una colonna. Il più famoso, san Simeone lo Stilita, nel V secolo, restò sulla sua colonna per più di trent’anni. Da lassù pregava e dava consigli alla folla che veniva a trovarlo.",
  m: [{ f: "s207_2.webp", c: "Uno stilita sulla sua colonna, miniatura bizantina." },
  { f: "s208_1.webp", c: "Uno stilita, icona." },
  { f: "s209_1.webp", c: "Due stiliti sulle loro colonne, icona." },
  { f: "s209_2.webp", c: "San Simeone stilita, icona." }] },

{ ch: 16, h: "San Benedetto", p: "San Benedetto da Norcia, nel VI secolo, fondò il monastero di Montecassino e scrisse una Regola per i monaci, riassunta nel motto “Ora et labora”: prega e lavora. I monasteri benedettini si diffusero in tutta Europa e diventarono centri di studio, agricoltura e accoglienza.",
  m: [{ f: "s210_1.webp", c: "San Benedetto, dipinto." },
  { f: "s211_1.webp", c: "Abbazia di Montecassino (Frosinone).", i: "Fondata intorno al 529, fu distrutta e ricostruita più volte; l’ultima volta dopo i bombardamenti del 1944." }] },

{ ch: 16, h: "La Sacra di San Michele", p: "In Piemonte, all’imbocco della Val di Susa, sulla cima del monte Pirchiriano, sorge la Sacra di San Michele: un’abbazia fondata alla fine del X secolo e ingrandita nei secoli successivi. Sembra crescere dalla roccia. È il monumento simbolo del Piemonte. Ci sei mai stato?",
  m: [{ f: "s212_1.webp", c: "Sacra di San Michele, monte Pirchiriano (Torino)." },
  { f: "s213_1.webp", c: "Sacra di San Michele, Sant’Ambrogio di Torino (Torino).", i: "Per entrare nella chiesa si sale lo Scalone dei Morti, scavato in parte nella roccia." }] },

{ ch: 16, h: "I libri miniati", p: "Nei monasteri, nello scriptorium, i monaci amanuensi copiavano a mano i libri su pergamena. Le lettere iniziali erano decorate con figure, fiori e oro: sono i capilettera miniati. La parola “miniatura” viene da minio, il colore rosso usato per le iniziali, non da “piccolo”!",
  m: [{ f: "s214_1.webp", c: "Capolettera miniato B con figura, pagina di un salterio.", i: "Il testo è in latino: Beatus vir qui non abiit in consilio impiorum, l’inizio del primo Salmo." },
  { f: "s215_1.webp", c: "Pagina miniata con notazione musicale." },
  { f: "s215_2.webp", c: "Capolettera D con un re in preghiera, miniatura." }] },

{ ch: 16, h: "Lettere gotiche", p: "Nel tardo Medioevo i copisti usavano una scrittura stretta e spigolosa, la gotica. Ancora oggi la troviamo nei titoli dei giornali, nei tatuaggi, sulle copertine dei dischi. Prova a scrivere il tuo nome in gotico, con un capolettera decorato!",
  m: [{ f: "s216_1.webp", pa: 1, c: "Alfabeto gotico." },
  { f: "s217_1.webp", c: "Alfabeto gotico, tavola." },
  { f: "s217_2.webp", pa: 1, c: "Alfabeto gotico con numeri e segni." },
  { f: "s218_1.webp", c: "Capilettera decorati, tavola." }] },

/* ---------------- 17. Bisanzio ---------------- */
{ sec: 1, ch: 17, h: "Bisanzio", p: "Nel 330 Costantino fondò una nuova capitale sul Bosforo: Costantinopoli. Quando l’impero d’Occidente crollò, nel 476, quello d’Oriente continuò a vivere per altri mille anni: lo chiamiamo impero bizantino.",
  m: [{ f: "s223_1.webp", c: "Costantinopoli, ricostruzione illustrata.", i: "La città, circondata dal mare su tre lati." }] },

{ ch: 17, h: "Una nuova Roma sul Bosforo", p: "Costantinopoli sorgeva dove prima c’era la città greca di Bisanzio, su uno stretto tra l’Europa e l’Asia: il Bosforo. Lì si parlava greco, perché da secoli quelle terre facevano parte del mondo greco. Oggi la città si chiama Istanbul.",
  m: [{ f: "s221_1.webp", c: "Il Bosforo e Costantinopoli, carta.", i: "A sinistra l’Europa, a destra l’Asia; in mezzo il Bosforo, che collega il Mar Nero al Mar di Marmara." },
  { w: "hmap", id: "dialetti", th: "s220_1.webp" },
  { f: "s219_1.webp", c: "Moneta antica in bronzo." }],
  o: [{ f: "s220_1.webp", c: "I dialetti greci dell’età classica, carta.", i: "Il mondo greco si estendeva su tutte le coste del Mar Egeo." }] },

{ ch: 17, h: "La fine dell’impero d’Occidente", p: "Tra il III e il V secolo popoli germanici e altri invasori premevano sui confini. Nel 476 l’ultimo imperatore d’Occidente, il giovane Romolo Augustolo, fu deposto. In Oriente, invece, l’impero resistette fino al 1453, quando Costantinopoli fu conquistata dai Turchi ottomani.",
  m: [{ w: "hmap", id: "invasioni", fill: 1, th: "s222_1.webp" }],
  o: [{ f: "s222_1.webp", c: "Le invasioni del III secolo nell’impero romano, carta.", i: "Le frecce mostrano i percorsi dei popoli che entrarono nell’impero." }] },

{ ch: 17, h: "Costantinopoli", p: "Costantinopoli era enorme e ricchissima: palazzi, chiese, un grande ippodromo per le corse dei carri, porti pieni di navi. Nel VI secolo l’imperatore Giustiniano volle renderla ancora più splendida e fece costruire la chiesa più grande del mondo: Santa Sofia.",
  m: [{ f: "s223_1.webp", c: "Costantinopoli, ricostruzione illustrata.", i: "Si riconoscono l’ippodromo, allungato, e la grande cupola di Santa Sofia." },
  { f: "s224_1.webp", c: "L’imperatore Giustiniano, mosaico (particolare), 547 circa, Ravenna, basilica di San Vitale.", i: "La corona di perle e gemme, l’aureola, la veste di porpora: Giustiniano si fa rappresentare come un sovrano scelto da Dio." }] },
);

;
S.push(
/* ---------------- 18. Santa Sofia ---------------- */
{ sec: 1, ch: 18, h: "Santa Sofia", p: "Per quasi mille anni è stata la chiesa più grande del mondo cristiano; poi è diventata moschea, poi museo, poi di nuovo moschea. Santa Sofia è un edificio che racconta la storia di Istanbul.",
  m: [{ f: "s225_1.webp", c: "Santa Sofia (Hagia Sophia), 532-537, Istanbul.", i: "La grande cupola e i quattro minareti aggiunti dagli Ottomani." }] },

{ ch: 18, h: "La Santa Sapienza", p: "Santa Sofia fu costruita in soli cinque anni, dal 532 al 537, dagli architetti Antemio di Tralle e Isidoro di Mileto. Il nome significa “Santa Sapienza” di Dio. Dopo la conquista ottomana del 1453 fu trasformata in moschea e le furono aggiunti quattro minareti.",
  m: [{ f: "s225_1.webp", c: "Santa Sofia, 532-537, Istanbul.", i: "Di sera, illuminata, sembra una montagna di cupole." },
  { f: "s226_1.webp", c: "Santa Sofia vista da sud, Istanbul.", i: "Intorno all’edificio sono stati aggiunti nei secoli contrafforti, mausolei e fontane." },
  { f: "s227_1.webp", c: "Santa Sofia vista dall’alto, Istanbul.", i: "Sullo sfondo, il Bosforo." }] },

{ ch: 18, h: "Pianta e sezione", p: "La pianta unisce due idee: la basilica rettangolare dei Romani e la cupola centrale. La grande cupola è sostenuta da quattro grandi archi e da due mezze cupole, una a est e una a ovest. Dall’esterno Santa Sofia sembra una montagna di cupole.",
  m: [{ f: "s230_1.webp", pa: 1, c: "Santa Sofia, sezione e pianta, disegno.", i: "In basso la pianta: un grande rettangolo con al centro il cerchio della cupola. In alto la sezione: la cupola, le mezze cupole e le gallerie." },
  { f: "s231_1.webp", c: "Santa Sofia, sezione, disegno dell’Ottocento." },
  { f: "s232_1.webp", c: "Santa Sofia, tavola illustrata con la storia dell’edificio.", i: "Dal 537 al 1453 basilica cristiana; dal 1453 moschea; dal 1934 museo, per decisione di Mustafa Kemal Atatürk, fondatore della Turchia moderna; dal 2020 di nuovo moschea." }] },

{ ch: 18, h: "Una cupola sospesa", p: "Alla base della cupola si apre una corona di quaranta finestre. La luce entra da tutte le parti e la cupola sembra sospesa nell’aria. Lo storico Procopio, che la vide costruire, scrisse che sembrava appesa al cielo con una catena d’oro.",
  m: [{ f: "s228_1.webp", c: "L’interno di Santa Sofia, Istanbul." },
  { f: "s233_1.webp", c: "La luce sotto la cupola, Santa Sofia." },
  { f: "s233_2.webp", c: "La navata e la cupola, Santa Sofia.", i: "Le persone in basso sembrano minuscole: la cupola è alta circa 55 metri." }] },

{ ch: 18, h: "Due cupole a confronto", p: "La cupola del Pantheon è pesante e chiusa, illuminata solo dall’oculo. Quella di Santa Sofia è più stretta, circa 31 metri di diametro, ma più alta, circa 55 metri dal pavimento, e sembra leggera e piena di luce. Due modi di pensare lo spazio: uno romano, uno bizantino.",
  m: [{ f: "s234_1.webp", c: "La cupola del Pantheon, Roma.", i: "Cassettoni regolari e un solo occhio di luce." },
  { f: "s235_1.webp", c: "Pantheon e Santa Sofia a confronto.", i: "A sinistra la cupola del Pantheon; a destra quella di Santa Sofia, appoggiata su una corona di finestre." }] },

{ ch: 18, h: "Dentro Santa Sofia", p: "Lo spazio interno è immenso. Le pareti sono rivestite di marmi colorati e, in alto, di mosaici d’oro. I grandi dischi con le scritte in arabo sono stati aggiunti nell’Ottocento: riportano i nomi di Allah, del profeta Maometto e dei primi califfi.",
  m: [{ f: "s236_1.webp", c: "Le cupole di Santa Sofia viste dal basso.", i: "Cupola, mezze cupole e nicchie si aprono una dentro l’altra, come una corolla." },
  { f: "s237_1.webp", c: "La navata di Santa Sofia con i visitatori." },
  { f: "s229_1.webp", c: "Medaglioni con iscrizioni arabe, Santa Sofia." }] },

{ ch: 18, h: "Le scritte d’oro", p: "Questi grandi medaglioni, larghi circa 7,5 metri, furono dipinti dal calligrafo Kazasker Mustafa İzzet Efendi a metà dell’Ottocento. Accanto a loro, nell’abside, la Madonna con il Bambino in mosaico: nello stesso edificio convivono arte cristiana e arte islamica.",
  m: [{ f: "s238_1.webp", c: "Medaglione con il nome di Abu Bakr, primo califfo, Santa Sofia, Istanbul." },
  { f: "s238_2.webp", c: "Medaglione con il nome di Muhammad, il profeta Maometto, Santa Sofia, Istanbul." },
  { f: "s239_1.webp", c: "Medaglione con il nome di Allah e mosaici dell’abside, Santa Sofia." },
  { f: "s240_1.webp", c: "Medaglione con il nome di Allah, Santa Sofia." },
  { f: "s240_2.webp", c: "La Madonna con il Bambino nell’abside e un medaglione, Santa Sofia." }] },

{ ch: 18, h: "I mosaici di Santa Sofia", p: "Nell’abside c’è la Madonna in trono con il Bambino, del IX secolo; vicino, un arcangelo con ali di penne colorate. Le figure risplendono su un fondo d’oro: non c’è paesaggio, non c’è ombra, solo luce. È il mondo del cielo.",
  m: [{ f: "s241_1.webp", c: "L’arcangelo Gabriele, mosaico, IX secolo, Istanbul, Santa Sofia." },
  { f: "s241_2.webp", c: "Madonna con il Bambino in trono, mosaico, 867, Istanbul, Santa Sofia.", i: "Fu il primo grande mosaico realizzato dopo l’iconoclastia, il periodo in cui le immagini sacre erano state vietate." }] },

{ ch: 18, h: "La Deesis", p: "Deesis in greco significa “supplica”. Al centro Cristo benedicente; ai lati la Vergine Maria e san Giovanni Battista pregano per l’umanità. I volti sono morbidi e pieni di espressione. Quando l’edificio era moschea il mosaico fu coperto; venne riscoperto nell’Ottocento e restaurato nel Novecento.",
  m: [{ f: "s242_1.webp", c: "Deesis, mosaico, XII secolo o 1261 circa (datazione discussa), Istanbul, Santa Sofia, galleria sud.",
  i: "Fu ritrovato tra il 1847 e il 1849, durante i lavori dei fratelli Giuseppe e Gaspare Fossati, e poi ricoperto. Molti studiosi lo datano al 1261, quando i Bizantini ripresero Costantinopoli; altri al XII secolo. I volti e la mano benedicente sono così raffinati che alcuni pensano siano stati eseguiti a parte, come i volti di Giustiniano e Teodora a San Vitale.",
  hs: [[50, 40, "Cristo", "Cristo Pantocratore, “signore di tutto”: benedice con la mano destra e tiene il Vangelo con la sinistra."],
       [22, 40, "Maria", "La Vergine china il capo e si rivolge a Cristo con un’espressione triste e dolce."],
       [80, 40, "Giovanni Battista", "Il santo, con i capelli scompigliati e la barba, implora Cristo per la salvezza degli uomini."],
       [50, 85, "La parte perduta", "La metà inferiore del mosaico è andata perduta: restano solo tracce di tessere."]] }] },

{ ch: 18, h: "Due imperatori e la Madonna", p: "Sopra una porta, la Madonna con il Bambino riceve due doni da due imperatori. A destra Costantino offre la città di Costantinopoli, che aveva fondato; a sinistra Giustiniano offre la chiesa di Santa Sofia, che aveva costruito. Il mosaico è del X secolo.",
  m: [{ f: "s243_1.webp", c: "La Madonna con il Bambino tra Costantino e Giustiniano, mosaico, X secolo, Istanbul, Santa Sofia.",
  i: "Tocca i numeri per scoprire i personaggi.",
  hs: [[50, 50, "Maria e il Bambino", "La Madre di Dio siede su un trono con il Bambino in grembo: è la protettrice della città."],
       [72, 50, "Costantino", "Offre un modellino della città con le mura e le torri: Costantinopoli, che porta il suo nome."],
       [30, 50, "Giustiniano", "Offre un modellino di Santa Sofia, con la grande cupola."],
       [45, 32, "MP ΘY", "Abbreviazione greca di “Madre di Dio”."]] }] },

{ ch: 18, h: "Porte, capitelli e cupole", p: "Ogni angolo di Santa Sofia è un mondo: porte di bronzo, capitelli traforati come merletti, cupole minori, e al centro della grande cupola una scritta coranica. Guarda i capitelli: non sono più corinzi, sono cesti di marmo bucato, pieni di ombre.",
  m: [{ f: "s244_1.webp", c: "Una porta di Santa Sofia, Istanbul." },
  { f: "s245_1.webp", c: "Le mezze cupole e i medaglioni, Santa Sofia." },
  { f: "s246_1.webp", c: "Medaglioni e finestre, Santa Sofia." },
  { f: "s247_1.webp", c: "Il centro della cupola con l’iscrizione coranica, Santa Sofia." },
  { f: "s248_1.webp", c: "Capitelli bizantini, Santa Sofia." }] },

{ ch: 18, h: "Uno spazio di luce", p: "Guarda le persone: sembrano minuscole. Sotto la cupola, la luce che entra dalle finestre si riflette sull’oro e sul marmo e riempie tutto lo spazio. Gli architetti bizantini non costruivano solo muri: costruivano la luce.",
  m: [{ f: "s249_1.webp", c: "La navata di Santa Sofia vista dalla galleria, Istanbul." },
  { f: "s250_1.webp", c: "La cupola e l’abside, Santa Sofia." }] },

/* ---------------- 19. Dopo Santa Sofia ---------------- */
{ sec: 1, ch: 19, h: "Dopo Santa Sofia", p: "Santa Sofia fu un modello per secoli: per le moschee degli Ottomani, per Venezia, per Ravenna e perfino per Carlo Magno.",
  m: [{ f: "s255_1.webp", c: "Basilica di San Marco, Venezia.", i: "Le cupole di San Marco al tramonto." }] },

{ ch: 19, h: "Le moschee di Istanbul", p: "Dopo il 1453 gli architetti ottomani studiarono Santa Sofia e cercarono di superarla. Il grande architetto Sinan costruì la moschea di Solimano a Istanbul e la Selimiye a Edirne; più tardi fu costruita la Moschea del Sultano Ahmed, detta Moschea Blu per le sue piastrelle azzurre.",
  m: [{ f: "s251_1.webp", c: "Moschea del Sultano Ahmed (Moschea Blu), 1609-1616, Istanbul.", i: "Ha sei minareti: un numero eccezionale." },
  { f: "s252_1.webp", c: "L’interno della Moschea Blu, Istanbul.", i: "Le pareti sono coperte da migliaia di piastrelle di ceramica di Iznik." },
  { f: "s253_1.webp", c: "Visitatori a Santa Sofia, Istanbul." },
  { f: "s254_1.webp", c: "Moschea Selimiye, Sinan, 1568-1575, Edirne (Turchia)." },
  { f: "s254_2.webp", c: "Moschea di Solimano (Süleymaniye), Sinan, 1550-1557, Istanbul." }] },

{ ch: 19, h: "San Marco a Venezia", p: "Venezia aveva rapporti strettissimi con Bisanzio. La basilica di San Marco, ricostruita nell’XI secolo, ha una pianta a croce greca con cinque cupole, come la chiesa dei Santi Apostoli di Costantinopoli. Dentro, le volte e le cupole sono coperte da più di 8000 metri quadrati di mosaici d’oro.",
  m: [{ f: "s255_1.webp", c: "Basilica di San Marco, 1063-1094, Venezia." },
  { f: "s256_1.webp", c: "Le cupole di San Marco viste dall’alto, Venezia.", i: "Le cupole esterne, alte e rivestite di piombo, furono aggiunte nel Duecento sopra quelle più basse." },
  { f: "s257_1.webp", c: "L’interno di San Marco, Venezia." },
  { f: "s250_2.webp", c: "Mosaici d’oro nelle volte di una basilica bizantina." }] },

{ ch: 19, h: "San Vitale a Ravenna", p: "San Vitale fu costruita a Ravenna tra il 526 circa e il 547, quando la città era bizantina. Ha una pianta ottagonale, con una cupola al centro e un deambulatorio intorno. L’ingresso è un nartece “a forcipe”, cioè a forma di pinza. La cupola fu affrescata nel Settecento con pitture barocche.",
  m: [{ f: "s258_1.webp", c: "Basilica di San Vitale, 526-547 circa, Ravenna." },
  { f: "s259_1.webp", pa: 1, c: "Pianta di San Vitale, disegno.", i: "L’ottagono centrale è circondato da un corridoio; in basso a sinistra il nartece, storto rispetto all’edificio." },
  { f: "s260_1.webp", c: "La cupola di San Vitale con gli affreschi del Settecento, Ravenna." }] },

{ ch: 19, h: "San Vitale e Santa Sofia", p: "Confronta l’interno di Santa Sofia con la cupola di San Vitale. Sono quasi contemporanee e hanno la stessa idea: uno spazio centrale coperto da una cupola, circondato da gallerie su due piani. San Vitale è molto più piccola, ma ugualmente piena di luce.",
  m: [{ f: "s261_1.webp", c: "L’interno di Santa Sofia, Istanbul." },
  { f: "s261_2.webp", c: "La cupola di San Vitale, Ravenna.", i: "Gli affreschi della cupola sono del 1778-1782; in basso, i mosaici del VI secolo." }] },

{ ch: 19, h: "Aquisgrana", p: "Intorno all’800 Carlo Magno, re dei Franchi e poi imperatore, volle per la sua capitale, Aquisgrana (Aachen, in Germania), una cappella palatina che imitava San Vitale: pianta ottagonale, cupola, archi a due colori. Fece portare colonne e marmi da Ravenna e da Roma.",
  m: [{ f: "s262_1.webp", c: "Duomo di Aquisgrana con la Cappella Palatina, consacrata nell’805, Aquisgrana (Germania)." },
  { f: "s263_1.webp", c: "La cupola ottagonale della Cappella Palatina, Aquisgrana." },
  { f: "s264_1.webp", c: "L’interno della Cappella Palatina, Aquisgrana.", i: "Archi a strisce bianche e nere, colonne antiche e mosaici d’oro." },
  { f: "s264_2.webp", c: "L’interno di Santa Sofia, Istanbul." }] },

{ ch: 19, h: "Mosaici paleocristiani", p: "Con le tessere si può raccontare in modo semplicissimo, come nei due pesci e nel cesto di pani della chiesa di Tabgha, in Galilea, oppure riempire una volta intera di tralci di vite e di stelle. Sono i mosaici che incontreremo a Santa Costanza e nel Mausoleo di Galla Placidia.",
  m: [{ f: "s265_1.webp", c: "Pani e pesci, mosaico, V secolo, Tabgha (Israele), chiesa della Moltiplicazione.", i: "Ricorda il miracolo della moltiplicazione dei pani e dei pesci, avvenuto secondo il Vangelo sulle rive del lago di Tiberiade." },
  { f: "s267_1.webp", c: "Scena di vendemmia, mosaico, IV secolo, Roma, Mausoleo di Santa Costanza." },
  { f: "s268_1.webp", c: "Cielo stellato, mosaico, V secolo, Ravenna, Mausoleo di Galla Placidia." }] },

{ ch: 19, h: "Cupole d’oro", p: "L’oro non arrugginisce e riflette la luce: per questo è sempre stato il colore del sacro e del potere. La Cupola della Roccia di Gerusalemme, del 691-692, ha una cupola dorata visibile da lontano. A Milano, nel 2015, lo studio di Rem Koolhaas ha rivestito un edificio della Fondazione Prada con foglia d’oro.",
  m: [{ f: "s269_1.webp", c: "Cupola della Roccia, 691-692, Gerusalemme.", i: "È uno dei più antichi monumenti dell’arte islamica; all’interno è decorata con mosaici d’oro fatti da artigiani esperti nella tecnica bizantina." },
  { f: "s270_1.webp", c: "Fondazione Prada, OMA (Rem Koolhaas), 2015, Milano." },
  { f: "s271_1.webp", c: "La “Haunted House” rivestita di foglia d’oro, Fondazione Prada, Milano." },
  { f: "s271_2.webp", c: "La “Haunted House”, particolare, Fondazione Prada, Milano.", i: "Un vecchio edificio industriale diventa prezioso, come una reliquia: l’oro cambia il modo in cui guardiamo le cose." }] },

{ ch: 19, h: "Un itinerario tra i mosaici", p: "Ecco i monumenti da conoscere: Santa Costanza a Roma, il Mausoleo di Galla Placidia, la Cappella Palatina di Aquisgrana e, a Ravenna, San Vitale, Sant’Apollinare in Classe, Sant’Apollinare Nuovo, il Battistero Neoniano, il Battistero degli Ariani e la Cappella Arcivescovile. I monumenti paleocristiani di Ravenna sono patrimonio dell’UNESCO dal 1996.",
  m: [{ f: "s273_1.webp", c: "Mausoleo di Santa Costanza, Roma." },
  { f: "s288_1.webp", c: "Mausoleo di Galla Placidia, Ravenna." },
  { f: "s258_1.webp", c: "Basilica di San Vitale, Ravenna." },
  { f: "s262_1.webp", c: "Cappella Palatina, Aquisgrana." }] },

/* ---------------- 20. Santa Costanza ---------------- */
{ sec: 1, ch: 20, h: "Santa Costanza", p: "A Roma, sulla via Nomentana, c’è un edificio rotondo costruito per la figlia di Costantino. Le sue volte sono coperte da mosaici del IV secolo: uccelli, fiori, frutta, vendemmie.",
  m: [{ f: "s276_1.webp", c: "L’interno del Mausoleo di Santa Costanza, Roma.", i: "Le colonne binate intorno allo spazio centrale." }] },

{ ch: 20, h: "Il mausoleo di Costantina", p: "Il mausoleo fu costruito verso la metà del IV secolo per Costantina, figlia dell’imperatore Costantino; più tardi diventò una chiesa dedicata a lei come santa Costanza. La pianta è circolare: al centro una cupola su dodici coppie di colonne, tutto intorno un corridoio ad anello, l’ambulacro.",
  m: [{ f: "s273_1.webp", c: "Mausoleo di Santa Costanza, metà del IV secolo, Roma, via Nomentana." },
  { f: "s274_1.webp", c: "L’interno del Mausoleo di Santa Costanza, Roma.", i: "Il grande sarcofago di porfido rosso di Costantina oggi è nei Musei Vaticani; nel mausoleo ce n’è una copia." },
  { f: "s275_1.webp", pa: 1, c: "Pianta e sezione di Santa Costanza, Roma, disegno." }] },

{ ch: 20, h: "Un giardino sul soffitto", p: "La volta dell’ambulacro è come un tappeto steso sul soffitto, diviso in riquadri. In uno ci sono rami, foglie, frutti, uccelli, vasi: sembra un pergolato pieno di vita. Sono temi ancora pagani, che i cristiani riusano con un significato nuovo: il paradiso.",
  m: [{ f: "s276_1.webp", c: "L’ambulacro e le volte a mosaico, Santa Costanza, Roma." },
  { f: "s277_1.webp", c: "Rami, frutti e uccelli, mosaico della volta, IV secolo, Roma, Santa Costanza." },
  { f: "s278_1.webp", c: "Uccelli e frutti (particolare), Santa Costanza." }] },

{ ch: 20, h: "Disegni geometrici", p: "In altri riquadri i mosaici formano disegni geometrici: cerchi, croci, ottagoni, con figurine e animali all’interno. Sembrano le decorazioni dei pavimenti romani, ma sollevate sopra la nostra testa. Riesci a trovare la figura che si ripete?",
  m: [{ f: "s279_1.webp", c: "Mosaico geometrico della volta, Santa Costanza, Roma." },
  { f: "s280_1.webp", c: "Cerchi e croci con figure (particolare), Santa Costanza." }] },

{ ch: 20, h: "Cristo dà la legge e le chiavi", p: "Nelle due nicchie laterali ci sono mosaici un po’ più tardi. In uno Cristo, in piedi su un monte da cui sgorgano quattro fiumi, consegna a Pietro un rotolo con la legge (Traditio legis); nell’altro Cristo, seduto sul globo del mondo, consegna a Pietro le chiavi (Traditio clavium).",
  m: [{ f: "s281_1.webp", c: "Nicchia con mosaico, Santa Costanza, Roma." },
  { f: "s282_1.webp", c: "Traditio legis, mosaico, IV-VII secolo (datazione discussa), Roma, Santa Costanza.", i: "Ai lati di Cristo, Pietro e Paolo; intorno, palme e pecore." },
  { f: "s283_1.webp", c: "Traditio clavium, mosaico, IV-VII secolo (datazione discussa), Roma, Santa Costanza.", i: "Le chiavi ricordano le parole di Gesù a Pietro: “A te darò le chiavi del regno dei cieli”." }] },

{ ch: 20, h: "Luce e colonne", p: "Le colonne binate, a due a due, collegano il corridoio esterno con lo spazio centrale. Guarda come la luce scende dalle finestre del tamburo e illumina i mosaici della volta. Puoi visitare il mausoleo anche con un video.",
  m: [{ f: "s284_1.webp", c: "Le colonne binate, Santa Costanza, Roma." },
  { f: "s284_2.webp", c: "L’ambulacro e la volta, Santa Costanza." },
  { f: "s285_1.webp", c: "La volta a mosaico vista dal basso, Santa Costanza." },
  { f: "s285_2.webp", c: "Volta e finestre, Santa Costanza." },
  { f: "s286_1.webp", c: "La volta dell’ambulacro, Santa Costanza.", u: "https://www.youtube.com/watch?v=VWd8GW3bJaY", ul: "Guarda il video su YouTube" }] },

/* ---------------- 21. Galla Placidia ---------------- */
{ sec: 1, ch: 21, h: "Galla Placidia", p: "A Ravenna, un piccolo edificio di mattoni nasconde un tesoro: dentro, un cielo blu pieno di stelle d’oro. È il Mausoleo di Galla Placidia.",
  m: [{ f: "s290_1.webp", c: "L’interno del Mausoleo di Galla Placidia, Ravenna.", i: "Nella penombra, l’oro e il blu dei mosaici." }] },

{ ch: 21, h: "Un’imperatrice", p: "Galla Placidia, vissuta tra il 390 circa e il 450, fu una delle donne più potenti della tarda antichità: figlia dell’imperatore Teodosio, fu prigioniera dei Visigoti, poi imperatrice e reggente dell’impero d’Occidente per il figlio Valentiniano III. Ravenna era allora la capitale.",
  m: [{ f: "s287_1.webp", c: "Ritratto femminile tradizionalmente identificato con Galla Placidia." },
  { f: "s287_2.webp", c: "Solido d’oro con il ritratto di Galla Placidia, V secolo.", i: "Il solido era la moneta d’oro dell’impero; sul dritto il ritratto dell’imperatrice con il diadema." }] },

{ ch: 21, h: "Il mausoleo", p: "Fuori è un semplice edificio di mattoni a croce latina. Dentro, quando gli occhi si abituano alla penombra, tutto brilla: le pareti e le volte sono coperte di mosaici. La luce entra da piccole finestre chiuse da lastre sottili di alabastro.",
  m: [{ f: "s288_1.webp", c: "Mausoleo di Galla Placidia, 425-450 circa, Ravenna.", i: "Probabilmente fu costruito come oratorio dedicato a san Lorenzo; Galla Placidia morì a Roma e forse non fu mai sepolta qui." },
  { f: "s289_1.webp", pa: 1, c: "Pianta e spaccato del Mausoleo di Galla Placidia, disegno.", i: "Quattro bracci uguali a due a due e, al centro, una torre quadrata che nasconde la cupola." },
  { f: "s290_1.webp", c: "L’interno del Mausoleo di Galla Placidia, Ravenna." }] },

{ ch: 21, h: "Volte di stelle", p: "Le volte dei bracci sono coperte da un fitto motivo di fiori e stelle su fondo blu notte, come una stoffa preziosa. Negli archi corrono festoni e greche. Ovunque l’oro brilla quando lo colpisce la luce.",
  m: [{ f: "s291_1.webp", c: "Le volte dei bracci, Mausoleo di Galla Placidia, Ravenna." },
  { f: "s292_1.webp", c: "Arco con festoni e figure, Mausoleo di Galla Placidia." },
  { f: "s293_1.webp", c: "La volta stellata e la lunetta del buon pastore, Mausoleo di Galla Placidia." },
  { f: "s293_2.webp", c: "Il braccio d’ingresso, Mausoleo di Galla Placidia." }] },

{ ch: 21, h: "Il buon pastore", p: "Sopra la porta d’ingresso, nella lunetta, Cristo è il buon pastore: seduto tra le rocce, vestito d’oro e di porpora come un imperatore, tiene una grande croce e accarezza una pecora. “Io sono il buon pastore”, dice Gesù nel Vangelo di Giovanni: un pastore che si prende cura di ogni pecora.",
  m: [{ f: "s294_1.webp", c: "Il buon pastore, mosaico, 425-450 circa, Ravenna, Mausoleo di Galla Placidia.",
  i: "Nel Vangelo di Giovanni Gesù dice: «Io sono il buon pastore. Il buon pastore dà la propria vita per le pecore» (Gv 10,11). Già i profeti Ezechiele, Geremia e Isaia avevano descritto Dio come un pastore che cerca la pecora smarrita e cura quella ferita; e il Salmo 23 comincia: «Il Signore è il mio pastore».",
  hs: [[52, 21, "La croce", "Al posto del bastone da pastore, una lunga croce d’oro: il segno della vittoria sulla morte."],
       [49, 32, "Il pastore", "Ha l’aureola, la tunica d’oro e il mantello di porpora, il colore degli imperatori: è un pastore-re."],
       [59, 50, "La carezza", "Con la mano tocca il muso di una pecora che lo guarda."],
       [22, 47, "Le pecore", "Sei pecore, tre per lato, tutte rivolte verso di lui."],
       [50, 75, "Il prato", "Rocce, cespugli e piante: un paesaggio ancora alla maniera romana."]] },
  { f: "s295_1.webp", c: "La lunetta del buon pastore sotto la volta stellata, Mausoleo di Galla Placidia." }] },

{ ch: 21, h: "San Lorenzo", p: "Nella lunetta di fronte all’ingresso, san Lorenzo corre verso la graticola su cui fu martirizzato, con una croce sulla spalla e un libro aperto. A sinistra un armadio contiene i quattro Vangeli: si leggono i nomi di Marco, Luca, Matteo e Giovanni.",
  m: [{ f: "s300_1.webp", c: "San Lorenzo, mosaico, 425-450 circa, Ravenna, Mausoleo di Galla Placidia.", i: "Le fiamme sotto la graticola sono fatte di tessere arancioni e rosse." }] },

{ ch: 21, h: "Cervi alla fonte", p: "Nelle lunette dei bracci laterali due cervi si avvicinano a una fonte d’acqua tra girali d’oro. Ricordano un salmo che paragona l’anima che cerca Dio a una cerva assetata. Più in alto, figure di apostoli vestiti di bianco alzano il braccio verso la croce.",
  m: [{ f: "s296_1.webp", c: "Cervi alla fonte, mosaico, Ravenna, Mausoleo di Galla Placidia." },
  { f: "s297_1.webp", c: "Cervi alla fonte e girali d’oro, Mausoleo di Galla Placidia." },
  { f: "s298_1.webp", c: "Apostoli e colombe, Mausoleo di Galla Placidia.", i: "Due colombe bevono da una vasca: è l’acqua della vita." }] },

{ ch: 21, h: "La cupola stellata", p: "Nella cupola centinaia di stelle d’oro girano in cerchi intorno a una croce, su un cielo blu profondo. Nei quattro angoli compaiono i simboli degli evangelisti: l’uomo alato (Matteo), il leone (Marco), il bue (Luca), l’aquila (Giovanni).",
  m: [{ f: "s299_1.webp", c: "La croce tra le stelle, mosaico della cupola, Ravenna, Mausoleo di Galla Placidia." },
  { f: "s299_2.webp", c: "La cupola stellata con i simboli degli evangelisti, Mausoleo di Galla Placidia.", i: "Le stelle diventano più piccole verso il centro: così la cupola sembra più alta e profonda." }] },

{ ch: 21, h: "Cieli stellati", p: "Molto prima di Ravenna anche gli Egizi dipingevano il cielo stellato: la dea Nut si piega sopra la terra con il corpo coperto di stelle, e il soffitto della tomba della regina Nefertari è un cielo blu pieno di stelle gialle. A Ravenna lo stesso sogno: coprire i defunti con un cielo eterno.",
  m: [{ f: "s302_1.webp", c: "La dea Nut, la volta del cielo, pittura egizia.", i: "Nut, dea del cielo, inghiotte il sole la sera e lo fa rinascere al mattino." },
  { f: "s303_1.webp", c: "Il soffitto stellato della tomba di Nefertari, XIII secolo a.C., Egitto, Valle delle Regine." },
  { f: "s303_2.webp", c: "Soffitto stellato, tomba di Nefertari (particolare)." },
  { f: "s304_1.webp", c: "Cielo stellato, Mausoleo di Galla Placidia (particolare), Ravenna." }] },
);

;
/* Dati dei widget: carta, linee del tempo, glossario */
const MAP = {
  clusterLabel: "luoghi in Italia", zoomK: 9,
  views: [{ id: "w", label: "Mediterraneo", b: [-11, 24, 47, 56] }, { id: "i", label: "Italia", b: [6.2, 37.2, 18.8, 47.3] }, { id: "t", label: "Etruria e Roma", b: [10, 41.6, 13.3, 43.7] }],
  points: [
    { n: "Roma", lon: 12.4964, lat: 41.9028, img: "s119_1.webp", lvl: "e", o: [64, 40], t: "La capitale dell’impero: il Pantheon, il Colosseo, gli archi di trionfo, le colonne istoriate, le catacombe e Santa Costanza.", go: "Il Pantheon" },
    { n: "Torino", lon: 7.6869, lat: 45.0703, img: "s084_1.webp", lvl: "e", o: [-70, -10], t: "L’antica Augusta Taurinorum: le Porte Palatine e la pianta a scacchiera del centro.", go: "Le Porte Palatine" },
    { n: "Cerveteri", lon: 12.1, lat: 41.995, img: "s023_1.webp", lvl: "e", o: [-74, 34], t: "La necropoli della Banditaccia, con i suoi grandi tumuli.", go: "Le città dei morti" },
    { n: "Tarquinia", lon: 11.756, lat: 42.25, img: "s034_1.webp", lvl: "e", o: [-76, -26], t: "Le tombe dipinte etrusche, come la Tomba dei Leopardi.", go: "La Tomba dei Leopardi" },
    { n: "Veio", lon: 12.4, lat: 42.02, lvl: "e", t: "Il santuario da cui proviene l’Apollo di Veio.", go: "L’Apollo di Veio" },
    { n: "Volterra", lon: 10.86, lat: 43.402, img: "s035_1.webp", lvl: "e", o: [-70, -40], t: "La Porta all’Arco, con le sue tre teste.", go: "L’arco etrusco" },
    { n: "Arezzo", lon: 11.88, lat: 43.463, img: "s050_1.webp", lvl: "e", o: [66, -40], t: "Qui fu trovata nel 1553 la Chimera di bronzo.", go: "La Chimera di Arezzo" },
    { n: "Chiusi", lon: 11.947, lat: 43.017, lvl: "e", t: "La città dei canopi, le urne con la testa umana.", go: "I canopi" },
    { n: "Firenze", lon: 11.2558, lat: 43.7696, lvl: "e", t: "L’antica Florentia: nel centro si riconosce ancora la città romana.", go: "Città a scacchiera" },
    { n: "Pavia", lon: 9.1582, lat: 45.1847, lvl: "e", t: "L’antica Ticinum, con le strade a scacchiera.", go: "Città a scacchiera" },
    { n: "Pompei", lon: 14.485, lat: 40.749, img: "s139_1.webp", lvl: "e", o: [70, 20], t: "La Villa dei Misteri e la Casa del Fauno, con il Mosaico di Alessandro.", go: "La Villa dei Misteri" },
    { n: "Paestum", lon: 15.005, lat: 40.422, img: "s031_1.webp", lvl: "e", o: [70, 60], t: "Città greca: qui si trova la Tomba del Tuffatore.", go: "La Tomba del Tuffatore" },
    { n: "Ravenna", lon: 12.2, lat: 44.418, img: "s299_2.webp", lvl: "e", o: [70, -20], t: "Capitale dell’impero d’Occidente: il Mausoleo di Galla Placidia e San Vitale.", go: "Il mausoleo" },
    { n: "Venezia", lon: 12.3397, lat: 45.4343, img: "s255_1.webp", lvl: "e", o: [50, -60], t: "La basilica di San Marco, con le sue cinque cupole.", go: "San Marco a Venezia" },
    { n: "Rimini", lon: 12.5653, lat: 44.0628, lvl: "e", t: "Il Ponte di Tiberio, ancora in uso dopo duemila anni.", go: "Ponti" },
    { n: "Montecassino", lon: 13.814, lat: 41.49, img: "s211_1.webp", lvl: "e", o: [70, -30], t: "L’abbazia fondata da san Benedetto intorno al 529.", go: "San Benedetto" },
    { n: "Sacra di San Michele", lon: 7.343, lat: 45.098, lvl: "e", t: "L’abbazia simbolo del Piemonte, all’imbocco della Val di Susa.", go: "La Sacra di San Michele" },
    { n: "Atene", lon: 23.7275, lat: 37.9838, img: "s039_1.webp", o: [-10, 70], t: "Il Partenone e le korai del Museo dell’Acropoli.", go: "Prima dell’arco" },
    { n: "Micene", lon: 22.756, lat: 37.731, t: "La Porta dei Leoni, un esempio di sistema trilitico.", go: "Prima dell’arco" },
    { n: "Istanbul (Costantinopoli)", lon: 28.98, lat: 41.008, img: "s225_1.webp", o: [10, -74], t: "La capitale dell’impero bizantino: Santa Sofia e le grandi moschee.", go: "La Santa Sapienza" },
    { n: "Babilonia", lon: 44.42, lat: 32.54, img: "s037_1.webp", o: [-10, -70], t: "La Porta di Ishtar, con il suo grande arco.", go: "Prima dell’arco" },
    { n: "Gerusalemme", lon: 35.2354, lat: 31.778, img: "s269_1.webp", o: [70, 30], t: "La Cupola della Roccia, con la sua cupola dorata.", go: "Cupole d’oro" },
    { n: "Alessandria d’Egitto", lon: 29.92, lat: 31.2, img: "s160_2.webp", o: [-20, 72], t: "La città fondata da Alessandro Magno, poi romana.", go: "Alessandria d’Egitto" },
    { n: "Volubilis", lon: -5.5547, lat: 34.0739, img: "s154_1.webp", o: [-10, 72], t: "Una città romana in Marocco, con mosaici e un arco di trionfo.", go: "Volubilis, in Marocco" },
    { n: "Segovia", lon: -4.1184, lat: 40.948, img: "s105_1.webp", o: [-70, -40], t: "Un acquedotto romano alto più di 28 metri.", go: "Gli acquedotti" },
    { n: "Mérida", lon: -6.34, lat: 38.916, img: "s111_1.webp", o: [-76, 30], t: "Un teatro romano dove si fanno ancora spettacoli.", go: "Il teatro" },
    { n: "Bath", lon: -2.359, lat: 51.381, img: "s108_1.webp", o: [-70, -20], t: "Le terme romane costruite su una sorgente calda.", go: "Le terme" },
    { n: "Aquisgrana", lon: 6.0839, lat: 50.7747, img: "s263_1.webp", o: [10, -70], t: "La Cappella Palatina di Carlo Magno.", go: "Aquisgrana" }
  ]
};

/* Linee del tempo: [anno, etichetta, slide, immagine] (anni a.C. negativi) */
const TLD = {
  lesson: {
    min: -1000, max: 1500,
    periods: [[-900, -90, "Etruschi", "#a2552c"], [-753, -509, "Re di Roma", "#8c6b3f"], [-509, -27, "Repubblica", "#b8862c"], [-27, 476, "Impero romano", "#b23f1c"], [330, 1453, "Impero bizantino", "#6a5a8c"]],
    presets: [["Tutto", -1000, 1500], ["Etruschi", -800, -250], ["L’impero", -60, 480], ["Bisanzio", 300, 1500]],
    ev: [[-753, "Fondazione di Roma (leggenda)", "I sette colli"], [-575, "Porta di Ishtar", "Prima dell’arco", "s037_1.webp"], [-520, "Sarcofago degli Sposi", "Il Sarcofago degli Sposi", "s049_1.webp"],
      [-509, "Nasce la Repubblica romana", "Il Senato di Roma"], [-505, "Apollo di Veio", "L’Apollo di Veio", "s054_1.webp"], [-475, "Tomba dei Leopardi", "La Tomba dei Leopardi", "s028_1.webp"],
      [-440, "Doriforo di Policleto", "Classico ed ellenistico", "s002_4.webp"], [-400, "Chimera di Arezzo", "La Chimera di Arezzo", "s050_1.webp"], [-312, "Inizia la via Appia", "Come si costruisce una strada"],
      [-218, "Annibale e i Taurini", "I Taurini"], [-100, "Mosaico di Alessandro", "Il mosaico di Alessandro", "s145_1.webp"], [-60, "Villa dei Misteri", "La Villa dei Misteri", "s139_1.webp"],
      [-27, "Augusto, primo imperatore", "Augusto, il primo imperatore", "s133_1.webp"], [-20, "Nasce Augusta Taurinorum", "La Torino romana", "s084_1.webp"], [80, "Inaugurazione del Colosseo", "L’anfiteatro", "s113_1.webp"],
      [113, "Colonna Traiana", "La Colonna Traiana", "s136_1.webp"], [117, "Massima espansione dell’impero", "L’impero più grande"], [125, "Pantheon", "Il Pantheon", "s119_1.webp"],
      [212, "Caracalla: cittadinanza a tutti i liberi", "Ideale e carattere"], [313, "Editto di Milano", "Con questo segno vincerai", "s172_1.webp"], [315, "Arco di Costantino", "L’Arco di Costantino", "s174_1.webp"],
      [330, "Nasce Costantinopoli", "Una nuova Roma sul Bosforo"], [350, "Mausoleo di Santa Costanza", "Il mausoleo di Costantina", "s273_1.webp"], [430, "Mausoleo di Galla Placidia", "Il mausoleo", "s288_1.webp"],
      [476, "Fine dell’impero d’Occidente", "La fine dell’impero d’Occidente"], [529, "San Benedetto a Montecassino", "San Benedetto", "s211_1.webp"], [537, "Santa Sofia", "La Santa Sapienza", "s225_1.webp"],
      [547, "San Vitale", "San Vitale a Ravenna", "s258_1.webp"], [692, "Cupola della Roccia", "Cupole d’oro", "s269_1.webp"], [805, "Cappella Palatina di Aquisgrana", "Aquisgrana", "s262_1.webp"],
      [1094, "San Marco a Venezia", "San Marco a Venezia", "s255_1.webp"], [1261, "Deesis di Santa Sofia (?)", "La Deesis", "s242_1.webp"], [1453, "Costantinopoli diventa ottomana", "Le moschee di Istanbul"]]
  },
  statue: {
    min: -600, max: 2026,
    periods: [[-480, -323, "Classico", "#6a7f8c"], [-323, -31, "Ellenismo", "#8a6f86"], [-31, 476, "Roma", "#b23f1c"], [476, 1400, "Medioevo: circa mille anni", "#5b524b"], [1400, 1520, "Rinascimento", "#b8862c"], [1520, 1600, "Manierismo", "#9a5f35"],
      [1600, 1750, "Barocco", "#8c6b3f"], [1750, 1820, "Neoclassicismo", "#7f8f6a"], [1820, 1880, "Romanticismo", "#6a6f8f"], [1922, 1943, "Fascismo", "#55504a"]],
    presets: [["Tutto", -600, 2026], ["Antichità", -560, 400], ["Dal Rinascimento", 1400, 2000]],
    big: 1,
    ev: [[-445, "Doriforo, Policleto", "Classico ed ellenistico", "s002_4.webp", "o"], [-330, "Apollo del Belvedere (originale greco)", "Due Apolli", "s058_2.webp"], [-40, "Laocoonte", "Classico ed ellenistico", "s003_3.webp", "c"],
      [10, "Augusto di Prima Porta", "Augusteo e costantiniano", "s002_2.webp", "o"], [320, "Testa colossale di Costantino", "Augusteo e costantiniano", "s006_2.webp", "c"], [1440, "David di Donatello", "Rinascimento e Manierismo", "s009_3.webp"],
      [1503, "David di Michelangelo", "Rinascimento e Manierismo", "s002_3.webp", "o"], [1580, "Mercurio di Giambologna", "Rinascimento e Manierismo", "s003_2.webp", "c"], [1619, "Enea e Anchise di Bernini", "Enea fugge da Troia", "s064_1.webp"],
      [1800, "Perseo di Canova", "Neoclassico e romantico", "s002_1.webp", "o"], [1850, "Fanciulla inginocchiata (Ottocento)", "Neoclassico e romantico", "s011_2.webp", "c"], [1932, "Atleta dello Stadio dei Marmi", "Atleti di marmo", "s014_5.webp"]]
  }
};

/* Glossario dei simboli cristiani: [immagine, nome, significato] */
const SYM = [["s192_5.webp", "Chi-Rho", "Le lettere greche X e P, iniziali di Christós: il monogramma di Cristo. Con α e ω: Cristo è il principio e la fine."],
  ["s194_2.webp", "Pesce", "ΙΧΘΥΣ: “Gesù Cristo, Figlio di Dio, Salvatore”. Un segno di riconoscimento tra cristiani."],
  ["s195_1.webp", "Ancora", "La speranza che tiene salda la nave nella tempesta. Ricorda anche una croce."],
  ["s198_2.webp", "Agnello", "Cristo che si sacrifica per gli uomini: l’Agnello di Dio."],
  ["s199_1.webp", "Buon pastore", "Cristo che si prende cura di ogni persona e riporta a casa la pecora smarrita."],
  ["s200_1.webp", "Pavone", "Si credeva che la sua carne non si decomponesse: simbolo di immortalità e resurrezione."],
  ["s205_3.webp", "Colomba", "La pace e l’anima del defunto. Con il ramo d’ulivo ricorda la fine del diluvio."],
  ["s205_2.webp", "Palma", "La vittoria, e in particolare la vittoria dei martiri sulla morte."],
  ["s202_1.webp", "Pellicano", "Secondo una leggenda nutre i piccoli con il proprio sangue: Cristo che dona la vita."],
  ["s204_2.webp", "Kantharos", "Il vaso da cui bevono gli uccelli: l’acqua della vita eterna."],
  ["s197_1.webp", "Arca di Noè", "La salvezza dal diluvio: per i cristiani, la Chiesa che accoglie e salva."],
  ["s267_1.webp", "Vite e uva", "Il vino dell’Eucaristia; Gesù disse: «Io sono la vite, voi i tralci»."]];

/* ---------- I Romani nell'ordine del libro (Unità 4, pp. 74-95) ----------
   PERCORSO: capitoli e titoli delle slide; { dev, s } è una deviazione, si apre dalla slide che la precede con il tasto giallo.
   Le slide si cercano per titolo tra quelle di S e tra le NUOVE. app.js ricava l'ordine da qui. */
window.VERSIONE_SLIDE = 4;
/* le stesse in dati/lezioni.js (controlla verifiche/lezioni.mjs) */
window.DEVIAZIONI = [{"da": 2, "dal": 3, "al": 7, "t": "Enea, i colli, gli dèi e i popoli italici"}, {"da": 9, "dal": 10, "al": 20, "t": "Un impero sul Mediterraneo"}, {"da": 23, "dal": 24, "al": 25, "t": "Vitruvio e il capitello corinzio"}, {"da": 30, "dal": 31, "al": 31, "t": "L’Arco di Tito"}, {"da": 45, "dal": 46, "al": 52, "t": "Augusta Taurinorum"}, {"da": 60, "dal": 61, "al": 63, "t": "Terme e spettacoli"}, {"da": 68, "dal": 69, "al": 70, "t": "La basilica romana"}, {"da": 74, "dal": 75, "al": 75, "t": "Facce da monete"}, {"da": 80, "dal": 81, "al": 83, "t": "La Colonna di Marco Aurelio"}, {"da": 86, "dal": 87, "al": 93, "t": "Costantino"}, {"da": 98, "dal": 99, "al": 100, "t": "Il mosaico"}];
const PERCORSO = [
  { t: "La civiltà romana", s: ["Roma: le origini", "Le date di Roma",
    { dev: "Enea, i colli, gli dèi e i popoli italici", s: ["Enea fugge da Troia", "I sette colli", "Gli dèi di Roma", "I popoli dell’Italia antica", "I Taurini"] },
    "Il Senato di Roma", "L’impero più grande",
    { dev: "Un impero sul Mediterraneo", s: ["Un impero sul Mediterraneo", "Il mito di Alessandro", "Due imperi a confronto", "Volubilis, in Marocco", "Tesori di Volubilis", "Alessandria d’Egitto", "Iside, una dea egizia a Roma", "I ritratti del Fayum", "Tutankhamon e il Fayum", "Due volti per l’eternità", "I volti del Fayum"] },
    "I luoghi della lezione", "Costruire come i Romani", "Che cosa cambia: l’architettura",
    { dev: "Vitruvio e il capitello corinzio", s: ["Vitruvio", "Il capitello corinzio"] },
    "Che cosa cambia: la scultura", "Due pitture a confronto", "Le parole dell’arte romana"] },
  { t: "L’arco e le tecniche costruttive", s: ["L’arco", "Come si costruisce un arco",
    { dev: "L’Arco di Tito", s: ["L’Arco di Tito"] },
    "Le murature romane", "Tre tipi di muro", "Nuove aperture", "Archi e volte", "Nuove coperture"] },
  { t: "Strade, ponti e acque", s: ["Strade, ponti e acque", "Tutte le strade portano a Roma", "Come si costruisce una strada", "Ponti", "Gli acquedotti", "Cisterne e fogne"] },
  { t: "La città", s: ["La città romana", "Come nasce una città romana", "Città a scacchiera",
    { dev: "Augusta Taurinorum", s: ["Augusta Taurinorum", "Il castrum", "Torino vista dall’alto", "La Torino romana", "Le Porte Palatine", "Una porta dentro un palazzo", "Torino nel tempo"] },
    "La domus", "L’insula"] },
  { t: "Il teatro e l’anfiteatro", s: ["Teatro e anfiteatro", "Il teatro", "L’anfiteatro", "Il Colosseo in tre passi", "Entra nel Colosseo", "Gladiatori",
    { dev: "Terme e spettacoli", s: ["Terme e spettacoli", "Corse di carri", "Le terme"] }] },
  { t: "Il Pantheon", s: ["Un tempio rotondo", "Il Pantheon", "La cupola del Pantheon", "Entra nel Pantheon", "Una sfera perfetta",
    { dev: "La basilica romana", s: ["Pantheon e basiliche", "La basilica"] }] },
  { t: "Il ritratto romano", s: ["Il ritratto romano", "Il ritratto verista", "Ideale e carattere", "Un volto per tutti",
    { dev: "Facce da monete", s: ["Facce da monete"] }] },
  { t: "Colonne e statue imperiali", s: ["Colonne istoriate", "La Colonna Traiana", "Dentro la Colonna Traiana", "Una storia a spirale", "Quattro scene",
    { dev: "La Colonna di Marco Aurelio", s: ["La Colonna di Marco Aurelio", "Rilievi a confronto", "Il miracolo della pioggia"] },
    "Augusto, il primo imperatore", "Confronta le statue", "Marco Aurelio a cavallo",
    { dev: "Costantino", s: ["Costantino", "Il colosso di Costantino", "Statue giganti", "Il colosso rinasce", "Tre imperatori, tre volti", "Con questo segno vincerai", "L’Arco di Costantino"] }] },
  { t: "Pittura e mosaico", s: ["Pittura e mosaico", "Gli stili sulle pareti", "Un giardino dipinto", "Terzo e quarto stile", "I colori dei Romani",
    { dev: "Il mosaico", s: ["Il mosaico", "Il mosaico di Alessandro"] }] },
  { t: "La Villa dei Misteri", s: ["Dentro la Villa dei Misteri", "Pompei ed Ercolano", "La Villa dei Misteri", "Le scene del rito", "L’architettura romana in una tavola"] }];

/* ritocchi alle slide già presenti: «sec: 0» toglie la copertina, «m+» aggiunge immagini in coda */
const RITOCCHI = {
  "Costruire come i Romani": { "sec": 0, "m+": [{ "f": "n_pontgard.webp", "c": "Pont du Gard, I secolo d.C., Francia.", "i": "Tre file di archi, una sull’altra: in alto passava l’acqua diretta alla città di Nîmes." }] },
  "Un volto per tutti": { "bp": "p. 87" }
};

const NUOVE = [
{ "h": "Entra nel Pantheon", "bp": "p. 86", "p": "Fuori si vede un tempio con le colonne. Dentro si apre una grande sala rotonda. Entra con le frecce, poi alza lo sguardo: la luce arriva solo dall’oculo. Con lo spaccato puoi misurare quanto è spesso il muro. Perché in alto la cupola diventa più sottile?", "th": "img/3d/anteprima-pantheon.webp", "m": [{ "w": "pantheon3d", "fill": 1, "th": "s121_1.webp" }] },
{ "h": "Le date di Roma", "bp": "pp. 74-75", "p": "Più di mille anni in una linea. Roma comincia come piccola città governata dai re, diventa una Repubblica e poi un Impero. Tocca le date: sopra trovi gli avvenimenti, sotto le opere che vedremo. Quale opera è più vicina alla nascita dell’Impero?", "m": [{ "w": "tempo", "fill": 1, "th": "s119_1.webp" }] },
{ "h": "I luoghi della lezione", "bp": "pp. 74-75", "p": "Le opere di questa lezione non sono solo a Roma. I Romani costruirono archi, ponti, teatri e acquedotti in tutto l’impero, dalla Spagna alla Turchia. Tocca i punti sulla carta: quale luogo è più vicino a noi?", "m": [{ "w": "hmap", "id": "luoghi", "fill": 1, "th": "s097_1.webp" }] },
{ "h": "Che cosa cambia: l’architettura", "bp": "p. 75", "lay": [[0, 1], [2, 3]], "p": "I Greci costruivano con colonne e architravi. Gli edifici più importanti erano i templi, da ammirare soprattutto da fuori. I Romani usano l’arco: possono coprire spazi più larghi e sovrapporre più piani. Costruiscono anche edifici utili a tutti. Nel Pantheon lo spazio più sorprendente è quello interno.", "m": [
  { "f": "n_tesoro.webp", "c": "Tesoro degli Ateniesi, inizio del V secolo a.C., Delfi.", "i": "Colonne verticali e architrave orizzontale: il sistema trilitico dei Greci." },
  { "f": "n_arena.webp", "c": "Arena di Verona, I secolo d.C., Verona.", "i": "File di archi una sull’altra: così l’edificio cresce in altezza anche in pianura." },
  { "f": "n_eretteo.webp", "c": "Eretteo, 421-406 a.C., Atene, Acropoli.", "i": "Il tempio greco si guarda soprattutto dall’esterno." },
  { "f": "s122_1.webp", "c": "L’interno del Pantheon, 112-124 d.C., Roma.", "i": "Qui conta lo spazio interno, coperto da una cupola." }] },
{ "h": "Che cosa cambia: la scultura", "bp": "p. 75", "lay": [[0, 1, 2, 3]], "p": "Lo scultore greco cerca la perfezione: corpi armoniosi, volti calmi e senza età. I Romani ammirano quelle statue e le copiano, ma vogliono riconoscere le persone. Un generale porta la corazza e fa un gesto di comando; un anziano mostra tutte le sue rughe. In quale volto riconosci una persona precisa?", "m": [
  { "f": "n_bronzo.webp", "nocrop": 1, "c": "Bronzo A di Riace, metà del V secolo a.C., Reggio Calabria, Museo Archeologico Nazionale.", "i": "Un corpo ideale, modello di bellezza e di forza." },
  { "f": "n_germanico.webp", "nocrop": 1, "c": "Statua di Germanico, I secolo d.C., Amelia, Museo Archeologico.", "i": "Un generale romano con la corazza e il braccio alzato." },
  { "f": "n_pericle.webp", "nocrop": 1, "c": "Busto di Pericle, copia romana da un originale greco del V secolo a.C.", "i": "Un politico famoso, con un volto calmo e senza difetti." },
  { "f": "s127_1.webp", "nocrop": 1, "c": "Ritratto di anziano, arte romana.", "i": "Rughe, guance scavate, labbra sottili: una persona vera." }] },
{ "h": "Le parole dell’arte romana", "bp": "pp. 74-75", "p": "Dieci parole per descrivere l’arte romana. Prima guarda l’immagine e prova a dare la definizione, poi tocca la carta per controllare.", "m": [{ "w": "carte", "fill": 1, "th": "s105_1.webp" }] },

{ "sec": 1, "h": "L’arco", "bp": "p. 77", "p": "Una fila di pietre a forma di cuneo che si sostengono l’una con l’altra. Con l’arco i Romani costruirono porte, ponti, teatri, acquedotti e monumenti per celebrare le vittorie.", "m": [{ "f": "n_severo.webp", "c": "Arco di Settimio Severo, 203 d.C., Roma, Foro Romano.", "i": "Un arco di trionfo con tre passaggi, detti fornici: quello centrale è il più alto." }] },
{ "h": "Tre tipi di muro", "bp": "p. 78", "p": "Il nome latino della muratura, opus, cambia secondo il modo di disporre pietre e mattoni. Nell’opus quadratum ci sono blocchi squadrati in file regolari. Nell’opus latericium la superficie è di mattoni. Nell’opus reticulatum piccoli blocchi quadrati, disposti in diagonale, disegnano una rete. Quale muro ti sembra più veloce da costruire?", "m": [
  { "f": "n_quadratum.webp", "c": "Opus quadratum: blocchi squadrati in file regolari.", "i": "È la tecnica più antica: i blocchi sono grandi e pesanti." },
  { "f": "n_latericium.webp", "c": "Opus latericium: superficie di mattoni.", "i": "Dietro i mattoni c’è spesso un nucleo di calcestruzzo." },
  { "f": "n_reticulatum.webp", "c": "Opus reticulatum: piccoli blocchi quadrati in diagonale.", "i": "Il nome viene da «reticulum», piccola rete." }] },
{ "h": "Nuove aperture", "bp": "p. 79", "p": "L’arco permette di aprire porte e finestre nei muri senza farli crollare. L’arco a tutto sesto è un semicerchio completo. L’arco ribassato è più schiacciato e occupa meno spazio in altezza. L’arco cieco è chiuso dal muro: serve a renderlo più forte e a scaricare il peso ai lati. Quali archi vedi nel tuo quartiere?", "m": [
  { "f": "n_tutto.webp", "c": "Archi a tutto sesto.", "i": "La curva è un semicerchio intero." },
  { "f": "n_ribassato.webp", "c": "Arco ribassato.", "i": "La curva è solo una parte del semicerchio." },
  { "f": "n_cieco.webp", "c": "Archi ciechi.", "i": "L’arco si vede nel muro, ma è chiuso: porta il peso ai lati della porta." }] },
{ "h": "Nuove coperture", "bp": "p. 79", "p": "Un arco ripetuto in profondità diventa una volta a botte, adatta a corridoi e sale lunghe. Due volte a botte che si incrociano formano una volta a crociera, che copre grandi sale e lascia spazio alle finestre. Un arco fatto ruotare su sé stesso diventa una cupola, per gli ambienti rotondi o poligonali.", "m": [
  { "f": "n_botte.webp", "c": "Volta a botte.", "i": "È come un tunnel: il peso scende lungo i due muri laterali." },
  { "f": "n_aurea.webp", "c": "Cupola della Sala Ottagonale, 64-68 d.C., Roma, Domus Aurea.", "i": "Il palazzo di Nerone: la luce entra dall’apertura al centro della cupola." },
  { "f": "n_crociera.webp", "c": "Volte a crociera delle Terme di Diocleziano, 298-306 d.C., Roma, oggi basilica di Santa Maria degli Angeli.", "i": "La grande sala delle terme è diventata una chiesa." }] },

{ "sec": 1, "h": "La città romana", "bp": "pp. 82-83", "p": "Strade dritte, isolati regolari, una piazza al centro. Dentro la città ci sono case molto diverse: la domus delle famiglie ricche e l’insula, il palazzo dove molti vivono in affitto.", "m": [{ "f": "n_citta.webp", "c": "Gli scavi di Pompei visti dall’alto.", "i": "Una città romana con le strade, gli isolati e le case." }] },
{ "h": "La domus", "bp": "p. 83", "p": "La domus era la casa delle famiglie ricche. Verso la strada aveva pochissime finestre: la vita si svolgeva intorno all’atrio e al giardino. Dal tetto aperto dell’atrio entravano luce e acqua piovana, raccolta in una vasca. Tocca i numeri sulla pianta e immagina di entrare dalla porta.", "m": [{ "w": "domus", "id": "domus", "th": "n_domus.webp" }, { "f": "n_domus.webp", "c": "Giardino della Casa dei Vettii, I secolo d.C., Pompei.", "i": "Un portico con le colonne gira intorno al giardino: è il peristilium." }] },
{ "h": "L’insula", "bp": "p. 83", "p": "Nelle grandi città la maggior parte delle persone viveva nelle insulae, palazzi di più piani divisi in appartamenti in affitto. Al piano terra c’erano botteghe e laboratori. Più si saliva, più le stanze erano piccole, buie e scomode; il fuoco era un pericolo continuo. Somigliano ai palazzi di oggi?", "m": [
  { "f": "n_diana.webp", "c": "Casa di Diana, II secolo d.C., Ostia Antica.", "i": "Muri di mattoni, botteghe sulla strada e scale per i piani superiori." },
  { "f": "n_insula.webp", "c": "Un’insula romana.", "i": "Al piano terra le botteghe, sopra gli appartamenti." }] },

{ "sec": 1, "h": "Teatro e anfiteatro", "bp": "pp. 84-85", "p": "Due edifici per gli spettacoli, da non confondere. Il teatro è un semicerchio e ospita commedie e tragedie. L’anfiteatro è un’ellisse, con gradinate tutto intorno all’arena.", "m": [{ "f": "n_colosseo.webp", "c": "Colosseo o Anfiteatro Flavio, 70-80 d.C., Roma.", "i": "L’anfiteatro più grande del mondo romano." }] },
{"h": "Entra nel Colosseo", "bp": "p. 85", "p": "Guarda il Colosseo com’è oggi: una parte dell’anello esterno è crollata. Poi premi «In origine»: tornano le gradinate e l’arena con la sabbia. Con lo spaccato scopri corridoi e sotterranei. Dove ti siederesti?", "th": "img/3d/anteprima-colosseo.webp", "m": [{"w": "colosseo3d", "fill": 1, "th": "n_colosseo.webp"}]},
{ "h": "Il Colosseo in tre passi", "bp": "p. 85", "p": "Per leggere un’opera d’architettura possiamo fare tre passi: che cos’è, com’è fatta, che cosa vuole dire. Prova prima da solo a rispondere alle tre domande, poi tocca i tasti e confronta le tue idee.", "m": [{ "w": "passi3", "fill": 1, "th": "n_colosseo.webp" }] },

{ "sec": 1, "h": "Un tempio rotondo", "bp": "p. 86", "p": "Da fuori sembra un tempio greco, con colonne e frontone. Basta varcare la porta per trovarsi in un grande spazio rotondo, coperto da una cupola e illuminato dall’alto.", "m": [{ "f": "s119_1.webp", "c": "Pantheon, 112-124 d.C., Roma.", "i": "La facciata nasconde la grande sala rotonda." }] },

{ "h": "Dentro la Colonna Traiana", "bp": "p. 88", "p": "La colonna sembra un blocco pieno, ma dentro nasconde una scala a chiocciola scavata nel marmo. È insieme un monumento, un racconto e una tomba. Tocca i numeri dal basso verso l’alto: che cosa si trovava in cima?", "m": [{ "w": "spaccato", "r": 1.3, "th": "s136_1.webp" }, { "f": "s136_1.webp", "c": "Colonna Traiana, 113 d.C., Roma, Foro di Traiano." }] },
{ "h": "Quattro scene", "bp": "p. 89", "lay": [[0, 1], [2, 3]], "p": "Nel fregio non ci sono solo battaglie. L’imperatore parla ai soldati: è l’adlocutio. I soldati attraversano il Danubio, costruiscono mura e accampamenti, partecipano a un sacrificio. Il racconto non si interrompe: colline, alberi e mura separano una scena dall’altra. Da che cosa riconosci Traiano?", "m": [
  { "f": "n_adlocutio.webp", "c": "Traiano parla ai soldati, Colonna Traiana, 113 d.C., Roma (calco in gesso).", "i": "L’imperatore è in alto e i soldati sono rivolti verso di lui." },
  { "f": "n_flotta.webp", "c": "Le navi sul Danubio, Colonna Traiana, 113 d.C., Roma (calco in gesso).", "i": "Il fiume è disegnato con linee ondulate." },
  { "f": "n_costruttori.webp", "c": "I soldati costruiscono, Colonna Traiana, 113 d.C., Roma (calco in gesso).", "i": "I legionari sapevano combattere, ma anche tagliare alberi e alzare mura." },
  { "f": "n_sacrificio.webp", "c": "Un sacrificio agli dèi, Colonna Traiana, 113 d.C., Roma (calco in gesso).", "i": "Prima della guerra si chiede la protezione degli dèi." }] },
{ "h": "Confronta le statue", "bp": "p. 90", "lay": [[0, 1]], "p": "Due uomini alzano il braccio per chiedere silenzio e parlare. L’Arringatore è un magistrato in toga: ha un volto vero, con le rughe. Augusto è un generale con la corazza: ha un volto giovane e ideale, e ai suoi piedi c’è un piccolo Amore. Che cosa hanno in comune? Chi ti sembra più vicino alla realtà?", "m": [
  { "f": "n_arringatore.webp", "nocrop": 1, "c": "Arringatore, II-I secolo a.C., Firenze, Museo Archeologico Nazionale.", "i": "Una statua in bronzo di Aulo Metello, opera etrusca di gusto già romano." },
  { "f": "n_augusto.webp", "nocrop": 1, "c": "Augusto di Prima Porta, I secolo d.C., Città del Vaticano, Musei Vaticani.", "i": "Il gesto è quello del generale che parla all’esercito." }] },
{ "h": "Marco Aurelio a cavallo", "bp": "p. 91", "p": "È l’unica grande statua equestre in bronzo di un imperatore romano arrivata intera fino a noi. Marco Aurelio non porta armi: tende il braccio in un gesto di pace e di comando. Il cavallo solleva una zampa e gira la testa: si vedono muscoli e vene. Nel Cinquecento Michelangelo la mise al centro del Campidoglio; oggi nella piazza c’è una copia.", "m": [
  { "f": "n_marco.webp", "nocrop": 1, "c": "Statua equestre di Marco Aurelio, 176-180 d.C., Roma, Musei Capitolini.", "i": "Bronzo un tempo dorato. Nel Medioevo si credeva che fosse Costantino: per questo non fu fusa." },
  { "f": "n_campidoglio.webp", "c": "Piazza del Campidoglio, Roma.", "i": "Il disegno della piazza è di Michelangelo. La statua al centro è una copia." }] },

{ "h": "Un giardino dipinto", "bp": "p. 92", "p": "Nella villa di Livia, moglie di Augusto, una sala senza finestre sembrava un giardino. Sulle quattro pareti si vedono un recinto basso, alberi da frutto, fiori e uccelli sotto un cielo azzurro. Le piante vicine sono precise, quelle lontane più chiare e sfumate: è un modo per dare profondità. Quanti uccelli riesci a trovare?", "m": [
  { "f": "n_livia.webp", "c": "Giardino dipinto della Villa di Livia, 40-20 a.C., Roma, Museo Nazionale Romano, Palazzo Massimo.", "i": "Melograni, cotogni, allori, fiori e uccelli: sembra di essere all’aperto." },
  { "f": "n_sala.webp", "c": "La sala del giardino dipinto, come è esposta oggi nel museo.", "i": "La sala era in parte sotto terra e restava fresca d’estate." }] },
{ "h": "Terzo e quarto stile", "bp": "p. 93", "p": "Nel terzo stile la parete torna piatta: grandi campi di un solo colore, decorazioni sottili e piccoli quadri al centro. Nel quarto stile ritornano le architetture dipinte, ma diventano fantastiche, come scenografie di teatro, piene di figure e di ornamenti. Quale parete sceglieresti per la tua camera?", "m": [
  { "f": "n_farnesina.webp", "c": "Affresco dalla Villa della Farnesina, I secolo a.C., Roma, Museo Nazionale Romano, Palazzo Massimo.", "i": "Decorazioni leggere ed eleganti: la pittura va verso il terzo stile." },
  { "f": "n_quarto.webp", "c": "Stucchi dipinti dalla Casa di Meleagro, I secolo d.C., Napoli, Museo Archeologico Nazionale.", "i": "Quarto stile: finte architetture, tende e figure, in rilievo e a colori." }] },
{ "h": "I colori dei Romani", "bp": "p. 93", "p": "I pittori romani preparavano i colori macinando terre, minerali e carbone. Alcuni costavano poco, altri erano un vero lusso: il cinabro lo pagava a parte il padrone di casa. Tocca un colore per sapere da dove viene. Quali riconosci negli affreschi di Pompei?", "m": [{ "w": "tinte", "fill": 1, "th": "s139_1.webp" }] },

{ "sec": 1, "h": "Dentro la Villa dei Misteri", "bp": "pp. 94-95", "p": "Appena fuori da Pompei, una sala rossa piena di figure grandi quasi come noi. Sembrano muoversi intorno a chi entra e raccontano un rito segreto.", "m": [{ "f": "s138_1.webp", "c": "Sala del grande fregio, Villa dei Misteri, 60 a.C. circa, Pompei.", "i": "Le figure occupano tutte le pareti della sala." }] },
{ "h": "Le scene del rito", "bp": "p. 95", "p": "Le scene si leggono camminando lungo le pareti. Un bambino legge un testo, le donne preparano le offerte, Dioniso si appoggia ad Arianna. Una giovane si fa pettinare come una sposa. Forse è il racconto di un matrimonio, forse dell’ingresso nel culto di Dioniso: gli studiosi non sono d’accordo. Tu che cosa ne pensi?", "m": [
  { "f": "n_legge.webp", "c": "Il bambino che legge, Villa dei Misteri, 60 a.C. circa, Pompei.", "i": "Il bambino tiene un rotolo; accanto a lui una donna ascolta." },
  { "f": "n_dioniso.webp", "c": "Dioniso e Arianna, Villa dei Misteri, 60 a.C. circa, Pompei.", "i": "Il dio del vino è al centro della parete di fondo. Una parte della pittura è perduta." },
  { "f": "n_pettina.webp", "c": "La giovane che si pettina, Villa dei Misteri, 60 a.C. circa, Pompei.", "i": "Un piccolo Amore le regge lo specchio." }] }];

/* linea del tempo: a = anno (negativo: a.C.), o = 1 opera */
const DATE = [
  { "a": -753, "n": "Fondazione di Roma", "d": "Secondo la tradizione, Romolo fonda la città il 21 aprile." },
  { "a": -509, "n": "Nasce la Repubblica", "d": "L’ultimo re è cacciato. Governano i magistrati e il Senato." },
  { "a": -396, "n": "Conquista di Veio", "d": "Roma vince una grande città etrusca." },
  { "a": -264, "n": "Guerre puniche", "d": "Comincia lo scontro con Cartagine per il Mediterraneo." },
  { "a": -146, "n": "Conquista della Grecia", "d": "I Romani scoprono e collezionano l’arte greca." },
  { "a": -27, "n": "Nasce l’Impero", "d": "Ottaviano riceve il titolo di Augusto." },
  { "a": 395, "n": "L’Impero diviso", "d": "Da una parte l’Occidente, dall’altra l’Oriente." },
  { "a": 476, "n": "Fine dell’Impero d’Occidente", "d": "L’ultimo imperatore è deposto." },
  { "a": -30, "o": 1, "e": "40-20 a.C.", "n": "Giardino di Livia", "f": "n_livia.webp", "d": "Una sala dipinta come un giardino." },
  { "a": 75, "o": 1, "e": "70-80 d.C.", "n": "Colosseo", "f": "n_colosseo.webp", "d": "L’anfiteatro più grande del mondo romano." },
  { "a": 113, "o": 1, "e": "113 d.C.", "n": "Colonna Traiana", "f": "s136_1.webp", "d": "Un racconto di guerra scolpito a spirale." },
  { "a": 118, "o": 1, "e": "112-124 d.C.", "n": "Pantheon", "f": "s119_1.webp", "d": "Il tempio rotondo con la grande cupola." },
  { "a": 178, "o": 1, "e": "176-180 d.C.", "n": "Marco Aurelio a cavallo", "f": "n_marco.webp", "d": "La statua equestre in bronzo dorato." }];
const PAROLE = [
  { "f": "n_severo.webp", "n": "Arco", "d": "Struttura curva fatta di conci, che scarica il peso sui piedritti." },
  { "f": "s105_1.webp", "n": "Acquedotto", "d": "Canale in leggera pendenza che porta l’acqua in città, spesso su file di archi." },
  { "f": "n_botte.webp", "n": "Volta a botte", "d": "Copertura curva formata da un arco ripetuto in profondità." },
  { "f": "s121_1.webp", "n": "Cupola", "d": "Copertura a forma di mezza sfera." },
  { "f": "n_aspendos.webp", "n": "Teatro", "d": "Edificio a semicerchio per commedie e tragedie." },
  { "f": "n_colosseo.webp", "n": "Anfiteatro", "d": "Edificio a ellisse per i giochi, con l’arena al centro." },
  { "f": "s136_1.webp", "n": "Colonna onoraria", "d": "Colonna isolata che celebra un personaggio o una vittoria.", "o": "50% 20%" },
  { "f": "n_domus.webp", "n": "Domus", "d": "Casa di una famiglia ricca, con atrio e giardino." },
  { "f": "s127_1.webp", "n": "Ritratto veristico", "d": "Ritratto che mostra il volto vero, con rughe e difetti.", "o": "50% 20%" },
  { "f": "n_marco.webp", "n": "Statua equestre", "d": "Statua di un personaggio a cavallo.", "o": "50% 20%" }];
/* pianta della domus (disegno nostro, 1000 x 520, ingresso a sinistra): r = rettangoli x, y, larghezza, altezza */
const STANZE = [
  { "n": "Ingresso", "l": "vestibulum", "r": [[20, 210, 110, 100]], "d": "Il corridoio che porta dalla strada all’atrio." },
  { "n": "Botteghe", "l": "tabernae", "r": [[20, 40, 110, 160], [20, 320, 110, 160]], "d": "Negozi aperti sulla strada, spesso dati in affitto." },
  { "n": "Atrio", "l": "atrium", "r": [[140, 150, 260, 220]], "d": "Il cuore della casa: qui si ricevono gli ospiti." },
  { "n": "Vasca e tetto aperto", "l": "impluvium, compluvium", "r": [[225, 220, 90, 80]], "d": "Dall’apertura nel tetto, il compluvium, la pioggia cade nella vasca, l’impluvium." },
  { "n": "Camere da letto", "l": "cubicula", "r": [[140, 40, 125, 100], [275, 40, 125, 100], [140, 380, 125, 100], [275, 380, 125, 100]], "d": "Stanze piccole e poco illuminate, intorno all’atrio." },
  { "n": "Studio", "l": "tablinum", "r": [[410, 190, 110, 140]], "d": "La stanza del padrone di casa, tra l’atrio e il giardino." },
  { "n": "Sala da pranzo", "l": "triclinium", "r": [[410, 40, 110, 140]], "d": "Si mangia sdraiati su tre letti disposti a ferro di cavallo." },
  { "n": "Cucina", "l": "culina", "r": [[410, 340, 110, 140]], "d": "Un ambiente piccolo, dove lavorano gli schiavi." },
  { "n": "Portico con colonne", "l": "peristilium", "r": [[530, 40, 450, 440]], "d": "Un cortile circondato da colonne, preso dalle case greche." },
  { "n": "Giardino", "l": "hortus", "r": [[600, 110, 310, 300]], "d": "Piante, fontane e statue al centro del portico." }];
/* spaccato della Colonna Traiana (disegno nostro): y del numero da 0 a 100 */
const COLONNA = [
  { "n": "Stanza della tomba", "y": 91, "d": "Nella base c’era una piccola stanza per l’urna d’oro con le ceneri di Traiano." },
  { "n": "Scala a chiocciola", "y": 70, "d": "È scavata nel marmo e porta fino in cima. Piccole feritoie fanno entrare la luce." },
  { "n": "Fregio", "y": 47, "d": "Una fascia scolpita gira 23 volte intorno alla colonna. Srotolata è lunga più di 200 metri." },
  { "n": "Capitello", "y": 20, "d": "È un capitello dorico e sostiene una terrazza." },
  { "n": "Statua", "y": 8, "d": "In cima c’era la statua di Traiano. Dal 1587 c’è san Pietro." }];
const PASSI3 = [
  { "n": "Che cos’è?", "d": "È un anfiteatro, l’edificio per i giochi dei gladiatori. Lo costruì la famiglia dei Flavi tra il 70 e l’80 d.C. Le gradinate accoglievano decine di migliaia di spettatori: i più importanti vicino all’arena, gli altri più in alto." },
  { "n": "Com’è fatto?", "d": "Ha pianta ellittica e quattro piani. Nei primi tre ci sono archi incorniciati da semicolonne: tuscaniche in basso, poi ioniche, poi corinzie. L’ultimo piano è un muro con lesene. Archi, volte e corridoi reggono le gradinate e fanno uscire il pubblico in fretta." },
  { "n": "Che cosa vuole dire?", "d": "Offrire spettacoli gratuiti serviva agli imperatori per ottenere il favore del popolo. L’edificio sorge dove Nerone aveva il lago del suo palazzo: i Flavi restituiscono quel luogo alla città e mostrano la potenza di Roma." }];
const TINTE = [
  { "n": "Nero", "c": "#231f1d", "d": "Si ottiene dalla fuliggine o dal carbone di legna. Si usava anche per gli sfondi." },
  { "n": "Cinabro", "c": "#c0301f", "d": "Un minerale rosso acceso, raro e carissimo. Alla luce del sole può scurirsi." },
  { "n": "Ceruleo", "c": "#2f6f9f", "d": "L’azzurro inventato dagli Egizi: si cuociono insieme sabbia, rame e calcare." },
  { "n": "Ocra rossa", "c": "#97442a", "d": "Una terra ricca di ferro. Si può ottenere anche scaldando l’ocra gialla." },
  { "n": "Ocra gialla", "c": "#cf9a3c", "d": "Una terra comune, economica e molto resistente." },
  { "n": "Verde", "c": "#63774b", "d": "Una terra di colore naturale: si trovava anche vicino a Verona." }];
