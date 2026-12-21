/*
  CLASSI E LEZIONI · unica configurazione per home, classi, Studio, Atlante e Approfondimenti
  ----------------
  Classi
  "periodo": arco cronologico mostrato in home e nella pagina della classe.
  "sitoLab": sito dei laboratori della classe, mostrato in una finestra senza bordi nella pagina della classe.
     "sitoLabFinestra": lo stesso sito passato attraverso questo sito (vedi _redirects), così la finestra
     si allunga fino a mostrare tutte le app. "sitoLabAltezza": "tutto" (tutte le app) o "schermo" (alta come lo schermo).

  Lezioni
  "classe": classe principale, quella del periodo storico della lezione. Deve corrispondere alla tappa di "linea".
  "anche": altre classi in cui la lezione compare, con il ruolo: { seconda: "ripasso" } oppure "approfondimento".
     Esempio: quest'anno le seconde studiano i Romani e le terze il Cinquecento: la lezione resta
     nella classe principale e compare anche lì, segnata come ripasso.
  "linea": posto del puntino sulla linea del tempo della home: [tappa, punto]
     tappa 0 = Prima (Preistoria → Arte paleocristiana), 1 = Seconda (Medioevo → Cinquecento), 2 = Terza (Barocco → oggi)
     punto da 0 (inizio della tappa) a 1 (fine).
  "id" e "cartella" formano gli indirizzi: non cambiarli, altrimenti si rompono segnalibri e collegamenti.
     Il titolo invece si può cambiare liberamente (es. "Sumeri" → "Mesopotamia").
  "indirizzo": "#" per le tre presentazioni che usano #12 invece di #slide-12.
  "info": il primo elemento "N slide" si aggiorna da solo con  node verifiche/lezioni.mjs --aggiorna
  Il tasto "← Classe" della lezione riporta alla classe da cui la si è aperta (lezioni/comune/ripresa.js).
*/
window.CLASSI = [
  { id: "prima", copertina: "img/home/riace.webp",   n: "1ª", nome: "Prima",   periodo: "Dalla Preistoria all’arte paleocristiana",
    sitoLab: "https://prime111.netlify.app/", sitoLabFinestra: "/lab/prime/", sitoLabNome: "Laboratori delle prime", sitoLabAltezza: "tutto" },
  { id: "seconda", copertina: "img/home/david.webp", n: "2ª", nome: "Seconda", periodo: "Dal Medioevo al Cinquecento",
    sitoLab: "https://seconde2.netlify.app/", sitoLabFinestra: "/lab/seconde/", sitoLabNome: "Laboratori delle seconde", sitoLabAltezza: "tutto" },
  { id: "terza", copertina: "img/home/venere.webp?v=5",   n: "3ª", nome: "Terza",   periodo: "Dal Barocco a oggi",
    sitoLab: "https://pinocchiohm.netlify.app/", sitoLabNome: "Humument di Pinocchio", sitoLabAltezza: "schermo" },
];

