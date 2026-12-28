/* Le grandi domande (/domande/): attraversare epoche e culture partendo da interrogativi umani.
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
      {lez: "egitto", n: 156, j: 2, frase: "Le piramidi di Meroe, in Sudan."},
      {lez: "etruschi-e-romani", n: 39, frase: "Rimase la più grande del mondo per 1300 anni, finché Brunelleschi non costruì quella del Duomo di Firenze."},
      {lez: "arte-paleocristiana", n: 85, frase: "Otto enormi medaglioni portano i nomi di Allah, del profeta Maometto, dei primi quattro califfi e dei nipoti del profeta."},
      {lez: "gotico", n: 8, frase: "Nel Gotico le chiese diventano altissime: torri, guglie e pinnacoli puntano verso il cielo."},
      {lez: "quattrocento", n: 24, frase: "È ancora oggi la più grande cupola in muratura del mondo."},
      {lez: "barocco", n: 19, frase: "Dopo la conquista cristiana, dentro la moschea fu costruita una cattedrale."},
      {lez: "preistoria", n: 97, frase: "sette torri di massi enormi, impilati uno sull’altro e dipinti con colori fluorescenti", epoca: "novecento"}
    ],
    confronti: [
      {a: {lez: "preistoria", n: 99, j: 2}, b: {lez: "preistoria", n: 97, j: 0}, guida: "Undicimila anni separano queste pietre. Che cosa hanno in comune? Che cosa no?"},
      {a: {lez: "egitto", n: 14, j: 0}, b: {lez: "egitto", n: 156, j: 2}, guida: "Due paesi lungo lo stesso fiume, due modi di costruire piramidi: che cosa cambia?"},
      {a: {lez: "etruschi-e-romani", n: 39, j: 0}, b: {lez: "quattrocento", n: 24, j: 1}, guida: "Due cupole viste da sotto: dove porta lo sguardo?"}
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
      {lez: "egitto", n: 54, frase: "La facciata del grande tempio con i quattro colossi di Ramses II."},
      {lez: "etruschi-e-romani", n: 70, frase: "con le braccia incrociate tiene lo scettro e il flagello ed è raffigurato come il dio Osiride"},
      {lez: "etruschi-e-romani", n: 48, frase: "E due statue celebri mostrano come gli imperatori volevano essere visti"},
      {lez: "etruschi-e-romani", n: 12, frase: "l’arco di trionfo, che celebrava le vittorie di generali e imperatori"},
      {lez: "etruschi-e-romani", n: 75, frase: "Costantino si fece ritrarre come Giove, il re degli dèi, seduto su un trono."},
      {lez: "etruschi-e-romani", n: 77, frase: "Augusto è giovane e ideale; Caracalla aggressivo e realistico; Costantino ha occhi enormi e lineamenti geometrici, quasi astratti."},
      {lez: "arte-paleocristiana", n: 71, frase: "un mosaico lo mostra con la corona di perle e l’aureola"},
      {lez: "barocco", n: 8, frase: "Fuori è sobrio e ordinato; dentro è pieno di ori, specchi e lampadari."},
      {lez: "dopoguerra", n: 18, frase: "Il denaro diventa un'icona, un oggetto da guardare."},
      {lez: "dopoguerra", n: 24, frase: "per dire che gli artisti neri meritano di essere re, come i grandi eroi della storia e dello sport"}
    ],
    confronti: [
      {a: {lez: "sumeri", n: 46, j: 0}, b: {lez: "etruschi-e-romani", n: 75, j: 0}, guida: "In tutte e due le immagini il capo è più grande degli altri. Perché proprio la grandezza?"},
      {a: {lez: "etruschi-e-romani", n: 77, j: 0}, b: {lez: "etruschi-e-romani", n: 77, j: 2}, guida: "Augusto e Costantino: quale volto sembra una persona, quale un simbolo?"},
      {a: {lez: "arte-paleocristiana", n: 71, j: 0}, b: {lez: "dopoguerra", n: 24, j: 0}, guida: "Una corona di perle e una corona disegnata: che cosa dice ciascuna?"}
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
      {lez: "egitto", n: 161, j: 1, frase: "La maschera d’oro di Tutankhamon."},
      {lez: "arte-greca", n: 46, frase: "Erano monumenti funebri che ricordavano giovani morti."},
      {lez: "etruschi", n: 25, frase: "Così il vaso diventa un ritratto del morto."},
      {lez: "etruschi", n: 26, frase: "Un uomo e una donna sono sdraiati insieme su un letto da banchetto."},
      {lez: "etruschi-e-romani", n: 44, frase: "le famiglie nobili facevano fare maschere di cera sul volto dei morti, per conservarne il ricordo"},
      {lez: "etruschi-e-romani", n: 69, frase: "sulle mummie si metteva un ritratto dipinto su una tavoletta di legno: il volto del defunto, che ci guarda con grandi occhi"},
      {lez: "arte-paleocristiana", n: 21, frase: "rappresenta anche l’anima del defunto", verifica: "Simbolo della tradizione cristiana: presentarlo come significato per i primi cristiani, non come verità."},
      {lez: "quattrocento", n: 59, j: 2, frase: "Lo scheletro sul sarcofago, particolare."},
      {lez: "ottocento", n: 15, frase: "Courbet dipinge il funerale di una persona del suo paese, Ornans."},
      {lez: "novecento", n: 75, frase: "Picasso ritrae ancora l'amico morto, con colori più freddi."},
      {lez: "dopoguerra", n: 38, frase: "Col tempo uno dei due rimarrà indietro."}
    ],
    confronti: [
      {a: {lez: "egitto", n: 161, j: 1}, b: {lez: "etruschi-e-romani", n: 69, j: 0}, guida: "Una maschera d’oro e un volto dipinto, lontani più di mille anni: quale sembra più vicino a una persona vera?"},
      {a: {lez: "etruschi", n: 25, j: 0}, b: {lez: "etruschi-e-romani", n: 44, j: 0}, guida: "Un volto semplificato e un volto pieno di rughe: che cosa vuole conservare ciascuno?"},
      {a: {lez: "ottocento", n: 15, j: 0}, b: {lez: "dopoguerra", n: 38, j: 0}, guida: "Una folla dipinta e due orologi: in quale opera si vede la persona che manca?"}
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
  {id: "ricordati", domanda: "Perché vogliamo essere ricordati?", stato: "in-preparazione", tappe: [], confronti: [], laboratori: [], spunti: [], lezioni: ["preistoria", "egitto", "quattrocento", "cinquecento"]},
  {id: "bello", domanda: "Chi decide che cosa è bello?", stato: "in-preparazione", tappe: [], confronti: [], laboratori: [], spunti: [], lezioni: ["preistoria", "arte-greca", "quattrocento", "barocco", "neoclassicismo", "ottocento", "postimpressionismo", "novecento", "dopoguerra"]},
  {id: "paura", domanda: "Perché abbiamo paura della morte?", stato: "in-preparazione", tappe: [], confronti: [], laboratori: [], spunti: [], lezioni: ["egitto", "etruschi", "gotico", "quattrocento"]},
  {id: "distruggere", domanda: "Perché distruggiamo le immagini?", stato: "in-preparazione", tappe: [], confronti: [], laboratori: [], spunti: [], lezioni: ["cinquecento", "barocco", "novecento", "dopoguerra"]},
  {id: "vedere", domanda: "Possiamo fidarci di ciò che vediamo?", stato: "in-preparazione", tappe: [], confronti: [], laboratori: [], spunti: [], lezioni: ["quattrocento", "cinquecento", "barocco", "neoclassicismo", "ottocento", "postimpressionismo"]},
  {id: "prezioso", domanda: "Che cosa rende prezioso un oggetto?", stato: "in-preparazione", tappe: [], confronti: [], laboratori: [], spunti: [], lezioni: ["preistoria", "egitto", "gotico", "novecento", "dopoguerra"]},
  {id: "mondi", domanda: "Perché inventiamo mondi?", stato: "in-preparazione", tappe: [], confronti: [], laboratori: [], spunti: [], lezioni: ["sumeri", "cinquecento", "novecento", "dopoguerra"]},
  {id: "invisibile", domanda: "Come si rappresenta l'invisibile?", stato: "in-preparazione", tappe: [], confronti: [], laboratori: [], spunti: [], lezioni: ["arte-paleocristiana", "gotico", "barocco", "novecento", "dopoguerra"]},
  {id: "resta", domanda: "Che cosa resta di noi?", stato: "in-preparazione", tappe: [], confronti: [], laboratori: [], spunti: [], lezioni: ["preistoria", "sumeri", "etruschi-e-romani", "novecento", "dopoguerra"]}
];
