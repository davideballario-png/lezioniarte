/* Atlante delle operazioni artistiche (/atlante/operazioni.html): la storia dell'arte attraverso le azioni degli artisti.
   Complementare all'Atlante del tempo. Riusa solo contenuti già nel sito.

   Per aggiungere un'operazione o un esempio basta un oggetto in questo elenco:
   {
     id: "ripetere",                 // nell'indirizzo: /atlante/operazioni.html#ripetere
     verbo: "Ripetere",
     spiegazione: "…",               // breve, generale: che cosa fa chi compie l'operazione (testo redazionale)
     domanda: "…",                   // domanda aperta per la classe (testo redazionale)
     immagine: {lez, n, j},          // facoltativa: immagine della slide (j = numero dell'immagine, da 0); se manca, il primo esempio
     esempi: [                       // slide del sito che mostrano l'operazione
       {lez: "dopoguerra", n: 31, j: 0,
        frase: "…",                  // frase copiata dal testo o dalla didascalia della slide: è la prova dell'associazione
        verifica: "…",               // facoltativo: perché l'associazione va controllata (compare in «Da verificare»)
        epoca: "novecento",          // facoltativo: se l'opera non è dell'epoca della lezione (es. arte contemporanea nella Preistoria)
        materiale: "legno"}          // facoltativo: se il testo lo dice ma con parole non riconosciute in automatico
     ],
     laboratori: [{id: "seconde-modulo", verifica: "…"}]   // id del catalogo laboratori/laboratori.js
   }
   La verifica `node verifiche/operazioni.mjs` controlla che ogni frase sia davvero nella slide indicata
   e che laboratori e immagini esistano. Le opere di riferimento, le epoche, le classi, i materiali e i confronti
   si ricavano da soli (dati/indice.json, dati/catalogo.json, dati/lezioni.js). */
window.OPERAZIONI_EPOCHE = [
  {id: "preistoria", nome: "Preistoria", lezioni: ["preistoria"]},
  {id: "antichita", nome: "Antichità", lezioni: ["sumeri", "egitto", "arte-greca", "etruschi", "etruschi-e-romani"]},
  {id: "medioevo", nome: "Medioevo", lezioni: ["arte-paleocristiana", "gotico"]},
  {id: "moderna", nome: "Età moderna", lezioni: ["quattrocento", "cinquecento", "barocco"]},
  {id: "ottocento", nome: "Ottocento", lezioni: ["neoclassicismo", "ottocento", "postimpressionismo"]},
  {id: "novecento", nome: "Novecento e oggi", lezioni: ["novecento", "dopoguerra"]}
];
// Materiali riconosciuti nel testo della slide, nelle didascalie o nella scheda del catalogo.
window.OPERAZIONI_MATERIALI = [
  {id: "pietra", nome: "Pietra e marmo", parole: ["marmo", "pietra", "roccia", "tufo", "calcare", "massi", "sasso"]},
  {id: "metallo", nome: "Metallo", parole: ["bronzo", "acciaio", "oro", "argento", "ferro"]},
  {id: "legno", nome: "Legno", parole: ["legno", "tavola"]},
  {id: "avorio", nome: "Avorio e osso", parole: ["avorio", "osso", "ossa", "zanna"]},
  {id: "pittura", nome: "Pittura", parole: ["dipint", "olio su", "tempera", "affresco", "colore", "colori", "pittura", "pennell"]},
  {id: "vetro", nome: "Vetro e mosaico", parole: ["vetro", "vetrat", "tessere", "mosaic"]},
  {id: "carta", nome: "Carta, stampa e fotografia", parole: ["carta", "serigrafia", "stampa", "foto", "giornale", "inchiostro", "miniatur"]},
  {id: "tessuto", nome: "Tessuto", parole: ["tessut", "arazz", "stoffa", "filo", "tessere e intrecciare", "intrecciare"]},
  {id: "architettura", nome: "Architettura", parole: ["chiesa", "palazzo", "tempio", "cupola", "pianta", "arco", "archi", "facciata", "acquedott", "colonne"]},
  {id: "oggetti", nome: "Oggetti e installazioni", parole: ["installazione", "oggetti già fatti", "orologi", "lampadin", "ready-made"]}
];

