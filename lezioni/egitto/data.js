/* Contenuti della lezione, nell’ordine del libro (unità 2, pagine 22-31). Ogni slide: { ch, h, p, m:[{ f:"img/...", c:"didascalia" }] }; sec: 1 = inizio di un capitolo.
   p = testo della slide; tt = testo del solo pannello T; art = immagine delle slide di solo testo; pg = nome usato dalla mappa; w = widget (widgets-lezione.js, mappa.js).
   "src" = numero della slide nella presentazione originale. */
const CH = ["Dono del Nilo", "Le piramidi di Giza", "Tempio di Amon", "La statua di Micerino", "I volti dei faraoni", "Tomba di Nefertari", "Riconosco e confronto"];
/* deviazioni: dalla slide «da» il tasto giallo apre «dal»–«al»; le stesse in dati/lezioni.js */
window.DEVIAZIONI = [{"da": 14, "dal": 15, "al": 19, "t": "La riscoperta dell’Egitto"}, {"da": 35, "dal": 36, "al": 45, "t": "Le piramidi, la città e le stelle"}, {"da": 60, "dal": 61, "al": 63, "t": "Obelischi nel mondo"}, {"da": 68, "dal": 69, "al": 103, "t": "Abu Simbel"}, {"da": 129, "dal": 130, "al": 174, "t": "La scoperta della tomba di Tutankhamon"}, {"da": 175, "dal": 176, "al": 197, "t": "Il volto di Tutankhamon e i colori"}];
/* luoghi della mappa */
window.PL = [
{"id": "giza", "t": "mon", "n": "Giza", "c": "Vicino al Cairo, riva ovest", "lat": 29.9773, "lon": 31.1325, "pg": "s157", "img": "img/cheope.webp", "d": "Le tre grandi piramidi e la Sfinge."},
{"id": "saqqara", "t": "mon", "n": "Saqqara", "c": "A sud di Giza, riva ovest", "lat": 29.8713, "lon": 31.2165, "pg": "djoser", "img": "img/djoser.webp", "d": "La necropoli di Menfi, con la prima piramide della storia, quella di Djoser."},
{"id": "dahshur", "t": "mon", "n": "Dahshur", "c": "A sud di Saqqara, riva ovest", "lat": 29.7903, "lon": 31.2094, "pg": "djoser", "img": "img/romboidale.webp", "d": "Le piramidi del faraone Snefru, padre di Cheope."},
{"id": "menfi", "t": "cit", "n": "Menfi", "c": "Sulla riva ovest del Nilo", "lat": 29.8447, "lon": 31.2506, "d": "La capitale dell’Antico Regno."},
{"id": "cairo", "t": "cit", "n": "Il Cairo", "c": "Capitale dell’Egitto di oggi", "lat": 30.0444, "lon": 31.2357, "d": "Qui si trova il Museo Egizio con la maschera di Tutankhamon."},
{"id": "karnak", "t": "mon", "n": "Karnak", "c": "Tebe, riva est", "lat": 25.7188, "lon": 32.6573, "pg": "visita", "img": "img/s115_1.webp", "d": "Il grande tempio del dio Amon."},
{"id": "tebe", "t": "cit", "n": "Tebe (Luxor)", "c": "Riva est del Nilo", "lat": 25.6989, "lon": 32.639, "d": "La capitale del Nuovo Regno. Oggi si chiama Luxor."},
{"id": "vre", "t": "mon", "n": "Valle dei Re", "c": "Tebe, riva ovest", "lat": 25.7402, "lon": 32.6014, "pg": "s9", "img": "img/s009_1.webp", "d": "Le tombe dei faraoni del Nuovo Regno, scavate nella roccia. Qui c’è la tomba di Tutankhamon."},
{"id": "vregine", "t": "mon", "n": "Valle delle Regine", "c": "Tebe, riva ovest", "lat": 25.7277, "lon": 32.5929, "pg": "s132", "img": "img/s132_1.webp", "d": "Le tombe delle regine e dei principi. La più bella è quella di Nefertari."},
{"id": "amarna", "t": "mon", "n": "Tell el-Amarna", "c": "Medio Egitto, riva est", "lat": 27.6456, "lon": 30.8968, "pg": "s169", "img": "img/s169_1.webp", "d": "La città fondata da Akhenaton. Qui è stato trovato il busto di Nefertiti."},
{"id": "abu", "t": "mon", "n": "Abu Simbel", "c": "Estremo sud, sul lago Nasser", "lat": 22.3369, "lon": 31.6256, "pg": "s79", "img": "img/s090_1.webp", "d": "I due templi di Ramses II e di Nefertari, spostati per salvarli dall’acqua."},
{"id": "rosetta", "t": "mon", "n": "Rosetta", "c": "Sul delta del Nilo", "lat": 31.4044, "lon": 30.4164, "pg": "s5", "img": "img/s005_1.webp", "d": "Vicino a questa città fu trovata la stele con tre scritture."},
{"id": "suez", "t": "mon", "n": "Canale di Suez", "c": "Tra Mediterraneo e Mar Rosso", "lat": 30.5, "lon": 32.33, "pg": "s6", "img": "img/s006_2.webp", "d": "È aperto dal 1869."},
{"id": "alex", "t": "cit", "n": "Alessandria", "c": "Sulla costa del Mediterraneo", "lat": 31.2001, "lon": 29.9187, "d": "Fondata da Alessandro Magno, fu la capitale di Cleopatra."},
{"id": "meroe", "t": "mon", "n": "Meroe", "c": "Sudan, vicino al Nilo", "lat": 16.9385, "lon": 33.7492, "pg": "s65", "img": "img/s065_3.webp", "d": "Le piramidi dei re della Nubia, più piccole e più appuntite."},
{"id": "assuan", "t": "cit", "n": "Assuan", "c": "Sud dell’Egitto", "lat": 24.0889, "lon": 32.8998, "d": "Da queste cave arrivava il granito rosa di obelischi e sarcofagi."}
];
/* testi delle animazioni e delle attività */
const TEMPO = [
{"a": -3000, "f": "img/narmer.webp", "n": "Un solo regno", "d": "Alto e Basso Egitto vengono uniti sotto un unico re."},
{"a": -2585, "f": "img/cheope.webp", "n": "La piramide di Cheope", "d": "È l’Antico Regno, il tempo delle grandi piramidi."},
{"a": -2060, "f": "img/s062_5.webp", "n": "Inizia il Medio Regno", "d": "Dopo un periodo di divisioni l’Egitto è di nuovo unito."},
{"a": -1552, "f": "img/tutmosi.webp", "n": "Inizia il Nuovo Regno", "d": "I faraoni ingrandiscono il tempio di Karnak e scavano le tombe nella Valle dei Re."},
{"a": -1351, "f": "img/s171_1.webp", "n": "Nefertiti", "d": "Lo scultore lavora al busto della regina, moglie di Akhenaton."},
{"a": -1325, "f": "img/s033_1.webp", "n": "Tutankhamon", "d": "Il re muore a circa 18 anni. La sua tomba verrà ritrovata quasi intatta."},
{"a": -1290, "f": "img/s145_1.webp", "n": "Ramses II e Nefertari", "d": "Nasce la tomba dipinta della regina, nella Valle delle Regine."},
{"a": -332, "f": "img/edfu.webp", "n": "Alessandro Magno", "d": "Conquista l’Egitto. Dopo di lui regnano i Tolomei, che costruiscono ancora templi egizi."},
{"a": -30, "f": "img/cleo.webp", "n": "Finisce il regno di Cleopatra", "d": "L’Egitto diventa una provincia di Roma."}
];
const REGNI = [
{"a": 2682, "b": 2191, "n": "Antico Regno"},
{"a": 2060, "b": 1785, "n": "Medio Regno"},
{"a": 1552, "b": 1070, "n": "Nuovo Regno"}
];
const PIENA = [
{"n": "Piena", "d": "Da giugno a settembre l’acqua copre i campi. Chi lavora la terra spesso è chiamato nei cantieri dei faraoni."},
{"n": "Semina", "d": "In autunno il fiume si ritira e lascia il limo. Nel fango scuro si ara e si semina."},
{"n": "Raccolto", "d": "In primavera il grano è maturo. Dopo il raccolto si aspetta una nuova piena."}
];
const CUORE = [
{"n": "Pesa", "d": "Il cuore contiene tutte le azioni della vita. Peserà più della piuma?"},
{"n": "Cuore leggero", "d": "È in equilibrio con la piuma: il defunto ha vissuto in modo giusto e può incontrare Osiride."},
{"n": "Cuore pesante", "d": "Le colpe lo fanno scendere. Lo divora Ammit, un mostro un po’ coccodrillo, un po’ leone e un po’ ippopotamo."}
];
const RILIEVO = [
{"n": "Bassorilievo", "d": "La figura sporge solo di poco dalla superficie."},
{"n": "Altorilievo", "d": "La figura sporge quasi del tutto, ma resta attaccata al fondo. È il caso di Micerino tra due dee."},
{"n": "Tutto tondo", "d": "Il fondo non c’è più: si può girare intorno alla statua."}
];
const PIRAMIDI = [
{"n": "Mastaba", "d": "È una tomba bassa, a forma di grande panca. La camera funeraria è sotto terra."},
{"n": "A gradoni", "d": "Djoser, circa 2650 a.C.: sei mastabe sempre più piccole, una sopra l’altra. È alta circa 60 metri."},
{"n": "Romboidale", "d": "Snefru, circa 2600 a.C.: le facce sono lisce, ma a metà diventano meno ripide. È alta 105 metri."},
{"n": "Liscia", "d": "Cheope, circa 2585 a.C.: quattro facce perfette. È alta 147 metri."}
];
const ALTEZZE = [
{"n": "Micerino", "d": "È la più piccola: 70 metri."},
{"n": "Chefren", "d": "143 metri. Sembra la più alta perché sta su un terreno più elevato."},
{"n": "Cheope", "d": "147 metri quando fu costruita. Oggi ha perso la punta e misura circa 139 metri."},
{"n": "Mole Antonelliana", "d": "167 metri. Per quasi quattromila anni nessun edificio ha superato Cheope."},
{"n": "Palazzo di cinque piani", "d": "Circa 15 metri: un decimo della piramide di Cheope."}
];
const CHEOPE = [
{"n": "Ingresso", "d": "Si apre sul lato nord, a circa 17 metri da terra. Un tempo era nascosto dal rivestimento."},
{"n": "Camera sotterranea", "d": "È scavata nella roccia, 30 metri sotto terra. Non è mai stata finita."},
{"n": "Camera della regina", "d": "Si chiama così per tradizione, ma nessuna regina è stata sepolta qui."},
{"n": "Grande galleria", "d": "Il corridoio diventa altissimo: più di 8 metri di altezza per 47 di lunghezza."},
{"n": "Camera del faraone", "d": "È tutta di granito, a 43 metri di altezza. Contiene il sarcofago vuoto."},
{"n": "Lastre di copertura", "d": "Cinque piccoli vani e lastre enormi alleggeriscono il peso della pietra sopra la camera."}
];
const KARNAK = [
{"f": "img/s118_1.webp", "n": "Via degli Dei", "d": "Due file di criosfingi, leoni con la testa di ariete, accompagnano all’ingresso."},
{"f": "img/s183_1_r.webp", "n": "Primo pilone", "d": "Due grandi pareti inclinate formano la porta del tempio."},
{"f": "img/s122_1.webp", "n": "Cortile", "d": "È uno spazio aperto, circondato da colonne e da statue di faraoni."},
{"f": "img/s119_1.webp", "n": "Secondo pilone", "d": "Un’altra porta monumentale. Da qui in poi entrano in pochi."},
{"f": "img/s126_1.webp", "n": "Sala ipostila", "d": "134 colonne in penombra, come una foresta di papiri."},
{"f": "img/karnak.webp", "n": "Santuario", "d": "È la stanza più piccola e più buia. Qui sta la statua di Amon e possono entrare solo i sommi sacerdoti."},
{"f": "img/lago.webp", "n": "Lago sacro", "d": "È il bacino dove i sacerdoti si purificano."}
];
const PUNTI = {
"micerino": {
"f": "img/micerino.webp",
"r": 0.6667,
"alt": "Micerino tra due dee",
"p": [
{
"x": 53.5,
"y": 13,
"n": "La corona",
"d": "È la corona bianca, alta e allungata, dell’Alto Egitto."
},
{
"x": 54,
"y": 24.5,
"n": "Il volto",
"d": "È sereno e senza espressione, giovane per sempre: è idealizzato."
},
{
"x": 54,
"y": 30.5,
"n": "La barba finta",
"d": "È un segno del potere dei faraoni, legata sotto il mento."
},
{
"x": 40.5,
"y": 59.5,
"n": "Braccia e pugni",
"d": "Le braccia restano attaccate al corpo e i pugni sono chiusi."
},
{
"x": 54,
"y": 53,
"n": "La gonna",
"d": "Si chiama shendyt: è corta e a pieghe, e la portano i faraoni."
},
{
"x": 59,
"y": 80,
"n": "La gamba sinistra",
"d": "È sempre la sinistra ad andare avanti, eppure il corpo non si muove."
},
{
"x": 27.5,
"y": 19,
"n": "La dea Hathor",
"d": "Ha il disco del Sole tra le corna di vacca."
},
{
"x": 79,
"y": 13,
"n": "La dea minore",
"d": "Rappresenta una regione dell’Egitto: sopra la testa porta il suo simbolo."
}
]
},
"nefertari": {
"f": "img/guida.webp",
"r": 0.4912,
"alt": "Iside conduce Nefertari per mano",
"g": {
"x": 2,
"y": 22.5,
"w": 95.2,
"h": 76.6,
"col": 11,
"d": "Prima di dipingere si tracciava una griglia: dalla pianta dei piedi all’attaccatura dei capelli una figura in piedi occupa sempre 18 quadretti. Questo sistema si chiama canone."
},
"p": [
{
"x": 37,
"y": 29.5,
"n": "Il volto",
"d": "È sempre di profilo."
},
{
"x": 33,
"y": 25,
"n": "L’occhio",
"d": "È disegnato di fronte, anche se il volto è di profilo."
},
{
"x": 20,
"y": 37,
"n": "Le spalle",
"d": "Sono viste di fronte, larghe e intere."
},
{
"x": 27,
"y": 95,
"n": "Gambe e piedi",
"d": "Sono visti di lato, uno davanti all’altro."
},
{
"x": 78,
"y": 60,
"n": "La tinta piatta",
"d": "Il colore è uniforme, senza ombre: la figura non ha volume."
},
{
"x": 52,
"y": 65,
"n": "La linea di contorno",
"d": "Una linea scura separa la figura dal fondo."
}
]
}
};
const SARCOFAGI = [
{"n": "Prima cappella", "d": "È una grande cassa di legno dorato che riempie quasi tutta la stanza."},
{"n": "Seconda cappella", "d": "È la prima di quelle interne. Le porte erano ancora chiuse con corda e sigillo."},
{"n": "Terza cappella", "d": "È ancora legno ricoperto d’oro, con testi magici incisi."},
{"n": "Quarta cappella", "d": "È la più piccola: dentro c’è il sarcofago di pietra."},
{"n": "Sarcofago di pietra", "d": "È scavato in un blocco di quarzite. Ai quattro angoli le dee lo proteggono con le ali."},
{"n": "Primo sarcofago", "d": "Ha la forma del re, con le braccia incrociate. È di legno dorato."},
{"n": "Secondo sarcofago", "d": "È di legno dorato, con paste di vetro colorate."},
{"n": "Terzo sarcofago", "d": "È tutto d’oro e pesa circa 110 chili."},
{"n": "La maschera", "d": "Copre il volto della mummia: è d’oro, con lapislazzuli, pietre dure e smalti."}
];
const SPOSTA = [
{"n": "Prima", "d": "I templi sono scavati nella roccia, vicino al Nilo."},
{"n": "Il taglio", "d": "Una grande diga farà salire l’acqua. I tecnici tagliano statue e pareti in più di mille blocchi numerati."},
{"n": "Il trasporto", "d": "Le gru e i camion portano i blocchi 65 metri più in alto e circa 200 metri più indietro."},
{"n": "Oggi", "d": "I blocchi sono ricomposti dentro una collina artificiale. L’acqua del lago Nasser copre il luogo antico."}
];
const DEI = [
{"f": "img/d_ra.webp", "n": "Ra", "d": "Dio del Sole: testa di falco e grande disco solare.", "q": "Chi è il dio del Sole con la testa di falco?"},
{"f": "img/d_osiride.webp", "n": "Osiride", "d": "Dio dell’oltretomba: è avvolto come una mummia e ha la pelle verde, il colore della rinascita.", "q": "Chi è il dio dell’oltretomba, avvolto come una mummia?"},
{"f": "img/d_iside.webp", "n": "Iside", "d": "Sposa di Osiride, dea della maternità e della fertilità. In testa ha un piccolo trono.", "q": "Chi è la sposa di Osiride, con un trono sulla testa?"},
{"f": "img/d_amon.webp", "n": "Amon", "d": "Il grande dio di Tebe e di Karnak: porta due piume altissime.", "q": "Chi è il dio di Karnak, con due piume altissime?"},
{"f": "img/d_anubi.webp", "n": "Anubi", "d": "Protegge le mummie e accompagna i defunti: ha la testa di sciacallo.", "q": "Chi protegge le mummie e ha la testa di sciacallo?"},
{"f": "img/d_horus.webp", "n": "Horus", "d": "Dio del cielo: testa di falco con la doppia corona dell’Egitto.", "q": "Chi è il falco che porta la doppia corona dell’Egitto?"},
{"f": "img/d_set.webp", "n": "Set", "d": "Dio del male e del caos: ha la testa di un animale misterioso.", "q": "Chi è il dio del male e del caos?"},
{"f": "img/d_thot.webp", "n": "Thot", "d": "Dio della sapienza e della scrittura: ha la testa di ibis.", "q": "Chi è il dio della scrittura, con la testa di ibis?"},
{"f": "img/d_bastet.webp", "n": "Bastet", "d": "Dea dalla testa di gatta, legata al Sole e alla casa.", "q": "Chi è la dea gatta?"},
{"f": "img/d_hathor.webp", "n": "Hathor", "d": "Dea dell’amore: ha il disco del Sole tra le corna di vacca.", "q": "Chi è la dea dell’amore, con le corna di vacca?"}
];
const QUALE = [
{"f": "img/q_senet.webp", "r": "e", "d": "Arte egizia: tinte piatte, veste bianca e geroglifici intorno alla figura."},
{"f": "img/q_guerra.webp", "r": "m", "d": "Arte mesopotamica: è lo Stendardo di Ur, un intarsio di lapislazzuli e conchiglie su tre fasce."},
{"f": "img/q_rahotep.webp", "r": "e", "d": "Arte egizia: Rahotep ha la pelle scura e Nofret la pelle chiara, secondo la regola."},
{"f": "img/q_leoni.webp", "r": "m", "d": "Arte mesopotamica: è un bassorilievo assiro. Il re, con la barba riccia, caccia i leoni."},
{"f": "img/q_lamassu.webp", "r": "m", "d": "Arte mesopotamica: è un Lamassu, con corpo di toro, ali di uccello e testa umana."},
{"f": "img/q_campi.webp", "r": "e", "d": "Arte egizia: occhio di fronte e volto di profilo. L’uomo ara i campi dell’aldilà."},
{"f": "img/q_oranti.webp", "r": "m", "d": "Arte mesopotamica: sono oranti sumeri, con le mani giunte e gli occhi spalancati."},
{"f": "img/q_sfinge.webp", "r": "e", "d": "Arte egizia: la Sfinge ha corpo di leone e testa umana, con il copricapo dei faraoni."}
];
const CARTE = {
"parole": [
{
"f": "img/cheope.webp",
"n": "Piramide",
"d": "Tomba monumentale dei faraoni."
},
{
"f": "img/s024_1.webp",
"n": "Camera funeraria",
"d": "Stanza della tomba che contiene il sarcofago."
},
{
"f": "img/s121_1.webp",
"n": "Tempio egizio",
"d": "Casa di un dio: una serie di cortili e di sale con colonne."
},
{
"f": "img/s124_1.webp",
"n": "Capitello papiriforme",
"d": "Parte alta della colonna, con la forma della pianta di papiro."
},
{
"f": "img/tutmosi.webp",
"n": "Bassorilievo",
"d": "Scultura con figure che sporgono poco dal fondo."
},
{
"f": "img/micerino.webp",
"n": "Altorilievo",
"d": "Scultura con figure che sporgono quasi del tutto dal fondo.",
"o": "50% 22%"
},
{
"f": "img/s033_1.webp",
"n": "Maschera funeraria",
"d": "Volto scolpito, posato sul viso del defunto.",
"o": "50% 35%"
},
{
"f": "img/s180_2_r.webp",
"n": "Idealizzazione",
"d": "La figura ha forme perfette, senza età, difetti o emozioni.",
"o": "50% 18%"
},
{
"f": "img/s145_1.webp",
"n": "Tinta piatta",
"d": "Colore uniforme, senza chiari e scuri."
},
{
"f": "img/s148_1.webp",
"n": "Linea di contorno",
"d": "Linea scura che separa la figura dal fondo."
}
],
"opere": [
{
"f": "img/s153_1.webp",
"n": "Piramidi di Giza",
"d": "XXVI secolo a.C., Antico Regno. Collegano la terra al cielo; accanto veglia la Sfinge."
},
{
"f": "img/s126_1.webp",
"n": "Tempio di Amon",
"d": "XVI-XI secolo a.C., Karnak. È la casa del dio, con 134 colonne papiriformi."
},
{
"f": "img/micerino.webp",
"n": "Micerino tra due dee",
"d": "2500-2482 a.C. È un altorilievo con posa rigida e corpi idealizzati.",
"o": "50% 22%"
},
{
"f": "img/s171_4.webp",
"n": "Busto di Nefertiti",
"d": "1351-1334 a.C. È realistico ed elegante, di calcare dipinto.",
"o": "50% 40%"
},
{
"f": "img/s033_1.webp",
"n": "Maschera di Tutankhamon",
"d": "1325 a.C. circa. Oro e lapislazzuli per un volto idealizzato.",
"o": "50% 35%"
},
{
"f": "img/s145_1.webp",
"n": "Tomba di Nefertari",
"d": "XIII secolo a.C. Pitture con figure piatte: è il viaggio della regina nell’aldilà."
}
]
};

