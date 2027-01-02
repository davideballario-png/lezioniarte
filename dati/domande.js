/* Persone come noi, già «Le grandi domande» (/domande/): attraversare epoche e culture partendo da interrogativi umani.
   Riusa solo opere e slide già nel sito. Le immagini vengono prima delle spiegazioni.

   Regole per chi scrive un percorso:
   - nessuna risposta unica: gli «spunti» sono domande aperte sulle opere, al plurale, senza «giusto» o «sbagliato»;
   - nessuna confessione personale: non si chiede agli studenti che cosa provano, in che cosa credono o che cosa hanno vissuto;
   - classi multiculturali e scuola non confessionale: le opere religiose si guardano come testimonianze di una cultura
     («per i cristiani…», «per gli Egizi…»), mai come verità da accettare o rifiutare.

   Struttura di una domanda:
   {
     id: "monumenti",                    // indirizzo: /domande/#monumenti
     domanda: "Perché costruiamo monumenti?",
     stato: "completo" | "in-preparazione",
     soglia: "…",                        // una o due frasi d'ingresso, senza risposte (testo redazionale)
     tappe: [                            // in ordine di tempo; ogni tappa è una slide del sito
       {lez, n, j,                       // j = immagine della slide (da 0)
        frase: "…",                      // frase copiata dalla slide: è la prova del collegamento
        verifica: "…",                   // facoltativo: dubbio da controllare (compare in «Da verificare»)
        epoca: "novecento"}              // facoltativo: se l'opera non è dell'epoca della lezione
     ],
     confronti: [{a: {lez, n, j}, b: {lez, n, j}, guida: "domanda per guardare insieme"}],
     laboratori: [{id, verifica?}],
     spunti: ["domanda aperta", …],      // per la discussione: sulle opere, non sulla vita privata
     lezioni: ["egitto", …]              // solo per i percorsi in preparazione: dove cercare le prime tappe
   }
   Le epoche sono quelle di dati/operazioni.js (OPERAZIONI_EPOCHE).
   Verifica: node verifiche/domande.mjs */
