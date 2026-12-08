/*
  CLASSI E LEZIONI
  ----------------
  "sitoLab": sito dei laboratori della classe, mostrato in una finestra senza bordi nella pagina della classe.
     "sitoLabFinestra": lo stesso sito passato attraverso questo sito (vedi _redirects), così la finestra
     si allunga fino a mostrare tutte le app. "sitoLabAltezza": "tutto" (tutte le app) o "schermo" (alta come lo schermo).
  "linea": posto del puntino sulla linea del tempo della home: [tappa, punto]
     tappa 0 = Preistoria → Arte paleocristiana, 1 = Medioevo → Cinquecento, 2 = Barocco → 2027
     punto da 0 (inizio della tappa) a 1 (fine).
  Ogni lezione sta in una cartella dentro  lezioni/  e compare nella pagina della classe
  indicata in "classe" (prima, seconda o terza).
  Per spostare una lezione in un'altra classe basta cambiare "classe" qui sotto
  (e, se vuoi, il link "← Classe" in alto a sinistra nel file index.html della lezione).
*/
window.CLASSI = [
  { id: "prima", copertina: "img/home/riace.webp",   n: "1ª", nome: "Prima",   periodo: "Dalla Preistoria all’arte paleocristiana",
    sitoLab: "https://prime111.netlify.app/", sitoLabFinestra: "/lab/prime/", sitoLabNome: "Laboratori delle prime", sitoLabAltezza: "tutto" },
  { id: "seconda", copertina: "img/home/david.webp", n: "2ª", nome: "Seconda", periodo: "Dal Medioevo al Cinquecento",
    sitoLab: "https://seconde2.netlify.app/", sitoLabFinestra: "/lab/seconde/", sitoLabNome: "Laboratori delle seconde", sitoLabAltezza: "tutto" },
  { id: "terza", copertina: "img/home/venere.webp?v=5",   n: "3ª", nome: "Terza",   periodo: "Dal Barocco al 2027",
    sitoLab: "https://pinocchiohm.netlify.app/", sitoLabNome: "Humument di Pinocchio", sitoLabAltezza: "schermo" },
];

window.LEZIONI = [
  {
    id: "preistoria", classe: "prima",
    titolo: "Preistoria",
    testo: "Da dove veniamo, quanto dura la preistoria, le prime capanne, le grotte di Altamira, Lascaux e Chauvet, le Veneri, i megaliti e Göbekli Tepe.",
    linea: [0, 0],
    cartella: "lezioni/preistoria/",
    copertina: "lezioni/preistoria/img/n/cover_venere.webp",
    info: ["107 slide", "Modelli 3D", "Testi in 7 lingue"],
  },
  {
    id: "sumeri", classe: "prima",
    titolo: "Sumeri",
    testo: "La Mezzaluna fertile, le prime città e la scrittura, l’epopea di Gilgamesh, le ziqqurat, lo Stendardo di Ur, la Porta di Ishtar e i Lamassu.",
    linea: [0, 0.17],
    cartella: "lezioni/sumeri/",
    copertina: "lezioni/sumeri/img/s6000_8d2781.webp",
    info: ["87 slide", "Modelli 3D"],
  },
  {
    id: "egitto", classe: "prima",
    titolo: "Egitto",
    testo: "La riscoperta dell’Egitto, la tomba di Tutankhamon, Abu Simbel, il Tempio di Amon, la Tomba di Nefertari e le piramidi di Giza.",
    linea: [0, 0.33],
    cartella: "lezioni/egitto/",
    copertina: "lezioni/egitto/img/s001_1.webp",
    info: ["198 slide"],
  },
  {
    id: "arte-greca", classe: "prima",
    titolo: "Arte greca",
    testo: "La Tomba del Tuffatore, la pittura e la scultura greca, l’Acropoli e il tempio, gli ordini architettonici e il capitello corinzio, i kouroi e le korai, i grandi bronzi, il Discobolo, i Bronzi di Riace e il Laocoonte.",
    linea: [0, 0.5],
    cartella: "lezioni/arte-greca/",
    copertina: "lezioni/arte-greca/img/s195_1.webp",
    info: ["118 slide"],
  },
  {
    id: "etruschi", classe: "prima",
    titolo: "Etruschi",
    testo: "Chi erano gli Etruschi, il tempio etrusco, le necropoli e le tombe dipinte, l’arco, i vasi e i riti funerari, la scultura.",
    linea: [0, 0.67],
    cartella: "lezioni/etruschi/",
    copertina: "lezioni/etruschi/img/e000_cdc5d3.webp",
    info: ["38 slide", "Testi in 7 lingue"],
  },
  {
    // Quest'anno con le seconde (siamo indietro). Di solito: classe "prima".
    id: "etruschi-e-romani", classe: "seconda", anche: ["prima"],
    titolo: "I Romani",
    testo: "Dalle tombe dipinte degli Etruschi alle strade, ai ponti e alle cupole dei Romani, fino ai mosaici d’oro di Bisanzio e di Ravenna.",
    linea: [0, 0.83],
    cartella: "lezioni/etruschi-e-romani/",
    copertina: "lezioni/etruschi-e-romani/img/s122_1.webp",
    info: ["79 slide", "Volte in 3D", "Testi in 7 lingue"],
  },
  {
    id: "quattrocento", classe: "seconda",
    titolo: "Il Quattrocento",
    sottotitolo: "Primo Rinascimento",
    testo: "Brunelleschi e la cupola di Firenze, la prospettiva, le porte del Battistero, Donatello, Masaccio, Paolo Uccello, Piero della Francesca, Mantegna, la pittura fiamminga e Botticelli.",
    linea: [1, 0.75],
    cartella: "lezioni/quattrocento/",
    copertina: "lezioni/quattrocento/img/i001.webp",
    info: ["114 slide", "Video", "Testi in 7 lingue"],
  },
  {
    // Quest'anno con le terze (siamo indietro). Di solito: classe "seconda".
    id: "cinquecento", classe: "terza", anche: ["seconda"],
    titolo: "Il Cinquecento",
    sottotitolo: "Tardo Rinascimento",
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
    testo: "Un secolo di rivoluzioni nell’arte: dai sogni dei simbolisti alle installazioni di oggi.",
    linea: [2, 0.75],
    cartella: "lezioni/novecento/",
    copertina: "lezioni/novecento/img/n049_e16f7d.webp",
    info: ["196 slide", "Video"],
  },
  {
    id: "arte-paleocristiana", classe: "seconda", anche: ["prima"],
    titolo: "Arte paleocristiana",
    testo: "",
    linea: [0, 1],
    cartella: "lezioni/arte-paleocristiana/",
    copertina: "lezioni/arte-paleocristiana/img/pastore.webp",
    info: ["105 slide"],
  },
];