const S = [
{"ch": 0, "cover": 1, "h": "Dono del Nilo", "p": "", "m": [{"f": "img/s001_1.webp", "c": "Maschera d’oro di Tutankhamon, particolare del volto."}]},
{"ch": 0, "sec": 1, "m": [{"f": "img/s153_1.webp", "c": "La Sfinge e la piramide di Chefren."}], "h": "Egitto", "p": "Contesto storico e linguaggio artistico"},
{"ch": 0, "h": "Un fiume in mezzo al deserto", "p": "", "m": [{"f": "img/nilo.webp", "c": "Il Nilo e il suo delta visti dal satellite"}, {"w": "luoghi", "on": ["giza", "saqqara", "karnak", "vre", "vregine", "abu"], "v": ["egitto", "tebe", "mediterraneo"], "r": 1.1, "c": ""}], "pg": "mappa", "tt": "L’Egitto è una lunga oasi: quasi tutti vivono nella striscia verde lungo il Nilo. Il fiume scorre da sud a nord, perciò l’Alto Egitto è a sud e il Basso Egitto, con il delta, è a nord."},
{"ch": 0, "h": "La piena del Nilo", "p": "", "m": [{"w": "piena", "r": 2.2, "c": ""}], "pg": "piena", "tt": "Ogni anno il Nilo esce dal suo letto e lascia sui campi un fango scuro e fertile, il limo. Gli Egizi dividono l’anno in tre stagioni, che seguono il fiume.", "th": "img/th/sennedjem.webp"},
{"ch": 0, "h": "Il lavoro nei campi", "p": "", "m": [{"f": "img/sennedjem.webp", "c": "Sennedjem ara i campi dell’aldilà, pittura della sua tomba a Deir el-Medina, XIII secolo a.C."}], "pg": "limo", "tt": "Dopo la piena si ara e si semina. In questa pittura Sennedjem lavora nei campi dell’aldilà: gli Egizi immaginavano la vita dopo la morte come un Egitto perfetto, con acqua, grano e palme."},
{"ch": 0, "h": "Linea del tempo", "p": "", "m": [{"f": "img/s002_1.webp", "c": "Linea del tempo: Sumeri, Babilonesi, Assiri ed Egizi, dal 4000 a.C. alla nascita di Cristo.", "pa": 1}], "src": 2},
{"ch": 0, "h": "La linea del tempo dell’Egitto", "p": "", "m": [{"f": "img/s191_1_r.webp", "c": "Linea del tempo dell’Egitto e carta del Nilo."}], "src": 191},
{"ch": 0, "h": "Tremila anni di storia", "p": "", "m": [{"w": "tempo", "r": 1.9, "c": ""}], "pg": "tempo", "tt": "La storia dell’antico Egitto dura circa tremila anni. Tra la piramide di Cheope e Cleopatra passa più tempo che tra Cleopatra e noi.", "th": "img/th/s001_1.webp"},
{"ch": 0, "h": "L’Egitto e i suoi regni", "p": "L’Egitto inizia a popolarsi intorno al 3500 a.C. lungo le sponde del fiume Nilo, ma la storia della civiltà egizia comincia solo nel 3000 a.C., quando l’Alto Egitto (regno del sud) e il Basso Egitto (a nord) vengono unificati in un unico regno. Da questo momento si succedono 31 dinastie di regnanti, che gli studiosi dividono in tre lunghi periodi:\nAntico Regno (2682-2191 a.C.)\nMedio Regno (2060-1785 a.C.)\nNuovo Regno (1552-1070 a.C.).\nDopo queste epoche di splendore comincia un inesorabile periodo di decadenza, durante il quale il territorio si frammenta di nuovo e diventa preda degli invasori assiri. Nel IV secolo a.C., Alessandro Magno si impadronisce dell’Egitto; alla sua morte, il regno passa nelle mani della dinastia macedone dei Tolomei e conosce una nuova fioritura. L’ultima regina è la famosa Cleopatra che, sconfitta dal generale Ottaviano, dovrà cedere l’Egitto a Roma (31-30 a.C.).", "m": [], "src": 194, "art": ["img/narmer.webp", "Tavoletta di Narmer, circa 3000 a.C."]},
{"ch": 0, "h": "Gli Egizi: grandi opere per l’Oltretomba", "p": "", "m": [{"f": "img/hunefer.webp", "c": "Libro dei morti di Hunefer, 1275 a.C. circa. Londra, British Museum"}], "pg": "oltre", "tt": "Gli Egizi sono un popolo molto religioso e i loro culti contano centinaia di divinità. La loro profonda spiritualità nasce forse dalla vita difficile che conducono sulle sponde del Nilo. Tutto intorno c’è il deserto: solo una volta all’anno, quando il fiume straripa, un fango fertile chiamato limo si deposita sul terreno, concimandolo e facendo rifiorire la vita.\nQuesto ciclo di morte e rinascita legato alle piene del Nilo porta gli Egizi a credere fermamente nella rinascita dell’anima umana dopo la morte. Per questo dedicano tutta la loro produzione artistica al viaggio dei defunti nell’aldilà, attraverso la costruzione di piramidi e di tombe sotterranee, e alla celebrazione degli dei con immensi templi ricchi di dipinti e rilievi e alla creazione di statue delle divinità."},
{"ch": 0, "h": "Il giudizio dei morti", "p": "", "m": [{"f": "img/s190_1_r.webp", "c": "La pesatura del cuore davanti a Osiride, papiro."}], "src": 190},
{"ch": 0, "h": "La pesatura del cuore", "p": "", "m": [{"w": "cuore", "r": 1.7, "c": ""}], "pg": "cuore", "tt": "Nel Libro dei morti il dio Anubi pesa il cuore del defunto. Sull’altro piatto c’è la piuma di Maat, la dea della verità e della giustizia. Thot, con la testa di ibis, scrive il risultato.", "th": "img/th/hunefer.webp"},
{"ch": 0, "h": "Lo stesso gesto per tremila anni", "p": "", "m": [{"f": "img/narmer.webp", "c": "Tavoletta di Narmer, circa 3000 a.C."}, {"f": "img/tutmosi.webp", "c": "Thutmose III, rilievo di Karnak, XV secolo a.C."}, {"f": "img/edfu.webp", "c": "Pilone del tempio di Edfu, I secolo a.C."}], "pg": "millenni", "tt": "L’arte degli Egizi mantiene quasi lo stesso stile per tre millenni. È un caso unico nella storia dell’arte, che dipende soprattutto dalla loro condizione di isolamento: non essendo dediti ai grandi commerci o alle conquiste, gli Egizi subiscono poco l’influenza delle altre civiltà"},
{"ch": 0, "h": "Ritratti di faraoni", "p": "", "m": [{"f": "img/s193_1.webp", "c": "Ritratto di faraone di profilo, acquerello."}, {"f": "img/s193_2.webp", "c": "Il faraone colpisce i nemici, acquerello."}], "src": 193},
{"ch": 0, "h": "LA RISCOPERTA DELL’EGITTO", "p": "Per secoli l’Europa aveva visto l’Egitto come una terra lontana e misteriosa.\nSi conoscevano le piramidi e pochi altri monumenti grazie ai racconti degli antichi Greci e Romani, ma nessuno capiva più i geroglifici, quindi i templi e le statue restavano muti, senza spiegazione.\nEra considerato un posto “esotico”, affascinante ma poco conosciuto, quasi avvolto nel mito.\nNel 1798 Napoleone guidò un esercito in Egitto, composto non solo da soldati, ma anche da circa 160 studiosi, ingegneri, artisti e scienziati (i “savants”), con il compito di studiare la cultura, la scienza e gli antichi monumenti egizi\nNapoleone aveva due grandi obiettivi:\nMilitare: voleva colpire l’Inghilterra, sua nemica numero uno. L’Egitto era una posizione strategica perché controllava la strada verso l’India, da cui l’Inghilterra prendeva ricchezze e commerci.\nPrestigio culturale: voleva presentarsi come un nuovo Alessandro Magno, un conquistatore che portava civiltà e conoscenza. Per questo si portò dietro più di cento studiosi, ingegneri e artisti: i famosi “savants”.", "m": [{"f": "img/s003_1.webp", "c": "Napoleone Bonaparte, ritratto."}], "tx": 1, "src": 3},
{"ch": 0, "h": "Dopo Napoleone", "p": "Napoleone vinse alcune battaglie, ma poi fu sconfitto dagli inglesi sul mare e dovette tornare in Francia.\nNonostante il fallimento militare, la spedizione cambiò la storia: la scoperta della Stele di Rosetta e la pubblicazione della “Description de l’Égypte” fecero nascere l’Egittologia e una moda egizia che conquistò tutta l’Europa.\nDopo Napoleone, l’Egitto restò formalmente sotto l’Impero Ottomano, ma era molto debole. A metà dell’800 il paese iniziò a modernizzarsi, costruendo ad esempio il Canale di Suez (1869), che collegava il Mediterraneo al Mar Rosso. Quel canale era fondamentale: era la via più veloce per raggiungere l’India, la colonia più importante per l’Inghilterra. Gli inglesi allora: nel 1882 occuparono militarmente l’Egitto, con la scusa di ristabilire l’ordine;\nnel 1914 lo trasformarono ufficialmente in protettorato britannico, controllando politica ed economia.", "m": [{"f": "img/s004_1.webp", "c": "Napoleone a cavallo davanti alla Sfinge, dipinto."}], "tx": 1, "src": 4},
{"ch": 0, "h": "LA STELE DI ROSETTA", "p": "La stele fu scoperta nel 1799 da un soldato francese durante la spedizione di Napoleone in Egitto. È una lastra di pietra nera (granodiorite) spezzata e incompleta, alta circa un metro. La superficie è ricoperta da fitte righe di testo scolpito.\nNell’immagine si notano chiaramente tre sezioni diverse di scrittura:\nIn alto (rettangolo piccolo evidenziato) → Geroglifici\nLa scrittura sacra degli antichi Egizi, usata nei templi e sulle tombe.\nComposta da simboli complessi, animali, figure e segni stilizzati.\nAl centro (secondo riquadro evidenziato) → Demotico\nUna scrittura più semplice, veloce e corsiva, usata per la vita quotidiana e i documenti.\nIn basso (terzo riquadro evidenziato) → Greco antico\nLa lingua dei governanti tolemaici dell’Egitto (discendenti di Alessandro Magno).\nIl testo è lo stesso in tutte e tre le lingue: un decreto del 196 a.C. che celebra il faraone Tolomeo V e le sue opere.\nGrazie al confronto tra il greco (che si conosceva bene) e i geroglifici, lo studioso Jean-François Champollion riuscì, nel 1822, a capire finalmente come leggere la scrittura degli antichi Egizi.\nSenza la Stele di Rosetta, gran parte della cultura egizia sarebbe rimasta un mistero.", "m": [{"f": "img/s005_1.webp", "c": "La Stele di Rosetta con le tre scritture evidenziate."}, {"w": "luoghi", "on": ["rosetta", "cairo", "alex"], "v": ["egitto"], "r": 1.1, "c": ""}], "tx": 1, "src": 5, "pg": "s5"},
{"ch": 0, "h": "Champollion legge i geroglifici", "p": "", "m": [{"f": "img/champ.webp", "c": "Léon Cogniet, Ritratto di Champollion, 1831"}], "pg": "champ", "tt": "Jean-François Champollion parte dai cartigli, gli ovali che contengono i nomi dei re. Confronta i nomi greci di Tolomeo e Cleopatra con i segni egizi e capisce che molti geroglifici indicano suoni. Nel 1822 annuncia la scoperta."},
{"ch": 0, "h": "IL CANALE DI SUEZ", "p": "Riduzione drastica delle distanze e dei tempi di viaggio\nIl canale collega direttamente il Mar Mediterraneo con il Mar Rosso, evitando il lungo giro intorno all’Africa e riducendo notevolmente le rotte marittime tra Europa e Asia.\nPer esempio, la distanza tra Bombay e Rotterdam passa da oltre 10.700 miglia a circa 6.300, con un risparmio di quasi la metà.", "m": [{"f": "img/s006_1.webp", "c": "Carta delle rotte tra Londra e Mumbai: intorno all’Africa e attraverso il Canale di Suez."}, {"f": "img/s006_2.webp", "c": "Il Canale di Suez visto dall’alto."}, {"w": "luoghi", "on": ["suez"], "v": ["egitto", "mediterraneo"], "r": 1.1, "c": ""}], "tx": 1, "src": 6, "pg": "s6"},
{"ch": 0, "h": "Le parole dell’arte egizia", "p": "", "m": [{"w": "carte", "r": 2, "c": "", "k": "parole"}], "pg": "parole", "tt": "Tocca una carta per leggere il significato della parola.", "th": "img/th/s124_1.webp"},
{"ch": 1, "sec": 1, "m": [{"f": "img/s155_1.webp", "c": "Le piramidi di Giza nel deserto."}], "h": "Le piramidi di Giza", "p": "", "tt": "Sull’altopiano di Giza, vicino al Cairo, si trovano le tre grandi piramidi dei faraoni Cheope, Chefren e Micerino, costruite circa 4500 anni fa. La piramide di Cheope è l’unica delle sette meraviglie del mondo antico ancora in piedi."},
{"ch": 1, "h": "Sulla riva del tramonto", "p": "", "m": [{"f": "img/giza.webp", "c": "Le piramidi di Giza dal deserto"}, {"w": "luoghi", "on": ["giza", "saqqara", "dahshur", "menfi"], "v": ["giza", "egitto"], "r": 1.1, "c": ""}], "pg": "mgiza", "tt": "Le tombe si trovano a ovest del Nilo, dalla parte dove il Sole tramonta. Le città dei vivi stanno soprattutto a est, dove il Sole nasce."},
{"ch": 1, "h": "Le piramidi di Giza", "p": "Per garantirsi il benessere dopo la morte, gli Egizi appartenenti ai ceti sociali più elevati si facevano costruire tombe monumentali, dove la loro anima avrebbe potuto dimorare per sempre, circondata da oggetti preziosi, cibo e bevande.\nLe tombe più celebri e maestose sono quelle costruite per tre faraoni dell’Antico Regno nella piana di Giza vicino all’attuale città del Cairo, la capitale dell’Egitto. Si trovano sulla riva occidentale del fiume Nilo, come tutti gli edifici funerari dell’antico Egitto. Questa scelta è dovuta al fatto che per gli Egizi l’ovest, cioè la direzione verso cui tramonta il Sole, simboleggiava la morte.\nLe tre tombe sono a forma di piramide: la sagoma appuntita crea un collegamento ideale tra la terra e il cielo e rappresenta la forma dei raggi del Sole che scendono sul mondo.\nLa piramide più grande è quella del faraone Cheope. Costruita intorno al 2585 a.C., è alta ben 147 metri. È l’unica piramide ad avere la camera funeraria al centro della struttura invece che sotto terra come avveniva di solito. Per la sua grandiosità, gli antichi la consideravano una delle Sette meraviglie del mondo, l’unica tra l’altro che sia arrivata ai nostri giorni.\nAccanto alla piramide di Cheope si trova quella di Chefren, di poco più bassa, e a seguire la piccola piramide di Micerino, alta 70 metri.", "m": [{"f": "img/s157_1_r.webp", "c": "Le tre piramidi di Giza viste dall’alto."}], "tx": 1, "src": 157, "pg": "s157"},
{"ch": 1, "h": "Le piramidi di Giza", "p": "", "m": [{"f": "img/s155_1.webp", "c": "Le piramidi di Giza nel deserto."}], "src": 155},
{"ch": 1, "h": "Dalla mastaba alla piramide", "p": "", "m": [{"w": "piramide", "r": 1.75, "c": ""}], "pg": "piramide", "tt": "I primi faraoni sono sepolti sotto le mastabe, tombe basse di mattoni. In meno di due secoli gli architetti arrivano alla piramide con le facce lisce.", "th": "img/th/djoser.webp"},
{"ch": 1, "h": "Prima di Giza", "p": "", "m": [{"f": "img/djoser.webp", "c": "Piramide a gradoni di Djoser, circa 2650 a.C. Saqqara"}, {"f": "img/romboidale.webp", "c": "Piramide romboidale del faraone Snefru, circa 2600 a.C. Dahshur"}], "pg": "djoser", "tt": "A Saqqara l’architetto Imhotep costruisce per il faraone Djoser la prima piramide, a gradoni. A Dahshur la piramide romboidale cambia inclinazione a metà altezza: forse i costruttori temevano un crollo."},
{"ch": 1, "h": "Come si costruiva una piramide", "p": "", "m": [{"f": "img/s168_1.webp", "c": "Operai trascinano i blocchi di pietra su una rampa, illustrazione."}], "src": 168},
{"ch": 1, "h": "Dentro la piramide", "p": "", "m": [{"f": "img/s156_1_r.webp", "c": "Spaccato della piramide di Cheope."}], "src": 156},
{"ch": 1, "h": "Dentro la piramide", "p": "", "m": [{"f": "img/s195_1_r.webp", "c": "Spaccato della piramide di Cheope."}, {"f": "img/galleria.webp", "c": "La Grande galleria nella piramide di Cheope"}], "src": 195},
{"ch": 1, "h": "Entra nella piramide di Cheope", "p": "", "m": [{"w": "cheope", "r": 1.7, "c": ""}], "pg": "cheope", "tt": "Corridoi stretti e bassi portano a tre camere. La camera del faraone è al centro della piramide: qui si trova ancora il sarcofago di granito, vuoto.", "th": "img/th/s156_1_r.webp"},
{"ch": 1, "h": "Quanto sono alte?", "p": "", "m": [{"w": "altezze", "r": 2.3, "c": ""}], "pg": "altezze", "tt": "Le tre piramidi di Giza a confronto con la Mole Antonelliana di Torino e con un palazzo di cinque piani.", "th": "img/th/cheope.webp"},
{"ch": 1, "h": "La Sfinge e la piramide di Chefren", "p": "", "m": [{"f": "img/s153_1.webp", "c": "La Sfinge e la piramide di Chefren."}], "src": 153},
{"ch": 1, "h": "La Sfinge", "p": "", "tt": "La Grande Sfinge ha il corpo di leone e la testa di un faraone, probabilmente Chefren. È scolpita direttamente nella roccia dell’altopiano, è lunga circa 73 metri e fa la guardia alle piramidi.", "m": [{"f": "img/s154_1.webp", "c": "La Sfinge di Giza."}], "src": 154},
{"ch": 1, "h": "A GUARDIA DELLA PIRAMIDE", "p": "Per vigilare sul sonno dei faraoni, era stata posta all’ingresso dell’area una colossale Sfinge, un essere mostruoso con la testa umana e il corpo di leone. La Sfinge è stata scolpita su un blocco di roccia affiorante dalla sabbia tra il 2550 e il 2500 a.C.", "m": [], "src": 196, "art": ["img/s154_1.webp", "La Sfinge di Giza."]},
{"ch": 1, "h": "La Sfinge", "p": "", "tt": "La Sfinge ha perso il naso e parte della barba, che oggi si trova al British Museum. Per secoli è rimasta coperta dalla sabbia fino alle spalle.", "m": [{"f": "img/s189_1_r.webp", "c": "La Sfinge di Giza."}], "src": 189},
{"ch": 1, "h": "La piramide vista dall’alto", "p": "", "m": [{"f": "img/s158_1.webp", "c": "La piramide di Cheope vista dall’alto."}], "src": 158},
{"ch": 1, "h": "Le piramidi e il Cairo", "p": "", "m": [{"f": "img/s159_1.webp", "c": "Le piramidi dietro i palazzi del Cairo."}, {"f": "img/s159_2.webp", "c": "Le piramidi nella foschia sopra la città."}], "src": 159},
{"ch": 1, "h": "Le piramidi al tramonto", "p": "", "m": [{"f": "img/s160_1.webp", "c": "Le piramidi all’orizzonte al tramonto."}], "src": 160},
{"ch": 1, "h": "Le piramidi nella foschia", "p": "", "m": [{"f": "img/s161_1.webp", "c": "Le piramidi nella foschia rosa."}], "src": 161},
{"ch": 1, "h": "Le piramidi e la città", "p": "", "m": [{"f": "img/s162_1.webp", "c": "Le piramidi dietro i palazzi del Cairo."}], "src": 162},
{"ch": 1, "h": "Le piramidi e la città", "p": "", "m": [{"f": "img/s163_1.webp", "c": "Due piramidi dietro un palazzo."}], "src": 163},
{"ch": 1, "h": "Le piramidi e la città", "p": "", "m": [{"f": "img/s164_1.webp", "c": "Le piramidi sopra la città nella foschia."}], "src": 164},
{"ch": 1, "h": "Le piramidi e le stelle", "p": "", "m": [{"f": "img/s165_1.webp", "c": "Le piramidi di notte sotto le stelle."}], "src": 165},
{"ch": 1, "h": "Le piramidi e Orione", "p": "", "m": [{"f": "img/s166_1.webp", "c": "La costellazione di Orione sopra le piramidi."}, {"f": "img/s166_2.webp", "c": "Le piramidi viste dall’alto e le tre stelle della cintura di Orione."}, {"f": "img/s166_2.webp", "c": "Le piramidi viste dall’alto e le tre stelle della cintura di Orione."}], "src": 166},
{"ch": 1, "h": "Le piramidi e gli alieni?", "p": "", "m": [{"f": "img/s167_1.webp", "c": "Dischi volanti sopra le piramidi, fotomontaggio."}], "src": 167},
{"ch": 2, "sec": 1, "m": [{"f": "img/s115_1.webp", "c": "Il complesso di Karnak visto dall’alto."}], "h": "Tempio di Amon", "p": "", "tt": "A Karnak, vicino all'antica Tebe (oggi Luxor), si trova il grande tempio dedicato al dio Amon. Per circa duemila anni i faraoni lo ingrandirono, aggiungendo cortili, porte monumentali e sale piene di colonne.\nÈ uno dei complessi religiosi più grandi mai costruiti."},
{"ch": 2, "h": "Il Tempio di Amon a Karnak", "p": "Architettura egizia\nLa dimora degli dei\nPer onorare le loro divinità gli Egizi realizzarono templi giganteschi composti da diversi ingressi, corridoi di sfingi, cortili ricchi di statue e sale ipòstile, cioè piene di colonne.\nUno dei più vasti templi egizi è quello dedicato al dio del Sole Amon. Costruito presso Karnak e mai completato, viene ingrandito dai tanti faraoni che si succedono dal XVI all’XI secolo a.C. L’ingresso principale, chiamato Via degli Dei, è affiancato da 40 criosfingi, animali immaginari con il corpo di leone e la testa di ariete. Al termine della via di accesso è posto il primo pilone, una possente struttura costituita da due pareti affiancate. Superato il pilone, si accede al cortile maggiore, uno spazio attraversato al centro da due file di colonne e circondato lungo i lati da enormi statue di faraoni.", "m": [], "src": 114, "art": ["img/s126_1.webp", "Le grandi colonne della sala ipostila."]},
{"ch": 2, "h": "Karnak dall’alto", "p": "", "m": [{"f": "img/s115_1.webp", "c": "Il complesso di Karnak visto dall’alto."}, {"w": "luoghi", "on": ["karnak", "tebe", "vre", "vregine"], "v": ["tebe", "egitto"], "r": 1.1, "c": ""}], "src": 115},
{"ch": 2, "h": "Il Tempio di Amon ricostruito", "p": "", "m": [{"f": "img/s116_1_r.webp", "c": "Ricostruzione del Tempio di Amon, dal libro digitale."}], "src": 116},
{"ch": 2, "h": "Visita al tempio", "p": "", "m": [{"w": "karnak", "r": 1.9, "c": ""}], "pg": "visita", "tt": "Il tempio è un percorso: dalla luce del viale si arriva al buio del santuario. Più si va avanti, più le sale sono basse e meno persone possono entrare.", "th": "img/th/s119_1.webp"},
{"ch": 2, "h": "Il viale delle criosfingi", "p": "", "m": [{"f": "img/s117_1.webp", "c": "Il viale delle criosfingi."}, {"f": "img/s117_2.webp", "c": "Criosfingi: leoni con la testa di ariete."}, {"f": "img/s117_3.webp", "c": "Una criosfinge."}], "src": 117},
{"ch": 2, "h": "Il viale delle criosfingi", "p": "", "m": [{"f": "img/s183_1_r.webp", "c": "Il viale delle criosfingi, dal libro digitale."}], "src": 183},
{"ch": 2, "h": "La Via degli Dei", "p": "", "m": [{"f": "img/s118_1.webp", "c": "La Via degli Dei tra le criosfingi."}], "src": 118},
{"ch": 2, "h": "Il primo pilone", "p": "", "m": [{"f": "img/s119_1.webp", "c": "Il primo pilone e il viale delle criosfingi."}], "src": 119},
{"ch": 2, "h": "Il Tempio di Amon ricostruito", "p": "", "m": [{"f": "img/s116_1_r.webp", "c": "Ricostruzione del Tempio di Amon, dal libro digitale."}], "src": 120},
{"ch": 2, "h": "Il cortile", "p": "", "m": [{"f": "img/s121_1.webp", "c": "Il cortile con le statue dei faraoni."}], "src": 121},
{"ch": 2, "h": "Il cortile", "p": "", "m": [{"f": "img/s122_1.webp", "c": "Il cortile con le statue dei faraoni."}], "src": 122},
{"ch": 2, "h": "La sala ipòstila e il santuario", "p": "", "m": [{"f": "img/colonne.webp", "c": "Le colonne centrali della sala ipostila"}], "pg": "ipostila", "tt": "Il cortile termina con il secondo pilone; da qui si passa a un’immensa sala ipòstila: 134 colonne con capitelli papiriformi, cioè dalla forma che ricorda la pianta del papiro, e alte fino a 23 metri, sorreggono il tetto composto da lastre di pietra. Altri tre piloni più piccoli conducono a sale ipòstile di dimensioni decrescenti fino al santuario, il luogo più sacro, dove si trovava la statua del dio Amon. Solo i sommi sacerdoti potevano entrare nel tempio. Questo infatti non era un luogo di preghiera o di predicazione ma la casa degli dei sulla Terra, un luogo sacro e inviolabile."},
{"ch": 2, "h": "La sala ipostila", "p": "", "m": [{"f": "img/s184_1_r.webp", "c": "Le colonne della sala ipostila."}], "src": 184},
{"ch": 2, "h": "La sala ipostila", "p": "", "m": [{"f": "img/s123_1.webp", "c": "Le colonne della sala ipostila."}, {"f": "img/s123_2.webp", "c": "La sala ipostila e un obelisco."}], "src": 123},
{"ch": 2, "h": "Obelischi nel mondo", "p": "", "m": [{"f": "img/s186_1.webp", "c": "Paris, France"}, {"f": "img/s186_2.webp", "c": "St.Peter's Square"}, {"f": "img/s186_3.webp", "c": "Piazza Navona-Rome, Italy"}, {"f": "img/s186_4.webp", "c": "Washington, D.C."}], "src": 186},
{"ch": 2, "h": "Un obelisco in piazza", "p": "", "m": [{"f": "img/s187_1.webp", "c": "Un obelisco al centro di una piazza."}], "src": 187},
{"ch": 2, "h": "Gli obelischi di Roma", "p": "", "m": [{"f": "img/s188_1.webp", "c": "Gli obelischi di Roma messi a confronto per altezza."}, {"f": "img/s188_2.webp", "c": "L’innalzamento dell’obelisco in piazza San Pietro, incisione."}], "src": 188},
{"ch": 2, "h": "La sala ipostila", "p": "", "m": [{"f": "img/s126_1.webp", "c": "Le grandi colonne della sala ipostila."}], "src": 126},
{"ch": 2, "h": "Le colonne papiriformi", "p": "", "m": [{"f": "img/s124_1.webp", "c": "I capitelli papiriformi visti dal basso."}, {"f": "img/papiro.webp", "c": "La pianta del papiro"}], "src": 124},
{"ch": 2, "h": "Il soffitto della sala ipostila", "p": "", "m": [{"f": "img/s125_1.webp", "c": "Il soffitto dipinto tra le colonne."}], "src": 125},
{"ch": 2, "h": "Il lago sacro", "p": "", "m": [{"f": "img/lago.webp", "c": "Il lago sacro di Karnak"}, {"f": "img/karnak.webp", "c": "Il Tempio di Amon visto dal lago sacro"}], "pg": "lago", "tt": "Accanto al tempio c’è un grande bacino d’acqua. I sacerdoti si lavavano qui prima di entrare davanti al dio."},
{"ch": 2, "h": "Il Tempio di Amon ricostruito", "p": "", "m": [{"f": "img/s182_1_r.webp", "c": "Ricostruzione del Tempio di Amon nel momento di massima espansione."}], "src": 182},
{"ch": 2, "sec": 1, "m": [{"f": "img/s090_1.webp", "c": "La facciata del grande tempio con i quattro colossi di Ramses II."}], "h": "Abu Simbel", "p": "", "tt": "Abu Simbel si trova nel sud dell'Egitto, vicino al confine con il Sudan. Qui, intorno al 1260 a.C., il faraone Ramses II fece scavare nella roccia della montagna due templi: uno per sé e per gli dei, l'altro per la sua sposa Nefertari.\nNegli anni Sessanta del Novecento i templi furono tagliati a blocchi e rimontati più in alto, per salvarli dalle acque del lago Nasser.", "pg": "s79", "kick": "Approfondimento"},
{"ch": 2, "h": "Ramses II", "p": "", "m": [{"f": "img/s080_1.webp", "c": "Statua di Ramses II."}, {"f": "img/s080_2.webp", "c": "Busto colossale di Ramses II al British Museum."}], "src": 80},
{"ch": 2, "h": "Ramses II al cinema", "p": "", "tt": "La figura di Ramses II ha affascinato anche il cinema: è il faraone di molti film sull’Esodo, come «I dieci comandamenti» (1956), dove era interpretato da Yul Brynner.", "m": [{"f": "img/s081_1.webp", "c": "Ramses II in un film."}], "src": 81},
{"ch": 2, "h": "Giovanni Battista Belzoni", "p": "", "m": [{"f": "img/s082_1.webp", "c": "Giovanni Battista Belzoni, incisione."}], "src": 82},
{"ch": 2, "h": "Abu Simbel nell’Ottocento", "p": "", "m": [{"f": "img/s083_1.webp", "c": "Il Nilo e la roccia di Abu Simbel, dipinto."}], "src": 83},
{"ch": 2, "h": "Abu Simbel nei disegni dei viaggiatori", "p": "", "m": [{"f": "img/s084_1.webp", "c": "Un colosso di Abu Simbel, disegno."}, {"f": "img/s084_2.webp", "c": "Viaggiatori davanti a un colosso coperto di sabbia, acquerello."}, {"f": "img/s084_3.webp", "c": "La facciata del tempio, disegno."}, {"f": "img/s084_4.webp", "c": "I colossi tra le rocce, incisione."}], "src": 84},
{"ch": 2, "h": "Abu Simbel sotto la sabbia", "p": "", "m": [{"f": "img/s085_1.webp", "c": "Il tempio di Abu Simbel quasi coperto dalla sabbia, acquerello."}], "src": 85},
{"ch": 2, "h": "Abu Simbel sotto la sabbia", "p": "", "m": [{"f": "img/s086_1.webp", "c": "I colossi di Abu Simbel affiorano dalla sabbia, litografia."}], "src": 86},
{"ch": 2, "h": "Abu Simbel nelle prime fotografie", "p": "", "m": [{"f": "img/s087_1.webp", "c": "I colossi di Abu Simbel, fotografia dell’Ottocento."}, {"f": "img/s087_2.webp", "c": "Un colosso di Ramses II, fotografia antica."}, {"f": "img/s087_3.webp", "c": "Un colosso di Ramses II, fotografia antica."}], "src": 87},
{"ch": 2, "h": "La sabbia viene rimossa", "p": "", "m": [{"f": "img/s088_1.webp", "c": "Una ruspa toglie la sabbia davanti al tempio."}, {"f": "img/s088_2.webp", "c": "I colossi liberati dalla sabbia."}], "src": 88},
{"ch": 2, "h": "Abu Simbel e il lago Nasser", "p": "", "m": [{"f": "img/s089_1.webp", "c": "I templi di Abu Simbel sulla riva del lago Nasser, dall’alto."}], "src": 89},
{"ch": 2, "h": "Il grande tempio di Ramses II", "p": "", "m": [{"f": "img/s090_1.webp", "c": "La facciata del grande tempio con i quattro colossi di Ramses II."}], "src": 90},
{"ch": 2, "h": "La pianta del tempio", "p": "", "m": [{"f": "img/s091_1.webp", "c": "Pianta del tempio di Ramses II ad Abu Simbel."}], "src": 91},
{"ch": 2, "h": "Dentro il tempio", "p": "", "m": [{"f": "img/s092_1.webp", "c": "La grande sala con le statue di Ramses come Osiride."}], "src": 92},
{"ch": 2, "h": "Il santuario", "p": "", "m": [{"f": "img/s093_1.webp", "c": "Il santuario con le statue degli dei."}], "src": 93},
{"ch": 2, "h": "La sala con i pilastri", "p": "", "tt": "Nel grande tempio di Abu Simbel, dopo l’ingresso, si apre una grande sala sostenuta da otto pilastri. Davanti a ciascuno c’è una statua gigantesca di Ramses II nelle vesti del dio Osiride. Sulle pareti sono scolpite le sue battaglie, come quella di Qadesh.", "m": [{"f": "img/s094_1.webp", "c": "La sala con i pilastri."}], "src": 94},
{"ch": 2, "h": "Il tempio di Nefertari", "p": "", "m": [{"f": "img/s095_1.webp", "c": "La facciata del tempio di Nefertari."}], "src": 95},
{"ch": 2, "h": "Nefertari come dea Hathor", "p": "", "m": [{"f": "img/s096_1.webp", "c": "Nefertari con la corona della dea Hathor."}], "src": 96},
{"ch": 2, "h": "Le teste dei colossi", "p": "", "m": [{"f": "img/s097_1.webp", "c": "Le teste dei colossi durante lo spostamento."}], "src": 97},
{"ch": 2, "h": "Dove si trova Abu Simbel", "p": "", "m": [{"f": "img/s008_1.webp", "c": "Carta dell’Egitto con il Nilo, Luxor, Assuan e Abu Simbel."}, {"w": "luoghi", "on": ["abu", "assuan"], "v": ["egitto", "nubia"], "r": 1.1, "c": ""}], "src": 98},
{"ch": 2, "h": "Lo spostamento dei templi", "p": "", "m": [{"f": "img/s099_1.webp", "c": "Lo spostamento dei templi di Abu Simbel, schema."}], "src": 99},
{"ch": 2, "h": "Come si sposta un tempio", "p": "", "m": [{"w": "sposta", "r": 2, "c": ""}], "pg": "sposta", "tt": "Tra il 1964 e il 1968 i due templi vengono tagliati in più di mille blocchi e ricomposti in un luogo più alto. È un lavoro di molti Paesi, guidato dall’UNESCO.", "th": "img/th/s100_1.webp"},
{"ch": 2, "h": "I templi tagliati a blocchi", "p": "", "m": [{"f": "img/s100_1.webp", "c": "Una testa di colosso sollevata con la gru."}, {"f": "img/s100_2.webp", "c": "Operai tagliano i blocchi di un colosso."}], "src": 100},
{"ch": 2, "h": "Lo spostamento dei templi", "p": "", "m": [{"f": "img/s101_1.webp", "c": "I colossi coperti di sabbia durante i lavori."}], "src": 101},
{"ch": 2, "h": "La nuova collina", "p": "", "m": [{"f": "img/s102_1.webp", "c": "La cupola che sostiene la nuova collina."}], "src": 102},
{"ch": 2, "h": "Dentro la collina artificiale", "p": "", "m": [{"f": "img/s103_1.webp", "c": "Spaccato della collina artificiale sopra il tempio.", "pa": 1}], "src": 103},
{"ch": 2, "h": "I colossi di Ramses II", "p": "", "m": [{"f": "img/s104_1.webp", "c": "I quattro colossi di Ramses II."}], "src": 104},
{"ch": 2, "h": "Un colosso da vicino", "p": "", "m": [{"f": "img/s105_1.webp", "c": "Un colosso di Ramses II e una figura della famiglia reale."}], "src": 105},
{"ch": 2, "h": "Il grande tempio", "p": "", "m": [{"f": "img/s106_1.webp", "c": "La facciata del grande tempio."}], "src": 106},
{"ch": 2, "h": "Il grande tempio", "p": "", "m": [{"f": "img/s107_1.webp", "c": "Il grande tempio e il lago."}], "src": 107},
{"ch": 2, "h": "Il tempio di Nefertari", "p": "", "m": [{"f": "img/s108_1.webp", "c": "La facciata del tempio di Nefertari al tramonto."}], "src": 108},
{"ch": 2, "h": "Il tempio di Nefertari", "p": "", "m": [{"f": "img/s109_1.webp", "c": "Le statue del tempio di Nefertari."}], "src": 109},
{"ch": 2, "h": "I due templi sul lago", "p": "", "m": [{"f": "img/s110_1.webp", "c": "I due templi di Abu Simbel visti dal lago."}], "src": 110},
{"ch": 2, "h": "Abu Simbel oggi", "p": "", "m": [{"f": "img/s111_1.webp", "c": "I colossi del grande tempio."}, {"f": "img/s111_2.webp", "c": "Il grande tempio e il lago."}, {"f": "img/s111_3.webp", "c": "Statua di Ramses II con i visitatori."}, {"f": "img/s111_4.webp", "c": "Un colosso di Ramses II."}, {"f": "img/s111_5.webp", "c": "Il volto di un colosso."}], "src": 111},
{"ch": 2, "h": "Dentro il tempio", "p": "", "m": [{"f": "img/s112_1.webp", "c": "Le statue dentro il grande tempio."}], "src": 112},
{"ch": 3, "h": "La statua di Micerino", "p": "", "m": [{"f": "img/micerino.webp", "c": "Micerino tra due dee, 2500-2482 a.C. Il Cairo, Museo Egizio"}], "pg": "secmic", "tt": "Un faraone di pietra scura cammina tra due dee. Le sue forme seguono regole precise, valide per tutte le statue egizie.", "sec": 1, "pos": "50% 9%"},
{"ch": 3, "h": "Le triadi di Micerino", "p": "", "m": [{"f": "img/s178_1.webp", "c": "Le triadi di Micerino al momento della scoperta."}], "src": 178},
{"ch": 3, "h": "La statua di Micerino", "p": "Scultura egizia\nLe regole della scultura\nLa posa rigida, il volto inespressivo, le braccia aderenti al corpo, i pugni chiusi e la gamba sinistra portata in avanti: questo è lo schema adottato per tutte le sculture egizie di figure stanti, cioè in piedi.\nNon fa eccezione il gruppo scultoreo di Micerino tra due dee del 2500-2482 a.C., in cui le figure sporgono quasi del tutto dallo sfondo di pietra, un tipo di scultura chiamato altorilievo. Il re è al centro, con la corona allungata dell’Alto Egitto, la tipica barbetta finta e lo shendyt, la gonna corta dei faraoni.\nAlla sua destra sta la dea Hathor, rappresentata con un disco solare incastrato tra le corna di vacca. Dall’altro lato è collocata invece una dea minore.\nNonostante i loro corpi siano modellati seguendo le forme proprie delle figure umane, i tre personaggi appaiono rigidi e geometrici. Non si tratta di un difetto ma è l’effetto dell’idealizzazione che gli Egizi applicano ai corpi: le figure non devono assomigliare agli esseri umani reali, non devono avere segni dell’età o espressioni del volto, ma devono apparire eterni e perfetti come si addice alle divinità.", "m": [], "src": 197, "art": ["img/s180_2_r.webp", "Micerino tra due dee."]},
{"ch": 3, "h": "Osserva la statua", "p": "", "m": [{"w": "punti", "r": 1.5, "c": "", "k": "micerino"}], "pg": "pmic", "tt": "Tocca i numeri per scoprire le regole della scultura egizia.", "th": "img/th/micerino.webp"},
{"ch": 3, "h": "Quanto sporge una figura?", "p": "", "m": [{"w": "rilievo", "r": 2, "c": ""}], "pg": "rilievo", "tt": "Guarda la scultura di fianco: nel bassorilievo la figura sporge poco dal fondo, nell’altorilievo sporge quasi del tutto. La statua a tutto tondo è libera da ogni lato.", "th": "img/th/s180_2_r.webp"},
{"ch": 3, "h": "Le triadi di Micerino", "p": "", "m": [{"f": "img/s179_1.webp", "c": "Triade di Micerino con la dea Hathor seduta."}, {"f": "img/s179_2.webp", "c": "Micerino tra due dee."}], "src": 179},
{"ch": 3, "h": "Lo stesso schema", "p": "", "m": [{"f": "img/regina.webp", "c": "Micerino e la regina, circa 2490 a.C. Boston, Museum of Fine Arts"}, {"f": "img/s179_2.webp", "c": "Micerino tra due dee."}], "pg": "regina", "tt": "Anche accanto alla regina Micerino ha i pugni chiusi, le braccia lungo il corpo e la gamba sinistra avanti. La regina lo abbraccia e fa un passo più piccolo."},
{"ch": 3, "h": "UNA MOLTITUDINE DI DEI", "p": "Sono oltre duemila le divinità adorate dagli Egizi. Ognuna di loro era collegata con un aspetto della vita umana, con un fenomeno della natura o con un concetto astratto. Il dio più importante era Ra, dio del Sole, riconoscibile per la testa di falco e per il grande disco solare sulla testa. Tra le divinità maggiori c’è anche la coppia Osiride e Iside. Il primo è il dio dell’oltretomba mentre la sua sposa è dea della maternità e della fertilità.", "m": [], "src": 198, "art": ["img/s141_2.webp", "Osiride con la pelle verde, pittura della tomba."]},
{"ch": 3, "h": "Riconosci gli dei", "p": "", "m": [{"w": "dei", "r": 1.7, "c": ""}], "pg": "dei", "tt": "Ogni divinità si riconosce dalla testa, dal copricapo o dagli oggetti che tiene in mano.", "th": "img/th/s180_1_r.webp"},
{"ch": 3, "h": "Gli dei e la triade di Micerino", "p": "", "m": [{"f": "img/s180_1_r.webp", "c": "Gli dei egizi: Ra, Osiride, Iside, Amon, Anubi, Horus, Set, Thot, Bastet, Hathor."}, {"f": "img/s180_2_r.webp", "c": "Micerino tra due dee."}], "src": 180},
{"ch": 4, "h": "I volti dei faraoni", "p": "", "m": [{"f": "img/s171_2.webp", "c": "Il busto di Nefertiti nella vetrina."}], "pg": "secvolti", "tt": "Una regina dal volto vivo e un re ragazzo coperto d’oro: due ritratti diversi, fatti a pochi anni di distanza.", "sec": 1, "pos": "50% 40%"},
{"ch": 4, "h": "I volti dei faraoni", "p": "Scultura egizia\nIl Busto di Nefertiti\nNefertiti era la moglie di Akhenaton, il faraone ricordato per il tentativo di imporre in Egitto il culto esclusivo di Aton come dio del Sole, al posto di tutti gli altri dei. Akhenaton, inoltre, ha cercato di dare all’arte egizia un maggiore realismo. Nefertiti invece è ricordata per la sua straordinaria bellezza, come rivelato dal suo nome che significa “la bella è arrivata”, una bellezza testimoniata anche dalle sculture che la ritraggono.\nLa più famosa è un busto molto realistico nel quale la regina indossa un alto copricapo cilindrico e porta al collo l’usekh, un ampio collare egizio. Il viso, lavorato su un sottile strato di gesso su pietra calcarea, è armonioso ed espressivo; la linea degli occhi e delle labbra nitida e raffinata. Un occhio è privo dell’inserto in vetro. Questa mancanza probabilmente è dovuta al fatto che il busto non era una scultura definitiva ma solo un modello realizzato dallo scultore come riferimento per altre opere.", "m": [], "src": 199, "art": ["img/s171_1.webp", "Il busto di Nefertiti."]},
{"ch": 4, "h": "La scoperta del busto di Nefertiti", "p": "", "m": [{"f": "img/s169_1.webp", "c": "Gli archeologi tengono il busto di Nefertiti appena trovato."}, {"f": "img/s169_2.webp", "c": "La scoperta del busto di Nefertiti, foto a colori."}, {"w": "luoghi", "on": ["amarna"], "v": ["egitto"], "r": 1.1, "c": ""}], "src": 169, "pg": "s169"},
{"ch": 4, "h": "Akhenaton e Nefertiti", "p": "", "m": [{"f": "img/s170_1.webp", "c": "Akhenaton, Nefertiti e le figlie sotto i raggi di Aton, rilievo."}], "src": 170},
{"ch": 4, "h": "Akhenaton, il padre", "p": "", "m": [{"f": "img/s048_1.webp", "c": "Statua colossale di Akhenaton."}, {"f": "img/s048_2.webp", "c": "Akhenaton, Nefertiti e le figlie sotto i raggi di Aton, rilievo."}], "src": 48},
{"ch": 4, "h": "Il busto di Nefertiti", "p": "", "m": [{"f": "img/s171_1.webp", "c": "Il busto di Nefertiti."}, {"f": "img/s171_2.webp", "c": "Il busto di Nefertiti nella vetrina."}, {"f": "img/s171_3.webp", "c": "Il busto di Nefertiti nella sala buia."}, {"f": "img/s171_4.webp", "c": "Il busto di Nefertiti, di tre quarti."}, {"f": "img/s171_3.webp", "c": "Il busto di Nefertiti nella sala buia."}], "src": 171},
{"ch": 4, "h": "L’occhio di Nefertiti", "p": "", "m": [{"f": "img/s172_1.webp", "c": "L’occhio del busto di Nefertiti."}], "src": 172},
{"ch": 4, "h": "Le labbra di Nefertiti", "p": "", "m": [{"f": "img/s173_1.webp", "c": "Le labbra e il mento del busto di Nefertiti."}], "src": 173},
{"ch": 4, "h": "Il busto al museo", "p": "", "m": [{"f": "img/s174_1.webp", "c": "Visitatori davanti al busto di Nefertiti."}], "src": 174},
{"ch": 4, "h": "Il busto al Neues Museum di Berlino", "p": "", "m": [{"f": "img/s175_1.webp", "c": "Il busto di Nefertiti al centro della sala."}], "src": 175},
{"ch": 4, "h": "Nefertiti e Tutankhamon", "p": "", "m": [{"f": "img/s176_1_r.webp", "c": "Il busto di Nefertiti."}, {"f": "img/s176_2_r.webp", "c": "La maschera d’oro di Tutankhamon."}], "src": 176},
{"ch": 4, "h": "La Maschera di Tutankhamon", "p": "Salito al trono in tenera età e morto a soli 18 anni, Tutankhamon è noto come “il faraone bambino”. Ma ancor di più deve la sua fama allo splendore della tomba, ritrovata intatta nel 1922 dall’archeologo inglese Howard Carter. Si tratta di un evento straordinario, perché nel corso della storia la maggior parte delle sepolture egizie sono state depredate di ogni tesoro.\nUno degli oggetti più preziosi è la maschera funeraria posata sul volto della mummia e nascosta all’interno di quattro sarcofagi posti uno dentro l’altro. È composta interamente di oro e lapislazzuli e mostra il volto del defunto con il nemes, il copricapo a strisce dei faraoni, e la barba cilindrica.\nCome nel passato, il volto è fortemente idealizzato. Durante il suo regno, infatti, Tutankhamon ha ripristinato sia la religione sia le convenzioni artistiche precedenti all’era di Akhenaton, di cui era il successore.", "m": [], "src": 200, "art": ["img/s033_1.webp", "La maschera d’oro di Tutankhamon."]},
{"ch": 4, "h": "La maschera d’oro", "p": "", "m": [{"f": "img/s034_1.webp", "c": "La maschera d’oro di Tutankhamon."}], "src": 34},
{"ch": 4, "h": "Girala intorno", "p": "Ecco la maschera d’oro in 3D. Ruotala con il dito per vederla davanti, di lato e da dietro, come i visitatori intorno alla vetrina del museo. Poi accendi la torcia: illuminata di lato, nel buio, l’oro e i lapislazzuli cambiano a ogni movimento. (Modello 3D «Tutankhamun Gold Mask» di amirfiala1 su Sketchfab, licenza CC BY 4.0.)", "m": [{"w": "model", "bg": 1, "model": "maschera", "c": "Maschera d’oro di Tutankhamon, modello 3D di amirfiala1 (Sketchfab, CC BY 4.0)."}, {"f": "img/s035_1.webp", "c": "La maschera d’oro vista da dietro, di lato e di fronte."}]},
{"ch": 4, "h": "Uno dentro l’altro", "p": "", "m": [{"w": "sarcofagi", "r": 1.6, "c": ""}], "pg": "sarcofagi", "tt": "Per arrivare alla mummia Carter deve aprire otto involucri, uno dentro l’altro.", "th": "img/th/s036_1.webp"},
{"ch": 4, "h": "I sarcofagi", "p": "", "m": [{"f": "img/s036_1.webp", "c": "I sarcofagi e le cappelle uno dentro l’altro."}], "src": 36},
{"ch": 4, "h": "Howard Carter", "p": "", "m": [{"f": "img/s007_1.webp", "c": "Howard Carter, l’archeologo che scoprì la tomba di Tutankhamon."}], "src": 7},
{"ch": 4, "h": "Valle dei Re", "p": "", "m": [{"f": "img/s008_1.webp", "c": "Carta dell’Egitto con il Nilo, Luxor, Assuan e Abu Simbel."}, {"w": "luoghi", "on": ["vre", "karnak", "tebe", "vregine"], "v": ["tebe", "egitto"], "r": 1.1, "c": ""}], "src": 8},
{"ch": 4, "h": "Valle dei Re", "p": "", "m": [{"f": "img/s009_1.webp", "c": "La Valle dei Re."}, {"f": "img/s009_2.webp", "c": "Visitatori nella Valle dei Re."}, {"f": "img/s009_3.webp", "c": "La Valle dei Re e i campi coltivati lungo il Nilo."}], "src": 9, "pg": "s9"},
{"ch": 4, "h": "Cartiglio di Tutankhamon", "p": "", "m": [{"f": "img/s010_1.webp", "c": "I due cartigli di Tutankhamon: Neb-kheper(u)-ra e Tut-ankh-amon.", "pa": 1}, {"f": "img/s010_2.webp", "c": "I cartigli di Tutankhamon.", "pa": 1}, {"f": "img/s010_2.webp", "c": "I cartigli di Tutankhamon.", "pa": 1}], "src": 10},
{"ch": 4, "h": "La tomba di Tutankhamon", "p": "", "m": [{"f": "img/s011_1.webp", "c": "La Valle dei Re al tempo degli scavi."}, {"f": "img/s011_2.webp", "c": "L’ingresso della tomba di Tutankhamon."}, {"f": "img/s011_3.webp", "c": "L’ingresso della tomba nella Valle dei Re."}], "src": 11},
{"ch": 4, "h": "Valle dei Re", "p": "", "m": [{"f": "img/s012_1.webp", "c": "Gli scavi nella Valle dei Re."}, {"f": "img/s012_2.webp", "c": "Visitatori all’ingresso della tomba."}], "src": 12},
{"ch": 4, "h": "Carter nella Valle dei Re", "p": "", "m": [{"f": "img/s013_1.webp", "c": "Howard Carter e Lord Carnarvon nella Valle dei Re."}], "src": 13},
{"ch": 4, "h": "Howard Carter", "p": "", "m": [{"f": "img/s014_1.webp", "c": "Howard Carter, ritratto."}, {"f": "img/s014_2.webp", "c": "Howard Carter, foto a colori."}, {"f": "img/s014_3.webp", "c": "Howard Carter con il cappello a cilindro."}], "src": 14},
{"ch": 4, "h": "Le scale della tomba", "p": "", "m": [{"f": "img/s015_1.webp", "c": "La scala che scende verso la tomba."}], "src": 15},
{"ch": 4, "h": "La porta sigillata", "p": "", "m": [{"f": "img/s016_1.webp", "c": "Il sigillo di corda sulla porta della camera funeraria."}], "src": 16},
{"ch": 4, "h": "Davanti alla porta", "p": "", "m": [{"f": "img/s017_1.webp", "c": "Carter apre le porte delle cappelle."}, {"f": "img/s017_2.webp", "c": "Carter apre le porte delle cappelle, foto a colori."}], "src": 17},
{"ch": 4, "h": "L’anticamera", "p": "", "m": [{"f": "img/s018_1.webp", "c": "L’anticamera piena di carri e letti funerari."}, {"f": "img/s018_2.webp", "c": "Uno degli oggetti dell’anticamera."}], "src": 18},
{"ch": 4, "h": "Gli oggetti dell’anticamera", "p": "", "m": [{"f": "img/s019_1.webp", "c": "Letti funerari e casse nell’anticamera."}, {"f": "img/s019_2.webp", "c": "Casse e cesti ammassati."}, {"f": "img/s019_3.webp", "c": "Letti, sgabelli e contenitori per il cibo."}, {"f": "img/s019_4.webp", "c": "Casse numerate e la statua di Anubi."}, {"f": "img/s019_5.webp", "c": "Vasi canopi in alabastro."}], "src": 19},
{"ch": 4, "h": "L’anticamera", "p": "", "m": [{"f": "img/s020_1.webp", "c": "L’anticamera con letti funerari e casse."}], "src": 20},
{"ch": 4, "h": "Si apre il muro", "p": "", "m": [{"f": "img/s021_1.webp", "c": "Carter apre il muro della camera funeraria."}, {"f": "img/s021_2.webp", "c": "Carter e i suoi collaboratori davanti al muro aperto."}], "src": 21},
{"ch": 4, "h": "I guardiani della camera funeraria", "p": "", "m": [{"f": "img/s022_1.webp", "c": "Le due statue di guardiani ai lati dell’ingresso della camera funeraria."}], "src": 22},
{"ch": 4, "h": "La pianta della tomba", "p": "", "m": [{"f": "img/s023_1.webp", "c": "Plastico della tomba di Tutankhamon."}], "src": 23},
{"ch": 4, "h": "La camera funeraria", "p": "", "m": [{"f": "img/s024_1.webp", "c": "La camera funeraria dipinta con il sarcofago."}], "src": 24},
{"ch": 4, "h": "Le cappelle dorate", "p": "", "m": [{"f": "img/s025_1.webp", "c": "Lo smontaggio delle cappelle dorate."}, {"f": "img/s025_2.webp", "c": "Il lavoro sulle cappelle dorate."}], "src": 25},
{"ch": 4, "h": "Il sarcofago di pietra", "p": "", "m": [{"f": "img/s026_1.webp", "c": "L’apertura del sarcofago di pietra."}], "src": 26},
{"ch": 4, "h": "Il sarcofago", "p": "", "m": [{"f": "img/s027_1.webp", "c": "Il sarcofago di pietra aperto."}], "src": 27},
{"ch": 4, "h": "Il sarcofago", "p": "", "m": [{"f": "img/s028_1.webp", "c": "Il coperchio del sarcofago sollevato."}], "src": 28},
{"ch": 4, "h": "Il sarcofago d’oro", "p": "", "m": [{"f": "img/s029_1.webp", "c": "Carter esamina il sarcofago d’oro."}], "src": 29},
{"ch": 4, "h": "Il sarcofago d’oro", "p": "", "m": [{"f": "img/s030_1.webp", "c": "Carter esamina il sarcofago d’oro, foto a colori."}], "src": 30},
{"ch": 4, "h": "La mummia", "p": "", "m": [{"f": "img/s031_1.webp", "c": "La mummia e la maschera d’oro di Tutankhamon."}], "src": 31},
{"ch": 4, "h": "La maschera d’oro", "p": "", "m": [{"f": "img/s032_1.webp", "c": "La maschera d’oro di Tutankhamon di lato."}], "src": 32},
{"ch": 4, "h": "La maschera d’oro", "p": "", "m": [{"f": "img/s033_1.webp", "c": "La maschera d’oro di Tutankhamon."}], "src": 33},
{"ch": 4, "h": "Valle dei Re", "p": "", "m": [{"f": "img/s035_1.webp", "c": "La maschera d’oro vista da dietro, di lato e di fronte."}, {"f": "img/s035_1.webp", "c": "La maschera d’oro vista da dietro, di lato e di fronte."}], "src": 35},
{"ch": 4, "h": "Il sollevamento del coperchio", "p": "", "m": [{"f": "img/s037_1.webp", "c": "Il coperchio del sarcofago sollevato con le carrucole."}], "src": 37},
{"ch": 4, "h": "Il lavoro nella tomba", "p": "", "m": [{"f": "img/s038_1.webp", "c": "Lavori nell’anticamera."}, {"f": "img/s038_2.webp", "c": "Lavori nell’anticamera, foto a colori."}], "src": 38},
{"ch": 4, "h": "Il restauro degli oggetti", "p": "", "m": [{"f": "img/s039_1.webp", "c": "Il restauro di una statua di guardiano."}, {"f": "img/s039_2.webp", "c": "Il restauro di un oggetto fuori dalla tomba."}], "src": 39},
{"ch": 4, "h": "Il trasporto degli oggetti", "p": "", "m": [{"f": "img/s040_1.webp", "c": "Gli oggetti imballati nelle casse."}], "src": 40},
{"ch": 4, "h": "Fuori dalla tomba", "p": "", "m": [{"f": "img/s041_1.webp", "c": "Un oggetto portato fuori dalla tomba."}, {"f": "img/s041_2.webp", "c": "Visitatori all’ingresso della tomba."}, {"f": "img/s041_3.webp", "c": "Il trasporto di un oggetto sotto scorta."}, {"f": "img/s041_4.webp", "c": "Visitatori nella tomba."}, {"f": "img/s041_5.webp", "c": "L’uscita degli oggetti dalla tomba."}, {"f": "img/s041_6.webp", "c": "Il trasporto degli oggetti nella Valle dei Re."}], "src": 41},
{"ch": 4, "h": "Verso il Nilo", "p": "", "m": [{"f": "img/s042_1.webp", "c": "Il convoglio che porta gli oggetti verso il Nilo."}], "src": 42},
{"ch": 4, "h": "La maschera al museo", "p": "", "m": [{"f": "img/s043_1.webp", "c": "Visitatori fotografano la maschera d’oro al museo."}], "src": 43},
{"ch": 4, "h": "La maschera al museo", "p": "", "m": [{"f": "img/s044_1.webp", "c": "La maschera d’oro nella vetrina del museo."}, {"f": "img/s044_2.webp", "c": "Una visitatrice davanti alla maschera d’oro."}, {"f": "img/s044_3.webp", "c": "Visitatori intorno alla vetrina della maschera."}], "src": 44},
{"ch": 4, "h": "La maschera al museo", "p": "", "m": [{"f": "img/s045_1.webp", "c": "La maschera d’oro nella vetrina del Museo del Cairo."}], "src": 45},
{"ch": 4, "h": "La scoperta sui giornali", "p": "", "m": [{"f": "img/s046_1.webp", "c": "La Domenica del Corriere racconta la scoperta della tomba."}, {"f": "img/s046_2.webp", "c": "Il New York Times annuncia l’apertura della camera funeraria."}, {"f": "img/s046_3.webp", "c": "The Times: le prime fotografie dalla tomba del faraone."}, {"f": "img/s046_4.webp", "c": "Daily Mail: «Howard Discovers All»."}, {"f": "img/s046_5.webp", "c": "«New tomb found, Egypt’s greatest»: un titolo di giornale."}], "src": 46},
{"ch": 4, "h": "La moda egizia: i gioielli", "p": "", "m": [{"f": "img/s073_1.webp", "c": "Guanti con decorazioni egizie."}, {"f": "img/s073_2.webp", "c": "Spilla a forma di scarabeo alato."}, {"f": "img/s073_3.webp", "c": "Spilla con volto egizio, oro e smalti."}, {"f": "img/s073_4.webp", "c": "Spilla con geroglifici."}, {"f": "img/s073_5.webp", "c": "Spilla con una figura egizia su lapislazzuli."}, {"f": "img/s073_6.webp", "c": "Collana in stile egizio."}, {"f": "img/s073_7.webp", "c": "Spilla a scarabeo con ali turchesi."}, {"f": "img/s073_8.webp", "c": "Spilla con fiori di loto stilizzati."}], "src": 73},
{"ch": 4, "h": "La moda egizia: i vestiti", "p": "", "m": [{"f": "img/s074_1.webp", "c": "Figurini di moda degli anni Venti in stile egizio."}, {"f": "img/s074_2.webp", "c": "Una donna vestita alla moda egizia."}, {"f": "img/s074_3.webp", "c": "Un’attrice in costume egizio."}, {"f": "img/s074_4.webp", "c": "Tessuto con fiori di loto e geroglifici."}], "src": 74},
{"ch": 4, "h": "Cinema in stile egizio", "p": "", "m": [{"f": "img/s075_1.webp", "c": "L’Egyptian Theatre di Hollywood."}, {"f": "img/s075_2.webp", "c": "La sala di un cinema decorata in stile egizio."}, {"f": "img/s075_3.webp", "c": "Edificio con colonne e gatti in stile egizio."}, {"f": "img/s075_4.webp", "c": "Cinema con la facciata in stile egizio."}], "src": 75},
{"ch": 4, "h": "L’Egitto nella pubblicità", "p": "", "m": [{"f": "img/s076_1.webp", "c": "Pubblicità del profumo Ramsès."}, {"f": "img/s076_2.webp", "c": "Manifesto delle sigarette egiziane «Nerma»."}, {"f": "img/s076_3.webp", "c": "Pubblicità del sapone Palmolive con una donna egizia."}, {"f": "img/s076_4.webp", "c": "Etichetta dei limoni «King Tut»."}, {"f": "img/s076_5.webp", "c": "Figurina pubblicitaria con un funerale egizio."}, {"f": "img/s076_6.webp", "c": "Manifesto turistico del Cairo."}, {"f": "img/s076_7.webp", "c": "Pubblicità della cipria Ramsès."}, {"f": "img/s076_8.webp", "c": "Spartito della canzone «Old King Tut»."}], "src": 76},
{"ch": 4, "h": "La mostra di Tutankhamon", "p": "", "m": [{"f": "img/s047_1.webp", "c": "Folla intorno a una vetrina della mostra di Tutankhamon."}, {"f": "img/s047_2.webp", "c": "La coda di visitatori davanti al British Museum."}, {"f": "img/s047_3.webp", "c": "In coda sotto la pioggia per la mostra «Treasures of Tutankhamun»."}], "src": 47},
{"ch": 4, "h": "Il gruppo degli scavi", "p": "", "m": [{"f": "img/s077_1.webp", "c": "Carter, Lord Carnarvon e la loro squadra davanti alla tomba."}], "src": 77},
{"ch": 4, "h": "La maledizione di Tutankhamon", "p": "", "m": [{"f": "img/s078_1.webp", "c": "«The Curse of King Tut’s Tomb», copertina di un film."}, {"f": "img/s078_2.webp", "c": "Manifesto dello spettacolo «Carter the Great»."}, {"f": "img/s078_3.webp", "c": "«La maledizione dei faraoni» di Philipp Vandenberg, copertina."}], "src": 78},
{"ch": 4, "h": "Tutankhamon bambino", "p": "", "m": [{"f": "img/s049_1.webp", "c": "Testa di Tutankhamon bambino che esce da un fiore di loto."}], "src": 49},
{"ch": 4, "h": "Tutankhamon bambino", "p": "", "m": [{"f": "img/s050_1.webp", "c": "Testa di Tutankhamon bambino, di fronte."}, {"f": "img/s050_2.webp", "c": "Testa di Tutankhamon bambino, di tre quarti."}, {"f": "img/s050_3.webp", "c": "Testa di Tutankhamon sul fiore di loto, di fronte."}, {"f": "img/s050_4.webp", "c": "Testa di Tutankhamon sul fiore di loto, di tre quarti."}, {"f": "img/s050_5.webp", "c": "Testa di Tutankhamon sul fiore di loto, di profilo."}], "src": 50},
{"ch": 4, "h": "Ritratti di Tutankhamon", "p": "", "m": [{"f": "img/s051_1.webp", "c": "Busto di Tutankhamon al museo."}, {"f": "img/s051_2.webp", "c": "Testa di Tutankhamon in pietra."}], "src": 51},
{"ch": 4, "h": "La mummia", "p": "", "m": [{"f": "img/s052_1.webp", "c": "La mummia di Tutankhamon fotografata da Harry Burton nel 1926."}], "src": 52},
{"ch": 4, "h": "Com’era Tutankhamon", "p": "", "m": [{"f": "img/s053_1.webp", "c": "Lo scheletro della mummia."}, {"f": "img/s053_2.webp", "c": "Ricostruzione del corpo di Tutankhamon con il bastone."}, {"f": "img/s053_3.webp", "c": "Statua di guardiano con il bastone."}, {"f": "img/s053_4.webp", "c": "Tutankhamon sul carro da guerra, scrigno dipinto."}, {"f": "img/s053_5.webp", "c": "Un carro della tomba."}], "src": 53},
{"ch": 4, "h": "Il volto ricostruito", "p": "", "m": [{"f": "img/s052_1.webp", "c": "La mummia di Tutankhamon fotografata da Harry Burton nel 1926."}, {"f": "img/s054_2.webp", "c": "Ricostruzione del volto di Tutankhamon."}], "src": 54},
{"ch": 4, "h": "Il volto ricostruito", "p": "", "m": [{"f": "img/s055_1.webp", "c": "Ricostruzione del volto di Tutankhamon di profilo, di tre quarti e di fronte."}], "src": 55},
{"ch": 4, "h": "Ricostruzioni del volto", "p": "", "m": [{"f": "img/s056_1.webp", "c": "Testa di Tutankhamon bambino e ricostruzione del volto."}, {"f": "img/s056_1.webp", "c": "Testa di Tutankhamon bambino e ricostruzione del volto."}], "src": 56},
{"ch": 4, "h": "Ricostruzioni del volto", "p": "", "m": [{"f": "img/s035_1.webp", "c": "La maschera d’oro vista da dietro, di lato e di fronte."}, {"f": "img/s057_2.webp", "c": "La maschera d’oro e una ricostruzione del volto."}, {"f": "img/s053_3.webp", "c": "Statua di guardiano con il bastone."}], "src": 57},
{"ch": 4, "h": "Ricostruzioni del volto", "p": "", "m": [{"f": "img/s058_1.webp", "c": "Busto di Tutankhamon."}, {"f": "img/s058_2.webp", "c": "Ricostruzione: come poteva essere davvero Tutankhamon."}, {"f": "img/s058_3.webp", "c": "Ricostruzione del volto e la mummia."}], "src": 58},
{"ch": 4, "h": "Ricostruzioni del volto", "p": "", "m": [{"f": "img/s058_1.webp", "c": "Busto di Tutankhamon."}, {"f": "img/s059_2.webp", "c": "Ricostruzione del volto e il busto di Tutankhamon."}], "src": 59},
{"ch": 4, "h": "La maschera e il volto", "p": "", "m": [{"f": "img/s060_1.webp", "c": "La maschera d’oro e una ricostruzione del volto."}], "src": 60},
{"ch": 4, "h": "Volti scuri nell’arte egizia", "p": "", "m": [{"f": "img/s053_3.webp", "c": "Statua di guardiano con il bastone."}, {"f": "img/s062_2.webp", "c": "Faraone con la pelle scura, rilievo dipinto."}, {"f": "img/s062_3.webp", "c": "Busto di donna con la pelle scura."}, {"f": "img/s062_4.webp", "c": "La regina Ahmose-Nefertari dipinta con la pelle nera."}, {"f": "img/s062_5.webp", "c": "Statua del faraone Mentuhotep con la pelle nera."}, {"f": "img/s062_6.webp", "c": "La regina Ahmose-Nefertari, particolare."}], "src": 62},
{"ch": 4, "h": "Popoli in processione", "p": "", "m": [{"f": "img/s063_1.webp", "c": "Pittura con popoli stranieri che portano doni al faraone."}], "src": 63},
{"ch": 4, "h": "Popoli in processione", "p": "", "m": [{"f": "img/s063_1.webp", "c": "Pittura con popoli stranieri che portano doni al faraone."}], "src": 64},
{"ch": 4, "h": "I Nubiani", "p": "", "m": [{"f": "img/s065_1.webp", "c": "Nubiani in processione, pittura."}, {"f": "img/s065_2.webp", "c": "Nubiani che portano doni, pittura."}, {"f": "img/s065_3.webp", "c": "Le piramidi di Meroe, in Sudan."}, {"f": "img/s065_4.webp", "c": "Le piramidi di Meroe."}, {"f": "img/s065_5.webp", "c": "Le piramidi di Meroe nel deserto."}, {"w": "luoghi", "on": ["meroe", "abu"], "v": ["nubia"], "r": 1.1, "c": ""}], "src": 65, "pg": "s65"},
{"ch": 4, "h": "I faraoni neri", "p": "", "m": [{"f": "img/s066_1.webp", "c": "Corteo di un re nubiano, illustrazione."}, {"f": "img/s066_2.webp", "c": "Un re nubiano con la pelle di leopardo, illustrazione."}], "src": 66},
{"ch": 4, "h": "Tutankhamon in battaglia", "p": "", "m": [{"f": "img/s067_1.webp", "c": "Tutankhamon sul carro da guerra, scrigno dipinto."}], "src": 67},
{"ch": 4, "h": "Gli antichi Egizi erano davvero blu, gialli o verdi?", "p": "No, ma la loro arte sì. E ogni colore aveva un significato.\nNell'antico Egitto, il colore non veniva usato per mostrare il vero tono della pelle di una persona.\nEra simbolico, potente e profondamente legato alla loro religione.\n🟦 Blu: creazione, cielo, acqua, protezione\nUsato per gli dei connessi al cielo e alla rinascita.\n🟨 Giallo/Oro: la carne degli dei\nImmortale, eterno, splendente come il sole.\n🟩 Verde: vita, crescita, resurrezione\nOsiride è verde perché rappresenta la rinascita.\n⚫ Nero: il terreno fertile del Nilo\nSimbolo di rigenerazione e aldilà.\n🟥 Rosso: potere, calore, caos\nLegato all'energia, alla guerra e talvolta al pericolo.\nL'arte dell'antico Egitto non cercava di mostrare \"l'aspetto delle persone\".\nCercavano di mostrare ciò che rappresentavano.\nUn linguaggio visivo...\nUn codice simbolico...\nUna civiltà che infondeva un significato in ogni statua.", "m": [], "src": 68, "art": ["img/s069_1.webp", "«Gli antichi Egizi erano bianchi?»: statue e pitture."]},
{"ch": 4, "h": "Di che colore erano gli Egizi?", "p": "", "m": [{"f": "img/s069_1.webp", "c": "«Gli antichi Egizi erano bianchi?»: statue e pitture."}, {"f": "img/s069_2.webp", "c": "Rahotep e Nofret: lui ha la pelle scura, lei chiara."}, {"f": "img/s069_3.webp", "c": "«Gli antichi Egizi erano di legno?»: statue in legno."}, {"f": "img/s069_3.webp", "c": "«Gli antichi Egizi erano di legno?»: statue in legno."}, {"f": "img/s069_5.webp", "c": "Testa della regina Tiye."}, {"f": "img/s069_6.webp", "c": "Divinità e faraoni con pelle di colori diversi, papiro."}, {"f": "img/s069_7.webp", "c": "Statua in legno di una donna."}, {"f": "img/s069_8.webp", "c": "Donna con la veste di leopardo, rilievo dipinto."}, {"f": "img/s069_9.webp", "c": "Statua bianca di un faraone seduto."}], "src": 69},
{"ch": 4, "h": "Oro e blu", "p": "", "m": [{"f": "img/s070_1.webp", "c": "Maschera d’oro di Tuia."}, {"f": "img/s070_2.webp", "c": "La maschera d’oro di Tutankhamon."}, {"f": "img/s070_3.webp", "c": "«Gli antichi Egizi erano d’oro?»: maschere e sarcofagi d’oro."}, {"f": "img/s070_4.webp", "c": "Ushabti blu, statuetta funeraria."}, {"f": "img/s070_5.webp", "c": "Ushabti blu."}, {"f": "img/s070_6.webp", "c": "Divinità dipinte di blu, rilievo."}, {"f": "img/s070_7.webp", "c": "Maschera d’oro di profilo."}, {"f": "img/s070_8.webp", "c": "Maschera d’oro di Tuia."}, {"f": "img/s070_9.webp", "c": "Maschera dorata di una mummia."}, {"f": "img/s070_10.webp", "c": "«Gli antichi Egizi erano blu?»: teste e statuette blu."}, {"f": "img/s070_11.webp", "c": "Testa blu di profilo."}, {"f": "img/s070_3.webp", "c": "«Gli antichi Egizi erano d’oro?»: maschere e sarcofagi d’oro."}, {"f": "img/s070_13.webp", "c": "Sarcofago d’oro, particolare."}, {"f": "img/s070_10.webp", "c": "«Gli antichi Egizi erano blu?»: teste e statuette blu."}, {"f": "img/s070_15.webp", "c": "Divinità con la pelle di colori diversi, pittura."}], "src": 70},
{"ch": 4, "h": "Giallo, rosso e verde", "p": "", "m": [{"f": "img/s071_1.webp", "c": "«Gli antichi Egizi erano gialli?»: sarcofagi e pitture."}, {"f": "img/s071_1.webp", "c": "«Gli antichi Egizi erano gialli?»: sarcofagi e pitture."}, {"f": "img/s071_3.webp", "c": "Stele dipinta: un uomo dalla pelle rossa davanti a un dio."}, {"f": "img/s071_4.webp", "c": "«Gli antichi Egizi erano rossi?»: teste e pitture."}, {"f": "img/s071_5.webp", "c": "Sarcofago con il volto verde."}, {"f": "img/s071_6.webp", "c": "Il dio Ptah con la pelle verde, pittura."}, {"f": "img/s071_7.webp", "c": "Profilo dipinto di giallo."}, {"f": "img/s071_4.webp", "c": "«Gli antichi Egizi erano rossi?»: teste e pitture."}, {"f": "img/s071_9.webp", "c": "Sarcofago con il volto verde."}, {"f": "img/s071_10.webp", "c": "Maschera di sarcofago con il volto verde."}, {"f": "img/s071_11.webp", "c": "Maschera di sarcofago con il volto giallo."}, {"f": "img/s071_12.webp", "c": "Frammento di volto in diaspro rosso."}, {"f": "img/s071_13.webp", "c": "Statua di uno scriba con la pelle rossa."}, {"f": "img/s071_14.webp", "c": "Osiride con la pelle verde sul trono, pittura."}, {"f": "img/s071_15.webp", "c": "Scena di famiglia su fondo giallo, pittura."}, {"f": "img/s071_16.webp", "c": "Anubi accompagna il faraone, pittura."}], "src": 71},
{"ch": 4, "h": "Statue di colori diversi", "p": "", "m": [{"f": "img/s072_1.webp", "c": "Gruppo di statue in pietra chiara."}, {"f": "img/s072_2.webp", "c": "Statua di faraone in pietra nera."}, {"f": "img/s072_3.webp", "c": "Sarcofago d’oro."}, {"f": "img/s070_4.webp", "c": "Ushabti blu, statuetta funeraria."}, {"f": "img/s071_9.webp", "c": "Sarcofago con il volto verde."}], "src": 72},
{"ch": 5, "sec": 1, "m": [{"f": "img/s145_1.webp", "c": "Nefertari e la dea Iside."}], "h": "Tomba di Nefertari", "p": "", "tt": "Nefertari era la sposa preferita di Ramses II. La sua tomba, nella Valle delle Regine, è considerata la più bella d’Egitto: le pareti sono interamente dipinte, con colori ancora vivissimi."},
{"ch": 5, "h": "Tomba di Nefertari", "p": "NOME\nTomba della regina Nefertari\nDATA\n1290-1224 a.C.\nLUOGO\nValle delle Regine, Tebe, Egitto\nSTRUTTURA\nTomba sotterranea con sequenza di camere scavata nel fianco di una collina\nTECNICA PITTORICA\nTempera sopra uno strato di argilla e limo\nUn viaggio nell’oltretomba", "m": [], "src": 201, "art": ["img/camera.webp", "La camera funeraria con i pilastri dipinti."]},
{"ch": 5, "h": "La Valle delle Regine", "p": "", "tt": "La Valle delle Regine si trova sulla riva occidentale del Nilo, di fronte a Luxor, l’antica Tebe. Qui venivano sepolte le regine, le principesse e i principi del Nuovo Regno.", "m": [{"f": "img/s132_1.webp", "c": "La Valle delle Regine."}, {"w": "luoghi", "on": ["vregine", "vre", "karnak", "tebe"], "v": ["tebe", "egitto"], "r": 1.1, "c": ""}], "src": 132, "pg": "s132"},
{"ch": 5, "h": "Ernesto Schiaparelli", "p": "", "m": [{"f": "img/schiap.webp", "c": "Ernesto Schiaparelli, archeologo"}, {"f": "img/modello.webp", "c": "Modello in legno della tomba di Nefertari. Torino, Museo Egizio"}], "pg": "schiap", "tt": "Schiaparelli dirige il Museo Egizio di Torino e scava in Egitto dal 1903. Nel 1904 trova la tomba di Nefertari e ne fa costruire un modello in legno, che oggi è a Torino."},
{"ch": 5, "h": "La scoperta della tomba", "p": "", "m": [{"f": "img/s128_1.webp", "c": "L’ingresso della tomba di Nefertari."}, {"f": "img/s128_2.webp", "c": "L’ingresso della tomba, foto antica."}], "src": 128, "tt": "Quando nel 1904 l’archeologo italiano Ernesto Schiaparelli scoprì a Tebe la tomba sotterranea della regina Nefertari, la trovò completamente vuota: il corredo funerario era stato tutto saccheggiato.\nIn compenso le camere mostravano uno spettacolo grandioso: 3500 metri quadrati di superfici completamente dipinte con figure umane e geroglifici colorati risalenti al XIII secolo a.C.\nPurtroppo dopo l’apertura della tomba le pitture, realizzate con tempera sopra uno strato di argilla e limo, cominciarono presto a deteriorarsi. Solo un accurato lavoro di restauro ha permesso che questa splendida tomba giungesse fino a noi."},
{"ch": 5, "h": "La tomba nel 1904", "p": "", "m": [{"f": "img/s129_1.webp", "c": "Una camera della tomba, foto antica."}], "src": 129},
{"ch": 5, "h": "La tomba nel 1904", "p": "", "m": [{"f": "img/s133_1.webp", "c": "L’ingresso della tomba, foto antica."}, {"f": "img/s133_2.webp", "c": "Una camera della tomba, foto antica."}], "src": 133},
{"ch": 5, "h": "La pianta della tomba", "p": "", "m": [{"f": "img/s134_1.webp", "c": "Spaccato della tomba di Nefertari.", "pa": 1}], "src": 134},
{"ch": 5, "h": "Il plastico della tomba", "p": "", "m": [{"f": "img/s135_1.webp", "c": "Plastico della camera funeraria."}], "src": 135},
{"ch": 5, "h": "Dentro la tomba", "p": "", "m": [{"f": "img/s131_1.webp", "c": "Il corridoio dipinto della tomba."}], "src": 131},
{"ch": 5, "h": "La scala dipinta", "p": "", "m": [{"f": "img/s136_1.webp", "c": "La scala che scende alla camera funeraria."}], "src": 136},
{"ch": 5, "h": "La scala dipinta", "p": "", "m": [{"f": "img/s137_1.webp", "c": "La scala dipinta vista dal basso."}], "src": 137},
{"ch": 5, "h": "La camera funeraria", "p": "", "m": [{"f": "img/s138_1.webp", "c": "La camera funeraria con i pilastri dipinti."}], "src": 138},
{"ch": 5, "h": "Le pareti dipinte", "p": "", "tt": "La scala scende verso la camera funeraria. Le pareti sono intonacate e dipinte: Nefertari compare davanti agli dei, che la accompagnano nel suo viaggio verso l’aldilà.", "m": [{"f": "img/s139_1.webp", "c": "Pareti dipinte e scala."}], "src": 139},
{"ch": 5, "h": "La camera funeraria", "p": "", "m": [{"f": "img/s140_1.webp", "c": "Pilastro dipinto nella camera funeraria."}], "src": 140},
{"ch": 5, "h": "Nefertari", "p": "", "m": [{"f": "img/s130_1.webp", "c": "Nefertari, pittura della tomba."}], "src": 130},
{"ch": 5, "h": "Il viaggio di Nefertari", "p": "", "m": [{"f": "img/horus.webp", "c": "Horus conduce Nefertari per mano"}, {"f": "img/thot.webp", "c": "Nefertari davanti al dio Thot"}], "pg": "viaggio", "tt": "Le pareti illustrano il viaggio nell’aldilà di Nefertari, moglie del faraone Ramses II, fino alla rinascita e alla reincarnazione nel dio Osiride.\nIn ogni parete Nefertari, sempre vestita di bianco, incontra una divinità e supera una prova. È possibile vederla condotta da Horus, che la tiene per mano, oppure al cospetto di Thoth che, seduto in trono, le fornisce un secchio e una piccola pala."},
{"ch": 5, "h": "Osiride", "p": "", "m": [{"f": "img/s141_1.webp", "c": "Osiride, pittura della tomba."}, {"f": "img/s141_2.webp", "c": "Osiride con la pelle verde, pittura della tomba."}], "src": 141},
{"ch": 5, "h": "Le pareti dipinte", "p": "", "m": [{"f": "img/s143_1.webp", "c": "Nefertari davanti a una divinità."}], "src": 143},
{"ch": 5, "h": "Nefertari e Iside", "p": "", "m": [{"f": "img/s145_1.webp", "c": "Nefertari e la dea Iside."}], "src": 145},
{"ch": 5, "h": "La regina gioca", "p": "", "m": [{"f": "img/senet.webp", "c": "Nefertari gioca a senet, copia di Nina de Garis Davies. New York, Metropolitan Museum"}], "pg": "senet", "tt": "Nefertari gioca a senet, un gioco con pedine e caselle. Nella tomba la partita ha un significato: chi vince supera le prove dell’aldilà."},
{"ch": 5, "h": "I geroglifici", "p": "", "tt": "I geroglifici sono la scrittura degli antichi Egizi: piccoli disegni che indicano oggetti, suoni o idee. Nella tomba sono dipinti con cura, come vere decorazioni.\nLe formule magiche e le preghiere del Libro dei morti, il testo sacro degli Egizi, sono scritte con geroglifici colorati disposti in fasce verticali attorno alle figure. Il nome di Nefertari, riconoscibile nel cartiglio giallo (un ovale che indica un nome proprio) è posto sempre accanto alla sua figura.", "m": [{"f": "img/s142_1.webp", "c": "Geroglifici dipinti."}], "src": 142},
{"ch": 5, "h": "I geroglifici", "p": "", "tt": "I geroglifici si potevano scrivere in righe o in colonne, da destra a sinistra o da sinistra a destra: si leggono partendo dal lato verso cui guardano le figure di persone e animali.", "m": [{"f": "img/s144_1.webp", "c": "Geroglifici in colonne."}], "src": 144},
{"ch": 5, "h": "Scrivi il tuo nome", "p": "", "m": [{"w": "nome", "r": 2, "c": ""}], "pg": "nome", "tt": "Tocca le lettere: ogni suono diventa un segno, dentro un cartiglio come quelli dei faraoni. Le vocali sono approssimate, perché gli Egizi di solito non le scrivevano.", "th": "img/th/s144_1.webp"},
{"ch": 5, "h": "Le mani di Nefertari", "p": "", "m": [{"f": "img/s148_1.webp", "c": "Le mani di Nefertari, particolare."}], "src": 148},
{"ch": 5, "h": "Il soffitto stellato", "p": "", "m": [{"f": "img/s146_1.webp", "c": "Il soffitto blu con le stelle dorate."}, {"f": "img/s146_2.webp", "c": "Le stelle a cinque punte del soffitto."}], "src": 146, "tt": "Il soffitto blu scuro invece, è decorato da centinaia di stelle dorate a cinque punte: il cielo notturno, per gli Egizi, simboleggiava la morte e il sonno eterno, il momento in cui il Sole lotta per poter rinascere in un nuovo giorno."},
{"ch": 5, "h": "Il cielo stellato", "p": "", "m": [{"f": "img/s147_1.webp", "c": "La dea del cielo Nut con le stelle."}], "src": 147},
{"ch": 5, "h": "La pittura e le sue regole", "p": "Le figure dipinte nella Tomba di Nefertari rispecchiano le regole della pittura egizia, basata su convenzioni rimaste in uso per quasi 3000 anni senza grandi cambiamenti.\nLe figure umane sono sempre bidimensionali, prive di chiaroscuro, colorate con tinte piatte, cioè uniformi, e circondate da una spessa e scura linea di contorno.\nIl colore della pelle è quasi sempre bruno per gli uomini e più chiaro per le donne. I colori prevalenti nei dipinti sono blu, verde, rosso, giallo e nero.\nCiascuna parte del corpo è rappresentata dal punto di vista che la rende meglio riconoscibile.\nIl volto è sempre di profilo, l’occhio è invece visto di fronte, come nell’arte mesopotamica.\nIl busto e le spalle sono frontali, ma i piedi, le gambe e le braccia sono riprodotti di lato.\nSi tratta di un codice di rappresentazione che semplifica e idealizza le immagini per favorirne la comprensione e per riportarle in un ambito sacro, astratto, non realistico.", "m": [], "src": 202, "art": ["img/s148_1.webp", "Le mani di Nefertari, particolare."]},
{"ch": 5, "h": "Le regole della pittura", "p": "", "m": [{"w": "punti", "r": 1.5, "c": "", "k": "nefertari"}], "pg": "pnef", "tt": "Tocca i numeri: ogni parte del corpo è mostrata dal lato che si riconosce meglio. Con la griglia si vedono le proporzioni.", "th": "img/th/guida.webp"},
{"ch": 5, "h": "Il restauro", "p": "", "m": [{"f": "img/s149_1.webp", "c": "Un restauratore al lavoro."}], "src": 149},
{"ch": 5, "h": "Il restauro", "p": "", "m": [{"f": "img/s150_1.webp", "c": "Una restauratrice pulisce una pittura."}, {"f": "img/s150_2.webp", "c": "Una restauratrice da vicino."}], "src": 150},
{"ch": 5, "h": "Il restauro", "p": "", "m": [{"f": "img/s151_1.webp", "c": "Restauratori al lavoro nella tomba."}], "src": 151},
{"ch": 6, "h": "Riconosco e confronto", "p": "", "m": [{"f": "img/egizio.webp", "c": "La Galleria dei Re. Torino, Museo Egizio"}], "pg": "secric", "tt": "Ripassa le opere più importanti, poi mettiti alla prova.", "sec": 1},
{"ch": 6, "h": "Sei opere da ricordare", "p": "", "m": [{"w": "carte", "r": 2, "c": "", "k": "opere"}], "pg": "ripasso", "tt": "Tocca ogni carta: riesci a dire il nome, l’epoca e una caratteristica prima di girarla?", "th": "img/th/s153_1.webp"},
{"ch": 6, "h": "Egizia o mesopotamica?", "p": "", "m": [{"w": "quale", "r": 1.7, "c": ""}], "pg": "quale", "tt": "Osserva la tecnica, i vestiti, i capelli e che cosa fanno i personaggi.", "th": "img/th/q_senet.webp"},
{"ch": 6, "h": "Il Museo Egizio di Torino", "p": "", "m": [{"f": "img/egizio.webp", "c": "La Galleria dei Re. Torino, Museo Egizio"}, {"f": "img/ramses.webp", "c": "Statua di Ramses II, XIII secolo a.C. Torino, Museo Egizio"}, {"f": "img/coperchio.webp", "c": "Coperchio del sarcofago di Nefertari. Torino, Museo Egizio"}], "pg": "museo", "tt": "È il museo egizio più antico del mondo, nato nel 1824, e il secondo per importanza dopo quello del Cairo. Conserva circa 40.000 oggetti. Scegline uno, disegnalo e scrivi nome, data, materiale e luogo del ritrovamento."}
];
