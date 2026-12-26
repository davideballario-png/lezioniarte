/* Animazione 3D già calcolata (video): pausa, da capo, linea del tempo e spiegazione del passaggio. PASSI = [fino al secondo, titolo, testo] */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); }, v = $('v'), tl = $('tl'), play = $('play'), P = window.PASSI, ora = -1, ferma = false, trascina = false;
  function passo() {
    var i = 0; while (i < P.length - 1 && v.currentTime >= P[i][0]) i++;
    if (i !== ora) { ora = i; $('capT').textContent = P[i][1]; $('capD').textContent = P[i][2]; }
    if (!trascina && v.duration) tl.value = Math.round(1000 * v.currentTime / v.duration);
  }
  function tasto() { if (v.paused) Riquadro.icona(play, 'avvia', 'Avvia'); else Riquadro.icona(play, 'pausa', 'Pausa'); }
  function via() { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  Riquadro.icona($('rest'), 'dacapo', 'Da capo'); Riquadro.schermo($('fs')); tasto(); passo();
  play.onclick = function () { ferma = !v.paused; if (ferma) v.pause(); else via(); };
  $('rest').onclick = function () { v.currentTime = 0; ferma = false; via(); };
  tl.oninput = function () { trascina = true; if (v.duration) v.currentTime = Math.min(v.duration - 0.05, tl.value / 1000 * v.duration); };
  tl.onchange = function () { trascina = false; };
  v.onclick = function () { play.click(); };
  v.onplay = v.onpause = tasto; v.ontimeupdate = v.onseeked = passo;
  v.onended = function () { ferma = true; };
  v.onerror = function () { $('avviso').hidden = false; $('avviso').textContent = 'Il video si vede solo con la connessione.'; };
  setInterval(function () { var s = Riquadro.visibile(); if (!s && !v.paused) v.pause(); else if (s && v.paused && !ferma) via(); }, 400);
})();
