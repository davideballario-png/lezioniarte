/* Lezione personalizzata (/prepara/): la presentazione originale segue la sequenza scelta dal docente.
   Si attiva solo con ?percorso=<id>&passo=<k> (lo carica museo.js); le slide e la lezione non cambiano.
   - Avanti/indietro (tasti della barra, frecce, Pagina su/giù, scorrimento) passano al passo seguente
     o precedente del percorso, saltando le slide nascoste e cambiando presentazione quando serve.
   - Indice e numero di slide restano liberi: fuori dal percorso compare «Torna al percorso».
   - Appunti del docente: solo a richiesta, nel riquadro sotto la barra del percorso.
   - Passi {t:'testo'}: cartelli con una domanda o una consegna. Slide facoltative: avanti le salta, «Approfondisci» le apre.
   - Fasi con i minuti (campi fase e min): nella barra il nome della fase e il tempo passato.
   - Laboratori inseriti nel percorso: scheda a tutta finestra con consegna e collegamento.
   I dati stanno in localStorage «arte-mie-lezioni», scritti da /prepara/prepara.js. */
(() => {
  'use strict';
  const d = document, html = d.documentElement, Museo = window.Museo, M = Museo && Museo.M;
  if (!M || window.Percorso) return;
  const q = new URLSearchParams(location.search), pid = q.get('percorso');
  const lezione = (location.pathname.match(/\/lezioni\/([a-z-]+)\//) || [])[1];
  const CHIAVE = 'arte-mie-lezioni';
  let P = null;
  try { const t = JSON.parse(localStorage.getItem(CHIAVE)); P = t && (t.lezioni || []).find(x => x.id === pid); } catch (e) {}
  if (!P) { Museo.avviso('Lezione personalizzata non trovata su questo dispositivo', () => {}, 6000); return; }
  const passi = (P.passi || []).filter(s => !s.nascosta && (s.t === 'lab' ? s.id : s.t === 'testo' ? s.titolo || s.testo : s.lez && s.n));
  if (!passi.length) return;
  window.Percorso = {};
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const ferma = el => { for (const t of ['click','pointerdown','pointerup','touchstart','touchend','mousedown','mouseup','wheel']) el.addEventListener(t, e => e.stopPropagation()); };
  const scheda = s => s.t === 'lab' || s.t === 'testo', qui = s => !scheda(s) && s.lez === lezione;
  // il passo seguente o precedente: le facoltative si aprono solo da «Approfondisci»
  const accanto = (da, v) => { let j = da + v; if (!passi[da]?.facolt) while (passi[j]?.facolt) j += v; return j; };
  const principali = passi.filter(s => !s.facolt).length;

  /* ---------- passo iniziale: quello dell'indirizzo, altrimenti la slide aperta ---------- */
  let k = Math.min(Math.max(0, parseInt(q.get('passo'), 10) || 0), passi.length - 1);
  if (!scheda(passi[k]) && !qui(passi[k])) {
    const j = passi.findIndex(s => qui(s) && s.n === M.cur() + 1);
    k = j >= 0 ? j : Math.max(0, passi.findIndex(qui));
  }

  /* ---------- stile, iniettato qui per non pesare sulle lezioni ordinarie ---------- */
  const st = d.createElement('style');
  st.textContent = `
#percorsoBar{position:fixed;top:10px;left:150px;z-index:60;display:flex;align-items:center;gap:4px;max-width:calc(100vw - 560px);
 font:500 14px/1.2 Archivo,system-ui,sans-serif;color:#3a3129;background:rgba(246,240,231,.92);border:1px solid rgba(60,45,30,.18);border-radius:999px;padding:3px 4px 3px 14px;
 box-shadow:0 1px 6px rgba(0,0,0,.08);transition:opacity .3s}
#percorsoBar b{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
#percorsoBar .pos{white-space:nowrap;opacity:.75;margin:0 4px}
#percorsoBar button{font:inherit;color:inherit;background:transparent;border:0;border-radius:999px;min-height:36px;min-width:36px;padding:0 10px;cursor:pointer;white-space:nowrap}
#percorsoBar button:hover,#percorsoBar button[aria-pressed=true]{background:rgba(178,63,28,.12)}
#percorsoBar button:focus-visible,#percorsoLab a:focus-visible,#percorsoLab button:focus-visible{outline:3px solid #b23f1c;outline-offset:2px}
#percorsoBar .ha-nota::after{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#b23f1c;margin-left:6px;vertical-align:middle}
#percorsoBar .torna{color:#b23f1c;font-weight:600}
#percorsoNote{position:fixed;top:56px;left:150px;z-index:60;width:min(440px,calc(100vw - 220px));max-height:60vh;overflow:auto;box-sizing:border-box;
 font:400 17px/1.45 Instrument Serif,Georgia,serif;color:#2b241e;background:rgba(250,246,240,.97);border:1px solid rgba(60,45,30,.18);border-left:4px solid #b23f1c;border-radius:10px;padding:12px 16px;box-shadow:0 4px 18px rgba(0,0,0,.12)}
#percorsoNote small{display:block;font:600 12px Archivo,system-ui,sans-serif;letter-spacing:.03em;text-transform:uppercase;opacity:.65;margin-bottom:4px}
#percorsoNote p{margin:0;white-space:pre-wrap}
#limHome{z-index:54!important}
body:has(#percorsoLab:not([hidden])) :is(#fontiTasto,#provatu){display:none!important}
#percorsoLab{position:fixed;inset:0;z-index:51;display:grid;place-items:center;padding:70px 80px 40px 40px;box-sizing:border-box;background:#efe8dc;color:#2b241e}
#percorsoLab .in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(20px,4vw,56px);align-items:center;width:min(1200px,100%)}
#percorsoLab img{width:100%;max-height:70vh;object-fit:contain;border-radius:8px}
#percorsoLab small{font:600 15px Archivo,system-ui,sans-serif;letter-spacing:.03em;text-transform:uppercase;opacity:.7}
#percorsoLab h2{font:400 clamp(32px,3.6vw,52px)/1.08 Instrument Serif,Georgia,serif;margin:8px 0 16px}
#percorsoLab ol,#percorsoLab p{font:400 clamp(20px,2vw,28px)/1.4 Instrument Serif,Georgia,serif;margin:0 0 18px;padding-left:1.1em}
#percorsoLab p{padding:0}
#percorsoLab a{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:8px;background:#b23f1c;color:#fff;text-decoration:none;font:600 17px Archivo,system-ui,sans-serif;margin-right:10px}
html[data-theme=dark] #percorsoBar{color:#eadfce;background:rgba(32,27,23,.9);border-color:rgba(255,255,255,.14)}
html[data-theme=dark] #percorsoNote{color:#efe6d8;background:rgba(36,30,26,.97);border-color:rgba(255,255,255,.14);border-left-color:#e07a52}
html[data-theme=dark] #percorsoLab{background:#1d1814;color:#efe6d8}
html[data-theme=dark] #percorsoBar .torna{color:#e98a62}
#percorsoLab.testo .in{grid-template-columns:1fr;max-width:1300px}
#percorsoLab.testo h2{font-size:clamp(36px,min(5.4vw,9.5vh),108px);text-wrap:balance;margin:0 0 .5em}
#percorsoLab.testo p{font:400 clamp(20px,min(2.1vw,3.8vh),40px)/1.4 Archivo,system-ui,sans-serif;max-width:44ch}
#percorsoBar .fase{white-space:nowrap;margin:0 4px;font-variant-numeric:tabular-nums}#percorsoBar .fase.oltre{color:#b23f1c;font-weight:600}
html[data-theme=dark] #percorsoBar .fase.oltre{color:#e98a62}
#percorsoLab[hidden],#percorsoNote[hidden]{display:none}
html.museo-quiete #percorsoBar:not(.aperto){opacity:0;pointer-events:none}
html.museo-solo #percorsoBar,html.museo-solo #percorsoNote{display:none}
@media (max-width:820px){#percorsoBar{left:60px;top:52px;max-width:calc(100vw - 120px)}#percorsoNote{left:12px;top:98px;width:calc(100vw - 80px)}
 #percorsoLab{padding:100px 20px 30px}#percorsoLab .in{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){#percorsoBar{transition:none}}`;
  d.head.append(st);

  /* ---------- barra del percorso: nome, passo, appunti, uscita ---------- */
  const bar = d.createElement('div');
  bar.id = 'percorsoBar'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Lezione personalizzata');
  bar.innerHTML = `<b title="${esc(P.nome)}">${esc(P.nome || 'Lezione personalizzata')}</b><span class="fase" title="Fase, tempo passato e minuti previsti" hidden></span><span class="pos" aria-live="polite"></span>
    <button type="button" class="apri" hidden>Approfondisci</button>
    <button type="button" class="torna" hidden>Torna al percorso</button>
    <button type="button" class="note" aria-pressed="false" aria-controls="percorsoNote">Appunti</button>
    <button type="button" class="esci" title="Esci dalla lezione personalizzata" aria-label="Esci dalla lezione personalizzata">✕</button>`;
  const note = d.createElement('div');
  note.id = 'percorsoNote'; note.hidden = true;
  const lab = d.createElement('div');
  lab.id = 'percorsoLab'; lab.hidden = true; lab.setAttribute('role', 'region'); lab.setAttribute('aria-label', 'Laboratorio');
  [bar, note, lab].forEach(el => { ferma(el); d.body.append(el); });
  const pos = bar.querySelector('.pos'), bNote = bar.querySelector('.note'), bTorna = bar.querySelector('.torna');
  let noteAperte = false, fuori = false, attesa = null;

  function indirizzo(s, j) {
    const p = new URLSearchParams(location.search);
    p.set('percorso', pid); p.set('passo', String(j));
    const u = s.u || ('/lezioni/' + s.lez + '/#slide-' + s.n), h = u.indexOf('#');
    return (h < 0 ? u : u.slice(0, h)) + '?' + p + (h < 0 ? '' : u.slice(h));
  }
  function segna() {
    const p = new URLSearchParams(location.search); p.set('passo', String(k));
    const s = passi[k], hash = qui(s) ? location.hash.replace(/\d+$/, String(s.n)) : location.hash;
    history.replaceState(history.state, '', location.pathname + '?' + p + hash);
  }
  /* fase: minuti previsti = somma dei passi vicini con lo stesso nome; l'ora d'inizio resta anche cambiando presentazione */
  const bFase = bar.querySelector('.fase'), bApri = bar.querySelector('.apri');
  function fase() {
    const s = passi[k], f = s.fase || (s.facolt && passi.slice(0, k).reverse().find(x => !x.facolt)?.fase);
    bFase.hidden = !f; if (!f) return;
    const m = passi.filter(x => x.fase === f && !x.facolt).reduce((a, x) => a + (x.min || 0), 0);
    let o = null; try { o = JSON.parse(sessionStorage.getItem('arte-fase')); } catch (e) {}
    if (!o || o.id !== pid || o.f !== f) { o = {id: pid, f, t: Date.now()}; try { sessionStorage.setItem('arte-fase', JSON.stringify(o)); } catch (e) {} }
    const p = Math.max(0, Math.floor((Date.now() - o.t) / 1000));
    bFase.textContent = f + ' ' + Math.floor(p / 60) + ':' + String(p % 60).padStart(2, '0') + (m ? ' / ' + String(m).replace('.', ',') + ' min' : '');
    bFase.classList.toggle('oltre', !!m && p > m * 60);
  }
  const orologio = setInterval(fase, 1000);
  function disegna() {
    const s = passi[k];
    pos.textContent = s.facolt ? 'facoltativa' : 'passo ' + (passi.slice(0, k + 1).filter(x => !x.facolt).length) + ' di ' + principali;
    bApri.hidden = !!s.facolt || !passi[k + 1]?.facolt; fase();
    bTorna.hidden = !fuori;
    bNote.classList.toggle('ha-nota', !!(s.nota && s.nota.trim()));
    bNote.setAttribute('aria-pressed', String(noteAperte));
    bar.classList.toggle('aperto', noteAperte || fuori);
    note.hidden = !noteAperte;
    note.innerHTML = `<small>Appunti · passo ${k + 1}</small>` + (s.nota && s.nota.trim() ? `<p>${esc(s.nota)}</p>` : '<p><i>Nessun appunto per questo passo.</i></p>');
  }

  /* ---------- laboratorio dentro il percorso ---------- */
  let LAB = window.LABORATORI;
  function caricaLab(fn) {
    if (LAB) return fn();
    const s = d.createElement('script'); s.src = '/laboratori/laboratori.js?v=a6029b82';
    s.onload = () => { LAB = window.LABORATORI || []; fn(); }; s.onerror = () => { LAB = []; fn(); };
    d.head.append(s);
  }
  function mostraLab(s) {
    lab.classList.toggle('testo', s.t === 'testo'); lab.setAttribute('aria-label', s.t === 'testo' ? 'Domanda o consegna' : 'Laboratorio');
    if (s.t === 'testo') { lab.innerHTML = `<div class="in"><div><h2>${esc(s.titolo)}</h2>${s.testo ? `<p>${esc(s.testo)}</p>` : ''}</div></div>`; lab.hidden = false; return; }
    caricaLab(() => {
      const l = (LAB || []).find(x => x && x.id === s.id) || {titolo: s.titolo || 'Laboratorio', id: s.id};
      const f = String(l.consegna || l.descrizione || '').split(/(?<=[.!?])\s+/).filter(Boolean);
      const im = l.anteprima ? '/' + String(l.anteprima).replace(/^\//, '') : '';
      lab.innerHTML = `<div class="in">${im ? `<figure style="margin:0"><img src="${esc(im)}" alt=""></figure>` : '<span></span>'}
        <div><small>Laboratorio</small><h2>${esc(l.titolo)}</h2>
        ${f.length > 1 ? '<ol>' + f.map(x => '<li>' + esc(x) + '</li>').join('') + '</ol>' : f.length ? '<p>' + esc(f[0]) + '</p>' : ''}
        <a href="/laboratori/#proietta/${esc(l.id)}">Apri la consegna da proiettare</a><a href="/laboratori/#${esc(l.id)}" style="background:transparent;color:inherit;border:1px solid currentColor">Scheda del laboratorio</a></div></div>`;
      lab.hidden = false;
    });
  }

  /* ---------- muoversi nel percorso ---------- */
  function vai(j) {
    if (j < 0) return;
    if (j >= passi.length) { Museo.avviso('Fine della lezione «' + (P.nome || '') + '» · Torna a Prepara lezione', () => { location.href = '/prepara/#modifica/' + encodeURIComponent(pid); }, 8000); return; }
    const s = passi[j];
    if (scheda(s)) { k = j; fuori = false; mostraLab(s); segna(); disegna(); return; }
    if (!qui(s)) { location.href = indirizzo(s, j); return; }
    lab.hidden = true; k = j; fuori = false;
    attesa = s.n - 1;
    if (M.cur() !== attesa) M.go(attesa);
    segna(); disegna();
  }
  window.Percorso.vai = vai;

  // Tasti e pulsanti avanti/indietro: intercettati prima del lettore.
  const scrive = e => { const t = e.target; return t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)); };
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.altKey || e.metaKey || scrive(e) || M.zoomAperto() || M.indiceAperto()) return;
    const avanti = e.key === 'ArrowRight' || e.key === 'PageDown', indietro = e.key === 'ArrowLeft' || e.key === 'PageUp';
    if (e.key === 'Escape' && noteAperte) { noteAperte = false; disegna(); return; }
    if (!avanti && !indietro) return;
    e.preventDefault(); e.stopImmediatePropagation();
    vai(fuori ? k : accanto(k, avanti ? 1 : -1));
  }, true);
  addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('#limViews [data-command=prev],#limViews [data-command=next],#prev,#next,#uprev,#unext');
    if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const avanti = b.dataset.command === 'next' || /next$/.test(b.id);
    vai(fuori ? k : accanto(k, avanti ? 1 : -1));
  }, true);
  // Altri modi di cambiare slide (scorrimento col dito, indice, numero): un passo accanto segue il percorso,
  // un salto lascia libera la navigazione e propone di tornare.
  let daIndice = false;
  M.indice.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-go]')) daIndice = true; }, true);
  addEventListener('hashchange', () => { daIndice = true; });
  let ultima = M.cur();
  new MutationObserver(() => {
    const i = M.cur();
    if (i === ultima) return;
    const prima = ultima; ultima = i;
    if (attesa === i) { attesa = null; daIndice = false; return; }
    const s = passi[k];
    const j = passi.findIndex(x => qui(x) && x.n === i + 1);
    if (!daIndice && !fuori && qui(s) && s.n - 1 === prima && Math.abs(i - prima) === 1 && lab.hidden) { daIndice = false; vai(accanto(k, i > prima ? 1 : -1)); return; }
    daIndice = false;
    if (j >= 0) { k = j; fuori = false; lab.hidden = true; segna(); }
    else fuori = true;
    disegna();
  }).observe(M.contatore, {childList:true, characterData:true, subtree:true});

  bNote.addEventListener('click', () => { noteAperte = !noteAperte; disegna(); });
  bApri.addEventListener('click', () => vai(k + 1));
  bTorna.addEventListener('click', () => vai(k));
  bar.querySelector('.esci').addEventListener('click', () => {
    const p = new URLSearchParams(location.search); p.delete('percorso'); p.delete('passo');
    history.replaceState(history.state, '', location.pathname + (p.toString() ? '?' + p : '') + location.hash);
    clearInterval(orologio); [bar, note, lab, st].forEach(el => el.remove());
    window.Percorso = null;
    location.reload();
  });

  disegna();
  setTimeout(() => vai(k), 0);
})();
