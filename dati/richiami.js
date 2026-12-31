/* Richiami: quando una slide cita un'opera già vista, sotto la barra compare un tasto blu che riporta alla slide di quell'opera
   (lezioni/comune/richiami.js); da lì un tasto uguale torna indietro.
   Ogni riga: [prima slide, ultima slide, titolo, lezione di arrivo, slide di arrivo, titolo di arrivo].
   I numeri si ricavano dai titoli: dopo aver aggiunto o spostato slide esegui node verifiche/richiami.mjs --aggiorna */
window.RICHIAMI = {
  "arte-greca": [
    [50, 50, "Vitruvio", "etruschi-e-romani", 24, "Vitruvio"],
    [52, 52, "L’Uomo vitruviano", "cinquecento", 18, "Le proporzioni ideali"],
    [19, 19, "Kouros e statue egizie", "egitto", 77, "La statua di Micerino"],
    [86, 86, "Gli occhi", "arte-greca", 100, "L’Auriga di Delfi"],
    [126, 126, "Il chiasmo", "arte-greca", 110, "Il Doriforo di Policleto"],
    [117, 117, "Il Diadumeno", "arte-greca", 110, "Il Doriforo di Policleto"],
    [160, 160, "Il Laocoonte", "quattrocento", 9, "La scoperta del Laocoonte"],
    [167, 167, "Dall’arcaico all’ellenistico", "arte-greca", 22, "Il kouros"]
  ],
  "arte-paleocristiana": [
    [66, 66, "Cieli stellati nella storia", "egitto", 172, "Il cielo stellato"],
    [95, 95, "Il Pantheon", "etruschi-e-romani", 67, "Entra nel Pantheon"],
    [112, 112, "La Moschea Blu", "arte-paleocristiana", 89, "Santa Sofia"],
    [136, 136, "Un ottagono in Germania", "arte-paleocristiana", 80, "Dentro San Vitale"]
  ],
  "barocco": [
    [20, 20, "Simili e diversi", "barocco", 12, "San Lorenzo: una chiesa nascosta"],
    [52, 52, "La cupola", "quattrocento", 39, "La cupola in 3D"],
    [76, 76, "Caravaggio guarda Michelangelo", "cinquecento", 60, "La Pietà vaticana"],
    [82, 82, "Era già successo", "arte-greca", 160, "Il Laocoonte"],
    [83, 83, "Tre David", "cinquecento", 80, "Il David"],
    [100, 100, "La camera ottica", "neoclassicismo", 13, "La camera ottica"],
    [108, 108, "Gli ordini delle parrucche", "arte-greca", 48, "I tre ordini"]
  ],
  "cinquecento": [
    [18, 19, "Le proporzioni ideali", "arte-greca", 52, "L’Uomo vitruviano"],
    [42, 43, "Linea o sfumato?", "quattrocento", 140, "Il volto ideale"],
    [66, 68, "Panneggi e firma", "cinquecento", 11, "L'Annunciazione"],
    [87, 89, "Quattro David a confronto", "quattrocento", 52, "Il David di bronzo"],
    [128, 132, "La Creazione di Adamo", "arte-greca", 160, "Il Laocoonte"],
    [119, 122, "Eva e il peccato originale", "quattrocento", 111, "Adamo ed Eva"],
    [135, 141, "Il Giudizio universale", "gotico", 121, "La Cappella degli Scrovegni"],
    [142, 144, "Corpi e censure", "cinquecento", 54, "Battaglia dei centauri"],
    [145, 150, "La Basilica di San Pietro", "quattrocento", 38, "La cupola più grande"],
    [165, 169, "La Deposizione", "cinquecento", 60, "La Pietà vaticana"],
    [214, 214, "Verso il cielo", "cinquecento", 208, "La Trasfigurazione"],
    [223, 225, "La Pala Pesaro", "quattrocento", 81, "La Pala di Brera"],
    [259, 259, "Due Deposizioni", "cinquecento", 165, "La Deposizione"],
    [260, 260, "Due Deposizioni", "cinquecento", 165, "La Deposizione"],
    [247, 248, "La Rotonda di Palladio", "etruschi-e-romani", 65, "Il Pantheon"],
    [251, 251, "Il Teatro Olimpico", "etruschi-e-romani", 56, "Il teatro"],
    [252, 252, "Strade che ingannano", "quattrocento", 129, "Sembra o è?"],
    [275, 275, "Da dove viene questa forma?", "sumeri", 70, "La ziqqurat di Babilonia"],
    [255, 256, "Le Nozze di Cana", "cinquecento", 41, "La Gioconda"],
    [265, 265, "L’Ultima Cena di Tintoretto", "cinquecento", 31, "L'Ultima Cena di Leonardo"]
  ],
  "etruschi": [
    [9, 11, "Il tempio etrusco", "arte-greca", 140, "Il Partenone"],
    [14, 15, "Gli ordini architettonici", "arte-greca", 48, "I tre ordini"],
    [23, 24, "La Tomba del Tuffatore", "etruschi", 20, "La Tomba dei Leopardi"],
    [26, 26, "Il canopo", "egitto", 105, "La tomba di Tutankhamon"],
    [32, 36, "L’Apollo di Veio", "arte-greca", 28, "Il sorriso arcaico"],
    [40, 43, "Dal volto ideale al ritratto romano", "arte-greca", 110, "Il Doriforo di Policleto"]
  ],
  "etruschi-e-romani": [
    [18, 18, "Tutankhamon e il Fayum", "egitto", 96, "La Maschera di Tutankhamon"],
    [25, 25, "Il capitello corinzio", "arte-greca", 56, "La leggenda del capitello corinzio"],
    [67, 67, "Entra nel Pantheon", "etruschi-e-romani", 65, "Il Pantheon"],
    [68, 68, "Una sfera perfetta", "arte-paleocristiana", 89, "Santa Sofia"],
    [82, 82, "Rilievi a confronto", "etruschi-e-romani", 77, "La Colonna Traiana"],
    [84, 84, "Augusto, il primo imperatore", "arte-greca", 110, "Il Doriforo di Policleto"]
  ],
  "gotico": [
    [5, 5, "Come funziona un arco", "etruschi-e-romani", 29, "L’arco"],
    [38, 38, "Monet dipinge la cattedrale", "ottocento", 36, "Stesso soggetto, luce diversa"],
    [63, 63, "Un cielo stellato", "arte-paleocristiana", 59, "Un cielo di mosaico"],
    [78, 78, "Piazza San Marco", "arte-paleocristiana", 70, "San Marco a Venezia"],
    [117, 117, "La croce intera", "gotico", 107, "La croce di Giotto"]
  ],
  "neoclassicismo": [
    [13, 13, "La camera ottica", "barocco", 100, "La camera ottica"],
    [20, 20, "Due modi di fare un giardino", "barocco", 34, "La Reggia di Venaria"],
    [22, 22, "Il Colosseo di Piranesi", "etruschi-e-romani", 59, "Entra nel Colosseo"],
    [31, 31, "Ercole e Lica", "arte-greca", 160, "Il Laocoonte"],
    [36, 36, "Cronaca o eroe?", "cinquecento", 60, "La Pietà vaticana"],
    [37, 37, "Bonaparte, eroe a cavallo", "etruschi-e-romani", 86, "Marco Aurelio a cavallo"],
    [40, 40, "Napoleone come un dio", "arte-greca", 95, "Zeus o Poseidone?"],
    [42, 42, "Un modello del Rinascimento", "cinquecento", 170, "La Scuola di Atene"]
  ],
  "ottocento": [
    [47, 47, "Le grandi Ninfee", "ottocento", 45, "Le ninfee"],
    [50, 50, "Colazione sull'erba", "cinquecento", 240, "Amor sacro e Amor profano"],
    [74, 74, "La Porta dell'Inferno", "quattrocento", 26, "La Porta del Paradiso"],
    [76, 76, "Il Pensatore", "ottocento", 74, "La Porta dell'Inferno"]
  ],
  "postimpressionismo": [
    [14, 14, "Lo stesso fiume, due stili", "ottocento", 34, "La Grenouillère"],
    [22, 22, "Una montagna, due pittori", "postimpressionismo", 21, "La montagna Sainte-Victoire"],
    [25, 25, "I manifesti", "ottocento", 52, "Manet e il Giappone"],
    [32, 32, "Le onde", "neoclassicismo", 80, "La Grande Onda"],
    [47, 47, "Gli iris", "postimpressionismo", 48, "Van Gogh e il Giappone"],
    [64, 64, "L'urlo", "novecento", 22, "L'urlo"]
  ],
  "preistoria": [
    [85, 85, "Veneri di palloncino", "preistoria", 80, "La Venere di Hohle Fels"]
  ],
  "quattrocento": [
    [9, 9, "La scoperta del Laocoonte", "arte-greca", 160, "Il Laocoonte"],
    [11, 11, "Vitruvio e l’architettura antica", "arte-greca", 50, "Vitruvio"],
    [33, 33, "Un buco nel tetto", "etruschi-e-romani", 66, "La cupola del Pantheon"],
    [35, 35, "Cupole famose", "etruschi-e-romani", 65, "Il Pantheon"],
    [27, 27, "Una porta che ispira", "ottocento", 74, "La Porta dell'Inferno"],
    [53, 53, "Il contrapposto", "arte-greca", 112, "Il chiasmo"],
    [59, 59, "Il modello antico", "etruschi-e-romani", 86, "Marco Aurelio a cavallo"],
    [70, 70, "Giotto e Masaccio", "gotico", 121, "La Cappella degli Scrovegni"],
    [112, 112, "Due Ultime Cene", "cinquecento", 31, "L'Ultima Cena di Leonardo"],
    [135, 135, "Una posa antica", "quattrocento", 53, "Il contrapposto"],
    [139, 139, "Eva e Venere", "quattrocento", 67, "La cacciata dal Paradiso"],
    [142, 142, "Venere oggi", "quattrocento", 134, "La nascita di Venere"],
    [83, 83, "Tremila anni di profili", "egitto", 168, "Il viaggio di Nefertari"],
    [132, 132, "Tre tempietti rotondi", "cinquecento", 157, "Lo Sposalizio della Vergine"],
    [109, 109, "Specchi che ingannano", "quattrocento", 101, "Lo specchio"]
  ],
  "novecento": [
    [7, 7, "Tanti puntini di colore", "postimpressionismo", 8, "Tanti puntini"],
    [15, 15, "Un cappello, due pittori", "ottocento", 59, "Le due sorelle"],
    [22, 22, "L'urlo", "postimpressionismo", 64, "L'urlo"],
    [30, 30, "Impressionismo ed Espressionismo", "ottocento", 35, "Impressione, levar del sole"],
    [56, 56, "Una figura alla volta", "novecento", 53, "Les Demoiselles d'Avignon"],
    [60, 60, "Le maschere africane", "novecento", 53, "Les Demoiselles d'Avignon"],
    [77, 77, "Guernica oggi", "novecento", 75, "Guernica"],
    [94, 94, "Come la Vittoria di Samotracia", "novecento", 93, "Forme uniche della continuità nello spazio"],
    [117, 117, "Composizione VIII", "novecento", 115, "Composizione VII"],
    [134, 134, "Una sedia uscita da un quadro", "novecento", 132, "Rosso, giallo, blu"],
    [135, 135, "Broadway Boogie-Woogie", "novecento", 132, "Rosso, giallo, blu"],
    [138, 138, "Teste di pietra, vere e false", "novecento", 60, "Le maschere africane"],
    [154, 154, "Entra in Villa Savoye", "novecento", 153, "Le Corbusier: i cinque punti"],
    [161, 161, "Un museo a spirale", "novecento", 160, "Una casa sopra la cascata"]
  ],
  "dopoguerra": [
    [4, 4, "Tutto può diventare arte", "novecento", 141, "Il ready-made"],
    [28, 28, "Cammina nel Grande Cretto", "dopoguerra", 27, "Un paese sotto il cemento"],
    [42, 42, "Joseph Kosuth: una e tre sedie", "novecento", 144, "René Magritte: questa non è una pipa"],
    [49, 49, "La Venere degli stracci", "neoclassicismo", 28, "Paolina Borghese come Venere"],
    [63, 63, "Cerchi di pietra, ieri e oggi", "preistoria", 95, "Stonehenge"],
    [78, 78, "Mostrami un Monet", "ottocento", 42, "Il giardino d'acqua"],
    [80, 80, "Warhol e Basquiat", "dopoguerra", 30, "Andy Warhol e Marilyn"],
    [86, 86, "Anselm Kiefer", "neoclassicismo", 55, "Viandante sul mare di nebbia"],
    [89, 89, "Un campo con i corvi", "postimpressionismo", 53, "Campo di grano con corvi"],
    [90, 90, "Il quadro di Van Gogh", "postimpressionismo", 53, "Campo di grano con corvi"],
    [99, 99, "Come una vetrata", "gotico", 48, "Il grande rosone"],
    [105, 105, "Una banana sul muro", "novecento", 141, "Il ready-made"],
    [111, 111, "I fratelli Castiglioni: idee semplici", "novecento", 141, "Il ready-made"],
    [118, 118, "Il Centre Pompidou in 3D", "dopoguerra", 117, "Un museo a rovescio"]
  ]
};
