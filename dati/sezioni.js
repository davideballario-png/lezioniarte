/*
  SEZIONI E MODALITÀ · unica configurazione per sito, lezioni, Studio, Approfondimenti e laboratori
  ----------------------------------------------------------------------------------------------
  Le sezioni che usi quest'anno: numero della classe (1, 2, 3) + lettera.
  Per aggiungerne una scrivila nell'elenco qui sotto, per toglierla cancellala.
  I segnalibri già salvati di una sezione tolta restano nel browser e ricompaiono se la rimetti.
*/
window.SEZIONI = ["1A", "1B", "1C", "1G", "2A", "2B", "3A", "3B", "3D"];

/*
  Collegamenti per la classe (pulsante «Condividi con la classe»):
    ...?sezione=2B&modo=studente        sezione 2B, modalità Studente
    ...?classe=seconda&modo=studente    tutta la seconda, senza sezione (anche classe=2)
  La modalità Studente arrivata da un collegamento vale solo nella scheda del browser in cui si apre:
  non cambia la modalità scelta sul computer del docente e non tocca i suoi segnalibri.
  Gli avanzamenti degli studenti sono salvati a parte, sezione per sezione.

  ATTENZIONE: Docente/Studente cambia soltanto ciò che si vede. Non è un sistema di autenticazione:
  chiunque abbia il sito può passare da una modalità all'altra. Non mettere nel sito dati riservati.
*/
(function () {
  var ANNI = { 1: "prima", 2: "seconda", 3: "terza" };
  var NOMI = { prima: "Prima", seconda: "Seconda", terza: "Terza" };
  var LS = function (k, v) { try { if (v === undefined) return localStorage.getItem(k) || ""; if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return ""; } };
  var SS = function (k, v) { try { if (v === undefined) return sessionStorage.getItem(k) || ""; if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { return ""; } };
  var elenco = [];
  (window.SEZIONI || []).forEach(function (s) {
    s = String(s).trim().toUpperCase();
    if (/^[123][A-Z]$/.test(s) && elenco.indexOf(s) < 0) elenco.push(s);
  });
  elenco.sort();
  /* "2B" → "2B"; "2" → "2" (classe senza sezione); altro → "" */
  function gruppo(s) {
    s = String(s || "").trim().toUpperCase();
    return /^[123][A-Z]?$/.test(s) ? s : "";
  }
  /* classe e sezione dall'indirizzo: sezione=2B | classe=seconda&sezione=B | classe=2 | gruppo=2B */
  function daIndirizzo(search) {
    var p = new URLSearchParams(search == null ? location.search : search);
    var c = String(p.get("classe") || "").toLowerCase(), anno = "";
    for (var k in ANNI) if (c === k || c === ANNI[k]) anno = k;
    var s = String(p.get("sezione") || p.get("gruppo") || "").trim().toUpperCase();
    if (/^[A-Z]$/.test(s) && anno) s = anno + s;
    var g = gruppo(s) || anno;
    if (anno && g && g[0] !== anno) g = "";
    var modo = String(p.get("modo") || "").toLowerCase();
    return { gruppo: g, modo: modo === "studente" || modo === "docente" ? modo : "" };
  }
  function visita() { try { return JSON.parse(SS("arte-visita")) || null; } catch (e) { return null; } }
  var u = daIndirizzo();
  if (u.modo === "studente") SS("arte-visita", JSON.stringify({ modo: "studente", gruppo: u.gruppo }));
  else if (u.modo === "docente") SS("arte-visita", null);

  var ARTE = window.ARTE = {
    sezioni: elenco,
    anni: ANNI,
    gruppo: gruppo,
    daIndirizzo: daIndirizzo,
    classeDi: function (g) { return ANNI[String(g || "").charAt(0)] || ""; },
    nomeClasse: function (g) { return NOMI[ARTE.classeDi(g)] || ""; },
    sezioniDi: function (classe) { return elenco.filter(function (s) { return ANNI[s[0]] === classe; }); },
    /* nome leggibile: "2B" → "2B", "2" → "Seconda" */
    etichetta: function (g) { return g && g.length === 1 ? NOMI[ANNI[g]] || g : g; },
    visita: visita,
    /* collegamento aperto da uno studente in questa scheda del browser */
    inVisita: function () { var v = visita(); return !!(v && v.modo === "studente"); },
    studente: function () { return ARTE.inVisita() || LS("arte-modo") === "studente"; },
    gruppoVisita: function () { var v = visita(); return v && v.modo === "studente" ? gruppo(v.gruppo) : ""; },
    impostaModo: function (m) {
      if (m === "docente") SS("arte-visita", null);
      LS("arte-modo", m === "studente" ? "studente" : "docente");
    },
    /* interfaccia delle slide: "am" (il sito di sempre) o "kora" (lezioni/comune/kora.js). Chi arriva da un collegamento per studenti vede AM. */
    interfaccia: function () { return !ARTE.inVisita() && LS("arte-interfaccia") === "kora" ? "kora" : "am"; },
    impostaInterfaccia: function (i) { LS("arte-interfaccia", i === "kora" ? "kora" : "am"); },
    /* chiave di salvataggio dell'avanzamento: separata per sezione quando lo studente arriva da un collegamento */
    chiave: function (base) { var g = ARTE.gruppoVisita(); return g ? base.replace(/^studio-/, "studio-" + g + "-") : base; },
    /* indirizzo completo per gli studenti: percorso del sito ("/lezioni/egitto/"), gruppo ("2B" o "2"), hash ("#slide-4") */
    linkStudente: function (percorso, g, hash) {
      g = gruppo(g);
      var q = g.length === 2 ? "sezione=" + g : g ? "classe=" + ANNI[g] : "";
      return location.origin + percorso + "?" + (q ? q + "&" : "") + "modo=studente" + (hash || "");
    },
    /* pagina della classe per tornare indietro */
    paginaClasse: function (g) {
      var c = ARTE.classeDi(g);
      if (!c) return "";
      return "/" + c + "/" + (ARTE.inVisita() ? "?" + (g.length === 2 ? "sezione=" + g : "classe=" + c) + "&modo=studente" : "");
    }
  };

  /* nelle lezioni e nei laboratori: "← Classe" riporta alla classe giusta, anche per gli studenti */
  function ritorno() {
    var a = document.querySelector("a.homel");
    if (!a) return;
    var g = ARTE.gruppoVisita() || (ARTE.inVisita() ? "" : gruppo(daIndirizzo().gruppo));
    if (!g) return;
    var c = ARTE.classeDi(g);
    a.href = ARTE.paginaClasse(g);
    a.setAttribute("aria-label", "Torna alla classe " + c);
    var t = a.querySelector("span");
    if (t) t.textContent = NOMI[c]; else a.textContent = "← " + NOMI[c];
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ritorno, { once: true });
  else ritorno();
})();

/* Strumenti: elenco unico della tendina a destra (sito.js nella home, cornice.js nelle pagine interne): [indirizzo, nome, solo docente].
   Gli strumenti del docente stanno insieme sotto «Per il docente», che si apre toccandolo e resta aperto nella pagina di uno di loro. */
window.STRUMENTI = [
  ["/guida/", "Come funziona il sito"],
  ["/studio/#cerca", "Cerca"],
  ["/atlante/", "Atlante"],
  ["/atlante/opere.html", "Mappa delle opere"],
  ["/atlante/operazioni.html", "Operazioni"],
  ["/galleria/", "Galleria modellini"],
  ["/domande/", "Grandi domande"],
  ["/viaggi/", "Viaggi nel tempo"],
  ["/come-noi/", "Erano come noi"],
  ["/studio/#confronto", "Confronta opere"],
  ["/studio/#percorsi", "Ripassi"],
  ["/approfondimenti/", "Approfondimenti"],
  ["/laboratori/", "Laboratori"],
  ["/prepara/", "Prepara lezione", 1],
  ["/regia/", "Regia, doppio schermo", 1],
  ["/registro/", "Registro delle lezioni", 1],
  ["/verifica/", "Verifiche", 1],
  ["/libro/", "Costruisci il tuo libro", 1],
  ["/museo-classe/", "Museo della classe", 1],
  ["/offline/", "Senza connessione"],
  ["/fonti/", "Crediti e fonti"]
];
window.STRUMENTI_HTML = (function (V) {
  function voce(s) { return '<a href="' + s[0] + '"' + (s[2] ? ' class="solo-docente"' : "") + ">" + s[1] + "</a>"; }
  var doc = V.filter(function (s) { return s[2]; }), altri = V.filter(function (s) { return !s[2]; });
  var qui = doc.some(function (s) { return String(location.pathname || "").indexOf(s[0]) === 0; });
  return voce(altri[0]) + '<details class="solo-docente"' + (qui ? " open" : "") + "><summary>Per il docente</summary>" + doc.map(voce).join("") + "</details>" + altri.slice(1).map(voce).join("");
})(window.STRUMENTI);
/* il volto di ogni lezione (img/home/volti/), usato anche fuori dalla home */
window.VOLTO = function (id) {
  return "/img/home/volti/" + ({ ottocento: "realismo", postimpressionismo: "ottocento" }[id] || id) + ".webp?v=14";
};
