/* GALLERIA MODELLINI · un cartellino per ogni modello 3D del sito, in ordine di tempo.
   id: nome della miniatura (img/galleria/<id>.webp); n: nome; l: luogo; d: data o autore come nella lezione;
   lez + slide: dove si trova nella lezione (verificato da node verifiche/galleria.mjs);
   f: pagina del modello nella cartella della lezione, oppure g: file .glb mostrato da galleria/oggetto.html;
   e: epoca, a: area geografica, t: tipo di oggetto. Per ogni modello nuovo serve anche la miniatura: immagine trasparente larga circa 480 px. */
window.MODELLINI_FILTRI = {
  e: ["Preistoria", "Civiltà antiche", "Grecia e Roma", "Medioevo", "Quattrocento e Cinquecento", "Ottocento e Novecento"],
  a: ["Italia", "Europa", "Egitto", "Vicino Oriente", "Africa del Sud"],
  t: ["Sculture", "Vasi e oggetti", "Templi e chiese", "Tombe", "Teatri e piazze", "Case e città"]
};
window.MODELLINI = [
  { id: "makapansgat", n: "Sasso di Makapansgat", l: "Sudafrica", d: "circa 3 milioni di anni fa", lez: "preistoria", slide: 72, g: "/lezioni/preistoria/models/makapansgat-colori.glb", e: 0, a: 4, t: 1, nota: "Colori ricostruiti con Meshy AI" },
  { id: "hohlefels", n: "Venere di Hohle Fels", l: "Germania", d: "circa 40.000 anni fa", lez: "preistoria", slide: 80, g: "/lezioni/preistoria/models/hohlefels.glb", e: 0, a: 1, t: 0 },
  { id: "uomo-leone", n: "Uomo leone", l: "Germania", d: "circa 40.000 anni fa", lez: "preistoria", slide: 83, g: "/lezioni/preistoria/models/lionman.glb", e: 0, a: 1, t: 0 },
  { id: "willendorf", n: "Venere di Willendorf", l: "Austria", d: "circa 30.000 anni fa", lez: "preistoria", slide: 75, g: "/lezioni/preistoria/models/willendorf.glb", e: 0, a: 1, t: 0 },
  { id: "brassempouy", n: "Venere di Brassempouy", l: "Francia", d: "Paleolitico", lez: "preistoria", slide: 77, g: "/lezioni/preistoria/models/brassempouy.glb", e: 0, a: 1, t: 0 },
  { id: "stonehenge", n: "Stonehenge", l: "Inghilterra", d: "circa 2500 a.C.", lez: "preistoria", slide: 95, f: "stonehenge-3d.html", e: 0, a: 1, t: 2 },
  { id: "piramidi", n: "Dalla mastaba alla piramide", l: "Egitto", d: "Antico Regno", lez: "egitto", slide: 16, f: "piramidi-3d.html", e: 1, a: 2, t: 3 },
  { id: "cheope", n: "Piramide di Cheope", l: "Giza, Egitto", d: "circa 2585 a.C.", lez: "egitto", slide: 18, f: "cheope-3d.html", e: 1, a: 2, t: 3 },
  { id: "stendardo", n: "Stendardo di Ur", l: "Mesopotamia", d: "2500 a.C.", lez: "sumeri", slide: 47, g: "/lezioni/sumeri/modelli/stendardo.glb", e: 1, a: 3, t: 1 },
  { id: "ziqqurat-ur", n: "Ziqqurat di Ur", l: "Mesopotamia", d: "XXII secolo a.C.", lez: "sumeri", slide: 38, f: "app-ziqqurat-ur.html", e: 1, a: 3, t: 2 },
  { id: "atreo", n: "Tesoro di Atreo", l: "Micene, Grecia", d: "1500-1400 a.C.", lez: "arte-greca", slide: 11, f: "atreo-3d.html", e: 2, a: 1, t: 3 },
  { id: "karnak", n: "Tempio di Amon a Karnak", l: "Egitto", d: "Nuovo Regno", lez: "egitto", slide: 33, f: "karnak-3d.html", e: 1, a: 2, t: 2 },
  { id: "tutankhamon", n: "Maschera di Tutankhamon", l: "Egitto", d: "circa 1325 a.C.", lez: "egitto", slide: 98, g: "/lezioni/egitto/models/tutankhamun_gold_mask.glb", e: 1, a: 2, t: 0 },
  { id: "nefertari", n: "Tomba di Nefertari", l: "Valle delle Regine, Egitto", d: "circa 1290 a.C.", lez: "egitto", slide: 166, f: "nefertari-3d.html", e: 1, a: 2, t: 3 },
  { id: "lamassu", n: "Lamassu", l: "Dur-Sharrukin, Mesopotamia", d: "721-705 a.C.", lez: "sumeri", slide: 73, g: "/lezioni/sumeri/modelli/lamassu2.glb", e: 1, a: 3, t: 0, nota: "Modello 3D: Benoit Rogez, CC BY-NC 4.0" },
  { id: "tumulo", n: "Tumulo di Cerveteri", l: "Etruria, Italia", d: "VII-VI secolo a.C.", lez: "etruschi", slide: 18, f: "tumulo-3d.html", e: 1, a: 0, t: 3 },
  { id: "ziqqurat-babilonia", n: "Ziqqurat di Babilonia", l: "Mesopotamia", d: "VI secolo a.C.", lez: "sumeri", slide: 71, f: "app-ziqqurat-babilonia.html", e: 1, a: 3, t: 2 },
  { id: "vaso-francois", n: "Vaso François", l: "Atene, Grecia", d: "570 a.C. circa", lez: "arte-greca", slide: 68, f: "vaso-francois.html", e: 2, a: 1, t: 1 },
  { id: "tempio-etrusco", n: "Tempio etrusco", l: "Etruria, Italia", d: "ricostruzione ipotetica", lez: "etruschi", slide: 13, f: "tempio-etrusco-3d.html", e: 1, a: 0, t: 2 },
  { id: "ordini", n: "Ordini architettonici", l: "Grecia", d: "dorico, ionico, corinzio", lez: "arte-greca", slide: 54, f: "ordini-3d.html", e: 2, a: 1, t: 2 },
  { id: "partenone", n: "Partenone", l: "Atene, Grecia", d: "447-432 a.C.", lez: "arte-greca", slide: 142, f: "partenone-3d.html", e: 2, a: 1, t: 2 },
  { id: "epidauro", n: "Teatro di Epidauro", l: "Epidauro, Grecia", d: "circa 350 a.C.", lez: "arte-greca", slide: 149, f: "epidauro-3d.html", e: 2, a: 1, t: 4 },
  { id: "colosseo", n: "Colosseo", l: "Roma", d: "72-80 d.C.", lez: "etruschi-e-romani", slide: 59, f: "colosseo-3d.html", e: 2, a: 0, t: 4 },
  { id: "pantheon", n: "Pantheon", l: "Roma", d: "II secolo d.C.", lez: "etruschi-e-romani", slide: 67, f: "pantheon-3d.html", e: 2, a: 0, t: 2 },
  { id: "san-pietro", n: "Antica basilica di San Pietro", l: "Roma", d: "IV secolo", lez: "arte-paleocristiana", slide: 20, f: "san-pietro-3d.html", e: 3, a: 0, t: 2 },
  { id: "santa-costanza", n: "Mausoleo di Santa Costanza", l: "Roma", d: "metà del IV secolo", lez: "arte-paleocristiana", slide: 32, f: "santa-costanza-3d.html", e: 3, a: 0, t: 3 },
  { id: "galla-placidia", n: "Mausoleo di Galla Placidia", l: "Ravenna", d: "prima metà del V secolo", lez: "arte-paleocristiana", slide: 57, f: "galla-placidia-3d.html", e: 3, a: 0, t: 3 },
  { id: "santa-sofia", n: "Santa Sofia", l: "Costantinopoli", d: "VI secolo", lez: "arte-paleocristiana", slide: 93, f: "santa-sofia-3d.html", e: 3, a: 3, t: 2 },
  { id: "aquisgrana", n: "Cappella Palatina", l: "Aquisgrana, Germania", d: "fine dell’VIII secolo", lez: "arte-paleocristiana", slide: 140, f: "cappella-palatina-3d.html", e: 3, a: 1, t: 2 },
  { id: "cattedrale", n: "Cattedrale gotica", l: "Europa", d: "un modello ideale", lez: "gotico", slide: 9, f: "cattedrale-3d.html", e: 3, a: 1, t: 2 },
  { id: "cupola-brunelleschi", n: "Cupola di Brunelleschi", l: "Firenze", d: "1420-1436", lez: "quattrocento", slide: 39, f: "cupola-3d.html", e: 4, a: 0, t: 2 },
  { id: "tempietto", n: "Tempietto di Bramante", l: "Roma", d: "dal 1502", lez: "quattrocento", slide: 131, f: "tempietto-3d.html", e: 4, a: 0, t: 2 },
  { id: "cupola-san-pietro", n: "Cupola di San Pietro", l: "Roma", d: "Michelangelo, dal 1547", lez: "cinquecento", slide: 147, f: "cupola-san-pietro-3d.html", e: 4, a: 0, t: 2 },
  { id: "rotonda", n: "La Rotonda", l: "Vicenza", d: "Palladio, dal 1566 circa", lez: "cinquecento", slide: 249, f: "rotonda-3d.html", e: 4, a: 0, t: 5 },
  { id: "teatro-olimpico", n: "Teatro Olimpico", l: "Vicenza", d: "Palladio, 1580", lez: "cinquecento", slide: 253, f: "teatro-olimpico-3d.html", e: 4, a: 0, t: 4 },
  { id: "torre-eiffel", n: "Torre Eiffel", l: "Parigi", d: "1887-1889", lez: "ottocento", slide: 79, f: "torre-eiffel-3d.html", e: 5, a: 1, t: 5 },
  { id: "savoye", n: "Villa Savoye", l: "Poissy, Francia", d: "Le Corbusier, 1929-1931", lez: "novecento", slide: 154, f: "savoye-3d.html", e: 5, a: 1, t: 5 },
  { id: "pompidou", n: "Centre Pompidou", l: "Parigi", d: "1971-1977", lez: "dopoguerra", slide: 118, f: "pompidou-3d.html", e: 5, a: 1, t: 5 },
  { id: "cretto", n: "Grande Cretto", l: "Gibellina, Sicilia", d: "Alberto Burri, 1984-2015", lez: "dopoguerra", slide: 28, f: "cretto-3d.html", e: 5, a: 0, t: 5 }
];
/* indirizzo del modello da solo e della sua slide */
window.MODELLINO = {
  pagina: m => m.f ? `/lezioni/${m.lez}/${m.f}?galleria` : `/galleria/oggetto.html?galleria&m=${m.id}`,
  slide: m => `/lezioni/${m.lez}/?galleria=${m.id}#${["sumeri", "etruschi", "cinquecento"].includes(m.lez) ? "" : "slide-"}${m.slide}`
};
