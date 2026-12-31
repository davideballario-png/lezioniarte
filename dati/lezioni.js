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
  "deviazioni": slide laterali, uguali a quelle dichiarate nella lezione (LESSON.deviazioni); vedi numSlide.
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
    id: "preistoria", unita: true, classe: "prima", deviazioni: [{ da: 4, dal: 5, al: 8 }, { da: 83, dal: 84, al: 85 }, { da: 96, dal: 97, al: 97 }],
    titolo: "Preistoria",
    domanda: "Perché dipingere nel buio di una grotta?",
    testo: "Da dove veniamo, quanto dura la preistoria, le prime capanne, le grotte di Altamira, Lascaux e Chauvet, le Veneri, i megaliti e Göbekli Tepe.",
    linea: [0, 0],
    cartella: "lezioni/preistoria/",
    copertina: "lezioni/preistoria/img/n/cover_venere.webp",
    info: ["107 slide", "Modelli 3D", "Testi in 7 lingue"],
  },
  {
    id: "sumeri", classe: "prima", indirizzo: "#", deviazioni: [{ da: 5, dal: 6, al: 11 }, { da: 12, dal: 13, al: 34 }, { da: 52, dal: 53, al: 53 }, { da: 65, dal: 66, al: 71 }],
    titolo: "Mesopotamia",
    sottotitolo: "Sumeri, Babilonesi, Assiri",
    domanda: "Come si racconta una battaglia sullo Stendardo di Ur?",
    testo: "La Mezzaluna fertile, le prime città e la scrittura, l’epopea di Gilgamesh, le ziqqurat, lo Stendardo di Ur, la Porta di Ishtar e i Lamassu.",
    linea: [0, 0.17],
    cartella: "lezioni/sumeri/",
    copertina: "lezioni/sumeri/img/s6000_8d2781.webp",
    info: ["79 slide", "Modelli 3D"],
  },
  {
    id: "egitto", unita: true, classe: "prima", deviazioni: [{ da: 7, dal: 8, al: 12 }, { da: 20, dal: 21, al: 30 }, { da: 36, dal: 37, al: 39 }, { da: 41, dal: 42, al: 76 }, { da: 100, dal: 101, al: 139 }, { da: 140, dal: 141, al: 160 }, { da: 174, dal: 175, al: 177 }],
    titolo: "Egitto",
    domanda: "Perché vediamo l’occhio di fronte e il viso di profilo?",
    testo: "Il Nilo e l’aldilà, le piramidi di Giza, il Tempio di Amon, la statua di Micerino, i volti di Nefertiti e Tutankhamon, la Tomba di Nefertari. Come deviazioni: la riscoperta dell’Egitto, Abu Simbel e la scoperta della tomba di Tutankhamon.",
    linea: [0, 0.33],
    cartella: "lezioni/egitto/",
    copertina: "lezioni/egitto/img/s001_1.webp",
    info: ["181 slide"],
  },
  {
    id: "arte-greca", unita: true, classe: "prima", deviazioni: [{ da: 22, dal: 23, al: 27 }, { da: 28, dal: 29, al: 32 }, { da: 34, dal: 35, al: 37 }, { da: 40, dal: 41, al: 41 }, { da: 49, dal: 50, al: 52 }, { da: 55, dal: 56, al: 62 }, { da: 67, dal: 68, al: 68 }, { da: 69, dal: 70, al: 75 }, { da: 80, dal: 81, al: 82 }, { da: 83, dal: 84, al: 99 }, { da: 100, dal: 101, al: 109 }, { da: 114, dal: 115, al: 117 }, { da: 119, dal: 120, al: 123 }, { da: 127, dal: 128, al: 133 }, { da: 154, dal: 155, al: 155 }, { da: 163, dal: 164, al: 166 }],
    titolo: "Arte greca",
    domanda: "Come si scolpisce il movimento nel bronzo?",
    testo: "Creta e Micene con il Tesoro di Atreo in 3D, i kouroi e le korai, il tempio greco e i suoi ordini, i vasi dipinti, il Discobolo, il Doriforo e i Bronzi di Riace, l’Acropoli, il Partenone e il Teatro di Epidauro in 3D, la Nike di Samotracia, la Venere di Milo e il Laocoonte.",
    linea: [0, 0.5],
    cartella: "lezioni/arte-greca/",
    copertina: "lezioni/arte-greca/img/s195_1.webp",
    info: ["170 slide", "Testi in 9 lingue"],
  },
  {
    id: "etruschi", classe: "prima", indirizzo: "#", deviazioni: [{ da: 6, dal: 7, al: 8 }, { da: 14, dal: 15, al: 15 }, { da: 20, dal: 21, al: 24 }, { da: 27, dal: 28, al: 28 }, { da: 33, dal: 34, al: 36 }, { da: 39, dal: 40, al: 43 }],
    titolo: "Etruschi",
    domanda: "Che cosa raccontano le tombe sulla vita quotidiana?",
    testo: "Chi erano gli Etruschi, il tempio etrusco in 3D, le necropoli e le tombe dipinte, un tumulo di Cerveteri in 3D, l’arco, i vasi e i riti funerari, la scultura. Intanto in Cina: l’Esercito di terracotta.",
    linea: [0, 0.67],
    cartella: "lezioni/etruschi/",
    copertina: "lezioni/etruschi/img/e000_cdc5d3.webp",
    info: ["49 slide", "Testi in 9 lingue"],
  },
  {
    // Cartella con il vecchio nome: contiene solo i Romani (gli Etruschi hanno la loro lezione).
    id: "etruschi-e-romani", classe: "prima", anche: { seconda: "ripasso" },
    titolo: "I Romani",
    sottotitolo: "Da Roma a Costantino",
    domanda: "Come può una cupola coprire uno spazio così grande?",
    testo: "La civiltà romana, l’arco e le tecniche, strade e acquedotti, la città, il Colosseo, il Pantheon, il ritratto, la Colonna Traiana, la pittura e la Villa dei Misteri. Negli approfondimenti: Enea, l’impero, Torino romana, le terme, Costantino.",
    linea: [0, 0.83],
    cartella: "lezioni/etruschi-e-romani/",
    copertina: "lezioni/etruschi-e-romani/img/s122_1.webp",
    info: ["105 slide", "Colosseo e Pantheon in 3D", "Testi in 9 lingue"],
    deviazioni: [{ da: 2, dal: 3, al: 7 }, { da: 9, dal: 10, al: 20 }, { da: 23, dal: 24, al: 25 }, { da: 30, dal: 31, al: 31 }, { da: 45, dal: 46, al: 52 }, { da: 60, dal: 61, al: 63 }, { da: 68, dal: 69, al: 70 }, { da: 74, dal: 75, al: 75 }, { da: 80, dal: 81, al: 83 }, { da: 86, dal: 87, al: 93 }, { da: 98, dal: 99, al: 100 }],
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
    info: ["127 slide", "Cattedrale in 3D"],
  },
  {
    id: "quattrocento", classe: "seconda", deviazioni: [{ da: 2, dal: 3, al: 3 }, { da: 7, dal: 8, al: 12 }, { da: 23, dal: 24, al: 27 }, { da: 30, dal: 31, al: 32 }, { da: 33, dal: 34, al: 35 }, { da: 39, dal: 40, al: 40 }, { da: 50, dal: 51, al: 51 }, { da: 53, dal: 54, al: 57 }, { da: 59, dal: 60, al: 60 }, { da: 65, dal: 66, al: 68 }, { da: 69, dal: 70, al: 72 }, { da: 75, dal: 76, al: 76 }, { da: 83, dal: 84, al: 88 }, { da: 93, dal: 94, al: 94 }, { da: 96, dal: 97, al: 98 }, { da: 101, dal: 102, al: 102 }, { da: 104, dal: 105, al: 108 }, { da: 109, dal: 110, al: 113 }, { da: 136, dal: 137, al: 143 }, { da: 145, dal: 146, al: 148 }],
    titolo: "Il Quattrocento",
    sottotitolo: "Primo Rinascimento",
    domanda: "Come si crea profondità su una superficie piatta?",
    testo: "La prospettiva, le porte del Battistero, Brunelleschi e la cupola di Firenze, Alberti, Donatello, Masaccio, Paolo Uccello, Piero della Francesca, Mantegna, la pittura fiamminga, Bosch, Antonello da Messina, la Città Proibita, Bramante e Botticelli.",
    linea: [1, 0.75],
    cartella: "lezioni/quattrocento/",
    copertina: "lezioni/quattrocento/img/i001.webp",
    info: ["152 slide", "2 modelli 3D", "Testi in 9 lingue"],
  },
  {
    id: "cinquecento", classe: "seconda", deviazioni: [{ da: 8, dal: 9, al: 14 }, { da: 16, dal: 17, al: 17 }, { da: 21, dal: 22, al: 26 }, { da: 33, dal: 34, al: 40 }, { da: 45, dal: 46, al: 52 }, { da: 53, dal: 54, al: 54 }, { da: 56, dal: 57, al: 58 }, { da: 68, dal: 69, al: 79 }, { da: 80, dal: 81, al: 86 }, { da: 87, dal: 88, al: 88 }, { da: 91, dal: 92, al: 94 }, { da: 97, dal: 98, al: 103 }, { da: 106, dal: 107, al: 109 }, { da: 111, dal: 112, al: 127 }, { da: 130, dal: 131, al: 132 }, { da: 134, dal: 135, al: 144 }, { da: 150, dal: 151, al: 155 }, { da: 158, dal: 159, al: 163 }, { da: 166, dal: 167, al: 169 }, { da: 173, dal: 174, al: 178 }, { da: 179, dal: 180, al: 192 }, { da: 196, dal: 197, al: 214 }, { da: 220, dal: 221, al: 222 }, { da: 225, dal: 226, al: 235 }, { da: 259, dal: 260, al: 263 }, { da: 270, dal: 271, al: 271 }], anche: { terza: "ripasso" }, indirizzo: "#",
    titolo: "Il Cinquecento",
    sottotitolo: "Tardo Rinascimento",
    domanda: "Che cosa rende sfuggente il sorriso della Gioconda?",
    testo: "Leonardo, Michelangelo e Raffaello, il colore di Giorgione, Tiziano e Veronese, le ville di Palladio, il Manierismo con Pontormo, Tintoretto e Arcimboldo, la torre di Babele di Bruegel.",
    linea: [1, 1],
    cartella: "lezioni/cinquecento/",
    copertina: "lezioni/cinquecento/img/s110_1.webp",
    info: ["281 slide", "3 modelli 3D", "Testi in 9 lingue"],
  },
  {
    id: "barocco", classe: "terza", deviazioni: [{da: 2, dal: 3, al: 36}, {da: 86, dal: 87, al: 99}, {da: 101, dal: 102, al: 108}],
    titolo: "Il Barocco",
    sottotitolo: "Seicento e primo Settecento",
    domanda: "Come si trasforma una piazza in un teatro?",
    testo: "Arte, architettura e città tra Seicento e primo Settecento: da Torino a Roma.",
    linea: [2, 0],
    cartella: "lezioni/barocco/",
    copertina: "lezioni/barocco/img/b000_8aec40.webp",
    info: ["116 slide"],
  },
  {
    id: "neoclassicismo", classe: "terza", deviazioni: [{ da: 33, dal: 34, al: 34 }, { da: 38, dal: 39, al: 43 }, { da: 56, dal: 57, al: 60 }, { da: 61, dal: 62, al: 62 }, { da: 64, dal: 65, al: 69 }, { da: 74, dal: 75, al: 76 }],
    titolo: "Neoclassicismo e Romanticismo",
    sottotitolo: "Da Canaletto a Hokusai",
    domanda: "Meglio la bellezza calma o il sentimento?",
    testo: "La calma delle statue antiche e la forza delle emozioni: Canaletto, la Reggia di Caserta, Piranesi, Canova, David, Goya, Friedrich, Constable, Turner, Hayez, Delacroix, Géricault e la Grande Onda di Hokusai.",
    linea: [2, 0.22],
    cartella: "lezioni/neoclassicismo/",
    copertina: "lezioni/neoclassicismo/img/r024_210156.webp",
    info: ["85 slide"],
  },
  {
    id: "ottocento", classe: "terza", deviazioni: [{ da: 5, dal: 6, al: 10 }, { da: 16, dal: 17, al: 18 }, { da: 26, dal: 27, al: 29 }, { da: 36, dal: 37, al: 48 }, { da: 51, dal: 52, al: 52 }, { da: 58, dal: 59, al: 62 }, { da: 67, dal: 68, al: 70 }],
    titolo: "Realismo e Impressionismo",
    sottotitolo: "Da Millet alla Torre Eiffel",
    domanda: "Di che colore è un’ombra al sole?",
    testo: "I realisti dipingono la vita vera, gli impressionisti la luce di un momento. Millet, Courbet, i Macchiaioli, Monet, Manet, Morisot, Renoir, Degas, Cassatt, la fotografia, le sculture di Rodin e la Torre Eiffel in 3D.",
    linea: [2, 0.42],
    cartella: "lezioni/ottocento/",
    copertina: "lezioni/ottocento/img/o103_0c9461.webp",
    info: ["86 slide"],
  },
  {
    id: "postimpressionismo", classe: "terza", deviazioni: [{ da: 11, dal: 12, al: 15 }, { da: 21, dal: 22, al: 22 }, { da: 30, dal: 31, al: 36 }, { da: 43, dal: 44, al: 53 }],
    titolo: "Postimpressionismo e Decadentismo",
    sottotitolo: "Da Seurat a Klimt e Redon",
    domanda: "Perché il cielo di Van Gogh sembra muoversi?",
    testo: "Alla fine dell’Ottocento la luce non basta più: gli artisti dipingono emozioni, simboli e sogni. Seurat, il Quarto Stato, Cézanne, Toulouse-Lautrec, Gauguin, Van Gogh, Gaudí, Klimt, Munch e il Simbolismo.",
    linea: [2, 0.6],
    cartella: "lezioni/postimpressionismo/",
    copertina: "lezioni/postimpressionismo/img/o036_78b3d5.webp",
    info: ["77 slide"],
  },
  {
    id: "novecento", classe: "terza", deviazioni: [{ da: 10, dal: 11, al: 15 }, { da: 25, dal: 26, al: 29 }, { da: 30, dal: 31, al: 35 }, { da: 39, dal: 40, al: 43 }, { da: 44, dal: 45, al: 48 }, { da: 49, dal: 50, al: 51 }, { da: 53, dal: 54, al: 58 }, { da: 60, dal: 61, al: 67 }, { da: 71, dal: 72, al: 74 }, { da: 77, dal: 78, al: 78 }, { da: 80, dal: 81, al: 83 }, { da: 88, dal: 89, al: 89 }, { da: 97, dal: 98, al: 98 }, { da: 105, dal: 106, al: 110 }, { da: 111, dal: 112, al: 116 }, { da: 122, dal: 123, al: 124 }, { da: 125, dal: 126, al: 127 }, { da: 135, dal: 136, al: 136 }, { da: 148, dal: 149, al: 150 }],
    titolo: "Avanguardie",
    sottotitolo: "Dai Fauves alla Casa sulla cascata",
    domanda: "Si può dipingere un suono?",
    testo: "All’inizio del Novecento gli artisti cambiano tutto: i colori, le forme, il movimento e perfino l’idea di opera d’arte. Fauves, Munch e Kirchner, Picasso, Futurismo, De Chirico, Kandinskij, Klee, Mondrian, Modigliani, Dada, Surrealismo, Bauhaus, Le Corbusier e Wright.",
    linea: [2, 0.78],
    cartella: "lezioni/novecento/",
    copertina: "lezioni/novecento/img/n049_e16f7d.webp",
    info: ["166 slide", "Villa Savoye in 3D"],
  },
  {
    id: "dopoguerra", classe: "terza", deviazioni: [{ da: 14, dal: 15, al: 16 }, { da: 20, dal: 21, al: 23 }, { da: 34, dal: 35, al: 39 }, { da: 43, dal: 44, al: 46 }, { da: 51, dal: 52, al: 54 }, { da: 64, dal: 65, al: 65 }, { da: 68, dal: 69, al: 71 }, { da: 78, dal: 79, al: 84 }, { da: 87, dal: 88, al: 90 }, { da: 92, dal: 93, al: 97 }, { da: 100, dal: 101, al: 102 }, { da: 103, dal: 104, al: 104 }],
    titolo: "Dopoguerra e oggi",
    sottotitolo: "Da Calder a Renzo Piano",
    domanda: "Una banana attaccata al muro può essere arte?",
    testo: "L’arte esce dal quadro e diventa gesto, oggetto, spazio da vivere. Calder, Pollock, Fontana e Burri, Warhol, Klein, Kosuth, Arte povera, Giacometti, Land Art, Abramović, Haring e Banksy, Hirst, design e architettura fino a Gehry e Piano.",
    linea: [2, 1],
    cartella: "lezioni/dopoguerra/",
    copertina: "lezioni/dopoguerra/img/n138_845c5e.webp",
    info: ["125 slide", "Video", "2 modelli 3D"],
  },
  {
    id: "arte-paleocristiana", classe: "prima", anche: { seconda: "ripasso" }, deviazioni: [{ da: 2, dal: 3, al: 5 }, { da: 6, dal: 7, al: 9 }, { da: 27, dal: 28, al: 30 }, { da: 39, dal: 40, al: 51 }, { da: 58, dal: 59, al: 62 }, { da: 69, dal: 70, al: 74 }, { da: 75, dal: 76, al: 76 }, { da: 80, dal: 81, al: 82 }, { da: 87, dal: 88, al: 115 }, { da: 121, dal: 122, al: 134 }, { da: 137, dal: 138, al: 138 }, { da: 142, dal: 143, al: 143 }],
    titolo: "Arte paleocristiana",
    sottotitolo: "Bisanzio e l’alto Medioevo",
    domanda: "Come si riconosce un racconto in un simbolo?",
    testo: "Dal 300 all’anno 1000, la basilica di San Pietro, Santa Costanza, i simboli delle catacombe, Galla Placidia, i mosaici di Ravenna, gli altari longobardi, Carlo Magno e la moschea di Ibn Tulun. Negli approfondimenti: gli apostoli, Santa Sofia, i monaci e i codici miniati, San Marco.",
    linea: [0, 1],
    cartella: "lezioni/arte-paleocristiana/",
    copertina: "lezioni/arte-paleocristiana/img/pastore.webp",
    info: ["147 slide", "Modelli 3D"],
  },
];