window.OPERAZIONI = [
  {
    id: "ingrandire", verbo: "Ingrandire",
    spiegazione: "Rendere una figura o un oggetto più grande del vero, o più grande delle cose intorno. La grandezza attira lo sguardo e comunica importanza, potere, meraviglia.",
    domanda: "Quando una cosa è molto più grande di noi, che cosa proviamo? E chi decide che cosa merita di essere grande?",
    esempi: [
      {lez: "cinquecento", n: 80, frase: "Michelangelo scolpisce il David, una statua colossale alta più di 5 metri"},
      {lez: "egitto", n: 57, frase: "Davanti a ciascuno c’è una statua gigantesca di Ramses II nelle vesti del dio Osiride."},
      {lez: "sumeri", n: 46, frase: "il re si riconosce perché è la figura più grande"},
      {lez: "sumeri", n: 42, frase: "Gli occhi sono enormi, fatti di conchiglia e lapislazzuli."},
      {lez: "etruschi-e-romani", n: 91, j: 2, frase: "Costantino ha occhi enormi e lineamenti geometrici, quasi astratti."},
      {lez: "cinquecento", n: 261, frase: "la mano in primo piano diventa enorme"},
      {lez: "preistoria", n: 97, frase: "sette torri di massi enormi, impilati uno sull’altro e dipinti con colori fluorescenti", epoca: "novecento"}
    ],
    laboratori: []
  },
  {
    id: "rimpicciolire", verbo: "Rimpicciolire",
    spiegazione: "Rendere una figura molto piccola: per farla stare in uno spazio ridotto, per mostrare che è lontana, o per costringere chi guarda ad avvicinarsi.",
    domanda: "Perché un’immagine minuscola ci obbliga a guardare meglio? Ti è mai capitato di avvicinarti a qualcosa di piccolissimo?",
    esempi: [
      {lez: "preistoria", n: 77, j: 2, frase: "La Venere di Brassempouy, invece, è una minuscola testa d’avorio"},
      {lez: "quattrocento", n: 102, frase: "I tondi intorno allo specchio sono larghi meno di un centimetro!"},
      {lez: "quattrocento", n: 113, frase: "Dietro le colonne si vede una città con un fiume, ponti e minuscole persone."},
      {lez: "etruschi-e-romani", n: 100, frase: "È fatto con più di un milione di tessere minuscole."},
      {lez: "quattrocento", n: 106, frase: "Anche nelle miniature dei libri si trovano interni simili.", verifica: "La miniatura è una pittura di libri: «miniatura» non significa di per sé «piccola». Controllare che l’esempio sia adatto."},
      {lez: "arte-paleocristiana", n: 134, frase: "Prova anche tu a disegnare l’iniziale del tuo nome come un miniaturista.", verifica: "Stessa ambiguità di «miniatura»: il capolettera è piccolo rispetto al libro? Da valutare."}
    ],
    laboratori: []
  },
  {
    id: "ripetere", verbo: "Ripetere",
    spiegazione: "Usare più volte la stessa forma, la stessa immagine o lo stesso gesto. La ripetizione crea ritmo, mostra il movimento, oppure fa riflettere sulle immagini prodotte in serie.",
    domanda: "Un’immagine ripetuta cento volte diventa più forte o perde valore?",
    esempi: [
      {lez: "dopoguerra", n: 31, frase: "La stessa immagine viene ripetuta, ogni volta con colori diversi."},
      {lez: "novecento", n: 96, frase: "Le zampe, la coda e il guinzaglio sono ripetuti tante volte: come in una foto mossa, vediamo il movimento."},
      {lez: "dopoguerra", n: 39, frase: "Duecento banconote da un dollaro, tutte uguali, una accanto all'altra."},
      {lez: "dopoguerra", n: 44, frase: "Félix González-Torres appende due orologi uguali, uno accanto all'altro, sincronizzati."},
      {lez: "ottocento", n: 37, j: 1, frase: "Anche i covoni di grano diventano una serie."},
      {lez: "etruschi", n: 37, j: 0, frase: "Guarda il pelo della lupa: è fatto di riccioli tutti uguali."},
      {lez: "preistoria", n: 38, j: 1, frase: "Una fila di cavalli, grotta di Lascaux.", verifica: "La slide mostra una fila di cavalli ma non parla di ripetizione voluta: associazione interpretativa."}
    ],
    laboratori: [
      {id: "seconde-modulo"}, {id: "seconde-fiori-modulari"}, {id: "seconde-fiori-modulari-bn"}, {id: "seconde-fiori4"},
      {id: "seconde-trame"}, {id: "seconde-tappeto"}, {id: "seconde-fiori-di-fiori"}, {id: "prime-fiori-modulari"},
      {id: "studio-etruschi"}, {id: "studio-ottocento"}
    ]
  },
  {
    id: "cancellare", verbo: "Cancellare",
    spiegazione: "Togliere o coprire una parte già fatta per rifarla, cambiarla o lasciarne solo una traccia. Anche ciò che viene cancellato fa parte del lavoro.",
    domanda: "Che cosa si impara da ciò che un artista decide di cancellare?",
    esempi: [
      {lez: "novecento", n: 51, frase: "Picasso la fa posare più di ottanta volte, poi cancella il viso e lo ridipinge come una maschera."},
      {lez: "novecento", n: 72, frase: "Picasso sposta le figure, aggiunge e cancella."}
    ],
    laboratori: [{id: "pinocchio-humument"}]
  },
  {
    id: "nascondere", verbo: "Nascondere",
    spiegazione: "Rendere qualcosa poco visibile, o visibile solo a chi guarda con attenzione: una fonte di luce, un segno, una figura tra le altre.",
    domanda: "Perché un artista dovrebbe nascondere qualcosa proprio dentro l’opera che vuole mostrarci?",
    esempi: [
      {lez: "barocco", n: 84, frase: "con raggi dorati e luce che scende da una finestra nascosta"},
      {lez: "postimpressionismo", n: 36, frase: "Un angelo con le ali gialle si nasconde tra i fiori."},
      {lez: "dopoguerra", n: 15, frase: "In questi quadri compaiono volti, animali e segni magici, nascosti tra colori forti e linee nere."},
      {lez: "arte-paleocristiana", n: 44, frase: "La sua forma, con la barra di traverso, ricorda anche una croce nascosta."},
      {lez: "postimpressionismo", n: 20, frase: "Le forme geometriche nascoste nel quadro", verifica: "Qui le forme «nascoste» sono messe in evidenza dall’analisi: controllare che si tratti di una scelta dell’artista."}
    ],
    laboratori: [{id: "pinocchio-humument", verifica: "Nella consegna si copre tutto il resto della pagina: è un modo di nascondere, ma il laboratorio è pensato per cancellare e ricomporre."}]
  },
  {
    id: "rovesciare", verbo: "Rovesciare",
    spiegazione: "Capovolgere un’immagine o guardarla al contrario, come in uno specchio. Un’immagine rovesciata può rivelare un’altra figura o un altro modo di vedere.",
    domanda: "Che cosa cambia se giri un’immagine sottosopra? Prova con un disegno della classe.",
    esempi: [
      {lez: "cinquecento", n: 268, frase: "Alcuni sono reversibili: girati sottosopra, il cesto di frutta diventa un volto."},
      {lez: "barocco", n: 100, frase: "La luce entra dal foro e proietta l'immagine del paesaggio, capovolta."},
      {lez: "quattrocento", n: 101, frase: "Nello specchio vediamo la stanza al contrario"},
      {lez: "gotico", n: 79, frase: "Sembra quasi capovolto: il pieno sopra, il vuoto sotto."},
      {lez: "quattrocento", n: 29, frase: "Guardando dal buco, in uno specchio, il dipinto coincideva con il Battistero vero.", verifica: "Lo specchio rovescia l’immagine, ma la slide non lo dice: associazione interpretativa."}
    ],
    laboratori: [{id: "seconde-notan", verifica: "La consegna dice che il pezzo ritagliato «si ribalta all’esterno, specchiato»."}]
  },
  {
    id: "sovrapporre", verbo: "Sovrapporre",
    spiegazione: "Mettere una cosa sopra l’altra: figure, strati di colore, lettere, fasce di racconto. Ciò che sta sotto può restare visibile e dialogare con ciò che sta sopra.",
    domanda: "Che cosa si vede meglio quando due immagini sono una sopra l’altra? Che cosa si perde?",
    esempi: [
      {lez: "cinquecento", n: 18, frase: "Nell'Uomo vitruviano disegna il corpo in due posizioni sovrapposte"},
      {lez: "cinquecento", n: 42, frase: "sovrapponendo tante velature di colore quasi trasparente"},
      {lez: "sumeri", n: 46, frase: "Su entrambi i lati le scene sono divise in tre fasce orizzontali sovrapposte"},
      {lez: "arte-paleocristiana", n: 40, frase: "Due lettere greche intrecciate: X (chi) e P (rho)", verifica: "La slide dice «intrecciate»; la parola «sovrapposte» è nella slide seguente (41), che non ha immagini."},
      {lez: "preistoria", n: 43, frase: "le pareti sono coperte di incisioni e piccole pitture, una sull’altra"},
      {lez: "etruschi-e-romani", n: 41, j: 1, frase: "il canale correva su file di archi sovrapposti"}
    ],
    laboratori: [{id: "studio-preistoria"}]
  },
  {
    id: "trasformare", verbo: "Trasformare",
    spiegazione: "Far diventare una cosa un’altra: una figura in un albero, un vaso in un ritratto, un albero in linee. L’opera mostra il passaggio o il risultato.",
    domanda: "In quale momento una cosa smette di essere sé stessa e diventa un’altra?",
    esempi: [
      {lez: "barocco", n: 79, frase: "Bernini scolpisce il momento esatto della trasformazione."},
      {lez: "barocco", n: 80, frase: "Apollo e Dafne, le mani diventano rami."},
      {lez: "etruschi", n: 26, frase: "Così il vaso diventa un ritratto del morto."},
      {lez: "novecento", n: 130, frase: "Le curve diventano linee dritte, orizzontali e verticali."},
      {lez: "novecento", n: 150, frase: "Dipinge bagnanti sulla spiaggia trasformate in strane sculture, fatte di ossa e di sassi."},
      {lez: "preistoria", n: 84, j: 1, frase: "L’artista americano Jeff Koons ha trasformato le Veneri preistoriche in grandi sculture di acciaio lucido", epoca: "novecento"},
      {lez: "arte-greca", n: 62, frase: "La leggenda ci insegna che gli artisti greci osservavano la natura e la trasformavano in forme ordinate e regolari."},
      {lez: "cinquecento", n: 35, frase: "L'Ultima Cena di Leonardo è così famosa che viene copiata e trasformata di continuo", verifica: "Le trasformazioni sono di altri autori, in epoche successive: indicarlo in classe."}
    ],
    laboratori: [{id: "prime-raup"}, {id: "prime-kb-animazione"}, {id: "studio-arte-paleocristiana"}]
  },
  {
    id: "frammentare", verbo: "Frammentare",
    spiegazione: "Spezzare una forma in parti più piccole, o mostrarla da più lati nello stesso momento. L’insieme si riconosce ancora, ma va ricostruito con lo sguardo.",
    domanda: "Riconosci ancora una persona se la vedi a pezzi? Che cosa ti aiuta a ricomporla?",
    esempi: [
      {lez: "novecento", n: 38, frase: "Gli oggetti vengono scomposti in forme geometriche e mostrati da più punti di vista insieme."},
      {lez: "novecento", n: 49, j: 1, frase: "il viso è spezzato in tante faccette, come uno specchio rotto"},
      {lez: "novecento", n: 63, frase: "Qui il toro e il cavallo sono scomposti in forme taglienti."},
      {lez: "preistoria", n: 48, frase: "pezzi di parete dipinta sono appesi come sculture", epoca: "novecento", verifica: "È l’allestimento di Lascaux IV (2016) con copie della grotta: chiarire che non è un’operazione degli artisti preistorici."},
      {lez: "etruschi-e-romani", n: 88, j: 1, frase: "Nel cortile dei Musei Capitolini ci sono pezzi enormi: una testa, una mano con il dito alzato, un piede, un ginocchio.", verifica: "Il colosso è in frammenti perché è andato perduto, non per scelta dell’artista."}
    ],
    laboratori: [{id: "studio-etruschi-e-romani", verifica: "Nel mosaico si ritagliano tessere: frammentare per poi ricomporre."}]
  },
  {
    id: "ricomporre", verbo: "Ricomporre",
    spiegazione: "Rimettere insieme parti separate per formare un intero, nuovo o ritrovato: tessere, frammenti, ritagli, piccoli punti di colore.",
    domanda: "Quando rimetti insieme dei pezzi, l’opera torna quella di prima o diventa un’altra?",
    esempi: [
      {lez: "novecento", n: 85, j: 1, frase: "Il mandolino, lo spartito e la tromba sono scomposti e ricomposti."},
      {lez: "novecento", n: 142, frase: "Gli artisti Dada ritagliano foto, lettere e pezzi di giornale e li incollano insieme."},
      {lez: "etruschi-e-romani", n: 99, j: 2, frase: "Il mosaico si fa con piccoli pezzi di pietra, vetro o terracotta, le tessere, fissati nella malta."},
      {lez: "gotico", n: 31, frase: "Le vetrate sono fatte di tanti pezzi di vetro colorato tenuti insieme da strisce di piombo."},
      {lez: "postimpressionismo", n: 8, frase: "Da lontano i puntini si mescolano nei nostri occhi e diventano erba, cielo, volti."},
      {lez: "preistoria", n: 83, j: 3, frase: "Ricomposti, formano una statuetta alta circa 30 centimetri", verifica: "A ricomporre sono gli studiosi, non l’artista: distinguere in classe."},
      {lez: "sumeri", n: 56, frase: "è stata ricomposta con i frammenti ritrovati negli scavi di Babilonia", verifica: "Ricomposizione moderna, in museo: distinguere in classe."},
      {lez: "cinquecento", n: 73, frase: "I restauratori raccolsero quasi tutti i frammenti e ricomposero la statua.", verifica: "Ricomposizione dei restauratori dopo un danno: distinguere in classe."}
    ],
    laboratori: [{id: "pinocchio-humument"}, {id: "studio-etruschi-e-romani"}]
  },
  {
    id: "equilibrare", verbo: "Equilibrare",
    spiegazione: "Distribuire pesi, forme e colori perché nessuna parte prevalga del tutto: con la simmetria, con proporzioni misurate, con una posa che bilancia il corpo.",
    domanda: "Un’opera perfettamente equilibrata è sempre la più interessante?",
    esempi: [
      {lez: "arte-greca", n: 112, frase: "Spalle e fianchi si inclinano in direzioni opposte: questo equilibrio incrociato si chiama chiasmo"},
      {lez: "arte-greca", n: 113, frase: "Policleto scrisse un trattato, il Canone, con le regole delle proporzioni perfette"},
      {lez: "quattrocento", n: 53, frase: "Questa posa naturale si chiama contrapposto e viene dalla scultura greca."},
      {lez: "cinquecento", n: 60, frase: "dentro una forma piramidale che dà equilibrio e armonia"},
      {lez: "cinquecento", n: 247, frase: "La Rotonda è perfettamente simmetrica"},
      {lez: "quattrocento", n: 87, frase: "Piero le dispone per creare simmetrie tra una parete e l’altra."},
      {lez: "novecento", n: 132, frase: "Cerca l'equilibrio perfetto."}
    ],
    laboratori: [{id: "seconde-fiori-in-orbita"}, {id: "studio-arte-greca"}]
  },
  {
    id: "raccogliere", verbo: "Raccogliere",
    spiegazione: "Scegliere cose che esistono già, metterle insieme e conservarle: oggetti trovati, immagini, opere di altri. La scelta stessa diventa un gesto artistico.",
    domanda: "Un oggetto trovato può diventare arte? Che cosa cambia quando qualcuno lo sceglie e lo conserva?",
    esempi: [
      {lez: "novecento", n: 141, frase: "Marcel Duchamp prende oggetti già fatti e li mette in un museo"},
      {lez: "preistoria", n: 72, j: 2, frase: "Forse è il primo oggetto raccolto perché assomigliava a una faccia.", verifica: "La slide stessa dice «forse»: è un’ipotesi."},
      {lez: "ottocento", n: 41, frase: "Monet colleziona stampe giapponesi: le appende in tutta la casa."},
      {lez: "etruschi-e-romani", n: 8, j: 1, frase: "i Romani cominciarono ad apprezzare la pittura e la scultura greche e a collezionarle", verifica: "L’immagine è un dipinto dell’Ottocento che immagina i collezionisti romani: dirlo in classe."},
      {lez: "arte-greca", n: 56, frase: "La sua nutrice raccolse in un cesto i piccoli oggetti che lei amava e lo portò sulla sua tomba.", verifica: "È una leggenda raccontata da Vitruvio, e chi raccoglie non è un artista."}
    ],
    laboratori: []
  },
  {
    id: "cucire", verbo: "Cucire",
    spiegazione: "Unire parti con un filo, oppure intrecciare e tessere fili per formare una superficie con immagini e motivi.",
    domanda: "Che differenza c’è tra dipingere un’immagine e costruirla con i fili?",
    esempi: [
      {lez: "quattrocento", n: 146, j: 2, frase: "La dama e l’unicorno, arazzo, fine del Quattrocento.", verifica: "L’arazzo è tessuto, non cucito: «cucire» va inteso in senso largo."},
      {lez: "egitto", n: 134, j: 3, frase: "Tessuto con fiori di loto e geroglifici.", verifica: "La slide parla di moda egizia, non di cucito: associazione da valutare."},
      {lez: "preistoria", n: 76, frase: "sarebbe una delle più antiche prove dell’arte di intrecciare e tessere", verifica: "La slide presenta un’ipotesi («se fosse un berretto»)."}
    ],
    laboratori: []
  },
  {
    id: "isolare", verbo: "Isolare",
    spiegazione: "Separare una figura o un oggetto da ciò che ha intorno: al centro della scena, su un fondo uniforme, in un luogo nuovo. Ciò che è isolato attira tutta l’attenzione.",
    domanda: "Che cosa succede a un oggetto quotidiano se lo mettiamo da solo, al centro, sotto una luce?",
    esempi: [
      {lez: "cinquecento", n: 31, frase: "Cristo è isolato al centro e le linee del soffitto e degli arazzi convergono verso il suo volto."},
      {lez: "novecento", n: 141, j: 0, frase: "una ruota di bicicletta su uno sgabello", verifica: "Isolare l’oggetto dal suo uso è un’interpretazione del ready-made: la slide parla di scelta dell’artista."},
      {lez: "arte-paleocristiana", n: 72, frase: "L’interno è coperto da migliaia di metri quadrati di mosaici a fondo oro", verifica: "Il fondo oro separa le figure dallo spazio reale, ma la slide non lo dice."}
    ],
    laboratori: []
  },
  {
    id: "deformare", verbo: "Deformare",
    spiegazione: "Allungare, torcere o esagerare le forme rispetto al vero, per esprimere un’emozione, un movimento, un’idea di eleganza o di dolore.",
    domanda: "Una figura deformata può essere più vera di una figura corretta?",
    esempi: [
      {lez: "novecento", n: 65, frase: "Le figure sono deformate, i colori accesi e senza ombre."},
      {lez: "novecento", n: 78, frase: "nei «Tre danzatori», le figure erano deformate e angosciate"},
      {lez: "novecento", n: 93, frase: "Il corpo sembra deformato dal vento e dalla velocità."},
      {lez: "cinquecento", n: 261, frase: "Nella Madonna dal collo lungo le figure sono allungate in modo innaturale"},
      {lez: "cinquecento", n: 257, frase: "Nascono figure allungate, leggere oppure contorte e cariche di tensione"},
      {lez: "novecento", n: 32, j: 2, frase: "Kirchner esagera i colori fino a farli diventare quasi violenti.", verifica: "Qui si esagera il colore, non la forma."}
    ],
    laboratori: []
  },
  {
    id: "sottrarre", verbo: "Sottrarre",
    immagine: {lez: "dopoguerra", n: 52, j: 0},
    spiegazione: "Togliere materia per far apparire una forma: scolpire, scavare, incidere, raschiare. La figura nasce da ciò che viene tolto.",
    domanda: "Si può creare qualcosa togliendo invece di aggiungere?",
    esempi: [
      {lez: "cinquecento", n: 53, frase: "Per lui la scultura si fa «per via di levare», cioè togliendo"},
      {lez: "dopoguerra", n: 52, frase: "Scava dentro una trave di legno seguendo gli anelli, e ritrova l'albero giovane che c'era dentro."},
      {lez: "preistoria", n: 59, j: 1, frase: "Gli artisti hanno raschiato la parete per renderla più chiara"},
      {lez: "preistoria", n: 87, frase: "ci sono oltre 140.000 figure incise su più di 2.000 rocce dall’antico popolo dei Camuni"},
      {lez: "sumeri", n: 54, frase: "Il sigillo è una piccola pietra incisa."},
      {lez: "etruschi", n: 16, frase: "Dentro, le stanze sono scavate nel tufo, una pietra tenera, e imitano le case dei vivi"}
    ],
    laboratori: [{id: "seconde-notan", verifica: "Nel Notan si ritaglia una forma dal quadrato e la si ribalta: è anche un’operazione di sottrazione."}]
  }
];