window.LEZIONI = [
  {
    id: "preistoria", unita: true, classe: "prima",
    titolo: "Preistoria",
    domanda: "Perché dipingere nel buio di una grotta?",
    testo: "Da dove veniamo, quanto dura la preistoria, le prime capanne, le grotte di Altamira, Lascaux e Chauvet, le Veneri, i megaliti e Göbekli Tepe.",
    linea: [0, 0],
    cartella: "lezioni/preistoria/",
    copertina: "lezioni/preistoria/img/n/cover_venere.webp",
    info: ["107 slide", "Modelli 3D", "Testi in 7 lingue"],
  },
  {
    id: "sumeri", classe: "prima", indirizzo: "#",
    titolo: "Mesopotamia",
    sottotitolo: "Sumeri, Babilonesi, Assiri",
    domanda: "Come si racconta una battaglia sullo Stendardo di Ur?",
    testo: "La Mezzaluna fertile, le prime città e la scrittura, l’epopea di Gilgamesh, le ziqqurat, lo Stendardo di Ur, la Porta di Ishtar e i Lamassu.",
    linea: [0, 0.17],
    cartella: "lezioni/sumeri/",
    copertina: "lezioni/sumeri/img/s6000_8d2781.webp",
    info: ["85 slide", "Modelli 3D"],
  },
  {
    id: "egitto", unita: true, classe: "prima",
    titolo: "Egitto",
    domanda: "Perché vediamo l’occhio di fronte e il viso di profilo?",
    testo: "La riscoperta dell’Egitto, la tomba di Tutankhamon, Abu Simbel, il Tempio di Amon, la Tomba di Nefertari e le piramidi di Giza.",
    linea: [0, 0.33],
    cartella: "lezioni/egitto/",
    copertina: "lezioni/egitto/img/s001_1.webp",
    info: ["199 slide"],
  },
  {
    id: "arte-greca", unita: true, classe: "prima",
    titolo: "Arte greca",
    domanda: "Come si scolpisce il movimento nel bronzo?",
    testo: "La Tomba del Tuffatore, il Vaso François in 3D, la pittura e la scultura greca, l’Acropoli e il tempio, gli ordini architettonici e il capitello corinzio, i kouroi e le korai, i grandi bronzi, il Discobolo, i Bronzi di Riace e il Laocoonte.",
    linea: [0, 0.5],
    cartella: "lezioni/arte-greca/",
    copertina: "lezioni/arte-greca/img/s195_1.webp",
    info: ["119 slide"],
  },
  {
    id: "etruschi", classe: "prima", indirizzo: "#",
    titolo: "Etruschi",
    domanda: "Che cosa raccontano le tombe sulla vita quotidiana?",
    testo: "Chi erano gli Etruschi, il tempio etrusco, le necropoli e le tombe dipinte, l’arco, i vasi e i riti funerari, la scultura.",
    linea: [0, 0.67],
    cartella: "lezioni/etruschi/",
    copertina: "lezioni/etruschi/img/e000_cdc5d3.webp",
    info: ["38 slide", "Testi in 7 lingue"],
  },
  {
    // Cartella con il vecchio nome: contiene solo i Romani (gli Etruschi hanno la loro lezione).
    id: "etruschi-e-romani", classe: "prima", anche: { seconda: "ripasso" },
    titolo: "I Romani",
    sottotitolo: "Da Roma a Costantino",
    domanda: "Come può una cupola coprire uno spazio così grande?",
    testo: "Le origini di Roma, archi e volte, strade, ponti e acquedotti, Augusta Taurinorum, terme e anfiteatri, il Pantheon, il ritratto, la Colonna Traiana, Pompei e il mosaico, fino a Costantino.",
    linea: [0, 0.83],
    cartella: "lezioni/etruschi-e-romani/",
    copertina: "lezioni/etruschi-e-romani/img/s122_1.webp",
    info: ["79 slide", "Volte in 3D", "Testi in 7 lingue"],
  },
  {
    id: "gotico", classe: "seconda",
    titolo: "Il Gotico",
    sottotitolo: "Medioevo",
    domanda: "Perché le cattedrali gotiche sono così alte e luminose?",
    testo: "L’arco a sesto acuto, Saint-Denis, Rouen, Notre-Dame, la Sainte-Chapelle, Colonia, Venezia, il Duomo di Milano, Cimabue e Giotto.",
    linea: [1, 0.25],
    cartella: "lezioni/gotico/",
    copertina: "lezioni/gotico/img/g091_81adb7.webp",
    info: ["126 slide", "Confronto interattivo"],
  },
  {
    id: "quattrocento", classe: "seconda",
    titolo: "Il Quattrocento",
    sottotitolo: "Primo Rinascimento",
    domanda: "Come si crea profondità su una superficie piatta?",
    testo: "Brunelleschi e la cupola di Firenze, la prospettiva, le porte del Battistero, Donatello, Masaccio, Paolo Uccello, Piero della Francesca, Mantegna, la pittura fiamminga e Botticelli.",
    linea: [1, 0.75],
    cartella: "lezioni/quattrocento/",
    copertina: "lezioni/quattrocento/img/i001.webp",
    info: ["114 slide", "Video", "Testi in 7 lingue"],
  },
  {
    id: "cinquecento", classe: "seconda", anche: { terza: "ripasso" }, indirizzo: "#",
    titolo: "Il Cinquecento",
    sottotitolo: "Tardo Rinascimento",
    domanda: "Che cosa rende sfuggente il sorriso della Gioconda?",
    testo: "Leonardo, Michelangelo, Raffaello e Tiziano, il Manierismo e la Venezia del colore e del paesaggio.",
    linea: [1, 1],
    cartella: "lezioni/cinquecento/",
    copertina: "lezioni/cinquecento/img/s110_1.webp",
    info: ["237 slide", "Testi in 7 lingue"],
  },
  {
    id: "barocco", classe: "terza",
    titolo: "Il Barocco",
    sottotitolo: "Seicento e primo Settecento",
    domanda: "Come si trasforma una piazza in un teatro?",
    testo: "Arte, architettura e città tra Seicento e primo Settecento: da Torino a Roma.",
    linea: [2, 0],
    cartella: "lezioni/barocco/",
    copertina: "lezioni/barocco/img/b000_8aec40.webp",
    info: ["91 slide"],
  },
  {
    id: "ottocento", classe: "terza",
    titolo: "L’arte dell’Ottocento",
    sottotitolo: "Realismo, Impressionismo, Postimpressionismo",
    domanda: "Di che colore è un’ombra al sole?",
    testo: "Un secolo in cui i pittori escono dagli studi e dipingono la vita vera, la luce e le emozioni.",
    linea: [2, 0.4],
    cartella: "lezioni/ottocento/",
    copertina: "lezioni/ottocento/img/o103_0c9461.webp",
    info: ["111 slide"],
  },
  {
    id: "novecento", classe: "terza",
    titolo: "Il Novecento",
    sottotitolo: "Le avanguardie e l’arte di oggi",
    domanda: "Si può dipingere un suono?",
    testo: "Un secolo di rivoluzioni nell’arte: dai sogni dei simbolisti alle installazioni di oggi.",
    linea: [2, 0.75],
    cartella: "lezioni/novecento/",
    copertina: "lezioni/novecento/img/n049_e16f7d.webp",
    info: ["196 slide", "Video"],
  },
  {
    id: "arte-paleocristiana", classe: "prima", anche: { seconda: "ripasso" },
    titolo: "Arte paleocristiana",
    sottotitolo: "Bisanzio e l’alto Medioevo",
    domanda: "Come si riconosce un racconto in un simbolo?",
    testo: "I simboli delle catacombe, i mausolei di Santa Costanza e Galla Placidia, monaci e codici miniati, Bisanzio e Santa Sofia, San Vitale a Ravenna, San Marco e Aquisgrana.",
    linea: [0, 1],
    cartella: "lezioni/arte-paleocristiana/",
    copertina: "lezioni/arte-paleocristiana/img/pastore.webp",
    info: ["108 slide"],
  },
];

