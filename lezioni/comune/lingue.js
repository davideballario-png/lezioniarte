/* Lingue delle presentazioni: una sola regola per tutti i motori.
   - 9 lingue: it, en, fr, es, bn, ary, ar, zh, wo. La lingua scelta vale per tutte le lezioni.
   - Ogni lezione può avere lingue/<lingua>.json (dichiarati in data-lingue): { "testo italiano": "traduzione" }. La chiave è il testo italiano
     esatto della lezione: se il testo cambia, la vecchia traduzione non compare più e torna l'italiano.
   - Il pannello T e le domande chiedono la traduzione con Lingue.t(); didascalie, dettagli e glossari sono tradotti
     direttamente nella pagina. Ciò che non è tradotto resta in italiano: mai testi inventati o misti nella stessa frase.
   - Copertura e chiavi: node verifiche/traduzioni.mjs. Va caricato prima di domande.js e del motore. */
(function () {
  'use strict';
  var d = document;
  var ELENCO = [['it', 'Italiano'], ['en', 'English'], ['fr', 'Français'], ['es', 'Español'], ['bn', 'বাংলা'], ['ary', 'الدارجة'], ['ar', 'العربية'], ['zh', '中文'], ['wo', 'Wolof']];
  var RTL = {ar: 1, ary: 1}, CHIAVI = ['lez-lang', 'prei-lang', 'egi-lang'];
  /* en e fr compaiono solo nelle lezioni che hanno già il file: <script src="…/lingue.js" data-lingue="en,fr,bn"> */
  var FILE = ((d.currentScript && d.currentScript.dataset.lingue) || '').split(',').filter(Boolean);
  ELENCO = ELENCO.filter(function (x) { return (x[0] !== 'en' && x[0] !== 'fr') || FILE.indexOf(x[0]) >= 0; });
  var ok = function (l) { return ELENCO.some(function (x) { return x[0] === l; }); };
  var lang = 'it', dati = {it: {}}, attesa = {};
  try { for (var i = 0; i < CHIAVI.length; i++) { var v = localStorage.getItem(CHIAVI[i]); if (ok(v)) { lang = v; break; } } } catch (e) {}
  var salva = function () { try { CHIAVI.forEach(function (k) { localStorage.setItem(k, lang); }); } catch (e) {} };
  if (lang !== 'it') salva();

  /* parole dell'interfaccia uguali in tutte le lezioni e formule ricorrenti (pagine del libro, date), per inglese e francese */
  var COMUNI = {
    en: {Libro: 'Book', Storia: 'History', Opere: 'Works', Popoli: 'Peoples', 'Sul libro non c’è': 'Not in the book', 'Apri in una nuova scheda ↗': 'Open in a new tab ↗', 'Prova tu': 'Try it yourself'},
    fr: {Libro: 'Livre', Storia: 'Histoire', Opere: 'Œuvres', Popoli: 'Peuples', 'Sul libro non c’è': 'Pas dans le livre', 'Apri in una nuova scheda ↗': 'Ouvrir dans un nouvel onglet ↗', 'Prova tu': 'À toi d’essayer'}
  };
  var ac = {en: ' BC', fr: ' av. J.-C.'}, libro = {en: 'Book, p. ', fr: 'Livre, p. '};
  function regola(k, l) {
    var C = COMUNI[l], m; if (!C) return null;
    if (Object.prototype.hasOwnProperty.call(C, k)) return C[k];
    if ((m = /^→ (.+)$/.exec(k)) && (m = cerca(m[1], l)) != null) return '→ ' + m;
    if ((m = /^(?:Libro, )?pag\. ([\d–, -]+)$/.exec(k))) return (k[0] === 'L' ? libro[l] : 'p. ') + m[1];
    if (/^\d+ a\.C\.( [–—-] \d+ a\.C\.)?$/.test(k)) return k.replace(/ a\.C\./g, ac[l]);
    if ((m = /^Caricamento… (\d+%)$/.exec(k))) return (l === 'en' ? 'Loading… ' : 'Chargement… ') + m[1];
    if ((m = /^Modello 3D: (.+)$/.exec(k))) return (l === 'en' ? '3D model: ' : 'Modèle 3D : ') + m[1];
    if ((m = /^(.+?) (\d+) a\.C\. – (\d+) a\.C\.$/.exec(k)) && cerca(m[1], l) != null) return cerca(m[1], l) + ' ' + m[2] + ac[l] + ' – ' + m[3] + ac[l];
    return null;
  }
  /* le formule valgono solo dove la lezione è tradotta in quella lingua */
  function cerca(x, l) { var D = dati[l], k = String(x).trim(); if (!D) return null; return Object.prototype.hasOwnProperty.call(D, k) ? D[k] : regola(k, l); }
  var t = function (x, l) { if (x == null) return x; var r = cerca(x, l || lang); return r == null ? x : r; };
  var ha = function (x, l) { return x != null && cerca(x, l || lang) != null; };

  /* testi già nella pagina: si ricorda l'italiano di ogni nodo per poterlo ripristinare */
  var FUORI = '#tl,#tp,#qp,#qb,.langs,script,style,textarea,input,#fontiFoglio,#fontiTasto,[data-nolingue]';
  var nodi = new Map(), blocchi = new Map(), occupato = false;
  function nodo(n) {
    if (n.nodeType === 3) {
      if (nodi.has(n) || !n.parentElement || n.parentElement.closest(FUORI)) return;
      var it = n.data, k = it.trim(); if (!k || !ha(k)) return;
      nodi.set(n, it); n.data = it.replace(k, function () { return t(k); });
      var p = n.parentElement;
      if (!(p instanceof SVGElement) && !blocchi.has(p)) { blocchi.set(p, [p.getAttribute('lang'), p.getAttribute('dir')]); p.lang = lang; if (RTL[lang]) p.dir = 'rtl'; }
      return;
    }
    if (n.nodeType !== 1 && n.nodeType !== 11) return;
    if (n.nodeType === 1 && n.closest(FUORI)) return;
    var w = d.createTreeWalker(n, 4), L = [], x; while ((x = w.nextNode())) L.push(x); L.forEach(nodo);
  }
  function ripristina() {
    nodi.forEach(function (it, n) { n.data = it; }); nodi.clear();
    blocchi.forEach(function (a, p) { ['lang', 'dir'].forEach(function (k, i) { if (a[i] == null) p.removeAttribute(k); else p.setAttribute(k, a[i]); }); }); blocchi.clear();
  }
  function pagina() { if (!d.body) return; occupato = true; try { ripristina(); if (lang !== 'it' && dati[lang]) nodo(d.body); } finally { oss.takeRecords(); occupato = false; } }
  var oss = new MutationObserver(function (ms) {
    if (occupato || lang === 'it' || !dati[lang]) return; occupato = true;
    try {
      ms.forEach(function (m) {
        if (m.type === 'characterData') { nodi.delete(m.target); nodo(m.target); } else m.addedNodes.forEach(nodo);
      });
      if (nodi.size > 3000) nodi.forEach(function (it, n) { if (!n.isConnected) nodi.delete(n); });
      if (blocchi.size > 3000) blocchi.forEach(function (a, p) { if (!p.isConnected) blocchi.delete(p); });
    } finally { oss.takeRecords(); occupato = false; }
  });

  /* il file della lingua si scarica solo quando serve; se non c'è, la lezione resta com'è */
  function carica(l) {
    if (dati[l]) return Promise.resolve();
    if (FILE.indexOf(l) < 0) { dati[l] = {}; return Promise.resolve(); }
    return attesa[l] = attesa[l] || fetch('lingue/' + l + '.json').then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) { dati[l] = j; }, function () { delete attesa[l]; });
  }
  function applica() {
    var l = lang; pagina();
    carica(l).then(function () { if (l !== lang) return; pagina(); d.dispatchEvent(new CustomEvent('lingue', {detail: l})); });
  }
  function scegli(l) { if (!ok(l) || l === lang) return; lang = l; salva(); applica(); }

  d.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('#tl [data-l],#tp [data-l],#qp [data-ql]'); if (b) scegli(b.dataset.l || b.dataset.ql); }, true);
  function avvio() { oss.observe(d.body, {childList: true, subtree: true, characterData: true}); if (lang !== 'it') applica(); }
  window.Lingue = {elenco: ELENCO, RTL: RTL, t: t, ha: ha, scegli: scegli, carica: carica, get lingua() { return lang; }};
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', avvio); else avvio();
})();
