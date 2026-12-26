/* Registro interno dei contenuti da verificare: voci scritte in /dati/fonti.json (daVerificare) e lacune ricavate dai dati. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const F = window.Fonti, esc = F.esc;
  const lezione = id => (window.LEZIONI || []).find(l => l.id === id);
  const slideUrl = (id, n) => {
    const l = lezione(id); if (!l || !n) return null;
    return window.INDIRIZZO_SLIDE ? window.INDIRIZZO_SLIDE(l, n) : '/' + l.cartella + (l.indirizzo || '#slide-') + n;
  };
  F.carica().then(db => {
    const tutte = F.registro(db);
    const disegna = () => {
      const p = $('priorita').value, o = $('origine').value;
      const voci = tutte.filter(v => (!p || v.priorita === p) && (!o || v.origine === o));
      $('riepilogo').textContent = `${voci.length} voci su ${tutte.length} · ${tutte.filter(v => v.origine === 'scritta').length} scritte, ${tutte.filter(v => v.priorita === 'alta').length} con priorità alta`;
      $('voci').innerHTML = voci.map(v => {
        const u = slideUrl(v.lezione, v.slide);
        const dove = v.lezione ? `${esc(lezione(v.lezione)?.titolo || v.lezione)}${v.slide ? ` · ${u ? `<a href="${esc(u)}">slide ${numSlide(v.lezione, v.slide)}</a>` : 'slide ' + numSlide(v.lezione, v.slide)}` : ''}` : 'Tutto il sito';
        const opera = v.opera ? `<small><a href="/fonti/#${esc(v.opera)}">scheda delle fonti</a></small>` : '';
        const fonti = (v.fonti || []).map(id => db.fonti[id]).filter(Boolean).map(f => f.url ? `<a href="${esc(f.url)}" rel="noopener" target="_blank">${esc(f.ente)}</a>` : esc(f.ente)).join(', ');
        return `<tr><td><span class="fn-pri fn-pri-${esc(v.priorita)}">${esc(v.priorita)}</span><small>${v.origine === 'scritta' ? 'scritta' + (v.aperto ? ' il ' + F.data(v.aperto) : '') : 'automatica'}</small></td>
          <td>${dove}${opera}</td><td>${esc(v.testo)}</td><td>${esc(v.problema)}${fonti ? `<small>Fonte: ${fonti}</small>` : ''}</td></tr>`;
      }).join('');
    };
    $('priorita').onchange = $('origine').onchange = disegna; disegna();
  }).catch(() => { $('riepilogo').textContent = 'Il registro non è disponibile in questo momento.'; });
})();