/* Funzioni comuni (home, classi, Studio, Atlante): una sola regola per classi e indirizzi. */
window.ALTRE_CLASSI = l => Array.isArray(l.anche) ? l.anche : Object.keys(l.anche || {});
window.RUOLO = (l, classe) => l.classe === classe ? "" : (Array.isArray(l.anche) ? (l.anche.includes(classe) ? "ripasso" : "") : (l.anche || {})[classe] || "");
window.INDIRIZZO_SLIDE = (l, n) => "/" + l.cartella + (l.indirizzo || "#slide-") + n;
/* Slide rinumerate: una tabella per ogni rinumerazione, in ordine (vecchio numero: nuovo numero).
   I segnalibri «Riprendi» ricordano con «r» quante tabelle hanno già applicato (nessuna r = 0) e si
   aggiornano una volta sola (sito.js). La lezione dichiara in window.VERSIONE_SLIDE il numero di tabelle,
   che ripresa.js scrive in «r» nei nuovi salvataggi.
   Arte paleocristiana, 21/12/2026: 1) «Pani e pesci» dalla 47 alla 21;
   2) nuova slide 22 «L’antica basilica di San Pietro»; Bisanzio e Santa Sofia (61-92) dopo Galla Placidia (49-80). */
window.RINUMERATE = { "arte-paleocristiana": [
  { 21: 22, 22: 23, 23: 24, 24: 25, 25: 26, 26: 27, 27: 28, 28: 29, 29: 30, 30: 31, 31: 32, 32: 33, 33: 34, 34: 35, 35: 36, 36: 37, 37: 38, 38: 39, 39: 40, 40: 41, 41: 42, 42: 43, 43: 44, 44: 45, 45: 46, 46: 47, 47: 21 },
  { 22: 24, 23: 25, 24: 26, 25: 27, 26: 28, 27: 29, 28: 30, 29: 31, 30: 32, 31: 33, 32: 34, 33: 35, 34: 36, 35: 37, 36: 38, 37: 39, 38: 40, 39: 41, 40: 42, 41: 43, 42: 44, 43: 45, 44: 46, 45: 47, 46: 48, 47: 49, 48: 83, 49: 84, 50: 85, 51: 86, 52: 87, 53: 88, 54: 89, 55: 90, 56: 91, 57: 92, 58: 93, 59: 94, 60: 95, 61: 50, 62: 51, 63: 52, 64: 53, 65: 54, 66: 55, 67: 56, 68: 57, 69: 58, 70: 59, 71: 61, 72: 62, 73: 63, 74: 64, 75: 65, 76: 66, 77: 67, 78: 68, 79: 69, 80: 70, 81: 71, 82: 72, 83: 73, 84: 74, 85: 75, 86: 76, 87: 77, 88: 78, 89: 79, 90: 80, 91: 81, 92: 82, 93: 96, 94: 97, 95: 98, 96: 99, 97: 100, 98: 101, 99: 102, 100: 103, 101: 104, 102: 105, 103: 106, 104: 107, 105: 108 }
] };
