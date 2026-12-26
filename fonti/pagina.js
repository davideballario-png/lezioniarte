/* Pagina «Crediti e fonti»: elenco delle opere documentate in /dati/fonti.json con il componente /fonti/fonti.js. */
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
    // registro delle immagini: una riga per lezione, l'elenco si scarica solo quando si apre
    $('registroImg').innerHTML = (window.LEZIONI || []).map(l => `<details class="fn-lez" data-lezione="${esc(l.id)}"><summary>${esc(l.titolo)}</summary><div class="fn-corpo"><p class="fn-vuoto">Caricamento…</p></div></details>`).join('');
    document.querySelectorAll('#registroImg details').forEach(d => d.addEventListener('toggle', () => {
      const corpo = d.querySelector('.fn-corpo'), id = d.dataset.lezione; if (!d.open || corpo.dataset.fatto) return;
      F.immagini(id).then(r => {
        corpo.dataset.fatto = '1';
        const voci = Object.entries(r.immagini), note = voci.filter(v => v[1].stato !== 'non-documentata');
        const link = n => n.map(k => { const u = slideUrl(id, k); return u ? `<a href="${esc(u)}">slide ${numSlide(id, k)}</a>` : 'slide ' + numSlide(id, k); }).join(', ');
        corpo.innerHTML = `<p>${voci.length} immagini: ${note.length ? note.length + ' con autore o fonte indicati, ' : ''}${voci.length - note.length} con provenienza non documentata.</p>` + (note.length ? F.crediti(note, {slide: link, note: false}) : '');
      }).catch(() => { corpo.innerHTML = '<p class="fn-vuoto">Il registro non è disponibile in questo momento.</p>'; });
    }));
  }).catch(() => { $('riepilogo').textContent = 'Le fonti non sono disponibili in questo momento.'; });
})();