/* Funzioni comuni (home, classi, Studio, Atlante): una sola regola per classi e indirizzi. */
window.ALTRE_CLASSI = l => Array.isArray(l.anche) ? l.anche : Object.keys(l.anche || {});
window.RUOLO = (l, classe) => l.classe === classe ? "" : (Array.isArray(l.anche) ? (l.anche.includes(classe) ? "ripasso" : "") : (l.anche || {})[classe] || "");
window.INDIRIZZO_SLIDE = (l, n) => "/" + l.cartella + (l.indirizzo || "#slide-") + n;
/* Numero da mostrare. Indirizzi, segnalibri e dati usano sempre la posizione (1, 2, 3…); nelle lezioni con una
   deviazione («deviazioni»: dalla slide «da» si aprono «dal»–«al») le slide laterali si leggono 6.1, 6.2… e le
   altre proseguono da 7. Stessa regola in lezioni/comune/comandi.js per la presentazione. */
window.numSlide = (id, n) => {
  const dev = (window.LEZIONI.find(l => l.id === id) || {}).deviazioni || [];
  const num = k => String(k - dev.reduce((t, v) => t + (v.al < k ? v.al - v.dal + 1 : 0), 0));
  const v = dev.find(x => n >= x.dal && n <= x.al);
  return v ? num(v.da) + "." + (n - v.dal + 1) : num(+n);
};
/* Slide rinumerate: una tabella per ogni rinumerazione, in ordine (vecchio numero: nuovo numero).
   I segnalibri «Riprendi» ricordano con «r» quante tabelle hanno già applicato (nessuna r = 0) e si
   aggiornano una volta sola (sito.js). La lezione dichiara in window.VERSIONE_SLIDE il numero di tabelle,
   che ripresa.js scrive in «r» nei nuovi salvataggi.
   Arte paleocristiana, 21/12/2026: 1) «Pani e pesci» dalla 47 alla 21;
   2) nuova slide 22 «L’antica basilica di San Pietro»; Bisanzio e Santa Sofia (61-92) dopo Galla Placidia (49-80). */
