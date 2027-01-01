/* Pagina «Crediti e fonti», vista «Opere e fonti» (le immagini sono in archivio.js): elenco delle opere documentate in /dati/fonti.json con il componente /fonti/fonti.js. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const F = window.Fonti, esc = F.esc;
  try { if (localStorage.getItem('arte-modo') !== 'studente') document.querySelectorAll('.solo-docente').forEach(e => { e.hidden = false; }); } catch (e) {}
  const nomeLezione = id => (window.LEZIONI || []).find(l => l.id === id)?.titolo || id;
  const slideUrl = (id, n) => {
    const l = (window.LEZIONI || []).find(x => x.id === id); if (!l) return null;
    return window.INDIRIZZO_SLIDE ? window.INDIRIZZO_SLIDE(l, n) : '/' + l.cartella + (l.indirizzo || '#slide-') + n;
  };
  F.carica().then(db => {
    const lezioni = [...new Set(db.opere.map(o => o.lezione))];
    for (const l of lezioni) $('lezione').add(new Option(nomeLezione(l), l));
    const img = db.opere.flatMap(o => o.immagini || []);
    const verificate = db.opere.filter(o => o.verificata).length;
    $('riepilogo').textContent = `${db.opere.length} opere documentate, ${verificate} confrontate con fonti museali · ` +
      `${img.filter(i => i.stato === 'documentata').length} immagini su ${img.length} con provenienza documentata · aggiornato il ${F.data(db.aggiornato)}`;
    const disegna = () => {
      const scelta = $('lezione').value;
      $('opere').innerHTML = db.opere.filter(o => !scelta || o.lezione === scelta).map(o => {
        const u = slideUrl(o.lezione, o.slide[0]);
        return `<article class="fn-opera" id="${esc(o.id)}"><h3 class="fn-nome">${esc(o.dati?.titolo?.valore || o.id)}</h3>
          <p class="fn-dove">${esc(nomeLezione(o.lezione))} · slide ${numSlide(o.lezione, o.slide[0])}${o.slide[1] !== o.slide[0] ? '–' + numSlide(o.lezione, o.slide[1]) : ''}${(o.anche || []).map(n => ', ' + numSlide(o.lezione, n)).join('')}${u ? ` · <a href="${esc(u)}">apri la slide</a>` : ''}${o.catalogo ? ` · <a href="/atlante/#${esc(o.catalogo)}">scheda dell’Atlante</a>` : ''}</p>
          <details${location.hash === '#' + o.id ? ' open' : ''}><summary>${o.verificata ? 'Dati, immagini e fonti' : 'Dati dalla lezione, da verificare'}</summary>${F.scheda(db, o, {collegamento: false})}</details></article>`;
      }).join('');
    };
    $('lezione').onchange = disegna; disegna();
    $('fonti').innerHTML = Object.entries(db.fonti).map(([id, f]) =>
      `<li>${esc(f.ente)} · ${F.linkFonte(f)} <small>${f.consultata ? 'consultata il ' + F.data(f.consultata) : 'non ancora consultata'}</small></li>`).join('');
    // indirizzo con il nome di un'opera (/fonti/#ur): la apre e la mostra, anche cambiando indirizzo a pagina già aperta
    const vai = () => {
      const h = location.hash.slice(1); if (!db.opere.some(o => o.id === h)) return;
      if (!$(h)) { $('lezione').value = ''; disegna(); }
      const a = $(h); if (!a) return;
      a.querySelector('details').open = true; requestAnimationFrame(() => a.scrollIntoView({block: 'start'}));
    };
    addEventListener('hashchange', vai); vai();
  }).catch(() => { $('riepilogo').textContent = 'Le fonti non sono disponibili in questo momento.'; });
})();
