/* Riquadri della Mesopotamia: schermo intero, lingua scelta nella lezione, pausa quando la slide non si vede. */
(function () {
  'use strict';
  var d = document;
  var ICONE = {pausa: '<path d="M8 5v14M16 5v14"/>', avvia: '<path d="M7 4.5v15l12-7.5z"/>', dacapo: '<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5"/>', schermo: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'};
  function icona(b, n, nome) { b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONE[n] + '</svg>'; b.setAttribute('aria-label', nome); }
  function schermo(b) {
    icona(b, 'schermo', 'Schermo intero');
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
  window.Riquadro = {icona: icona, schermo: schermo, visibile: visibile};
})();
