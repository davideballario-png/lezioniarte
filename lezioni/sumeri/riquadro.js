/* Riquadri della Mesopotamia: schermo intero, lingua scelta nella lezione, pausa quando la slide non si vede. */
(function () {
  'use strict';
  var d = document;
  var ICONE = {pausa: '<path d="M8 5v14M16 5v14"/>', avvia: '<path d="M7 4.5v15l12-7.5z"/>', dacapo: '<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5"/>', schermo: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'};
  function icona(b, n, nome) { b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONE[n] + '</svg>'; b.setAttribute('aria-label', nome); }
  function schermo(b) {
    var segno = function () {
      icona(b, 'schermo', 'Schermo intero');
      if (d.fullscreenElement || d.webkitFullscreenElement) { b.textContent = 'Chiudi'; b.setAttribute('aria-label', 'Chiudi'); }
    };
    segno(); d.addEventListener('fullscreenchange', segno); d.addEventListener('webkitfullscreenchange', segno);
    b.onclick = function () {
      var el = d.documentElement, f = el.requestFullscreen || el.webkitRequestFullscreen;
      if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
      else if (f) { var p = f.call(el); if (p && p.catch) p.catch(function () {}); }
    };
  }
  /* lasciata la slide, la lezione toglie il riquadro: qui basta sapere se la scheda è in primo piano */
  function visibile() { return !d.hidden; }
  try { if (window.parent !== window) window.parent.document.addEventListener('lingue', function lingua(e) { if (!window.Lingue) { e.target.removeEventListener('lingue', lingua); return; } window.Lingue.scegli(window.parent.Lingue.lingua); }); } catch (e) {}
  d.addEventListener('lingue', function (e) { d.getElementById('cap').dir = window.Lingue.RTL[e.detail] ? 'rtl' : 'ltr'; });
  /* tasti delle viste (solo modelli): chi li usa dice che cosa mostrare */
  var $ = function (id) { return d.getElementById(id); };
  function viste(mostra) {
    var box = $('viste'); box.textContent = '';
    window.MODELLO.viste.forEach(function (v, i) { var b = d.createElement('button'); b.type = 'button'; b.textContent = v[0]; b.onclick = function () { mostra(i); }; box.appendChild(b); });
  }
  function scritta(i) {
    var v = window.MODELLO.viste[i]; $('capT').textContent = v[3]; $('capD').textContent = v[4];
    [].forEach.call($('viste').children, function (b, k) { b.setAttribute('aria-pressed', k === i); });
  }
  /* il modello non parte (rete o scheda grafica): restano le quattro viste in immagine e il tasto Riprova */
  function ripiego(motivo) {
    if (motivo) console.warn('Modello 3D: ' + motivo);
    var im = $('foto'); if (!im) { im = d.createElement('img'); im.id = 'foto'; im.alt = ''; $('stage').insertBefore(im, $('stage').firstChild); }
    var foto = function (i) { im.src = 'modelli/' + window.MODELLO.file + '-' + (i + 1) + '.webp'; scritta(i); };
    viste(foto); foto(1); $('c').style.visibility = 'hidden';
    var a = $('avviso'); a.hidden = false; a.className = 'riprova'; a.textContent = '';
    var b = d.createElement('button'); b.type = 'button'; b.textContent = 'Riprova'; b.onclick = function () { location.reload(); }; a.appendChild(b); $('tempo').hidden = true;
    icona($('rest'), 'dacapo', 'Riprova'); $('rest').onclick = b.onclick; schermo($('fs'));
  }
  window.Riquadro = {viste: viste, scritta: scritta, ripiego: ripiego, icona: icona, schermo: schermo, visibile: visibile};
})();
