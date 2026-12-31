/* Cornice comune delle pagine interne: tendina «Strumenti» a destra e barra delle classi in basso, come nella home.
   Va caricata subito dopo l'intestazione, dopo /dati/sezioni.js (elenco STRUMENTI e modalità). Stile in editoriale.css («Pagine interne»). */
(function () {
  var A = window.ARTE, tasto = document.getElementById('strumentiTasto'), radice = document.documentElement;
  if (!tasto) return;
  var p = document.createElement('aside');
  p.id = 'strumenti'; p.className = 'pannello';
  p.innerHTML = '<div class="pn"><div class="pt"><h2>Strumenti</h2><button type="button" aria-label="Chiudi gli strumenti"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
    '<nav class="strumenti" aria-label="Strumenti per la lezione">' + window.STRUMENTI_HTML +
    '<label>Modalità <select id="modo"><option value="docente">Docente</option><option value="studente">Studente</option></select></label>' +
    '<label title="Come si presentano le slide delle lezioni">Interfaccia slide <select id="interfaccia"><option value="am">AM</option><option value="kora">Kora</option></select></label></nav></div>';
  document.querySelector('header.top').after(p);
  var modo = p.querySelector('select'), voci = [].slice.call(p.querySelectorAll('.strumenti a'));
  function studente() { return A ? A.studente() : false; }
  function aggiorna() {
    modo.value = studente() ? 'studente' : 'docente';
    if (A) p.querySelector('#interfaccia').value = A.interfaccia();
    voci.forEach(function (a) { if (a.classList.contains('solo-docente')) a.hidden = studente(); });
  }
  modo.addEventListener('change', function () { if (A) A.impostaModo(modo.value); aggiorna(); });
  var faccia = p.querySelector('#interfaccia');
  faccia.addEventListener('change', function () { if (A) A.impostaInterfaccia(faccia.value); });
  addEventListener('storage', aggiorna);
  function qui() {
    var h = location.hash.split('/')[0].split('?')[0], v = voci.filter(function (a) { return a.pathname === location.pathname.replace(/index\.html$/, ''); });
    var si = v.filter(function (a) { return a.hash === h; })[0] || (v.length === 1 ? v[0] : location.pathname.indexOf('/studio/') === 0 ? v.filter(function (a) { return a.hash === '#percorsi'; })[0] : null);
    voci.forEach(function (a) { if (a === si) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  }
  addEventListener('hashchange', qui); qui(); aggiorna();
  function aperto() { return radice.classList.contains('con-strumenti'); }
  function mostra(si) { radice.classList.toggle('con-strumenti', si); tasto.setAttribute('aria-expanded', String(si)); }
  tasto.onclick = function () { mostra(!aperto()); };
  p.querySelector('.pt button').onclick = function () { mostra(false); tasto.focus(); };
  p.querySelector('nav').addEventListener('click', function (e) { if (e.target.closest('a')) mostra(false); });
  document.addEventListener('click', function (e) {
    if (!aperto() || e.target.closest('#strumenti,#strumentiTasto')) return;
    e.preventDefault(); e.stopPropagation(); mostra(false);
  }, true);
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && aperto()) { mostra(false); tasto.focus(); } });
})();