window.GRANDI_DOMANDE = [
  {
    id: "monumenti", domanda: "Perché costruiamo monumenti?", stato: "completo",
    soglia: "Pietre piantate nel terreno, montagne di mattoni, cupole sempre più grandi. Da undicimila anni le persone costruiscono cose molto più grandi di loro.",
    tappe: [
      {lez: "preistoria", n: 99, j: 2, frase: "A Göbekli Tepe grandi pilastri a forma di T, alti fino a 5 metri, sono disposti in cerchio"},
      {lez: "preistoria", n: 89, frase: "Non erano case, ma luoghi per il culto, per le sepolture e per osservare il cielo."},
      {lez: "sumeri", n: 36, frase: "Per dare agli dei una casa nelle città realizzano quindi delle montagne artificiali."},
      {lez: "egitto", n: 14, frase: "Le piramidi di Giza nel deserto."},
      {lez: "egitto", n: 154, j: 2, frase: "Le piramidi di Meroe, in Sudan."},
      {lez: "etruschi-e-romani", n: 66, frase: "Rimase la più grande del mondo per 1300 anni, finché Brunelleschi non costruì quella del Duomo di Firenze."},
      {lez: "arte-paleocristiana", n: 99, frase: "Otto enormi medaglioni portano i nomi di Allah, del profeta Maometto, dei primi quattro califfi e dei nipoti del profeta."},
      {lez: "gotico", n: 8, frase: "Nel Gotico le chiese diventano altissime: torri, guglie e pinnacoli puntano verso il cielo."},
      {lez: "quattrocento", n: 38, frase: "È ancora oggi la più grande cupola in muratura del mondo."},
      {lez: "barocco", n: 19, frase: "Dopo la conquista cristiana, dentro la moschea fu costruita una cattedrale."},
      {lez: "preistoria", n: 97, frase: "sette torri di massi enormi, impilati uno sull’altro e dipinti con colori fluorescenti", epoca: "novecento"}
    ],
    confronti: [
      {a: {lez: "preistoria", n: 99, j: 2}, b: {lez: "preistoria", n: 97, j: 0}, guida: "Undicimila anni separano queste pietre. Che cosa hanno in comune? Che cosa no?"},
      {a: {lez: "egitto", n: 14, j: 0}, b: {lez: "egitto", n: 154, j: 2}, guida: "Due paesi lungo lo stesso fiume, due modi di costruire piramidi: che cosa cambia?"},
      {a: {lez: "etruschi-e-romani", n: 66, j: 0}, b: {lez: "quattrocento", n: 38, j: 1}, guida: "Due cupole viste da sotto: dove porta lo sguardo?"}
    ],
    laboratori: [{id: "studio-etruschi-e-romani", verifica: "È collegato alla slide della cupola del Pantheon, ma lavora sul mosaico, non sul monumento."}],
    spunti: [
      "Per chi sono stati costruiti questi luoghi: per i vivi, per i morti, per gli dei, per chi comanda?",
      "Che cosa serve per costruire un monumento: persone, tempo, materiali, conoscenze?",
      "Alcuni edifici hanno cambiato funzione nel tempo: che cosa resta della loro storia?",
      "Un monumento di oggi deve essere per forza enorme?"
    ]
  },
  {
    id: "potere", domanda: "Come si rappresenta il potere?", stato: "completo",
    soglia: "Re, faraoni, imperatori, papi, duchi. E poi il denaro, e un artista che disegna una corona. Guarda le immagini prima di leggere.",
    tappe: [
      {lez: "sumeri", n: 46, frase: "il re si riconosce perché è la figura più grande"},
      {lez: "sumeri", n: 72, frase: "Gli Assiri, un popolo di guerrieri del nord della Mesopotamia, decoravano i palazzi dei loro re con statue gigantesche e grandi rilievi di pietra."},
      {lez: "egitto", n: 53, frase: "La facciata del grande tempio con i quattro colossi di Ramses II."},
      {lez: "etruschi-e-romani", n: 18, frase: "con le braccia incrociate tiene lo scettro e il flagello ed è raffigurato come il dio Osiride"},
      {lez: "etruschi-e-romani", n: 76, frase: "E due statue celebri mostrano come gli imperatori volevano essere visti"},
      {lez: "etruschi-e-romani", n: 31, frase: "l’arco di trionfo, che celebrava le vittorie di generali e imperatori"},
      {lez: "etruschi-e-romani", n: 89, frase: "Costantino si fece ritrarre come Giove, il re degli dèi, seduto su un trono."},
      {lez: "etruschi-e-romani", n: 91, frase: "Augusto è giovane e ideale; Caracalla aggressivo e realistico; Costantino ha occhi enormi e lineamenti geometrici, quasi astratti."},
      {lez: "arte-paleocristiana", n: 84, frase: "un mosaico lo mostra con la corona di perle e l’aureola"},
      {lez: "barocco", n: 8, frase: "Fuori è sobrio e ordinato; dentro è pieno di ori, specchi e lampadari."},
      {lez: "dopoguerra", n: 38, frase: "Il denaro diventa un'icona, un oggetto da guardare."},
      {lez: "dopoguerra", n: 81, frase: "per dire che gli artisti neri meritano di essere re, come i grandi eroi della storia e dello sport"}
    ],
    confronti: [
      {a: {lez: "sumeri", n: 46, j: 0}, b: {lez: "etruschi-e-romani", n: 89, j: 0}, guida: "In tutte e due le immagini il capo è più grande degli altri. Perché proprio la grandezza?"},
      {a: {lez: "etruschi-e-romani", n: 91, j: 0}, b: {lez: "etruschi-e-romani", n: 91, j: 2}, guida: "Augusto e Costantino: quale volto sembra una persona, quale un simbolo?"},
      {a: {lez: "arte-paleocristiana", n: 84, j: 0}, b: {lez: "dopoguerra", n: 81, j: 0}, guida: "Una corona di perle e una corona disegnata: che cosa dice ciascuna?"}
    ],
    laboratori: [
      {id: "studio-egitto", verifica: "Il canone egizio vale per tutte le figure, non solo per i faraoni: usarlo per osservare come si rappresenta chi comanda."},
      {id: "novecento-ritratto-pop", verifica: "La serie di ritratti Pop parla di immagini famose ripetute, non di potere politico: collegamento da spiegare."}
    ],
    spunti: [
      "Quali segni ritornano nelle diverse epoche: la grandezza, l’oro, il trono, la corona, le armi?",
      "Chi ha voluto queste immagini: chi comandava o chi lo guardava?",
      "Perché alcuni sovrani si fanno rappresentare come dei?",
      "Oggi il potere ha ancora bisogno di immagini? Di quali?"
    ]
  },
  {
    id: "assenti", domanda: "Come si rappresenta qualcuno che non c'è più?", stato: "completo",
    soglia: "Una pietra, un volto d’oro, un vaso con la testa, un ritratto dipinto su legno. In ogni epoca le persone hanno cercato un modo per tenere presente chi non c’era più.",
    tappe: [
      {lez: "preistoria", n: 86, frase: "Forse segnavano una tomba o ricordavano gli antenati."},
      {lez: "egitto", n: 158, j: 1, frase: "La maschera d’oro di Tutankhamon."},
      {lez: "arte-greca", n: 25, frase: "Erano monumenti funebri che ricordavano giovani morti."},
      {lez: "etruschi", n: 26, frase: "Così il vaso diventa un ritratto del morto."},
      {lez: "etruschi", n: 29, frase: "Un uomo e una donna sono sdraiati insieme su un letto da banchetto."},
      {lez: "etruschi-e-romani", n: 72, frase: "le famiglie nobili facevano fare maschere di cera sul volto dei morti, per conservarne il ricordo"},
      {lez: "etruschi-e-romani", n: 17, frase: "sulle mummie si metteva un ritratto dipinto su una tavoletta di legno: il volto del defunto, che ci guarda con grandi occhi"},
      {lez: "arte-paleocristiana", n: 38, frase: "rappresenta anche l’anima del defunto", verifica: "Simbolo della tradizione cristiana: presentarlo come significato per i primi cristiani, non come verità."},
      {lez: "quattrocento", n: 63, j: 2, frase: "Lo scheletro sul sarcofago, particolare."},
      {lez: "ottocento", n: 18, frase: "Courbet dipinge il funerale di una persona del suo paese, Ornans."},
      {lez: "novecento", n: 47, frase: "Picasso ritrae ancora l'amico morto, con colori più freddi."},
      {lez: "dopoguerra", n: 44, frase: "Col tempo uno dei due rimarrà indietro."}
    ],
    confronti: [
      {a: {lez: "egitto", n: 158, j: 1}, b: {lez: "etruschi-e-romani", n: 17, j: 0}, guida: "Una maschera d’oro e un volto dipinto, lontani più di mille anni: quale sembra più vicino a una persona vera?"},
      {a: {lez: "etruschi", n: 26, j: 0}, b: {lez: "etruschi-e-romani", n: 72, j: 0}, guida: "Un volto semplificato e un volto pieno di rughe: che cosa vuole conservare ciascuno?"},
      {a: {lez: "ottocento", n: 18, j: 0}, b: {lez: "dopoguerra", n: 44, j: 0}, guida: "Una folla dipinta e due orologi: in quale opera si vede la persona che manca?"}
    ],
    laboratori: [
      {id: "studio-etruschi", verifica: "La scena di banchetto richiama il Sarcofago degli Sposi e le pitture delle tombe: verificare che la consegna sia adatta al percorso."},
      {id: "seconde-cuore", verifica: "Collegamento proposto dal titolo («Pesare il cuore», rito egizio per i defunti): controllare il contenuto dell’app."}
    ],
    spunti: [
      "Che cosa scelgono di conservare queste opere: il volto, il corpo, un gesto, un oggetto, un nome?",
      "Quali opere sono state fatte per essere viste da tutti e quali per restare chiuse in una tomba?",
      "Un ritratto realistico ricorda meglio di un segno semplice?",
      "Come cambiano i materiali, dall’oro alla pietra, al legno, agli oggetti di tutti i giorni?"
    ]
  },
  {
    id: "ricordati", domanda: "Perché vogliamo essere ricordati?", stato: "completo",
    soglia: "Una tomba grande come una montagna, un nome inciso su un nastro, una firma sopra uno specchio. C’è chi ha lasciato il proprio nome e chi è stato ricordato da altri.",
    tappe: [
      {lez: "sumeri", n: 54, frase: "Serve come firma: chiude vasi, sacchi e tavolette, e dice a chi appartengono.", verifica: "Il sigillo serve prima di tutto a dire di chi è una cosa: il legame con il ricordo è un’interpretazione."},
      {lez: "egitto", n: 16, frase: "si facevano costruire tombe monumentali, dove la loro anima avrebbe potuto dimorare per sempre"},
      {lez: "etruschi-e-romani", n: 77, frase: "Per celebrare la conquista della Dacia (l’attuale Romania) Traiano fece innalzare nel 113 d.C. una colonna onoraria"},
      {lez: "arte-paleocristiana", n: 120, j: 2, frase: "Sul retro l’artista ha raffigurato anche sé stesso, con il suo nome: una cosa rara nel Medioevo."},
      {lez: "gotico", n: 29, frase: "Le loro statue sono sdraiate sopra le tombe."},
      {lez: "gotico", n: 103, frase: "Cimabue pensava di essere il pittore migliore, ma ora tutti parlano di Giotto."},
      {lez: "quattrocento", n: 100, j: 1, frase: "“Johannes de eyck fuit hic 1434”, cioè “Jan van Eyck è stato qui, 1434”"},
      {lez: "quattrocento", n: 58, frase: "Era dall’antichità che non si faceva una statua equestre così grande."},
      {lez: "cinquecento", n: 66, frase: "È l'unica opera che abbia firmato"},
      {lez: "cinquecento", n: 193, frase: "È sepolto nel Pantheon, l'antico tempio romano con la grande cupola, dove riposano grandi artisti e sovrani."},
      {lez: "dopoguerra", n: 35, frase: "Forse Warhol vuole ricordarci che anche la fama svanisce."},
      {lez: "dopoguerra", n: 88, frase: "È un luogo della memoria che sembra fragile, pronto a bruciare."}
    ],
    confronti: [
      {a: {lez: "arte-paleocristiana", n: 120, j: 2}, b: {lez: "cinquecento", n: 66, j: 0}, guida: "Due artisti mettono il proprio nome in un’opera religiosa: dove si trova, e quanto si vede?"},
      {a: {lez: "etruschi-e-romani", n: 77, j: 0}, b: {lez: "quattrocento", n: 58, j: 0}, guida: "Un imperatore e un condottiero: come si racconta la loro storia a chi passa nella piazza?"},
      {a: {lez: "egitto", n: 16, j: 0}, b: {lez: "dopoguerra", n: 88, j: 0}, guida: "Pietra e legno, enorme e fragile: quale materiale sembra adatto a custodire un ricordo?"}
    ],
    laboratori: [
      {id: "prime-nome", verifica: "Si scrive il proprio nome con una linea sola: collegarlo alle firme degli artisti."},
      {id: "prime-pareti", verifica: "La consegna chiede che cosa si vorrebbe far durare per sempre: lasciare liberi di scegliere un soggetto non personale."}
    ],
    spunti: [
      "Chi ha voluto queste opere: la persona ricordata, la famiglia, chi è venuto dopo?",
      "Nel Medioevo è raro trovare il nome di un artista: che cosa cambia quando compare?",
      "Di quali persone queste opere non dicono niente?",
      "Essere famosi ed essere ricordati sono la stessa cosa?"
    ]
  },
  {
    id: "bello", domanda: "Chi decide che cosa è bello?", stato: "completo",
    soglia: "Un corpo misurato con i numeri, una schiena troppo lunga, un viso verde. Alcune di queste opere piacquero subito, altre furono rifiutate o prese in giro.",
    tappe: [
      {lez: "preistoria", n: 71, frase: "Le Veneri sono piccole statuine femminili del Paleolitico.", verifica: "Il nome «Veneri» è moderno: non sappiamo se per chi le fece fossero immagini di bellezza."},
      {lez: "arte-greca", n: 26, frase: "Era un’immagine ideale di giovinezza e di bellezza."},
      {lez: "arte-greca", n: 114, frase: "Per i Greci la bellezza nasceva dall’ordine e dalla misura."},
      {lez: "quattrocento", n: 140, j: 1, frase: "Non è il ritratto di una persona vera, ma un’idea di bellezza."},
      {lez: "cinquecento", n: 18, frase: "Leonardo cerca le proporzioni matematiche che rendono perfetto il corpo umano"},
      {lez: "barocco", n: 66, frase: "Ai preti il quadro non piacque e fu rifiutato."},
      {lez: "barocco", n: 105, frase: "La regina Maria Antonietta lancia la moda."},
      {lez: "neoclassicismo", n: 43, frase: "Ingres sceglie una linea elegante, non un corpo vero."},
      {lez: "ottocento", n: 7, frase: "Qui piacevano quadri perfetti e lisci, con angeli, santi e storie antiche."},
      {lez: "novecento", n: 9, frase: "Il suo viso è verde, giallo e rosa: non sono i colori veri della pelle!"},
      {lez: "novecento", n: 60, frase: "Le maschere lo colpiscono moltissimo: sono semplici e potenti."},
      {lez: "novecento", n: 94, frase: "Marinetti scrive che un'automobile da corsa è più bella della Vittoria di Samotracia"},
      {lez: "dopoguerra", n: 49, frase: "La bellezza antica e gli stracci di oggi stanno insieme."}
    ],
    confronti: [
      {a: {lez: "quattrocento", n: 140, j: 1}, b: {lez: "novecento", n: 9, j: 1}, guida: "Due volti di donna, due modi di usare il colore: che cosa ha scelto ogni pittore?"},
      {a: {lez: "arte-greca", n: 114, j: 0}, b: {lez: "neoclassicismo", n: 43, j: 0}, guida: "Un corpo misurato e un corpo allungato: che cosa succede quando un artista cambia le proporzioni?"},
      {a: {lez: "ottocento", n: 7, j: 0}, b: {lez: "barocco", n: 66, j: 0}, guida: "Un quadro da Salon e un quadro rifiutato, tutti e due con angeli: che cosa cambia?"}
    ],
    laboratori: [
      {id: "studio-egitto", verifica: "Il canone egizio è una regola per rappresentare il corpo: collegarlo alle altre regole di proporzione."},
      {id: "seconde-testa", verifica: "Si disegna una testa da più punti di vista: collegamento da spiegare."}
    ],
    spunti: [
      "In ogni opera chi decide: l’artista, chi paga, il pubblico, una scuola, la moda?",
      "Perché un’opera rifiutata può diventare famosa molto tempo dopo?",
      "Un’opera deve essere bella per essere importante?",
      "Che cosa succede quando un’idea di bellezza viene presentata come l’unica possibile?"
    ]
  },
  {
    id: "paura", domanda: "Perché abbiamo paura della morte?", stato: "completo",
    soglia: "Un re in viaggio, un banchetto, un tuffo, due pavoni, un teschio pieno di diamanti. Culture diverse hanno dato immagini diverse alla stessa domanda.",
    tappe: [
      {lez: "sumeri", n: 12, frase: "il suo viaggio per scoprire il segreto della vita eterna"},
      {lez: "egitto", n: 5, frase: "Nel Libro dei morti il dio Anubi pesa il cuore del defunto."},
      {lez: "egitto", n: 168, j: 7, frase: "Nella tomba la partita ha un significato: chi vince supera le prove dell’aldilà."},
      {lez: "etruschi", n: 20, frase: "è un banchetto, una grande festa con cibo, vino e musica"},
      {lez: "arte-greca", n: 74, frase: "Forse rappresenta il passaggio dalla vita alla morte, un salto verso l’ignoto."},
      {lez: "arte-paleocristiana", n: 48, frase: "le anime dei defunti si dissetano all’acqua della vita eterna", verifica: "Simbolo della tradizione cristiana: presentarlo come significato per i primi cristiani, non come verità."},
      {lez: "quattrocento", n: 93, frase: "Accanto, Maria e San Giovanni piangono."},
      {lez: "cinquecento", n: 134, frase: "i salvati salgono in cielo, i dannati precipitano", verifica: "Racconto della tradizione cristiana: presentarlo come testimonianza di una cultura."},
      {lez: "neoclassicismo", n: 58, frase: "I romantici amano le rovine gotiche perché parlano del tempo che passa."},
      {lez: "postimpressionismo", n: 64, frase: "Una figura si tiene la testa tra le mani e urla.", verifica: "La slide non dice che l’urlo riguardi la morte: usarlo come immagine della paura in generale."},
      {lez: "dopoguerra", n: 92, frase: "Il titolo dice che è impossibile, per chi è vivo, pensare davvero alla morte."},
      {lez: "dopoguerra", n: 93, frase: "Da secoli i pittori dipingono teschi nelle «vanitas», quadri che ricordano che la vita passa."}
    ],
    confronti: [
      {a: {lez: "etruschi", n: 20, j: 0}, b: {lez: "arte-greca", n: 74, j: 0}, guida: "Due pitture fatte per una tomba: perché una festa? Perché un tuffo?"},
      {a: {lez: "egitto", n: 5, j: 0}, b: {lez: "cinquecento", n: 134, j: 0}, guida: "Due culture immaginano un giudizio dopo la morte: chi giudica, e come si capisce il risultato?"},
      {a: {lez: "dopoguerra", n: 93, j: 1}, b: {lez: "dopoguerra", n: 93, j: 0}, guida: "Due teschi, uno dipinto e uno coperto di diamanti: dicono la stessa cosa?"}
    ],
    laboratori: [
      {id: "seconde-cuore", verifica: "Collegamento proposto dal titolo («Pesare il cuore», rito egizio per i defunti): controllare il contenuto dell’app."},
      {id: "studio-etruschi", verifica: "La scena di banchetto richiama le pitture delle tombe etrusche: spiegare il collegamento prima di iniziare."}
    ],
    spunti: [
      "Quali opere mostrano paura e quali invece calma, festa o speranza?",
      "In molte immagini c’è un viaggio: da dove si parte e dove si arriva?",
      "Per chi erano fatte queste immagini: per i morti o per i vivi?",
      "Perché gli artisti di oggi continuano a usare il teschio?"
    ]
  },
  {
    id: "distruggere", domanda: "Perché distruggiamo le immagini?", stato: "completo",
    soglia: "Immagini smontate, coperte, rifiutate, derise, colpite. Dietro ogni gesto c’è un motivo diverso: prova a cercarlo prima di leggere.",
    tappe: [
      {lez: "quattrocento", n: 8, frase: "Per secoli i monumenti antichi di Roma furono smontati per costruire case e chiese."},
      {lez: "cinquecento", n: 142, j: 1, frase: "Dopo il Concilio di Trento molti nudi del Giudizio furono coperti con drappi dipinti, le cosiddette «braghe»."},
      {lez: "barocco", n: 66, frase: "Questo dipinto è andato distrutto nel 1945."},
      {lez: "novecento", n: 17, frase: "Organizzano a Monaco una mostra per prendere in giro l'arte moderna: la chiamano «Arte degenerata»."},
      {lez: "novecento", n: 18, frase: "Dai musei vengono tolte migliaia di opere"},
      {lez: "ottocento", n: 16, frase: "Gustave Courbet, Gli spaccapietre, 1849. Distrutto nel 1945"},
      {lez: "cinquecento", n: 73, frase: "un uomo scavalcò la balaustra e colpì la Pietà con un martello"},
      {lez: "dopoguerra", n: 106, frase: "si fa fotografare mentre lascia cadere un vaso antico di 2000 anni, che si rompe a terra"},
      {lez: "dopoguerra", n: 105, frase: "Viene venduta per 120.000 dollari, e un artista la mangia davanti a tutti!"},
      {lez: "arte-paleocristiana", n: 106, frase: "durante la preghiera alcuni mosaici con figure vengono coperti da teli bianchi", verifica: "Qui le immagini non sono distrutte ma coperte per un momento: chiarire la differenza e presentare l’uso con rispetto."}
    ],
    confronti: [
      {a: {lez: "cinquecento", n: 142, j: 1}, b: {lez: "arte-paleocristiana", n: 106, j: 0}, guida: "Coprire con la pittura e coprire con un telo: che cosa cambia per l’opera?"},
      {a: {lez: "cinquecento", n: 73, j: 0}, b: {lez: "dopoguerra", n: 106, j: 0}, guida: "Un uomo colpisce una statua, un artista lascia cadere un vaso: i due gesti si possono paragonare?"},
      {a: {lez: "barocco", n: 66, j: 0}, b: {lez: "ottocento", n: 16, j: 0}, guida: "Due quadri che non esistono più: che cosa resta quando resta solo una fotografia?"}
    ],
    laboratori: [{id: "pinocchio-humument", verifica: "Si coprono le parole di una pagina per farne nascere un’altra storia: collegarlo all’idea che cancellare può anche creare."}],
    spunti: [
      "Quali motivi si riconoscono: la guerra, la religione, la politica, la rabbia, il bisogno di pietre, un’idea artistica?",
      "Coprire, spostare, deridere e distruggere un’immagine sono la stessa cosa?",
      "Perché chi comanda può avere paura di un quadro?",
      "Un’opera danneggiata va riparata, lasciata com’è o rifatta?"
    ]
  },
  {
    id: "vedere", domanda: "Possiamo fidarci di ciò che vediamo?", stato: "completo",
    soglia: "Marmi che sono dipinti, cupole di cielo su soffitti piatti, volti fatti di verdura. Guarda bene, poi guarda di nuovo.",
    tappe: [
      {lez: "etruschi-e-romani", n: 95, j: 1, frase: "Secondo stile: finte colonne corinzie e finti marmi, I secolo a.C."},
      {lez: "gotico", n: 100, frase: "Era così vera che il maestro provò a scacciarla con la mano.", verifica: "È un aneddoto raccontato da Vasari: presentarlo come leggenda."},
      {lez: "quattrocento", n: 62, frase: "Sembra di vedere una vera cappella scavata nel muro."},
      {lez: "quattrocento", n: 74, frase: "Sembra una statua di bronzo, ma è un affresco."},
      {lez: "quattrocento", n: 101, frase: "Nello specchio vediamo la stanza al contrario"},
      {lez: "cinquecento", n: 268, frase: "girati sottosopra, il cesto di frutta diventa un volto"},
      {lez: "barocco", n: 46, frase: "Andrea Pozzo dipinge sulla volta piatta di una chiesa colonne e archi che non esistono."},
      {lez: "neoclassicismo", n: 28, frase: "Il materasso sembra morbido, ma è di marmo."},
      {lez: "ottocento", n: 51, frase: "Dietro di lei c'è un grande specchio: vediamo la sala piena di gente e le luci."},
      {lez: "postimpressionismo", n: 8, frase: "Il colore si forma nell'occhio di chi guarda."},
      {lez: "novecento", n: 82, frase: "Gli oggetti sono semplificati e visti un po' dall'alto, un po' di lato."},
      {lez: "preistoria", n: 2, frase: "l’evoluzione non è una fila ordinata, ma un grande albero con tanti rami", epoca: "novecento", verifica: "L’immagine è moderna e non è datata nella slide: l’epoca «Novecento» è da confermare."},
      {lez: "dopoguerra", n: 108, frase: "Eliasson crea un enorme sole artificiale con luci e nebbia"}
    ],
    confronti: [
      {a: {lez: "etruschi-e-romani", n: 95, j: 1}, b: {lez: "quattrocento", n: 62, j: 0}, guida: "Due muri che sembrano aprirsi: con quali trucchi?"},
      {a: {lez: "quattrocento", n: 101, j: 0}, b: {lez: "ottocento", n: 51, j: 0}, guida: "Due specchi dipinti: che cosa mostrano che altrimenti non si vedrebbe?"},
      {a: {lez: "barocco", n: 46, j: 0}, b: {lez: "dopoguerra", n: 108, j: 0}, guida: "Un cielo dipinto e un sole artificiale: chi entra viene ingannato o partecipa a un gioco?"}
    ],
    laboratori: [{id: "ottocento-puntinismo"}, {id: "studio-quattrocento"}],
    spunti: [
      "Quale trucco usa ogni artista: prospettiva, luce, materiali, specchi, distanza?",
      "Un’illusione è una bugia?",
      "Anche uno schema o una fotografia possono far capire male le cose: come si controlla?",
      "Che cosa cambia quando si guarda da vicino, da lontano o da un altro punto?"
    ]
  },
  {
    id: "prezioso", domanda: "Che cosa rende prezioso un oggetto?", stato: "completo",
    soglia: "Un sasso, una pietra blu, una maschera d’oro, una ruota di bicicletta, una banana. Prova a metterli in ordine dal meno prezioso al più prezioso, poi leggi le loro storie.",
    tappe: [
      {lez: "preistoria", n: 72, j: 2, frase: "qualcuno lo ha portato da chilometri di distanza"},
      {lez: "sumeri", n: 51, frase: "Per questo è preziosissimo, come l’oro."},
      {lez: "egitto", n: 121, frase: "La maschera d’oro di Tutankhamon di lato."},
      {lez: "arte-paleocristiana", n: 117, j: 1, frase: "La copertina del Vangelo di Teodolinda, regina dei Longobardi, è d’oro con pietre e perle."},
      {lez: "gotico", n: 62, frase: "Luigi IX la fa costruire per custodire reliquie molto preziose", verifica: "Le reliquie sono preziose per i cristiani: presentarle come testimonianza di una cultura."},
      {lez: "quattrocento", n: 25, frase: "Ghiberti lavorò alle due porte per quasi cinquant’anni, aiutato da una grande bottega."},
      {lez: "barocco", n: 10, j: 2, frase: "Una delle stanze più famose è decorata con pannelli neri e oro in stile cinese"},
      {lez: "novecento", n: 141, frase: "Marcel Duchamp prende oggetti già fatti e li mette in un museo"},
      {lez: "dopoguerra", n: 39, frase: "Warhol ci fa pensare al valore delle cose"},
      {lez: "dopoguerra", n: 45, frase: "Il mucchio all'inizio pesa 79 kg, il peso del compagno dell'artista."},
      {lez: "dopoguerra", n: 93, frase: "Hirst copre un teschio di platino con 8.601 diamanti."},
      {lez: "dopoguerra", n: 105, frase: "L'opera è l'idea, non la banana."}
    ],
    confronti: [
      {a: {lez: "preistoria", n: 72, j: 2}, b: {lez: "novecento", n: 141, j: 0}, guida: "Un sasso raccolto e una ruota scelta: nessuno dei due è stato scolpito. Che cosa li rende speciali?"},
      {a: {lez: "egitto", n: 121, j: 0}, b: {lez: "dopoguerra", n: 93, j: 0}, guida: "Oro e diamanti intorno a un volto: a che cosa serve la materia preziosa?"},
      {a: {lez: "arte-paleocristiana", n: 117, j: 1}, b: {lez: "dopoguerra", n: 45, j: 0}, guida: "Una copertina d’oro e un mucchio di caramelle: quale valore si vede e quale va raccontato?"}
    ],
    laboratori: [{id: "prime-sasso"}, {id: "seconde-lattina", verifica: "Un oggetto di tutti i giorni al centro dell’attenzione: controllare che il collegamento sia adatto."}],
    spunti: [
      "Da che cosa dipende il valore: dal materiale, dalla distanza, dal tempo di lavoro, dalla rarità, dalla storia, dal prezzo?",
      "Lo stesso oggetto vale di più in una casa, in una tomba o in un museo?",
      "Chi può decidere che un oggetto comune diventa un’opera?",
      "Una cosa preziosa per una cultura lo è anche per le altre?"
    ]
  },
  {
    id: "mondi", domanda: "Perché inventiamo mondi?", stato: "completo",
    soglia: "Un uomo con la testa di leone, una città senza abitanti, orologi che si sciolgono. Nessuno ha mai visto queste cose, eppure le possiamo guardare.",
    tappe: [
      {lez: "preistoria", n: 83, frase: "con il corpo di un uomo e la testa di un leone delle caverne"},
      {lez: "sumeri", n: 33, frase: "Spesso uniscono parti di animali diversi e di esseri umani."},
      {lez: "etruschi", n: 39, frase: "ha il corpo di leone, una testa di capra sulla schiena e la coda a forma di serpente"},
      {lez: "gotico", n: 42, frase: "Draghi, demoni, animali strani e facce buffe: le cattedrali gotiche sono piene di doccioni."},
      {lez: "quattrocento", n: 1, frase: "Città ideale, pittore dell’Italia centrale, circa 1480-1490."},
      {lez: "cinquecento", n: 268, frase: "Giuseppe Arcimboldo compone ritratti con frutta, verdura, fiori, pesci."},
      {lez: "neoclassicismo", n: 43, frase: "Ingres dipinge una donna di un Oriente immaginario."},
      {lez: "novecento", n: 106, j: 1, frase: "Kandinskij ama le fiabe russe."},
      {lez: "postimpressionismo", n: 69, frase: "È un mito antico, ma Redon lo trasforma in un sogno"},
      {lez: "novecento", n: 143, frase: "Gli artisti dipingono i sogni e l'inconscio."},
      {lez: "novecento", n: 149, frase: "crea paesaggi fantastici con rocce che sembrano vive"},
      {lez: "dopoguerra", n: 102, frase: "Sembra allegro, ma alcuni personaggi hanno denti aguzzi"},
      {lez: "dopoguerra", n: 107, frase: "Il museo diventa paesaggio."}
    ],
    confronti: [
      {a: {lez: "preistoria", n: 83, j: 0}, b: {lez: "etruschi", n: 39, j: 0}, guida: "Due creature che non esistono: quali parti vengono da animali veri?"},
      {a: {lez: "quattrocento", n: 1, j: 0}, b: {lez: "novecento", n: 149, j: 0}, guida: "Una città perfetta e un paesaggio impossibile: in quale dei due c’è una regola?"},
      {a: {lez: "gotico", n: 42, j: 0}, b: {lez: "dopoguerra", n: 102, j: 0}, guida: "Mostri di pietra e personaggi colorati: fanno paura, fanno ridere, o tutte e due le cose?"}
    ],
    laboratori: [{id: "prime-creature"}, {id: "pinocchio-humument", verifica: "Da una pagina di libro nasce una storia nuova: spiegare il legame con i mondi inventati."}],
    spunti: [
      "Da dove prendono i pezzi gli artisti quando inventano qualcosa che non esiste?",
      "Un mondo inventato serve a spiegare, a divertire, a spaventare o a immaginare qualcosa di migliore?",
      "Ingres dipinge un Oriente che non è quello vero: che cosa succede quando si immaginano i paesi degli altri?",
      "Quali regole ha un mondo inventato?"
    ]
  },
  {
    id: "invisibile", domanda: "Come si rappresenta l'invisibile?", stato: "completo",
    soglia: "La preghiera, il sacro, la musica, la velocità, un’emozione: non hanno una forma. Gli artisti hanno dovuto trovarne una.",
    tappe: [
      {lez: "sumeri", n: 42, frase: "Le statue venivano messe nel tempio al posto della persona, per pregare il dio sempre, giorno e notte."},
      {lez: "egitto", n: 171, frase: "il cielo notturno, per gli Egizi, simboleggiava la morte e il sonno eterno"},
      {lez: "arte-paleocristiana", n: 35, frase: "Una figura in piedi con le braccia aperte e le mani alzate: è l’orante, cioè «chi prega»."},
      {lez: "arte-paleocristiana", n: 94, frase: "per i bizantini la luce era il segno della presenza di Dio"},
      {lez: "arte-paleocristiana", n: 145, frase: "un motivo che si ripete senza fine fa pensare all’infinito, cioè a Dio", verifica: "Significato per la cultura islamica: presentarlo come testimonianza, accanto a quelle cristiane."},
      {lez: "gotico", n: 65, frase: "Qui i muri quasi scompaiono: ci sono quindici vetrate alte circa quindici metri."},
      {lez: "barocco", n: 84, frase: "Bernini mette la scena in una cappella come su un palcoscenico, con raggi dorati e luce che scende da una finestra nascosta."},
      {lez: "postimpressionismo", n: 64, frase: "Il cielo e il fiordo si muovono in onde."},
      {lez: "novecento", n: 12, frase: "Uno suona il violino, un altro il flauto, gli altri cantano o ascoltano."},
      {lez: "novecento", n: 111, frase: "Non c'è niente da riconoscere: solo macchie e segni che danzano sul foglio."},
      {lez: "novecento", n: 93, frase: "Non è una persona ferma: è il movimento stesso."},
      {lez: "dopoguerra", n: 23, frase: "Vuole che chi guarda si avvicini e si senta avvolto dal colore, come in una preghiera."}
    ],
    confronti: [
      {a: {lez: "arte-paleocristiana", n: 94, j: 0}, b: {lez: "gotico", n: 65, j: 0}, guida: "Due edifici pieni di luce: da dove entra e che cosa fa allo spazio?"},
      {a: {lez: "arte-paleocristiana", n: 145, j: 0}, b: {lez: "barocco", n: 84, j: 0}, guida: "Geometrie senza figure e una scena di teatro: due culture, due modi di parlare del sacro. Che cosa si nota per primo?"},
      {a: {lez: "novecento", n: 12, j: 0}, b: {lez: "novecento", n: 111, j: 0}, guida: "In quale immagine si sente di più un ritmo: con le figure o senza?"}
    ],
    laboratori: [{id: "studio-novecento"}, {id: "prime-nefertari", verifica: "Si lavora sulle stelle del soffitto della tomba: ricordare il significato del cielo per gli Egizi."}],
    spunti: [
      "Quali mezzi ritornano: la luce, l’oro, i simboli, la geometria, il colore, il vuoto?",
      "Alcune culture usano figure, altre preferiscono scritture e geometrie: che cosa permette ciascuna scelta?",
      "Si può capire un simbolo senza conoscere la cultura che lo ha creato?",
      "Un quadro senza figure può comunicare un’emozione?"
    ]
  },
  {
    id: "resta", domanda: "Che cosa resta di noi?", stato: "completo",
    soglia: "Un palmo sporco di ocra, una tavoletta nella terra, una città sotto la cenere. Alcune tracce sono state lasciate apposta, altre sono rimaste per caso.",
    tappe: [
      {lez: "preistoria", n: 62, frase: "Sono stati fatti appoggiando sulla roccia il palmo della mano sporco di ocra: sono come impronte."},
      {lez: "preistoria", n: 87, frase: "ci sono oltre 140.000 figure incise su più di 2.000 rocce dall’antico popolo dei Camuni"},
      {lez: "sumeri", n: 5, j: 3, frase: "Tavolette nella terra"},
      {lez: "egitto", n: 164, frase: "la trovò completamente vuota: il corredo funerario era stato tutto saccheggiato"},
      {lez: "arte-greca", n: 120, frase: "all’inizio pensò di aver trovato un corpo umano"},
      {lez: "etruschi-e-romani", n: 103, frase: "morirono oltre duemila persone, ma la città si è conservata quasi intatta"},
      {lez: "quattrocento", n: 9, frase: "Nel 1506 a Roma, in una vigna, viene trovato un gruppo di statue antiche: il Laocoonte."},
      {lez: "neoclassicismo", n: 58, frase: "Una fila di monaci cammina tra le tombe verso una chiesa in rovina."},
      {lez: "novecento", n: 70, frase: "Le foto delle rovine fanno il giro del mondo."},
      {lez: "dopoguerra", n: 53, frase: "L'albero cresce, ma in quel punto resta segnato."},
      {lez: "dopoguerra", n: 65, frase: "Il corpo diventa parte del paesaggio."},
      {lez: "dopoguerra", n: 54, frase: "Ognuna conserva l'impronta delle mani che l'hanno modellata."}
    ],
    confronti: [
      {a: {lez: "preistoria", n: 62, j: 0}, b: {lez: "dopoguerra", n: 54, j: 0}, guida: "Impronte di mani lontane migliaia di anni: che cosa si capisce di chi le ha lasciate?"},
      {a: {lez: "etruschi-e-romani", n: 103, j: 0}, b: {lez: "novecento", n: 70, j: 0}, guida: "Una città coperta dalla cenere e una distrutta dalle bombe: che cosa è rimasto dell’una e dell’altra?"},
      {a: {lez: "arte-greca", n: 120, j: 0}, b: {lez: "quattrocento", n: 9, j: 0}, guida: "Statue ritrovate per caso, in mare e in una vigna: che cosa cambia quando tornano alla luce?"}
    ],
    laboratori: [{id: "studio-preistoria"}, {id: "studio-sumeri"}],
    spunti: [
      "Quali tracce sono state lasciate apposta e quali per caso?",
      "Perché alcuni materiali durano e altri scompaiono? Che cosa non possiamo sapere per questo?",
      "Chi troverà gli oggetti di oggi, che cosa potrebbe capire e che cosa potrebbe fraintendere?",
      "Conviene conservare tutto?"
    ]
  },
  {
    id: "volto", domanda: "Che cosa racconta un volto?", stato: "completo",
    soglia: "Un sasso che somiglia a una faccia, una lamina d’oro, un sorriso che sembra cambiare. Alcuni volti hanno un nome, altri no.",
    tappe: [
      {lez: "preistoria", n: 72, j: 2, frase: "Nessuno lo ha scolpito, eppure su un lato si vede un volto."},
      {lez: "egitto", n: 86, frase: "Una regina dal volto vivo e un re ragazzo coperto d’oro: due ritratti diversi, fatti a pochi anni di distanza."},
      {lez: "arte-greca", n: 12, frase: "battuta da dietro finché il volto sporge in avanti"},
      {lez: "etruschi-e-romani", n: 74, j: 3, frase: "se il volto cambia, cambiano anche le monete"},
      {lez: "etruschi-e-romani", n: 20, frase: "nei ritratti del Fayum ogni volto è diverso dagli altri"},
      {lez: "gotico", n: 111, frase: "Il Cristo di Giotto sembra un uomo vero"},
      {lez: "quattrocento", n: 121, j: 1, frase: "Antonello gira il volto di tre quarti, come i fiamminghi: così vediamo tutti e due gli occhi."},
      {lez: "cinquecento", n: 41, frase: "lo sfumato ammorbidisce gli angoli degli occhi e della bocca, e il sorriso sembra cambiare"},
      {lez: "barocco", n: 111, frase: "con tocchi leggeri rende la pelle, i pizzi e la cipria"},
      {lez: "neoclassicismo", n: 77, j: 1, frase: "Le guarda con attenzione e rispetto, senza giudicarle."},
      {lez: "postimpressionismo", n: 42, j: 3, frase: "Non poteva pagare i modelli, così dipingeva se stesso guardandosi allo specchio."},
      {lez: "novecento", n: 36, frase: "Nei suoi autoritratti è magro e contorto, anche se è giovane e sano."},
      {lez: "dopoguerra", n: 35, frase: "Forse Warhol vuole ricordarci che anche la fama svanisce."}
    ],
    confronti: [
      {a: {lez: "etruschi-e-romani", n: 20, j: 0}, b: {lez: "cinquecento", n: 41, j: 0}, guida: "Due donne ci guardano. Che cosa si capisce di loro dal viso, dai capelli, dai vestiti?"},
      {a: {lez: "quattrocento", n: 121, j: 1}, b: {lez: "novecento", n: 36, j: 0}, guida: "Una pelle liscia e una linea spezzata: come cambia l’impressione che dà il volto?"},
      {a: {lez: "etruschi-e-romani", n: 74, j: 3}, b: {lez: "dopoguerra", n: 35, j: 0}, guida: "Un volto su una moneta e un volto ripetuto cinquanta volte: che cosa succede a un viso che vedono tutti?"}
    ],
    laboratori: [],
    spunti: [
      "Quali volti sembrano di una persona precisa e quali di una persona qualunque? Da che cosa si capisce?",
      "Un ritratto deve somigliare per essere vero?",
      "Chi poteva farsi fare un ritratto, nelle diverse epoche? Chi restava senza?",
      "Che cosa cambia quando l’artista dipinge il proprio viso?"
    ]
  },
  {
    id: "guerra", domanda: "Come si racconta una guerra?", stato: "completo",
    soglia: "Una vittoria da festeggiare, una geometria di lance, un urlo in bianco e nero. La stessa parola, immagini lontanissime.",
    tappe: [
      {lez: "sumeri", n: 46, frase: "serviva a esaltare la potenza del re raccontandone le azioni memorabili"},
      {lez: "egitto", n: 156, frase: "Tutankhamon sul carro da guerra"},
      {lez: "etruschi", n: 47, frase: "I soldati sono in fila come un vero esercito e quasi tutti guardano verso est"},
      {lez: "arte-greca", n: 157, frase: "per ricordare una battaglia sul mare"},
      {lez: "etruschi-e-romani", n: 79, j: 2, frase: "mostrano battaglie ma anche la vita dei soldati"},
      {lez: "quattrocento", n: 75, frase: "Lance, cavalli e armature sono disposti come in una geometria."},
      {lez: "cinquecento", n: 99, frase: "Oggi le conosciamo solo grazie a delle copie."},
      {lez: "neoclassicismo", n: 46, frase: "Qui non ci sono eroi: c'è l'orrore della guerra."},
      {lez: "neoclassicismo", n: 47, frase: "Non mostra vittorie: mostra la sofferenza della gente comune."},
      {lez: "ottocento", n: 21, frase: "Non c'è una battaglia: aspettano sotto il sole."},
      {lez: "novecento", n: 3, j: 1, frase: "Soldati in trincea durante la Prima guerra mondiale"},
      {lez: "novecento", n: 75, frase: "Non mostra aerei né bombe, ma il dolore delle persone e degli animali."}
    ],
    confronti: [
      {a: {lez: "quattrocento", n: 75, j: 0}, b: {lez: "novecento", n: 75, j: 0}, guida: "Cavalli e uomini a terra in tutti e due i quadri: chi vince? Chi perde? Da che cosa si capisce?"},
      {a: {lez: "novecento", n: 70, j: 0}, b: {lez: "novecento", n: 75, j: 0}, guida: "Una fotografia della città distrutta e il quadro di Picasso: che cosa mostra l’una e che cosa mostra l’altro?"},
      {a: {lez: "sumeri", n: 46, j: 0}, b: {lez: "etruschi-e-romani", n: 79, j: 2}, guida: "Due racconti di guerra a strisce: chi è il protagonista? Come lo si riconosce?"}
    ],
    laboratori: [],
    spunti: [
      "Chi ha voluto queste immagini: chi ha vinto, chi ha perso, chi ha solo guardato?",
      "Quali immagini mostrano le persone comuni e quali soltanto i capi?",
      "Un’immagine di guerra può essere bella? Che cosa cambia se lo è?",
      "Che differenza c’è tra una fotografia di un giornale e un quadro come Guernica?"
    ]
  },
  {
    id: "natura", domanda: "Come guardiamo la natura?", stato: "completo",
    soglia: "Un bisonte, un polpo, un giardino senza finestre, una tempesta. La natura da vicino, la natura immaginata, la natura che diventa materia dell’opera.",
    tappe: [
      {lez: "preistoria", n: 25, frase: "Guarda come gli artisti hanno usato la roccia"},
      {lez: "arte-greca", n: 7, frase: "Le linee sono curve e libere: sembra che nuoti ancora."},
      {lez: "etruschi-e-romani", n: 96, frase: "una sala senza finestre sembrava un giardino"},
      {lez: "arte-paleocristiana", n: 29, frase: "È un mondo pieno di natura, simbolo del paradiso."},
      {lez: "quattrocento", n: 85, j: 1, frase: "Il paesaggio è luminoso e il fiume riflette il cielo."},
      {lez: "barocco", n: 62, frase: "la mela è bucata dai vermi e alcune foglie sono secche"},
      {lez: "neoclassicismo", n: 57, frase: "Quasi tutto il quadro è cielo."},
      {lez: "neoclassicismo", n: 66, frase: "Le onde riempiono tutto il quadro e le barche sembrano gusci."},
      {lez: "ottocento", n: 45, frase: "Non c'è più l'orizzonte: guardiamo solo l'acqua."},
      {lez: "postimpressionismo", n: 32, frase: "Hiroshige disegna i vortici del mare di Naruto, in Giappone."},
      {lez: "postimpressionismo", n: 21, frase: "Così il paesaggio sembra costruito."},
      {lez: "dopoguerra", n: 53, frase: "È un dialogo lento tra l'uomo e la natura."},
      {lez: "dopoguerra", n: 60, frase: "L'opera non rappresenta il paesaggio: è fatta con il paesaggio."}
    ],
    confronti: [
      {a: {lez: "etruschi-e-romani", n: 96, j: 0}, b: {lez: "ottocento", n: 45, j: 0}, guida: "Due pitture che ci mettono in un giardino: che cosa si vede vicino? Che cosa si vede lontano?"},
      {a: {lez: "neoclassicismo", n: 66, j: 0}, b: {lez: "postimpressionismo", n: 32, j: 0}, guida: "Il mare in Inghilterra e il mare in Giappone: come sono fatte le onde?"},
      {a: {lez: "neoclassicismo", n: 20, j: 0}, b: {lez: "neoclassicismo", n: 20, j: 1}, guida: "Due giardini veri: in quale si vede di più la mano di chi lo ha disegnato?"}
    ],
    laboratori: [],
    spunti: [
      "In quali opere la natura è uno sfondo e in quali è la protagonista?",
      "Quanto sono grandi le persone rispetto a quello che hanno intorno? Che effetto fa?",
      "Un giardino è natura o è opera di qualcuno?",
      "Se un’opera all’aperto si consuma con il vento e con l’acqua, è rovinata o è finita?"
    ]
  },
  {
    id: "copia", domanda: "Una copia vale quanto l’originale?", stato: "completo",
    soglia: "Grotte ricostruite, statue rifatte in marmo, stampe ridipinte a olio. Molte opere sono arrivate fino a noi grazie a chi le ha copiate.",
    tappe: [
      {lez: "arte-greca", n: 77, frase: "L’originale è perduto: lo conosciamo da copie romane in marmo."},
      {lez: "arte-greca", n: 138, j: 1, frase: "Quelle che vedi all’aperto sono copie: gli originali sono nei musei."},
      {lez: "etruschi-e-romani", n: 26, j: 2, frase: "I Romani ammirano quelle statue e le copiano, ma vogliono riconoscere le persone."},
      {lez: "gotico", n: 85, frase: "Quando si costruiscono grattacieli più alti, sulla loro cima si mette una sua copia", epoca: "novecento"},
      {lez: "quattrocento", n: 59, frase: "Per il Gattamelata Donatello si ispirò alla statua di Marco Aurelio a Roma."},
      {lez: "quattrocento", n: 136, j: 1, frase: "Quattrocento anni dopo Bouguereau la riprende, con corpi più tondi e realistici."},
      {lez: "ottocento", n: 66, frase: "Quella che vediamo è una copia in bronzo."},
      {lez: "postimpressionismo", n: 48, j: 2, frase: "Ne copia alcune a olio, con colori ancora più forti."},
      {lez: "novecento", n: 138, frase: "Ma è uno scherzo: una l'avevano fatta tre studenti con il trapano."},
      {lez: "dopoguerra", n: 49, frase: "Michelangelo Pistoletto mette una copia di una statua classica davanti a una montagna di vestiti usati."},
      {lez: "preistoria", n: 46, frase: "Per far vedere le pitture senza rovinarle, nel 1983 fu aperta Lascaux II", epoca: "novecento"},
      {lez: "etruschi-e-romani", n: 90, frase: "Finalmente possiamo capire quanto era grande!", epoca: "novecento"}
    ],
    confronti: [
      {a: {lez: "arte-greca", n: 138, j: 1}, b: {lez: "arte-greca", n: 138, j: 2}, guida: "Le copie all’aperto e l’originale al museo: che cosa guadagna e che cosa perde ciascuna?"},
      {a: {lez: "postimpressionismo", n: 48, j: 1}, b: {lez: "postimpressionismo", n: 48, j: 2}, guida: "La stampa giapponese e il quadro di Van Gogh: che cosa è rimasto uguale? Che cosa è cambiato?"},
      {a: {lez: "quattrocento", n: 59, j: 1}, b: {lez: "quattrocento", n: 59, j: 2}, guida: "Due uomini a cavallo a più di mille anni di distanza: è una copia o un’opera nuova?"}
    ],
    laboratori: [],
    spunti: [
      "Copiare un’opera è un modo per rubarla, per studiarla o per salvarla?",
      "Chi visita una grotta ricostruita vede davvero le pitture preistoriche?",
      "Quando una copia cambia i colori o il materiale, diventa un’altra opera?",
      "Quale delle opere del percorso sarebbe perduta, se nessuno l’avesse copiata?"
    ]
  },
  {
    id: "animali", domanda: "Perché rappresentiamo gli animali?", stato: "completo",
    soglia: "Bisonti sulla roccia, leoni con la testa umana, un polpo che abbraccia un vaso. Gli animali entrano nelle opere molto prima dei ritratti.",
    tappe: [
      {lez: "preistoria", n: 25, frase: "dove c’era una sporgenza, hanno dipinto la pancia o la schiena di un bisonte"},
      {lez: "egitto", n: 20, j: 1, frase: "un essere mostruoso con la testa umana e il corpo di leone"},
      {lez: "arte-greca", n: 7, frase: "Su questo vaso un polpo allunga i tentacoli e abbraccia tutta la superficie"},
      {lez: "sumeri", n: 73, j: 2, frase: "Questi animali fantastici, considerati i guardiani del palazzo, hanno il compito di allontanare gli spiriti maligni."},
      {lez: "etruschi", n: 39, frase: "ha il corpo di leone, una testa di capra sulla schiena e la coda a forma di serpente"},
      {lez: "arte-paleocristiana", n: 47, frase: "L’agnello, animale mite usato nei sacrifici, diventa il simbolo di Cristo", verifica: "Simbolo della tradizione cristiana: presentarlo come significato per i cristiani."},
      {lez: "gotico", n: 42, frase: "Forse dovevano tenere lontano il male; di certo divertivano e spaventavano chi li guardava."},
      {lez: "quattrocento", n: 116, j: 1, frase: "Intorno ci sono animali veri, come l’elefante e la giraffa, e animali inventati, come l’unicorno."},
      {lez: "neoclassicismo", n: 77, frase: "Théodore Géricault ama i cavalli: ne studia i muscoli, la forza e l'eleganza."},
      {lez: "neoclassicismo", n: 48, frase: "Nelle incisioni di Goya gli animali parlano spesso dei difetti degli uomini."},
      {lez: "novecento", n: 96, frase: "Giacomo Balla dipinge un cagnolino che trotterella accanto alla padrona."},
      {lez: "novecento", n: 87, j: 1, frase: "L'uccello perde ali e zampe: resta soltanto lo slancio del volo."}
    ],
    confronti: [
      {a: {lez: "sumeri", n: 73, j: 2}, b: {lez: "etruschi", n: 39, j: 0}, guida: "Due animali che non esistono: quali pezzi di animali veri si riconoscono?"},
      {a: {lez: "preistoria", n: 25, j: 0}, b: {lez: "neoclassicismo", n: 77, j: 0}, guida: "Un bisonte sulla roccia e un cavallo su tela: che cosa hanno osservato i due artisti?"},
      {a: {lez: "neoclassicismo", n: 77, j: 0}, b: {lez: "novecento", n: 87, j: 1}, guida: "Uno mostra ogni muscolo, l’altro quasi nulla: da che cosa si riconosce l’animale?"}
    ],
    laboratori: [{id: "prime-creature"}],
    spunti: [
      "In quali opere l’animale è solo un animale e in quali sta al posto di qualcos’altro?",
      "Perché proprio il leone torna in tanti luoghi e tempi diversi?",
      "A che cosa serve inventare un animale che non esiste?",
      "Quanti particolari si possono togliere prima che l’animale sparisca?"
    ]
  },
  {
    id: "lavoro", domanda: "Come si rappresenta il lavoro?", stato: "completo",
    soglia: "Chi ara, chi costruisce, chi raccoglie le spighe rimaste a terra. Per molto tempo chi lavorava restava ai margini delle opere; poi è arrivato al centro.",
    tappe: [
      {lez: "egitto", n: 3, frase: "In questa pittura Sennedjem lavora nei campi dell’aldilà"},
      {lez: "etruschi-e-romani", n: 80, j: 2, frase: "I soldati costruiscono, Colonna Traiana"},
      {lez: "barocco", n: 72, frase: "Qui mostra se stessa al lavoro, come se fosse la Pittura in persona."},
      {lez: "neoclassicismo", n: 8, frase: "Guarda gli operai che scavano."},
      {lez: "ottocento", n: 16, frase: "Courbet mostra un lavoro faticoso e povero, senza abbellirlo."},
      {lez: "ottocento", n: 14, frase: "Dopo il raccolto tre donne cercano le poche spighe rimaste a terra."},
      {lez: "postimpressionismo", n: 38, frase: "I volti e le mani sono segnati dal lavoro."},
      {lez: "postimpressionismo", n: 17, frase: "«Quarto Stato» vuol dire la classe dei lavoratori."},
      {lez: "novecento", n: 92, frase: "È la fatica e l'energia di una città moderna in costruzione."},
      {lez: "dopoguerra", n: 18, j: 1, frase: "cammina intorno alla tela, si china, lancia il colore"},
      {lez: "gotico", n: 86, frase: "per spostarle servono molti operai", epoca: "novecento"}
    ],
    confronti: [
      {a: {lez: "egitto", n: 3, j: 0}, b: {lez: "ottocento", n: 14, j: 0}, guida: "Due scene nei campi: dove si vede la fatica e dove no?"},
      {a: {lez: "ottocento", n: 16, j: 0}, b: {lez: "postimpressionismo", n: 17, j: 0}, guida: "Gli uni hanno il volto nascosto, gli altri vengono verso chi guarda: che cosa cambia?"},
      {a: {lez: "barocco", n: 72, j: 0}, b: {lez: "dopoguerra", n: 18, j: 1}, guida: "Una pittrice e un pittore al lavoro: come si muovono i loro corpi?"}
    ],
    laboratori: [],
    spunti: [
      "Da che cosa si capisce che un lavoro è faticoso: dalla schiena, dalle mani, dai colori?",
      "Chi lavora ha un nome in queste opere, oppure no?",
      "Dipingere persone povere in un quadro grande era una scelta: che cosa poteva significare per chi lo guardava?",
      "Quali lavori di oggi sono difficili da rappresentare? Perché?"
    ]
  },
  {
    id: "donne", domanda: "Chi sono le donne nelle opere?", stato: "completo",
    soglia: "Regine, spose, dee, lavoratrici, pittrici. A volte hanno un nome, a volte un ruolo, a volte rappresentano un’idea.",
    tappe: [
      {lez: "preistoria", n: 77, j: 2, frase: "è una minuscola testa d’avorio: uno dei primi volti umani della storia"},
      {lez: "egitto", n: 82, frase: "La regina lo abbraccia e fa un passo più piccolo."},
      {lez: "etruschi", n: 29, frase: "nella società etrusca le donne hanno molta libertà"},
      {lez: "arte-greca", n: 138, j: 1, frase: "al posto delle colonne ci sono sei ragazze di marmo, le Cariatidi"},
      {lez: "arte-paleocristiana", n: 86, frase: "L’imperatrice, coperta di gioielli, porta un calice."},
      {lez: "quattrocento", n: 99, frase: "Qui è ritratto con la moglie nella sua casa."},
      {lez: "cinquecento", n: 41, frase: "La donna è quasi certamente Lisa Gherardini, moglie del mercante Francesco del Giocondo."},
      {lez: "barocco", n: 72, frase: "A Firenze è la prima donna accolta nell'Accademia del Disegno."},
      {lez: "neoclassicismo", n: 74, frase: "Eugène Delacroix dipinge la Libertà come una donna con la bandiera francese."},
      {lez: "ottocento", n: 54, frase: "è Edma, la sorella della pittrice"},
      {lez: "novecento", n: 15, frase: "Confrontiamo due donne con il cappello."},
      {lez: "dopoguerra", n: 30, j: 1, frase: "Warhol prende una sua foto. La ristampa con colori accesi e innaturali."}
    ],
    confronti: [
      {a: {lez: "egitto", n: 82, j: 0}, b: {lez: "etruschi", n: 29, j: 0}, guida: "Due coppie: chi sta davanti, chi abbraccia, chi è più grande?"},
      {a: {lez: "cinquecento", n: 41, j: 0}, b: {lez: "barocco", n: 72, j: 0}, guida: "Una donna ritratta da un pittore e una pittrice che ritrae se stessa: che cosa fanno le loro mani?"},
      {a: {lez: "novecento", n: 15, j: 0}, b: {lez: "novecento", n: 15, j: 1}, guida: "Due donne con il cappello: che cosa raccontano i colori?"}
    ],
    laboratori: [],
    spunti: [
      "Di quali donne conosciamo il nome? Di quali sappiamo solo di chi erano mogli?",
      "Quali figure sono persone e quali rappresentano un’idea?",
      "Cambia qualcosa quando a dipingere una donna è un’altra donna?",
      "Per secoli poche donne hanno potuto studiare arte: quali opere potrebbero mancare nei musei?"
    ]
  },
  {
    id: "artista", domanda: "Chi è l’artista?", stato: "completo",
    soglia: "Nessuno conosce il nome di chi ha dipinto le grotte. Poi compaiono una firma, un volto tra gli altri, un autoritratto. E oggi c’è chi sceglie di nascondersi di nuovo.",
    tappe: [
      {lez: "preistoria", n: 24, frase: "per dipingerlo, gli artisti lavoravano quasi sdraiati, alla luce delle lampade"},
      {lez: "arte-paleocristiana", n: 120, j: 2, frase: "Sul retro l’artista ha raffigurato anche sé stesso, con il suo nome: una cosa rara nel Medioevo."},
      {lez: "quattrocento", n: 100, j: 1, frase: "cioè “Jan van Eyck è stato qui, 1434”"},
      {lez: "cinquecento", n: 68, frase: "È l'unica opera che abbia firmato"},
      {lez: "cinquecento", n: 170, frase: "Raffaello si ritrae sul lato destro"},
      {lez: "barocco", n: 111, frase: "è una delle ritrattiste più richieste d'Europa"},
      {lez: "ottocento", n: 15, frase: "Voleva dipingere solo quello che si può vedere."},
      {lez: "postimpressionismo", n: 42, j: 1, frase: "Non poteva pagare i modelli, così dipingeva se stesso guardandosi allo specchio."},
      {lez: "novecento", n: 138, frase: "una l'avevano fatta tre studenti con il trapano"},
      {lez: "dopoguerra", n: 18, frase: "Conta il gesto, non solo il risultato."},
      {lez: "dopoguerra", n: 77, j: 2, frase: "Nessuno sa con certezza chi sia Banksy, inglese di Bristol."}
    ],
    confronti: [
      {a: {lez: "quattrocento", n: 100, j: 1}, b: {lez: "cinquecento", n: 68, j: 0}, guida: "Due firme dentro l’opera: dove sono? Si notano subito?"},
      {a: {lez: "barocco", n: 111, j: 0}, b: {lez: "ottocento", n: 15, j: 0}, guida: "Due artisti si ritraggono: come hanno scelto di mostrarsi?"},
      {a: {lez: "preistoria", n: 24, j: 0}, b: {lez: "dopoguerra", n: 77, j: 2}, guida: "Due pitture su parete, due autori senza volto: il motivo è lo stesso?"}
    ],
    laboratori: [{id: "prime-nome"}],
    spunti: [
      "Un’opera senza firma vale meno di un’opera firmata?",
      "Perché per molti secoli quasi nessuno ha firmato?",
      "Se un’opera è fatta da molte persone insieme, chi è l’autore?",
      "Che cosa serve per essere un artista: la mano, l’idea, qualcuno che guarda?"
    ]
  },
  {
    id: "incontri", domanda: "Che cosa nasce quando le culture si incontrano?", stato: "completo",
    soglia: "Una pietra blu che attraversa le montagne, un arco che arriva da lontano, una stampa giapponese a Parigi. Le opere viaggiano, e viaggiando cambiano.",
    tappe: [
      {lez: "sumeri", n: 51, frase: "arriva dalle montagne dell’Afghanistan, a più di 2000 chilometri da Ur, lungo le vie del commercio"},
      {lez: "egitto", n: 153, frase: "Pittura con popoli stranieri che portano doni al faraone."},
      {lez: "arte-greca", n: 156, frase: "Con Alessandro Magno la cultura greca arriva fino all’India."},
      {lez: "etruschi-e-romani", n: 15, j: 2, frase: "Nelle sue case e nelle sue tombe si mescolano arte egizia, greca e romana."},
      {lez: "arte-paleocristiana", n: 100, frase: "arte cristiana e arte islamica convivono", verifica: "I medaglioni sono dell’Ottocento, il mosaico è molto più antico: dirlo alla classe."},
      {lez: "gotico", n: 90, frase: "Si usava già secoli prima nell'architettura islamica"},
      {lez: "gotico", n: 79, frase: "In basso il palazzo ha portici e logge con archi acuti, leggeri come un ricamo.", verifica: "L’incontro con l’arte dell’Oriente è spiegato nella slide «Venezia», non in questa."},
      {lez: "barocco", n: 10, j: 2, frase: "è decorata con pannelli neri e oro in stile cinese, molto di moda nel Settecento"},
      {lez: "ottocento", n: 41, j: 1, frase: "Dipinge anche sua moglie Camille vestita con un kimono rosso, tra tanti ventagli."},
      {lez: "postimpressionismo", n: 36, frase: "Gauguin dipinge la Madonna con Gesù come una donna e un bambino di Tahiti."},
      {lez: "novecento", n: 60, frase: "Guarda quanto si somigliano il volto dipinto e la maschera.", verifica: "La provenienza della maschera è da verificare, come scritto nella didascalia della slide."},
      {lez: "dopoguerra", n: 100, frase: "mescola l'arte tradizionale giapponese con i manga e gli anime"}
    ],
    confronti: [
      {a: {lez: "gotico", n: 90, j: 0}, b: {lez: "gotico", n: 79, j: 0}, guida: "Una moschea al Cairo e un palazzo a Venezia: dove si trovano gli archi a punta?"},
      {a: {lez: "ottocento", n: 41, j: 0}, b: {lez: "ottocento", n: 41, j: 1}, guida: "Una stampa giapponese e un quadro francese: che cosa è passato dall’una all’altro?"}
    ],
    laboratori: [],
    spunti: [
      "Come viaggiavano le idee prima dei telefoni e degli aerei?",
      "Quando un artista prende una forma da un’altra cultura, che cosa capisce e che cosa rischia di non capire?",
      "Tutti gli incontri sono alla pari, oppure a volte qualcuno prende e qualcuno perde?",
      "Esiste un’opera che viene da una sola cultura?"
    ]
  },
  {
    id: "movimento", domanda: "Come si fa muovere un’immagine ferma?", stato: "completo",
    soglia: "Una pittura, una statua, un palazzo non si muovono. Eppure c’è chi li ha fatti correre, galoppare, ballare.",
    tappe: [
      {lez: "preistoria", n: 60, j: 1, frase: "Alla luce tremolante delle torce, sembra che gli animali si muovano."},
      {lez: "sumeri", n: 49, frase: "Il movimento è raffigurato come nei fumetti"},
      {lez: "arte-greca", n: 6, frase: "sono tre momenti diversi oppure uno solo?"},
      {lez: "arte-greca", n: 77, frase: "un atleta che lancia il disco"},
      {lez: "arte-greca", n: 99, frase: "un ragazzo su un cavallo lanciato al galoppo, pieno di movimento"},
      {lez: "quattrocento", n: 88, frase: "Nelle battaglie i cavalli e i soldati sembrano fermi, come in un fotogramma."},
      {lez: "cinquecento", n: 54, frase: "ci sono già la forza e il movimento che lo renderanno famoso"},
      {lez: "barocco", n: 59, frase: "il muro va avanti e indietro, come una tenda mossa dal vento"},
      {lez: "neoclassicismo", n: 64, frase: "Turner dipinge l'aria, l'acqua e la velocità."},
      {lez: "novecento", n: 96, frase: "come in una foto mossa, vediamo il movimento"},
      {lez: "novecento", n: 93, frase: "Non è una persona ferma: è il movimento stesso."},
      {lez: "dopoguerra", n: 17, frase: "Il quadro è la traccia della sua danza."},
      {lez: "dopoguerra", n: 115, frase: "A Praga due torri sembrano una coppia di ballerini"}
    ],
    confronti: [
      {a: {lez: "arte-greca", n: 99, j: 0}, b: {lez: "novecento", n: 93, j: 0}, guida: "Due bronzi in corsa: in quale si vede il corpo e in quale la velocità?"},
      {a: {lez: "sumeri", n: 49, j: 0}, b: {lez: "novecento", n: 96, j: 0}, guida: "Carri in fila e zampe ripetute: come si racconta un prima e un dopo?"},
      {a: {lez: "barocco", n: 59, j: 0}, b: {lez: "dopoguerra", n: 115, j: 0}, guida: "Due edifici che sembrano muoversi: quali linee danno questo effetto?"}
    ],
    laboratori: [
      {id: "studio-arte-greca"},
      {id: "prime-kb-animazione", verifica: "L’attività trasforma una forma in dieci passi: è vicina all’idea di sequenza, non a un’opera precisa."}
    ],
    spunti: [
      "Quale momento conviene scegliere: l’inizio, il culmine o la fine del gesto?",
      "Una battaglia in cui tutti sembrano immobili è meno efficace di una scena piena di movimento?",
      "Quali trucchi tornano in epoche diverse: la ripetizione, la linea obliqua, il contorno sfocato?",
      "Oggi che esistono i video, a che cosa serve un’immagine ferma?"
    ]
  },
  {
    id: "luce", domanda: "Che cosa può fare la luce?", stato: "completo",
    soglia: "Una lampada di pietra in una grotta, un foro in una cupola, un vetro colorato, un tubo al neon. La luce mostra le opere e, a volte, è l’opera.",
    tappe: [
      {lez: "preistoria", n: 36, j: 1, frase: "gli artisti usavano lampade di pietra con grasso animale"},
      {lez: "etruschi-e-romani", n: 66, j: 1, frase: "In cima si apre l’oculo, largo 9 metri, da cui entra un fascio di luce."},
      {lez: "arte-paleocristiana", n: 58, frase: "Nella penombra i mosaici blu e oro brillano."},
      {lez: "gotico", n: 30, frase: "la luce colorata si posa sulle statue di marmo bianco e le dipinge"},
      {lez: "barocco", n: 65, frase: "Un fascio di luce entra con loro e attraversa la stanza buia."},
      {lez: "neoclassicismo", n: 68, frase: "Le forme quasi spariscono in un vortice di luce, fumo e acqua."},
      {lez: "ottocento", n: 35, frase: "il sole arancione si riflette sul mare"},
      {lez: "postimpressionismo", n: 38, frase: "alla luce di una lampada a olio"},
      {lez: "novecento", n: 97, frase: "la luce elettrica esplode in tanti piccoli triangoli colorati e batte perfino la luna"},
      {lez: "dopoguerra", n: 59, j: 1, frase: "L'opera è il tubo o la luce che riempie la stanza?"},
      {lez: "dopoguerra", n: 108, frase: "Eliasson crea un enorme sole artificiale con luci e nebbia"}
    ],
    confronti: [
      {a: {lez: "gotico", n: 30, j: 0}, b: {lez: "dopoguerra", n: 59, j: 1}, guida: "Due chiese colorate dalla luce: da dove arriva il colore?"},
      {a: {lez: "barocco", n: 65, j: 0}, b: {lez: "postimpressionismo", n: 38, j: 0}, guida: "Due stanze buie: che cosa decide di mostrare la luce?"},
      {a: {lez: "ottocento", n: 35, j: 0}, b: {lez: "dopoguerra", n: 108, j: 0}, guida: "Un sole dipinto e un sole artificiale: che cosa fa chi guarda?"}
    ],
    laboratori: [],
    spunti: [
      "In quali opere la luce arriva da fuori e in quali è dipinta?",
      "Il buio è una mancanza o serve a qualcosa?",
      "Se si spegne la luce, quali opere restano e quali spariscono?",
      "In molte culture la luce ha un significato religioso: da quali opere si capisce?"
    ]
  },
  {
    id: "casa", domanda: "Che cosa racconta una casa?", stato: "completo",
    soglia: "Una capanna da smontare, una tomba che imita una casa, una reggia piena di specchi, una camera con due sedie. Le stanze parlano di chi le abita.",
    tappe: [
      {lez: "preistoria", n: 106, j: 3, frase: "per loro era la casa, leggera da montare e smontare per seguire gli animali"},
      {lez: "etruschi", n: 17, j: 1, frase: "le stanze sono scavate nel tufo, una pietra tenera, e imitano le case dei vivi"},
      {lez: "etruschi-e-romani", n: 53, frase: "Verso la strada aveva pochissime finestre: la vita si svolgeva intorno all’atrio e al giardino."},
      {lez: "etruschi-e-romani", n: 96, j: 1, frase: "una sala senza finestre sembrava un giardino"},
      {lez: "quattrocento", n: 99, frase: "Ogni oggetto è dipinto con cura, come se fosse vero."},
      {lez: "barocco", n: 9, j: 2, frase: "Le sale dovevano stupire gli ospiti del re."},
      {lez: "ottocento", n: 40, frase: "La casa ha le finestre verdi e un grande giardino pieno di fiori."},
      {lez: "postimpressionismo", n: 39, frase: "Lui voleva comunicare riposo e tranquillità."},
      {lez: "postimpressionismo", n: 56, frase: "La facciata si muove come le onde del mare."},
      {lez: "novecento", n: 160, frase: "Dove finisce la roccia e dove comincia la casa?"}
    ],
    confronti: [
      {a: {lez: "barocco", n: 9, j: 2}, b: {lez: "postimpressionismo", n: 39, j: 0}, guida: "La sala di un re e la camera di un pittore: che cosa c’è e che cosa manca?"},
      {a: {lez: "etruschi-e-romani", n: 96, j: 1}, b: {lez: "novecento", n: 160, j: 0}, guida: "Un giardino dipinto dentro una stanza e una casa dentro un bosco: come entra la natura?"},
      {a: {lez: "preistoria", n: 106, j: 3}, b: {lez: "postimpressionismo", n: 56, j: 0}, guida: "Una capanna per un gruppo in viaggio e un palazzo di città: quali bisogni sono gli stessi?"}
    ],
    laboratori: [],
    spunti: [
      "Quali oggetti di queste stanze servono e quali vogliono farsi guardare?",
      "Da che cosa si capisce se una casa è fatta per chi ci abita o per gli ospiti?",
      "Perché gli Etruschi hanno costruito tombe che somigliano a case?",
      "Una casa che si smonta è meno casa di una che resta ferma?"
    ]
  }
];