/* 23/12/2026: Ottocento e Novecento divise in quattro lezioni. "lezione/numero" = la slide è passata a un'altra lezione. */
window.RINUMERATE = {
  /* 31/12/2026: «Entra nella Rotonda» (237), modello 3D */
  "cinquecento": [ {}, { 237: 238 },
  /* 31/12/2026: ordine del libro (unità 9, pp. 228-271), ventisei deviazioni, 43 slide nuove */
  { 4: 6, 5: 7, 6: 8, 7: 16, 8: 17, 9: 18, 10: 19, 11: 9, 12: 10, 13: 11, 14: 12, 15: 13, 16: 20, 17: 14, 18: 21, 19: 22, 20: 23, 21: 24, 22: 25, 23: 26, 24: 28, 25: 29, 26: 30, 27: 34, 28: 31, 29: 33, 30: 35, 31: 36, 32: 37, 33: 38, 34: 39, 35: 40, 36: 42, 37: 43, 38: 44, 39: 255, 40: 256, 41: 46, 42: 47, 43: 48, 44: 49, 45: 50, 46: 51, 47: 52, 48: 53, 49: 54, 50: 56, 51: 57, 52: 58, 53: 60, 54: 61, 55: 62, 56: 63, 57: 64, 58: 66, 59: 67, 60: 68, 61: 69, 62: 70, 63: 71, 64: 72, 65: 73, 66: 74, 67: 75, 68: 76, 69: 77, 70: 78, 71: 79, 72: 80, 73: 81, 74: 82, 75: 83, 76: 84, 77: 85, 78: 86, 79: 87, 80: 88, 81: 89, 82: 90, 83: 92, 84: 91, 85: 93, 86: 94, 87: 95, 88: 96, 89: 98, 90: 99, 91: 100, 92: 101, 93: 102, 94: 103, 95: 104, 96: 105, 97: 106, 98: 107, 99: 108, 100: 109, 101: 110, 102: 112, 103: 113, 104: 111, 105: 114, 106: 115, 107: 116, 108: 117, 109: 118, 110: 128, 111: 131, 112: 129, 113: 130, 114: 132, 115: 119, 116: 120, 117: 121, 118: 122, 119: 123, 120: 124, 121: 125, 122: 126, 123: 127, 124: 135, 125: 134, 126: 136, 127: 137, 128: 138, 129: 139, 130: 140, 131: 141, 132: 142, 133: 143, 134: 144, 135: 145, 136: 146, 137: 148, 138: 149, 139: 150, 140: 151, 141: 152, 142: 153, 143: 154, 144: 155, 145: 156, 146: 157, 147: 159, 148: 160, 149: 161, 150: 158, 151: 162, 152: 163, 153: 164, 154: 165, 155: 167, 156: 166, 157: 168, 158: 169, 159: 170, 160: 171, 161: 172, 162: 174, 163: 175, 164: 176, 165: 177, 166: 178, 167: 180, 168: 181, 169: 182, 170: 183, 171: 184, 172: 185, 173: 186, 174: 187, 175: 188, 176: 189, 177: 190, 178: 191, 179: 192, 180: 197, 181: 198, 182: 199, 183: 200, 184: 201, 185: 202, 186: 203, 187: 204, 188: 205, 189: 206, 190: 207, 191: 208, 192: 209, 193: 210, 194: 211, 195: 212, 196: 213, 197: 193, 198: 194, 199: 195, 200: 196, 201: 214, 202: 220, 203: 221, 204: 222, 205: 223, 206: 224, 207: 225, 208: 226, 209: 227, 210: 228, 211: 229, 212: 230, 213: 231, 214: 232, 215: 233, 216: 234, 217: 235, 218: 257, 219: 260, 220: 259, 221: 261, 222: 262, 223: 263, 224: 268, 225: 271, 226: 270, 227: 215, 228: 240, 229: 241, 230: 242, 231: 236, 232: 237, 233: 238, 234: 216, 235: 247, 236: 248, 237: 249, 238: 281 } ],
  /* 31/12/2026: «La cupola in 3D» (25), modello 3D */
  "quattrocento": [ {}, { 25: 26, 26: 27, 27: 28, 28: 29, 29: 30, 30: 31, 31: 32, 32: 33, 33: 34, 34: 35, 35: 36, 36: 37, 37: 38, 38: 39, 39: 40, 40: 41, 41: 42, 42: 43, 43: 44, 44: 45, 45: 46, 46: 47, 47: 48, 48: 49, 49: 50, 50: 51, 51: 52, 52: 53, 53: 54, 54: 55, 55: 56, 56: 57, 57: 58, 58: 59, 59: 60, 60: 61, 61: 62, 62: 63, 63: 64, 64: 65, 65: 66, 66: 67, 67: 68, 68: 69, 69: 70, 70: 71, 71: 72, 72: 73, 73: 74, 74: 75, 75: 76, 76: 77, 77: 78, 78: 79, 79: 80, 80: 81, 81: 82, 82: 83, 83: 84, 84: 85, 85: 86, 86: 87, 87: 88, 88: 89, 89: 90, 90: 91, 91: 92, 92: 93, 93: 94, 94: 95, 95: 96, 96: 97, 97: 98, 98: 99, 99: 100, 100: 101, 101: 102, 102: 103, 103: 104, 104: 105, 105: 106, 106: 107, 107: 108, 108: 109, 109: 110, 110: 111, 111: 112, 112: 113, 113: 114, 114: 115 },
  /* 31/12/2026: ordine del libro (unità 8, pp. 187-219), venti deviazioni, 37 slide nuove */
  { 5: 8, 7: 5, 8: 9, 9: 10, 10: 7, 11: 13, 12: 11, 13: 12, 14: 28, 16: 30, 17: 31, 18: 32, 19: 33, 20: 34, 21: 35, 22: 36, 23: 37, 24: 38, 25: 39, 26: 40, 27: 29, 28: 17, 29: 18, 30: 21, 31: 22, 32: 24, 33: 25, 34: 26, 35: 27, 36: 48, 37: 49, 38: 50, 39: 51, 40: 52, 41: 53, 42: 54, 43: 55, 44: 56, 45: 57, 46: 58, 47: 59, 48: 60, 49: 61, 50: 64, 51: 65, 52: 66, 53: 69, 54: 70, 55: 71, 56: 67, 57: 68, 58: 72, 59: 62, 60: 63, 61: 73, 62: 74, 63: 75, 64: 76, 65: 78, 66: 79, 67: 80, 68: 84, 69: 85, 70: 81, 71: 86, 72: 87, 73: 88, 74: 89, 75: 91, 76: 90, 77: 93, 78: 94, 79: 95, 80: 96, 81: 97, 82: 98, 83: 99, 84: 100, 85: 101, 86: 102, 87: 103, 88: 104, 89: 105, 90: 106, 91: 107, 92: 108, 93: 110, 94: 111, 95: 112, 96: 113, 97: 133, 98: 144, 99: 134, 100: 137, 101: 138, 102: 135, 103: 139, 104: 140, 105: 141, 106: 142, 107: 143, 108: 145, 109: 146, 110: 147, 111: 148, 112: 149, 113: 150, 114: 151, 115: 152 } ],
  /* 31/12/2026: «Costruisci una cattedrale» (9), modello 3D */
  "gotico": [ {}, { 9: 10, 10: 11, 11: 12, 12: 13, 13: 14, 14: 15, 15: 16, 16: 17, 17: 18, 18: 19, 19: 20, 20: 21, 21: 22, 22: 23, 23: 24, 24: 25, 25: 26, 26: 27, 27: 28, 28: 29, 29: 30, 30: 31, 31: 32, 32: 33, 33: 34, 34: 35, 35: 36, 36: 37, 37: 38, 38: 39, 39: 40, 40: 41, 41: 42, 42: 43, 43: 44, 44: 45, 45: 46, 46: 47, 47: 48, 48: 49, 49: 50, 50: 51, 51: 52, 52: 53, 53: 54, 54: 55, 55: 56, 56: 57, 57: 58, 58: 59, 59: 60, 60: 61, 61: 62, 62: 63, 63: 64, 64: 65, 65: 66, 66: 67, 67: 68, 68: 69, 69: 70, 70: 71, 71: 72, 72: 73, 73: 74, 74: 75, 75: 76, 76: 77, 77: 78, 78: 79, 79: 80, 80: 81, 81: 82, 82: 83, 83: 84, 84: 85, 85: 86, 86: 87, 87: 88, 88: 89, 89: 90, 90: 91, 91: 92, 92: 93, 93: 94, 94: 95, 95: 96, 96: 97, 97: 98, 98: 99, 99: 100, 100: 101, 101: 102, 102: 103, 103: 104, 104: 105, 105: 106, 106: 107, 107: 108, 108: 109, 109: 110, 110: 111, 111: 112, 112: 113, 113: 114, 114: 115, 115: 116, 116: 117, 117: 118, 118: 119, 119: 120, 120: 121, 121: 122, 122: 123, 123: 124, 124: 125, 125: 126, 126: 127 } ],
  /* 30/12/2026: modelli 3D «Entra nel Partenone» (17) e «Gli ordini in 3D» (27) */
  "arte-greca": [ {}, { 17: 18, 18: 19, 19: 20, 20: 21, 21: 22, 22: 23, 23: 24, 24: 25, 25: 26, 26: 28, 27: 29, 28: 30, 29: 31, 30: 32, 31: 33, 32: 34, 33: 35, 34: 36, 35: 37, 36: 38, 37: 39, 38: 40, 39: 41, 40: 42, 41: 43, 42: 44, 43: 45, 44: 46, 45: 47, 46: 48, 47: 49, 48: 50, 49: 51, 50: 52, 51: 53, 52: 54, 53: 55, 54: 56, 55: 57, 56: 58, 57: 59, 58: 60, 59: 61, 60: 62, 61: 63, 62: 64, 63: 65, 64: 66, 65: 67, 66: 68, 67: 69, 68: 70, 69: 71, 70: 72, 71: 73, 72: 74, 73: 75, 74: 76, 75: 77, 76: 78, 77: 79, 78: 80, 79: 81, 80: 82, 81: 83, 82: 84, 83: 85, 84: 86, 85: 87, 86: 88, 87: 89, 88: 90, 89: 91, 90: 92, 91: 93, 92: 94, 93: 95, 94: 96, 95: 97, 96: 98, 97: 99, 98: 100, 99: 101, 100: 102, 101: 103, 102: 104, 103: 105, 104: 106, 105: 107, 106: 108, 107: 109, 108: 110, 109: 111, 110: 112, 111: 113, 112: 114, 113: 115, 114: 116, 115: 117, 116: 118, 117: 119, 118: 120, 119: 121 },
  /* 31/12/2026: ordine del libro (unità 3, pp. 32-63), sedici deviazioni, cinquantuno slide nuove */
  { 1: 70, 2: 71, 3: 72, 4: 73, 5: 74, 6: 17, 7: 75, 8: 68, 9: 69, 10: 15, 11: 38, 12: 135, 13: 136, 14: 137, 15: 140, 16: 141, 17: 142, 18: 41, 19: 39, 20: 40, 21: 45, 22: 46, 23: 44, 24: 53, 25: 48, 26: 49, 27: 54, 28: 47, 29: 55, 30: 50, 31: 51, 32: 52, 33: 56, 34: 57, 35: 58, 36: 59, 37: 60, 38: 61, 39: 62, 40: 18, 41: 13, 42: 21, 43: 22, 44: 19, 45: 28, 46: 23, 47: 24, 48: 25, 49: 26, 50: 33, 51: 34, 52: 35, 53: 36, 54: 37, 55: 29, 56: 30, 57: 31, 58: 32, 59: 27, 60: 83, 61: 84, 62: 85, 63: 86, 64: 87, 65: 88, 66: 89, 67: 90, 68: 91, 69: 92, 70: 93, 71: 94, 72: 95, 73: 96, 74: 97, 75: 98, 76: 99, 77: 100, 78: 101, 79: 102, 80: 103, 81: 104, 82: 105, 83: 106, 84: 107, 85: 108, 86: 109, 87: 77, 88: 78, 89: 81, 90: 79, 91: 80, 92: 82, 93: 110, 94: 115, 95: 112, 96: 116, 97: 113, 98: 114, 99: 119, 100: 120, 101: 121, 102: 122, 103: 123, 104: 125, 105: 126, 106: 127, 107: 128, 108: 129, 109: 130, 110: 131, 111: 132, 112: 133, 113: 117, 114: 155, 115: 160, 116: 164, 117: 165, 118: 162, 119: 163, 120: 166, 121: 167 } ],
  /* 30/12/2026: modello 3D «Entra nel tempio etrusco» (7) */
  "etruschi": [ {}, { 7: 8, 8: 9, 9: 10, 10: 11, 11: 12, 12: 13, 13: 14, 14: 15, 15: 16, 16: 17, 17: 18, 18: 19, 19: 20, 20: 21, 21: 22, 22: 23, 23: 24, 24: 25, 25: 26, 26: 27, 27: 28, 28: 29, 29: 30, 30: 31, 31: 32, 32: 33, 33: 34, 34: 35, 35: 36, 36: 37, 37: 38, 38: 39 },
  /* 31/12/2026: ordine del libro (unità 4, pp. 65-73), sei deviazioni, undici slide nuove */
  { 3: 4, 4: 9, 5: 10, 6: 11, 7: 13, 8: 12, 9: 14, 10: 15, 11: 16, 12: 17, 13: 19, 14: 20, 15: 21, 16: 22, 17: 23, 18: 24, 19: 5, 20: 6, 21: 7, 22: 8, 23: 25, 24: 28, 25: 27, 27: 29, 28: 37, 29: 38, 30: 32, 31: 34, 32: 33, 33: 35, 34: 36, 35: 40, 36: 41, 37: 42, 38: 43, 39: 44 } ],
  /* 29/12/2026: Romani nell’ordine del libro (unità 4, pp. 74-95), undici deviazioni, 24 slide nuove */
  "etruschi-e-romani": [ {}, { 2: 3, 3: 4, 4: 5, 5: 8, 8: 22, 9: 24, 10: 25, 11: 30, 12: 31, 13: 32, 14: 35, 15: 37, 16: 9, 17: 38, 18: 39, 19: 40, 20: 41, 21: 42, 22: 46, 23: 47, 24: 44, 25: 45, 26: 48, 27: 49, 28: 50, 29: 51, 30: 52, 31: 60, 32: 56, 33: 57, 34: 59, 35: 61, 36: 62, 37: 67, 38: 64, 39: 65, 40: 66, 41: 68, 42: 103, 43: 69, 44: 70, 45: 71, 46: 72, 47: 73, 48: 74, 49: 75, 50: 77, 51: 82, 52: 79, 53: 80, 54: 81, 55: 92, 56: 100, 57: 93, 58: 27, 59: 101, 60: 97, 61: 98, 62: 10, 63: 11, 64: 12, 65: 13, 66: 14, 67: 15, 68: 16, 69: 17, 70: 18, 71: 19, 72: 20, 73: 85, 74: 86, 75: 87, 76: 88, 77: 89, 78: 90, 79: 91 },
  /* 30/12/2026: «Entra nel Pantheon» (66), modello 3D */
  { 66: 67, 67: 68, 68: 69, 69: 70, 70: 71, 71: 72, 72: 73, 73: 74, 74: 75, 75: 76, 76: 77, 77: 78, 78: 79, 79: 80, 80: 81, 81: 82, 82: 83, 83: 84, 84: 85, 85: 86, 86: 87, 87: 88, 88: 89, 89: 90, 90: 91, 91: 92, 92: 93, 93: 94, 94: 95, 95: 96, 96: 97, 97: 98, 98: 99, 99: 100, 100: 101, 101: 102, 102: 103, 103: 104 },
  /* 31/12/2026: «Entra nel Colosseo» (59), modello 3D */
  { 59: 60, 60: 61, 61: 62, 62: 63, 63: 64, 64: 65, 65: 66, 66: 67, 67: 68, 68: 69, 69: 70, 70: 71, 71: 72, 72: 73, 73: 74, 74: 75, 75: 76, 76: 77, 77: 78, 78: 79, 79: 80, 80: 81, 81: 82, 82: 83, 83: 84, 84: 85, 85: 86, 86: 87, 87: 88, 88: 89, 89: 90, 90: 91, 91: 92, 92: 93, 93: 94, 94: 95, 95: 96, 96: 97, 97: 98, 98: 99, 99: 100, 100: 101, 101: 102, 102: 103, 103: 104, 104: 105 } ],
  /* 26/12/2026: Mesopotamia da 85 a 75 slide (unite, spostate, tolte la 7 e la 53) */
  "sumeri": [ {}, { 7: 6, 8: 7, 9: 8, 10: 9, 11: 10, 12: 11, 13: 12, 14: 13, 15: 14, 16: 15, 17: 16, 18: 17, 19: 18, 20: 19, 21: 20, 22: 21, 23: 22, 24: 23, 25: 24, 26: 25, 27: 25, 28: 26, 29: 27, 30: 28, 31: 29, 32: 37, 33: 38, 34: 39, 35: 40, 36: 41, 37: 30, 38: 31, 39: 32, 40: 33, 41: 34, 42: 35, 43: 36, 44: 42, 45: 43, 46: 44, 47: 45, 48: 46, 49: 47, 50: 47, 51: 47, 52: 47, 53: 47, 54: 48, 55: 49, 56: 50, 57: 51, 58: 52, 59: 53, 60: 54, 61: 55, 62: 56, 63: 57, 64: 58, 65: 59, 66: 59, 67: 60, 68: 60, 69: 61, 70: 62, 71: 63, 72: 64, 73: 65, 74: 66, 75: 67, 76: 69, 77: 69, 78: 70, 79: 71, 80: 68, 81: 72, 82: 73, 83: 73, 84: 74, 85: 75 },
  /* 26/12/2026: i volti degli oranti (39, 40, 41) in una sola slide */
  { 40: 39, 41: 39, 42: 40, 43: 41, 44: 42, 45: 43, 46: 44, 47: 45, 48: 46, 49: 47, 50: 48, 51: 49, 52: 50, 53: 51, 54: 52, 55: 53, 56: 54, 57: 55, 58: 56, 59: 57, 60: 58, 61: 59, 62: 60, 63: 61, 64: 62, 65: 63, 66: 64, 67: 65, 68: 66, 69: 67, 70: 68, 71: 69, 72: 70, 73: 71, 74: 72, 75: 73 },
  /* 26/12/2026: nuova 6 (5.1, da riempire), Lamassu 65 e 66 unite, tolta la 69 */
  { 6: 7, 7: 8, 8: 9, 9: 10, 10: 11, 11: 12, 12: 13, 13: 14, 14: 15, 15: 16, 16: 17, 17: 18, 18: 19, 19: 20, 20: 21, 21: 22, 22: 23, 23: 24, 24: 25, 25: 26, 26: 27, 27: 28, 28: 29, 29: 30, 30: 31, 31: 32, 32: 33, 33: 34, 34: 35, 35: 36, 36: 37, 37: 38, 38: 39, 39: 40, 40: 41, 41: 42, 42: 43, 43: 44, 44: 45, 45: 46, 46: 47, 47: 48, 48: 49, 49: 50, 50: 51, 51: 52, 52: 53, 53: 54, 54: 55, 55: 56, 56: 57, 57: 58, 58: 59, 59: 60, 60: 61, 61: 62, 62: 63, 63: 64, 64: 65, 65: 66, 69: 66, 70: 69, 71: 70, 72: 71, 73: 72 },
  /* 27/12/2026: approfondimento sulla scrittura in quattro slide (5.1 planisfero, 5.2 alfabeto, 5.3 lettere in viaggio, 5.4 frase di forme) */
  { 7: 10, 8: 11, 9: 12, 10: 13, 11: 14, 12: 15, 13: 16, 14: 17, 15: 18, 16: 19, 17: 20, 18: 21, 19: 22, 20: 23, 21: 24, 22: 25, 23: 26, 24: 27, 25: 28, 26: 29, 27: 30, 28: 31, 29: 32, 30: 33, 31: 34, 32: 35, 33: 36, 34: 37, 35: 38, 36: 39, 37: 40, 38: 41, 39: 42, 40: 43, 41: 44, 42: 45, 43: 46, 44: 47, 45: 48, 46: 49, 47: 50, 48: 51, 49: 52, 50: 53, 51: 54, 52: 55, 53: 56, 54: 57, 55: 58, 56: 59, 57: 60, 58: 61, 59: 62, 60: 63, 61: 64, 62: 65, 63: 66, 64: 67, 65: 68, 66: 69, 67: 70, 68: 71, 69: 72, 70: 73, 71: 74, 72: 75 },
  /* 27/12/2026: due slide in più sulla scrittura (5.2 che fine hanno fatto, 5.5 attaccate o staccate); la frase di forme diventa 5.6 */
  { 7: 8, 8: 9, 9: 11, 10: 12, 11: 13, 12: 14, 13: 15, 14: 16, 15: 17, 16: 18, 17: 19, 18: 20, 19: 21, 20: 22, 21: 23, 22: 24, 23: 25, 24: 26, 25: 27, 26: 28, 27: 29, 28: 30, 29: 31, 30: 32, 31: 33, 32: 34, 33: 35, 34: 36, 35: 37, 36: 38, 37: 39, 38: 40, 39: 41, 40: 42, 41: 43, 42: 44, 43: 45, 44: 46, 45: 47, 46: 48, 47: 49, 48: 50, 49: 51, 50: 52, 51: 53, 52: 54, 53: 55, 54: 56, 55: 57, 56: 58, 57: 59, 58: 60, 59: 61, 60: 62, 61: 63, 62: 64, 63: 65, 64: 66, 65: 67, 66: 68, 67: 69, 68: 70, 69: 71, 70: 72, 71: 73, 72: 74, 73: 75, 74: 76, 75: 77 },
  /* 27/12/2026: «Gli scavi» dopo la Porta di Ishtar (57); animazione della porta in una slide sua (60) */
  { 36: 57, 37: 36, 38: 37, 39: 38, 40: 39, 41: 40, 42: 41, 43: 42, 44: 43, 45: 44, 46: 45, 47: 46, 48: 47, 49: 48, 50: 49, 51: 50, 52: 51, 53: 52, 54: 53, 55: 54, 56: 55, 57: 56, 60: 61, 61: 62, 62: 63, 63: 64, 64: 65, 65: 66, 66: 67, 67: 68, 68: 69, 69: 70, 70: 71, 71: 72, 72: 73, 73: 74, 74: 75, 75: 76, 76: 77, 77: 78 },
  /* 28/12/2026: Gioco reale di Ur (24.1) dopo il lapislazzuli */
  { 53: 54, 54: 55, 55: 56, 56: 57, 57: 58, 58: 59, 59: 60, 60: 61, 61: 62, 62: 63, 63: 64, 64: 65, 65: 66, 66: 67, 67: 68, 68: 69, 69: 70, 70: 71, 71: 72, 72: 73, 73: 74, 74: 75, 75: 76, 76: 77, 77: 78, 78: 79 } ],
  /* 28/12/2026: Barocco da 91 a 89 slide. Torino (3-36) è una deviazione, le tre mappe diventano una; soffitti e San Pietro prima di Caravaggio, vedute in fondo */
  "barocco": [ {}, { 4: 3, 5: 4, 6: 3, 7: 5, 8: 6, 9: 7, 10: 8, 11: 9, 12: 10, 13: 11, 14: 12, 15: 13, 16: 14, 17: 15, 18: 16, 19: 17, 20: 18, 21: 19, 22: 20, 23: 21, 24: 22, 25: 23, 26: 24, 27: 25, 28: 26, 29: 27, 30: 28, 31: 29, 32: 30, 33: 31, 34: 32, 35: 33, 36: 34, 37: 35, 38: 36, 39: 79, 40: 80, 41: 81, 42: 82, 43: 83, 44: 84, 45: 37, 46: 38, 47: 39, 48: 40, 49: 41, 50: 42, 51: 43, 52: 58, 53: 59, 54: 60, 55: 61, 56: 62, 57: 63, 58: 64, 59: 65, 60: 66, 61: 67, 62: 68, 63: 69, 64: 70, 65: 44, 66: 45, 67: 46, 68: 71, 69: 72, 70: 73, 71: 74, 72: 75, 73: 76, 74: 77, 75: 78, 76: 47, 77: 48, 78: 49, 79: 50, 80: 51, 81: 52, 82: 53, 83: 54, 84: 55, 85: 56, 86: 57, 87: 85, 88: 86, 89: 87, 90: 88, 91: 89 }, { 81: 94, 82: 95, 83: 103, 84: 104, 85: 105, 86: 106, 87: 107, 88: 108, 89: 109 },
    /* 29/12/2026: Borromini, natura morta, Medusa, Artemisia Gentileschi, Rosalba Carriera */
    {"58":61,"59":64,"60":65,"61":66,"62":67,"63":68,"64":69,"65":70,"66":71,"67":73,"68":74,"69":75,"70":76,"71":77,"72":78,"73":79,"74":80,"75":81,"76":82,"77":83,"78":84,"79":85,"80":86,"81":87,"82":88,"83":89,"84":90,"85":91,"86":92,"87":93,"88":94,"89":95,"90":96,"91":97,"92":98,"93":99,"94":100,"95":101,"96":102,"97":103,"98":104,"99":105,"100":106,"101":107,"102":108,"103":109,"104":110,"105":112,"106":113,"107":114,"108":115,"109":116}],
  "ottocento": [ {}, { 107: 60, 108: 61, 109: 62, 110: 63, 111: 64, 106: "postimpressionismo/5", 60: "postimpressionismo/6", 61: "postimpressionismo/7", 62: "postimpressionismo/8", 63: "postimpressionismo/9", 64: "postimpressionismo/10", 65: "postimpressionismo/11", 66: "postimpressionismo/12", 67: "postimpressionismo/13", 68: "postimpressionismo/14", 69: "postimpressionismo/15", 70: "postimpressionismo/16", 71: "postimpressionismo/17", 72: "postimpressionismo/18", 73: "postimpressionismo/19", 74: "postimpressionismo/20", 75: "postimpressionismo/21", 76: "postimpressionismo/22", 77: "postimpressionismo/23", 78: "postimpressionismo/24", 79: "postimpressionismo/25", 80: "postimpressionismo/26", 81: "postimpressionismo/27", 82: "postimpressionismo/28", 83: "postimpressionismo/29", 84: "postimpressionismo/30", 85: "postimpressionismo/31", 86: "postimpressionismo/32", 87: "postimpressionismo/33", 88: "postimpressionismo/34", 89: "postimpressionismo/35", 90: "postimpressionismo/36", 91: "postimpressionismo/37", 92: "postimpressionismo/38", 93: "postimpressionismo/39", 94: "postimpressionismo/40", 95: "postimpressionismo/41", 96: "postimpressionismo/42", 97: "postimpressionismo/43", 98: "postimpressionismo/44", 99: "postimpressionismo/45", 100: "postimpressionismo/46", 101: "postimpressionismo/47", 102: "postimpressionismo/48", 103: "postimpressionismo/49", 104: "postimpressionismo/50", 105: "postimpressionismo/51" },
    /* 30/12/2026: ordine del libro (unità 13, pp. 365-407), cinque deviazioni, 15 slide nuove */
    { 24: 42, 25: 44, 26: 45, 27: 26, 42: 48, 43: 52, 44: 49, 45: 50, 46: 53, 47: 54, 48: 55, 49: 57, 50: 61, 51: 58, 52: 62, 53: 60, 54: 63, 55: 66, 56: 69, 57: 67, 58: 68, 59: 75, 60: 25, 61: 76, 62: 77, 63: 78, 64: 79 },
    /* 30/12/2026: unità 12 del libro (pp. 356-359): Millet e Signorini, sette deviazioni, 7 slide nuove */
    { 12: 15, 13: 16, 14: 17, 15: 18, 16: 19, 17: 20, 18: 22, 19: 27, 20: 28, 21: 29, 22: 26, 23: 30, 24: 31, 25: 32, 26: 33, 27: 34, 28: 35, 29: 36, 30: 37, 31: 38, 32: 39, 33: 40, 34: 41, 35: 42, 36: 43, 37: 44, 38: 45, 39: 46, 40: 47, 41: 48, 42: 49, 43: 50, 44: 51, 45: 52, 46: 53, 47: 54, 48: 55, 49: 56, 50: 57, 51: 58, 52: 59, 53: 60, 54: 61, 55: 62, 56: 63, 57: 64, 58: 65, 59: 66, 60: 67, 61: 68, 62: 69, 63: 70, 64: 71, 65: 72, 66: 73, 67: 74, 68: 75, 69: 76, 70: 77, 71: 78, 72: 79, 73: 80, 74: 81, 75: 82, 76: 83, 77: 84, 78: 85, 79: 86 } ],
  /* 30/12/2026: Romanticismo nell’ordine del libro (unità 12, pp. 339-355), quattro deviazioni, 12 slide nuove */
  "neoclassicismo": [ {}, { 5: 20, 6: 5, 7: 6, 8: 7, 9: 8, 10: 9, 11: 10, 12: 11, 13: 12, 14: 13, 15: 14, 16: 15, 17: 16, 18: 17, 20: 24, 21: 26, 22: 27, 23: 28, 24: 29, 25: 23, 26: 34, 27: 35, 28: 36, 29: 37, 30: 38, 32: 47, 33: 43, 34: 44, 35: 45, 36: 39, 37: 40, 38: 21, 39: 51, 40: 52, 41: 53, 42: 54 },
    /* 31/12/2026: ordine del libro (unità 11, pp. 309-333), sei deviazioni, 31 slide nuove */
    { 2: 3, 3: 5, 4: 6, 5: 7, 6: 32, 7: 34, 8: 37, 9: 39, 10: 40, 11: 41, 12: 42, 14: 43, 15: 24, 16: 26, 17: 28, 18: 49, 19: 50, 20: 51, 21: 52, 22: 53, 23: 54, 24: 55, 25: 56, 26: 57, 27: 58, 28: 59, 29: 60, 30: 61, 31: 62, 32: 63, 33: 64, 34: 65, 35: 66, 36: 67, 37: 68, 38: 69, 39: 70, 40: 71, 41: 72, 42: 73, 43: 74, 44: 75, 45: 76, 46: 77, 47: 78, 48: 79, 49: 80, 50: 81, 51: 82, 52: 83, 53: 84, 54: 85 } ],
  /* 30/12/2026: ordine del libro (unità 13, pp. 365-407), quattro deviazioni, 14 slide nuove */
  "postimpressionismo": [ {}, { 5: 6, 6: 5, 7: 19, 8: 20, 9: 21, 10: 22, 11: 37, 12: 44, 13: 45, 14: 46, 15: 47, 16: 40, 17: 48, 18: 49, 19: 42, 20: 50, 21: 41, 22: 51, 23: 52, 24: 39, 25: 43, 26: 53, 28: 31, 29: 32, 30: 33, 31: 34, 32: 29, 33: 35, 34: 36, 35: 7, 36: 8, 37: 9, 38: 12, 39: 13, 40: 10, 41: 14, 42: 15, 43: 11, 44: 23, 45: 24, 46: 25, 47: 61, 48: 62, 49: 63, 50: 64, 51: 72, 52: 65, 53: 66, 54: 67, 55: 68, 56: 69, 57: 70, 58: 71, 59: 73, 60: 74, 61: 75, 62: 76, 63: 77 } ],
  "novecento": [ {}, { 3: "postimpressionismo/52", 4: "postimpressionismo/53", 5: "postimpressionismo/54", 6: "postimpressionismo/55", 7: "postimpressionismo/56", 8: "postimpressionismo/57", 9: "postimpressionismo/58", 10: 3, 11: 4, 12: 5, 13: 6, 14: 7, 15: 8, 16: 9, 17: 10, 18: 11, 19: 12, 20: 13, 21: 14, 22: 15, 23: 16, 24: 17, 25: 18, 26: 19, 27: 20, 28: 21, 29: 22, 30: 23, 31: 24, 32: 25, 33: 26, 34: 27, 35: 28, 36: 29, 37: 30, 38: 31, 39: 32, 40: 33, 41: 34, 42: 35, 43: 36, 44: 37, 45: 38, 46: 39, 47: 40, 48: 41, 49: 42, 50: 43, 51: 44, 52: 45, 53: 46, 54: 47, 55: 48, 56: 49, 57: 50, 58: 51, 59: 52, 60: 53, 61: 54, 62: 55, 63: 56, 64: 57, 65: 58, 66: 59, 67: 60, 68: 61, 69: 62, 70: 63, 71: 64, 72: 65, 73: 66, 74: 67, 75: 68, 76: 69, 77: 70, 78: 71, 79: 72, 80: 73, 81: 74, 82: 75, 83: 76, 84: 77, 85: 78, 86: 79, 87: 80, 88: 81, 89: 82, 90: 83, 91: 84, 92: 85, 93: 86, 94: 87, 95: 88, 96: 89, 97: 90, 98: 91, 99: 92, 100: 93, 101: 94, 102: 95, 103: 96, 104: 97, 105: 98, 106: 99, 107: 100, 108: 101, 109: 102, 110: 103, 111: 104, 112: 105, 113: 106, 114: 107, 115: 108, 116: 109, 117: 110, 118: 111, 119: 112, 120: 113, 121: 114, 122: 115, 123: 116, 124: 117, 125: 118, 126: 119, 192: 120, 193: 121, 194: 122, 195: 123, 196: 124, 127: "dopoguerra/3", 128: "dopoguerra/4", 129: "dopoguerra/5", 130: "dopoguerra/6", 131: "dopoguerra/7", 132: "dopoguerra/8", 133: "dopoguerra/9", 134: "dopoguerra/10", 135: "dopoguerra/11", 136: "dopoguerra/12", 137: "dopoguerra/13", 138: "dopoguerra/14", 139: "dopoguerra/15", 140: "dopoguerra/16", 141: "dopoguerra/17", 142: "dopoguerra/18", 143: "dopoguerra/19", 144: "dopoguerra/20", 145: "dopoguerra/21", 146: "dopoguerra/22", 147: "dopoguerra/23", 148: "dopoguerra/24", 149: "dopoguerra/25", 150: "dopoguerra/26", 151: "dopoguerra/27", 152: "dopoguerra/28", 153: "dopoguerra/29", 154: "dopoguerra/30", 155: "dopoguerra/31", 156: "dopoguerra/32", 157: "dopoguerra/33", 158: "dopoguerra/34", 159: "dopoguerra/35", 160: "dopoguerra/36", 161: "dopoguerra/37", 162: "dopoguerra/38", 163: "dopoguerra/39", 164: "dopoguerra/40", 165: "dopoguerra/41", 166: "dopoguerra/42", 167: "dopoguerra/43", 168: "dopoguerra/44", 169: "dopoguerra/45", 170: "dopoguerra/46", 171: "dopoguerra/47", 172: "dopoguerra/48", 173: "dopoguerra/49", 174: "dopoguerra/50", 175: "dopoguerra/51", 176: "dopoguerra/52", 177: "dopoguerra/53", 178: "dopoguerra/54", 179: "dopoguerra/55", 180: "dopoguerra/56", 181: "dopoguerra/57", 182: "dopoguerra/58", 183: "dopoguerra/59", 184: "dopoguerra/60", 185: "dopoguerra/61", 186: "dopoguerra/62", 187: "dopoguerra/63", 188: "dopoguerra/64", 189: "dopoguerra/65", 190: "dopoguerra/66", 191: "dopoguerra/67" },
    /* 30/12/2026: ordine del libro (unità 14, pp. 409-464), 19 deviazioni, 41 slide nuove */
    { 3: 20, 4: 6, 5: 8, 6: 9, 7: 15, 8: 13, 9: 14, 10: 11, 11: 10, 13: 23, 14: 25, 15: 29, 16: 26, 17: 27, 18: 28, 19: 33, 20: 34, 21: 35, 22: 31, 23: 30, 24: 32, 25: 17, 26: 18, 27: 19, 28: 37, 29: 104, 30: 105, 31: 106, 32: 107, 33: 108, 34: 109, 35: 110, 36: 111, 37: 112, 38: 113, 39: 114, 40: 115, 41: 116, 42: 117, 43: 119, 44: 125, 45: 126, 46: 127, 47: 128, 48: 129, 49: 130, 50: 132, 51: 133, 52: 131, 53: 135, 54: 136, 55: 123, 56: 124, 57: 38, 58: 80, 59: 81, 60: 82, 61: 84, 62: 49, 63: 39, 64: 40, 66: 41, 67: 42, 68: 43, 69: 61, 70: 62, 71: 63, 72: 64, 73: 45, 74: 46, 75: 47, 76: 44, 77: 48, 78: 83, 79: 85, 80: 52, 81: 54, 82: 55, 83: 56, 84: 57, 85: 53, 86: 58, 87: 60, 88: 50, 89: 51, 90: 66, 91: 143, 92: 149, 93: 150, 94: 68, 95: 69, 96: 70, 97: 71, 98: 72, 99: 73, 100: 75, 101: 78, 102: 74, 103: 77, 104: 67, 105: 79, 106: 88, 107: 89, 108: 90, 109: 91, 110: 92, 111: 93, 112: 94, 113: 95, 114: 96, 115: 98, 116: 97, 117: 140, 118: 141, 119: 142, 120: 161, 121: 162, 122: 163, 123: 164, 124: 165 },
  /* 31/12/2026: «Entra in Villa Savoye» (154), modello 3D */
  { 154: 155, 155: 156, 156: 157, 157: 158, 158: 159, 159: 160, 160: 161, 161: 162, 162: 163, 163: 164, 164: 165, 165: 166 } ],
  /* 31/12/2026: ordine del libro (unità 15, pp. 471-505), dodici deviazioni, slide nuove */
  "dopoguerra": [ {}, { 2: 3, 3: 13, 4: 14, 5: 15, 6: 17, 7: 16, 8: 18, 9: 21, 10: 22, 11: 23, 12: 29, 13: 30, 14: 31, 15: 35, 16: 36, 17: 37, 18: 38, 19: 39, 20: 32, 21: 33, 22: 79, 23: 80, 24: 81, 25: 82, 26: 83, 27: 84, 28: 74, 29: 75, 30: 76, 31: 85, 32: 67, 33: 69, 34: 70, 35: 71, 36: 68, 37: 65, 38: 44, 39: 45, 40: 46, 41: 52, 42: 53, 43: 54, 44: 49, 45: 91, 46: 86, 47: 88, 48: 89, 49: 90, 50: 92, 51: 93, 52: 94, 53: 95, 54: 98, 55: 99, 56: 96, 57: 97, 58: 100, 59: 101, 60: 102, 61: 103, 62: 104, 63: 105, 64: 106, 65: 107, 66: 108, 67: 109, 68: 121, 69: 122, 70: 123, 71: 124, 72: 125 } ],
  /* 28/12/2026: Egitto nell’ordine del libro (unità 2), sei deviazioni, slide nuove */
  "egitto": [ {}, { 2: 6, 3: 15, 4: 16, 5: 17, 6: 19, 7: 130, 8: 131, 9: 132, 10: 133, 11: 134, 12: 135, 13: 136, 14: 137, 15: 138, 16: 139, 17: 140, 18: 141, 19: 142, 20: 143, 21: 144, 22: 145, 23: 146, 24: 147, 25: 148, 26: 149, 27: 150, 28: 151, 29: 152, 30: 153, 31: 154, 32: 155, 33: 156, 34: 126, 35: 127, 36: 157, 37: 129, 38: 158, 39: 159, 40: 160, 41: 161, 42: 162, 43: 163, 44: 164, 45: 165, 46: 166, 47: 167, 48: 172, 49: 118, 50: 175, 51: 176, 52: 177, 53: 178, 54: 179, 55: 180, 56: 181, 57: 182, 58: 183, 59: 184, 60: 185, 61: 186, 62: 187, 63: 188, 64: 189, 65: 190, 66: 191, 67: 192, 68: 193, 69: 194, 70: 195, 71: 196, 72: 197, 73: 168, 74: 169, 75: 170, 76: 171, 77: 173, 78: 174, 79: 69, 80: 70, 81: 71, 82: 72, 83: 73, 84: 74, 85: 75, 86: 76, 87: 77, 88: 78, 89: 79, 90: 80, 91: 81, 92: 82, 93: 83, 94: 84, 95: 85, 96: 86, 97: 87, 98: 88, 99: 89, 100: 91, 101: 92, 102: 93, 103: 94, 104: 95, 105: 96, 106: 97, 107: 98, 108: 99, 109: 100, 110: 101, 111: 102, 112: 103, 113: 46, 114: 47, 115: 48, 116: 49, 117: 51, 118: 53, 119: 54, 120: 55, 121: 56, 122: 57, 123: 60, 124: 65, 125: 66, 126: 64, 127: 198, 128: 202, 129: 203, 130: 213, 131: 207, 132: 200, 133: 204, 134: 205, 135: 206, 136: 208, 137: 209, 138: 210, 139: 211, 140: 212, 141: 215, 142: 219, 143: 216, 144: 220, 145: 217, 146: 223, 147: 224, 148: 222, 149: 227, 150: 228, 151: 229, 152: 21, 153: 32, 154: 33, 155: 24, 156: 28, 157: 23, 158: 36, 159: 37, 160: 38, 161: 39, 162: 40, 163: 41, 164: 42, 165: 43, 166: 44, 167: 45, 168: 27, 169: 116, 170: 117, 171: 119, 172: 120, 173: 121, 174: 122, 175: 123, 176: 124, 177: 105, 178: 109, 179: 113, 180: 68, 181: 52, 182: 59, 183: 61, 184: 62, 185: 63, 186: 35, 187: 11, 188: 7, 189: 2, 190: 14, 191: 9, 192: 29, 193: 34, 194: 106, 195: 111, 196: 115, 197: 125, 198: 199, 199: 225 },
  /* 28/12/2026: slide unite come chiesto dal docente (linea del tempo, piramidi, Sfinge, sala ipostila), tolte la 2 e le ricostruzioni ripetute */
  { 2: 1, 3: 2, 4: 3, 5: 3, 6: 4, 7: 4, 8: 4, 9: 4, 10: 5, 11: 5, 12: 5, 13: 6, 14: 7, 15: 8, 16: 9, 17: 10, 18: 11, 19: 12, 20: 13, 21: 14, 22: 15, 23: 16, 24: 16, 25: 16, 26: 16, 27: 17, 28: 18, 29: 18, 30: 18, 31: 19, 32: 20, 33: 20, 34: 20, 35: 20, 36: 21, 37: 22, 38: 23, 39: 24, 40: 25, 41: 26, 42: 27, 43: 28, 44: 29, 45: 30, 46: 31, 47: 36, 48: 32, 49: 33, 50: 34, 51: 35, 52: 35, 53: 35, 54: 35, 55: 33, 56: 36, 57: 36, 58: 36, 59: 36, 60: 36, 61: 37, 62: 38, 63: 39, 64: 40, 65: 41, 66: 36, 67: 42, 68: 33, 69: 43, 70: 44, 71: 45, 72: 46, 73: 47, 74: 48, 75: 49, 76: 50, 77: 51, 78: 52, 79: 53, 80: 54, 81: 55, 82: 56, 83: 57, 84: 58, 85: 59, 86: 60, 87: 61, 88: 62, 89: 63, 90: 64, 91: 65, 92: 66, 93: 67, 94: 68, 95: 69, 96: 70, 97: 71, 98: 72, 99: 73, 100: 74, 101: 75, 102: 76, 103: 77, 104: 78, 105: 79, 106: 79, 107: 80, 108: 81, 109: 82, 110: 83, 111: 84, 112: 85, 113: 86, 114: 87, 115: 88, 116: 89, 117: 90, 118: 90, 119: 91, 120: 92, 121: 93, 122: 94, 123: 95, 124: 96, 125: 97, 126: 98, 127: 99, 128: 100, 129: 101, 130: 102, 131: 103, 132: 104, 133: 105, 134: 106, 135: 107, 136: 108, 137: 109, 138: 110, 139: 111, 140: 112, 141: 113, 142: 114, 143: 115, 144: 116, 145: 117, 146: 118, 147: 119, 148: 120, 149: 121, 150: 122, 151: 123, 152: 124, 153: 125, 154: 126, 155: 127, 156: 128, 157: 129, 158: 130, 159: 131, 160: 132, 161: 133, 162: 134, 163: 135, 164: 136, 165: 137, 166: 138, 167: 139, 168: 140, 169: 141, 170: 142, 171: 143, 172: 144, 173: 145, 174: 146, 175: 147, 176: 148, 177: 149, 178: 150, 179: 151, 180: 152, 181: 153, 182: 154, 183: 155, 184: 156, 185: 157, 186: 158, 187: 159, 188: 160, 189: 161, 190: 162, 191: 163, 192: 164, 193: 165, 194: 166, 195: 167, 196: 168, 197: 169, 198: 170, 199: 171, 200: 172, 201: 173, 202: 174, 203: 175, 204: 176, 205: 177, 206: 178, 207: 179, 208: 180, 209: 181, 210: 182, 211: 183, 212: 184, 213: 185, 214: 186, 215: 187, 216: 188, 217: 189, 218: 190, 219: 191, 220: 192, 221: 193, 222: 194, 223: 195, 224: 196, 225: 197, 226: 198, 227: 199, 228: 200, 229: 201, 230: 202, 231: 203, 232: 204, 233: 205 },
  /* 28/12/2026: tomba di Nefertari: pagine unite, il restauro è una deviazione */
  { 171: 174, 172: 171, 173: 172, 174: 173, 175: 173, 176: 173, 177: 175, 178: 175, 179: 176, 180: 176, 181: 176, 182: 176, 183: 176, 184: 176, 185: 177, 186: 177, 187: 177, 188: 177, 189: 177, 190: 177, 191: 176, 192: 176, 193: 178, 194: 179, 195: 180, 196: 181, 197: 182, 198: 183, 199: 184, 200: 185, 201: 186, 202: 187, 203: 188, 204: 189, 205: 190 },
  /* 28/12/2026: scoperta di Tutankhamon: pagine unite */
  { 108: 107, 109: 108, 110: 109, 111: 110, 112: 111, 113: 112, 114: 113, 115: 114, 116: 115, 117: 115, 118: 116, 119: 117, 120: 118, 121: 118, 122: 119, 123: 119, 124: 119, 125: 120, 126: 121, 127: 122, 128: 123, 129: 124, 130: 125, 131: 126, 132: 127, 133: 128, 134: 128, 135: 129, 136: 130, 137: 131, 138: 132, 139: 133, 140: 134, 141: 135, 142: 136, 143: 137, 144: 138, 145: 139, 146: 140, 147: 141, 148: 142, 149: 143, 150: 144, 151: 145, 152: 146, 153: 147, 154: 148, 155: 149, 156: 150, 157: 151, 158: 152, 159: 153, 160: 154, 161: 155, 162: 156, 163: 157, 164: 158, 165: 159, 166: 160, 167: 161, 168: 162, 169: 163, 170: 164, 171: 165, 172: 166, 173: 167, 174: 168, 175: 169, 176: 170, 177: 171, 178: 172, 179: 173, 180: 174, 181: 175, 182: 176, 183: 177, 184: 178, 185: 179, 186: 180, 187: 181, 188: 182, 189: 183, 190: 184 },
  /* 28/12/2026: Karnak unito, volto di Tutankhamon senza doppioni */
  { 40: 36, 41: 40, 42: 41, 43: 42, 44: 43, 45: 44, 46: 45, 47: 46, 48: 47, 49: 48, 50: 49, 51: 50, 52: 51, 53: 52, 54: 53, 55: 54, 56: 55, 57: 56, 58: 57, 59: 58, 60: 59, 61: 60, 62: 61, 63: 62, 64: 63, 65: 64, 66: 65, 67: 66, 68: 67, 69: 68, 70: 69, 71: 70, 72: 71, 73: 72, 74: 73, 75: 74, 76: 75, 77: 76, 78: 77, 79: 78, 80: 79, 81: 80, 82: 81, 83: 82, 84: 83, 85: 84, 86: 85, 87: 86, 88: 87, 89: 88, 90: 89, 91: 90, 92: 91, 93: 92, 94: 93, 95: 94, 96: 95, 97: 96, 98: 97, 99: 98, 100: 99, 101: 100, 102: 101, 103: 102, 104: 103, 105: 104, 106: 105, 107: 106, 108: 107, 109: 108, 110: 109, 111: 110, 112: 111, 113: 112, 114: 113, 115: 114, 116: 115, 117: 116, 118: 117, 119: 118, 120: 119, 121: 120, 122: 121, 123: 122, 124: 123, 125: 124, 126: 125, 127: 126, 128: 127, 129: 128, 130: 129, 131: 130, 132: 131, 133: 132, 134: 133, 135: 134, 136: 135, 137: 136, 138: 137, 139: 138, 140: 139, 141: 140, 142: 141, 143: 142, 144: 143, 145: 144, 146: 145, 147: 146, 148: 147, 149: 148, 150: 149, 151: 150, 152: 151, 153: 152, 154: 153, 155: 153, 156: 154, 157: 155, 158: 156, 159: 157, 160: 157, 161: 158, 162: 159, 163: 160, 164: 161, 165: 162, 166: 163, 167: 164, 168: 165, 169: 166, 170: 167, 171: 168, 172: 169, 173: 170, 174: 171, 175: 172, 176: 173, 177: 174, 178: 175, 179: 176, 180: 177, 181: 178, 182: 179, 183: 180, 184: 181 } ],
  "arte-paleocristiana": [
  { 21: 22, 22: 23, 23: 24, 24: 25, 25: 26, 26: 27, 27: 28, 28: 29, 29: 30, 30: 31, 31: 32, 32: 33, 33: 34, 34: 35, 35: 36, 36: 37, 37: 38, 38: 39, 39: 40, 40: 41, 41: 42, 42: 43, 43: 44, 44: 45, 45: 46, 46: 47, 47: 21 },
  { 22: 24, 23: 25, 24: 26, 25: 27, 26: 28, 27: 29, 28: 30, 29: 31, 30: 32, 31: 33, 32: 34, 33: 35, 34: 36, 35: 37, 36: 38, 37: 39, 38: 40, 39: 41, 40: 42, 41: 43, 42: 44, 43: 45, 44: 46, 45: 47, 46: 48, 47: 49, 48: 83, 49: 84, 50: 85, 51: 86, 52: 87, 53: 88, 54: 89, 55: 90, 56: 91, 57: 92, 58: 93, 59: 94, 60: 95, 61: 50, 62: 51, 63: 52, 64: 53, 65: 54, 66: 55, 67: 56, 68: 57, 69: 58, 70: 59, 71: 61, 72: 62, 73: 63, 74: 64, 75: 65, 76: 66, 77: 67, 78: 68, 79: 69, 80: 70, 81: 71, 82: 72, 83: 73, 84: 74, 85: 75, 86: 76, 87: 77, 88: 78, 89: 79, 90: 80, 91: 81, 92: 82, 93: 96, 94: 97, 95: 98, 96: 99, 97: 100, 98: 101, 99: 102, 100: 103, 101: 104, 102: 105, 103: 106, 104: 107, 105: 108 },
  /* 28/12/2026: ordine del libro, capitoli nuovi, Santa Sofia come deviazione */
  { 9: 10, 10: 11, 11: 12, 12: 13, 13: 14, 14: 15, 15: 16, 16: 17, 17: 18, 18: 19, 19: 20, 20: 21, 21: 22, 22: 32, 23: 33, 24: 30, 25: 34, 26: 35, 27: 36, 28: 37, 29: 39, 30: 40, 31: 41, 32: 42, 33: 43, 34: 44, 35: 45, 36: 46, 37: 47, 38: 48, 39: 49, 40: 50, 41: 51, 42: 52, 43: 53, 44: 54, 45: 55, 46: 56, 47: 57, 48: 58, 49: 59, 50: 24, 51: 25, 52: 26, 53: 27, 54: 28, 55: 71, 56: 75, 57: 76, 58: 77, 59: 78, 60: 79, 61: 80, 62: 81, 63: 82, 64: 83, 65: 84, 66: 85, 67: 86, 68: 87, 69: 88, 70: 89, 71: 90, 72: 91, 73: 92, 74: 93, 75: 94, 76: 95, 77: 96, 78: 97, 79: 98, 80: 99, 81: 100, 82: 101, 83: 111, 84: 112, 85: 113, 86: 114, 87: 115, 88: 116, 89: 117, 90: 118, 91: 119, 92: 120, 93: 121, 94: 122, 95: 123, 96: 129, 97: 130, 98: 131, 99: 65, 100: 66, 101: 69, 102: 74, 103: 106, 104: 107, 105: 109, 106: 124, 107: 132, 108: 133 },
  /* 29/12/2026: ordine del libro (unità 5, pp. 101-117), dodici deviazioni, 13 slide nuove */
  { 2: 3, 3: 4, 4: 5, 5: 33, 6: 40, 7: 41, 8: 42, 9: 35, 10: 37, 11: 43, 12: 44, 13: 45, 14: 46, 15: 47, 16: 36, 17: 39, 18: 48, 19: 49, 20: 50, 21: 38, 22: 51, 23: 2, 24: 7, 25: 8, 26: 6, 27: 10, 28: 9, 29: 11, 30: 12, 31: 18, 32: 19, 33: 20, 34: 21, 35: 22, 36: 23, 37: 24, 38: 31, 39: 32, 40: 25, 41: 26, 42: 28, 43: 29, 44: 27, 45: 30, 46: 53, 47: 54, 48: 55, 49: 56, 50: 57, 51: 58, 52: 59, 53: 60, 54: 63, 55: 64, 56: 61, 57: 62, 58: 65, 59: 66, 60: 68, 61: 69, 62: 75, 63: 76, 64: 77, 65: 78, 66: 79, 67: 80, 68: 83, 69: 81, 70: 82, 71: 84, 72: 85, 73: 86, 74: 88, 75: 89, 76: 90, 77: 91, 78: 92, 79: 93, 80: 94, 81: 95, 82: 96, 83: 97, 84: 98, 85: 99, 86: 100, 87: 101, 88: 102, 89: 103, 90: 104, 91: 105, 92: 106, 93: 107, 94: 108, 95: 109, 96: 110, 97: 111, 98: 112, 99: 113, 100: 114, 101: 115, 102: 116, 103: 117, 104: 118, 105: 121, 106: 135, 107: 136, 108: 137, 109: 138, 110: 120, 111: 122, 112: 123, 113: 124, 114: 125, 115: 126, 116: 127, 117: 128, 118: 129, 119: 130, 120: 131, 121: 132, 122: 133, 123: 134, 124: 142, 125: 140, 126: 143, 127: 144, 128: 145, 129: 70, 130: 71, 131: 72, 132: 73, 133: 74 },
  /* 29/12/2026: nuova slide «La Cappella Palatina in 3D» (140) */
  { 140: 141, 141: 142, 142: 143, 143: 144, 144: 145, 145: 146, 146: 147 }
] };

/* Punto di lettura di Studio («studio-<lezione>» = numero di slide, «studio-r-<lezione>» = tabelle di RINUMERATE già applicate).
   Se nel frattempo la lezione è stata rinumerata, il punto si aggiorna una volta sola. Senza «r» (salvataggi prima del 27/12/2026)
   non si sa quale numerazione valesse: il numero resta com’è. K = chiave della sezione (ARTE.chiave). Restituisce {id, n}. */
window.VERSIONE_STUDIO = id => { const t = window.RINUMERATE[id]; return !t ? 1 : Array.isArray(t) ? t.length : 1; };
window.PUNTO_STUDIO = (id, K) => {
  let n = 0, r = null;
  try { n = Number(localStorage.getItem(K('studio-' + id))) || 0; r = localStorage.getItem(K('studio-r-' + id)); } catch {}
  const t = window.RINUMERATE[id];
  if (!n || r === null || !Array.isArray(t)) return {id, n};
  for (const tab of t.slice(+r)) {
    const v = tab[n];
    if (typeof v === 'string') { const [altra, k] = v.split('/'); return {id: altra, n: +k}; }   // la slide è passata a un'altra lezione
    if (v) n = v;
  }
  return {id, n};
};
