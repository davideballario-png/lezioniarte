/* Interfaccia Kora per le presentazioni (la sceglie il menu «Interfaccia»; con AM questo file non si carica).
   Due parti, sopra la lezione di sempre:
   1. Il percorso della tappa (dati in /dati/kora.js), a tutta finestra: limite, scelta, incontro, domanda.
      L'opera e la domanda restano nascoste finché la classe non ha fatto e guardato i propri lavori.
      Si va avanti con gli stessi tasti delle slide. Le foto dei lavori restano in memoria: non si salvano e non si inviano.
   2. Le slide in tre tempi: silenzio, «Che cosa vedi che ti fa dire questo?», il racconto (il testo della slide).
   ?kora=<tappa> apre una tappa. La consegna scritta dal docente sta in localStorage «arte-kora-consegne». */
(() => {
  'use strict';
  const d = document, html = d.documentElement, Museo = window.Museo, M = Museo && Museo.M;
  if (!M || window.Kora) return;
  window.Kora = {};
  const lezione = (location.pathname.match(/\/lezioni\/([a-z-]+)\//) || [])[1], A = window.ARTE;
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const ferma = el => { for (const t of ['click','pointerdown','pointerup','touchstart','touchmove','touchend','mousedown','mouseup','wheel']) el.addEventListener(t, e => e.stopPropagation(), {passive:true}); };
  const DOMANDA = 'Che cosa vedi che ti fa dire questo?';
  html.classList.add('kora');

  const st = d.createElement('style');
  st.textContent = `
.kora{--kora:#c2482a}
.kora.lim body #deck,.kora.lim body #stage{bottom:calc(64px + var(--foot))!important}
.kora #museoCap,.kora #fontiTasto{display:none!important}
.kora.kora-t2 #fontiTasto{display:flex!important}
#koraTempi{position:fixed;left:0;right:0;bottom:6px;z-index:17;height:52px;display:flex;justify-content:center;gap:clamp(6px,2vw,34px);padding:0 56px;pointer-events:none;transition:opacity .25s}
#koraTempi button{pointer-events:auto;min-height:44px;padding:0 12px;border:0;background:none;color:var(--ink);opacity:.5;font:400 clamp(15px,1.45vw,26px)/1.1 var(--fut);cursor:pointer;border-bottom:3px solid transparent}
#koraTempi button[aria-pressed=true]{opacity:1;border-color:var(--kora)}
#koraTempi .dom[aria-pressed=true]{font:400 clamp(18px,2.1vw,38px)/1.1 var(--serif,'Source Serif 4'),Georgia,serif}
#koraTempi[hidden]{display:none}
.kora:not(.kora-t2) body:has(#koraTempi:not([hidden])) #tp{visibility:hidden}
.museo-solo #koraTempi,.museo-solo #koraApri{display:none}
#koraApri{min-height:34px;padding:0 14px;border:1px solid var(--kora);border-radius:999px;background:var(--kora);color:#fff;font:500 13px var(--fut);cursor:pointer;margin-inline-end:2px}
#kora{position:fixed;inset:0;z-index:52;background:var(--bg);color:var(--ink);font-family:var(--fut);display:grid;grid-template-rows:minmax(0,1fr) auto}
#kora[hidden]{display:none}
.kora-su #limHome{z-index:54}
.kora-su #limViews button:not([data-command=prev],[data-command=next],[data-command=theme],[data-command=full]),.kora-su :is(#provatu,#fontiTasto,#interfacciaMenu,#museoAvviso,#museoTacche,#prog,#uprog,.homel,#koraTempi){visibility:hidden!important}
body.lim-titolo.lim-titolo.lim-titolo #limViews button:is(html.kora-su *){color:var(--ink)!important;text-shadow:none!important;filter:none!important}
#kora .sc{min-height:0;overflow:auto;display:grid;align-content:safe center;justify-items:center;gap:clamp(14px,3.4vh,40px);padding:56px clamp(48px,6vw,110px) 8px;text-align:center;animation:koraIn .45s both}
@keyframes koraIn{from{opacity:0}}
#kora h2{margin:0;max-width:20ch;font:400 clamp(34px,min(6.4vw,11.5vh),130px)/1.06 var(--serif,'Source Serif 4'),Georgia,serif;text-wrap:balance}
#kora h2.lunga{max-width:26ch;font-size:clamp(28px,min(4.9vw,9vh),100px)}
#kora p{margin:0;max-width:46ch;font-size:clamp(18px,min(2vw,3.6vh),38px);line-height:1.35;text-wrap:balance}
#kora .mut{color:var(--mut);font-size:clamp(15px,1.4vw,26px)}
#kora button,#kora a.bt{font:500 clamp(15px,1.25vw,23px) var(--fut);min-height:44px;padding:0 20px;border:1px solid var(--kora);border-radius:0;background:none;color:var(--ink);cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}
#kora button.si,#kora a.si{background:var(--kora);color:#fff}
#kora :is(button,a,textarea):focus-visible,#koraTempi button:focus-visible,#koraApri:focus-visible{outline:3px solid var(--kora);outline-offset:3px}
#kora .fila{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
#kora .op{align-content:stretch;grid-template-rows:minmax(0,1fr) auto;gap:10px;overflow:hidden;height:100%;box-sizing:border-box}
#kora .op .q{min-height:1.2em;margin-bottom:8px;font:400 clamp(20px,min(3vw,5.4vh),60px)/1.15 var(--serif,'Source Serif 4'),Georgia,serif;max-width:none}
#kora .fig{min-height:0;min-width:0;width:100%;height:100%;display:grid;place-items:center;overflow:hidden}
#kora .fig img{max-width:100%;max-height:100%;min-height:0;object-fit:contain;display:block}
#kora .rotolo{display:flex;align-items:stretch;width:calc(100% + 2*clamp(48px,6vw,110px));overflow:auto hidden;place-items:unset;-webkit-overflow-scrolling:touch;touch-action:pan-x;cursor:grab}
#kora .rotolo img{height:100%;width:auto;max-width:none;max-height:none;flex:none}
#kora .due{width:100%;height:100%;min-height:0;display:grid;grid-template-columns:repeat(var(--n,2),minmax(0,1fr));gap:clamp(18px,3vw,56px)}
#kora .due figure{margin:0;min-height:0;display:grid;grid-template-rows:minmax(0,1fr) minmax(5.4em,auto);gap:12px;font-size:clamp(15px,min(1.45vw,2.7vh),28px);line-height:1.3;text-align:start}
#kora .due figcaption{max-width:44ch;justify-self:center;width:100%}
#kora .due b{display:block;font:400 1.35em/1.15 var(--serif,'Source Serif 4'),Georgia,serif;margin-bottom:.2em}
#kora .due small{color:var(--mut);font-size:.72em}
#kora .manca{border:1px solid var(--line);width:100%;height:100%;display:grid;align-content:center;justify-items:center;gap:18px;padding:20px;box-sizing:border-box;text-align:center}
#kora ol,#kora dl{margin:0;padding:0;list-style:none;display:grid;gap:clamp(14px,3vh,36px);text-align:start;font:400 clamp(24px,min(3.5vw,6.4vh),70px)/1.12 var(--serif,'Source Serif 4'),Georgia,serif}
#kora ol li span{display:block;font:400 .55em/1.35 var(--fut);color:var(--mut);margin-top:.25em}
#kora .via{visibility:hidden}
#kora .tappe{display:grid;gap:0;width:min(860px,100%);text-align:start}
#kora .tappe>div{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 24px;padding:clamp(10px,2.4vh,24px) 0;border-top:1px solid var(--line)}
#kora .tappe b{font:400 clamp(32px,min(4.6vw,8vh),86px)/1.05 var(--serif,'Source Serif 4'),Georgia,serif}
#kora .tappe form{flex:1 0 100%;display:grid;gap:10px}
#kora textarea{font:400 22px/1.3 var(--fut);color:inherit;background:transparent;border:1px solid var(--line);padding:10px 12px;min-height:3.2em;resize:vertical}
#kora .foto{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,30%),1fr));gap:10px;width:100%;height:100%;overflow:auto;align-content:center}
#kora .foto button{padding:0;border:4px solid transparent;display:block;min-width:0}
#kora .foto button[aria-pressed=true]{border-color:var(--kora)}
#kora .foto img{width:100%;height:100%;max-height:44vh;object-fit:contain;display:block}
#koraFilo{display:flex;justify-content:center;gap:clamp(4px,1.6vw,26px);padding:2px 56px 10px;min-height:44px}
#kora #koraFilo button{border:0;border-top:3px solid var(--line);color:var(--mut);padding:0 clamp(8px,1.6vw,26px);font-size:clamp(14px,1.1vw,20px)}
#kora #koraFilo button[aria-current]{border-color:var(--kora);color:var(--ink)}
#kora #koraFilo .esci{border-color:transparent}
@media (max-width:740px){.kora :is(#lib,#book),#koraApri span{display:none!important}}
@media (max-width:700px){#koraTempi{padding:0 44px 0 6px;gap:0}#koraTempi button{font-size:14px;padding:0 6px}#koraTempi .dom[aria-pressed=true]{font-size:17px}
 #kora .sc{padding:60px 44px 8px 16px}#kora .rotolo{width:calc(100% + 60px)}#koraFilo{padding:2px 44px 8px 4px}#kora #koraFilo button{padding:0 6px;font-size:13px}}
@media (orientation:portrait){#kora .due{grid-template-columns:minmax(0,1fr);grid-template-rows:repeat(var(--n,2),minmax(0,1fr))}#kora .due figure{grid-template-rows:minmax(0,1fr) auto}}
@media (prefers-reduced-motion:reduce){#kora .sc{animation:none}}`;
  d.head.append(st);

  /* ---------- 2. le slide in tre tempi ---------- */
  const tempi = d.createElement('div');
  tempi.id = 'koraTempi'; tempi.setAttribute('role', 'group'); tempi.setAttribute('aria-label', 'Tempi della lettura');
  tempi.innerHTML = '<button type="button" data-k="0">Silenzio</button><button type="button" class="dom" data-k="1">' + DOMANDA + '</button><button type="button" data-k="2">Il racconto</button>';
  ferma(tempi); d.body.append(tempi);
  const tastoT = () => d.querySelector('#limViews [data-command=text]');
  const conTesto = () => tastoT()?.getAttribute('aria-pressed') === 'true';
  let tempo = 0, qui = -1;
  // I tre tempi servono dove c'è un'immagine da guardare: non nelle attività, nei modelli, nei video e nelle slide di solo testo.
  function daGuardare() {
    const s = d.querySelector('#deck .slide.on') || d.querySelector('#stage .slide:last-child');
    return !!s && !!tastoT() && !s.matches('.cover') && !s.querySelector('.cover,iframe,video,.lt-modello') && !!s.querySelector('.m.zo img,.m.click img,.m img');
  }
  function segnaTempo() {
    tempi.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.k === tempo)));
    html.classList.toggle('kora-t2', tempo === 2 || tempi.hidden);
  }
  function mettiTempo(k) {
    tempo = k; segnaTempo();
    if (!tempi.hidden && conTesto() !== (k === 2)) tastoT().click();
  }
  tempi.addEventListener('click', e => { const b = e.target.closest('button'); if (b) mettiTempo(+b.dataset.k); });
  function cambio() {
    if (M.cur() === qui) return;
    qui = M.cur(); tempi.hidden = !daGuardare(); mettiTempo(0);
  }
  new MutationObserver(cambio).observe(M.contatore, {childList:true, characterData:true, subtree:true});
  // il tasto T (o la barra) porta direttamente al racconto e viceversa
  if (tastoT()) new MutationObserver(() => {
    if (tempi.hidden) return;
    if (conTesto() && tempo !== 2) { tempo = 2; segnaTempo(); } else if (!conTesto() && tempo === 2) { tempo = 1; segnaTempo(); }
  }).observe(tastoT(), {attributes:true, attributeFilter:['aria-pressed']});
  setTimeout(cambio, 250);
  dispatchEvent(new Event('resize'));  // lim.js ricalcola lo spazio del testo sopra la striscia dei tempi

  /* ---------- 1. il percorso della tappa ---------- */
  const sc = d.createElement('script'); sc.src = '/dati/kora.js'; sc.onload = percorso; d.head.append(sc);
  function percorso() {
    const K = window.KORA, mie = K.tappe.filter(t => t.lez.includes(lezione));
    if (!mie.length) return;  // Etruschi e Postimpressionismo non hanno una tappa nella catena
    const docente = !A || !A.studente();
    let consegne = {}; try { consegne = JSON.parse(localStorage.getItem('arte-kora-consegne')) || {}; } catch (e) {}
    const box = d.createElement('section');
    box.id = 'kora'; box.hidden = true; box.setAttribute('aria-label', 'Percorso Kora');
    ferma(box); d.body.append(box);
    const apri = d.createElement('button');
    apri.type = 'button'; apri.id = 'koraApri'; apri.innerHTML = 'Percorso<span> Kora</span>';
    ferma(apri); $('idxb').before(apri);
    let T = null, schermi = [], k = -1, foto = [], scelte = [];

    const lab = t => t.lab || (consegne[t.id] ? {c: consegne[t.id], s: 'Prova due versioni opposte. Poi scegline una.'} : null);
    const fig = (x, dettaglio) => {
      if (x.manca) return `<div class="manca"><p>${esc(x.manca)}</p>${x.link ? `<a class="bt" href="${esc(x.link)}" target="_blank" rel="noopener">Apri il sito del museo</a>` : ''}</div>`;
      if (x.rotolo && !dettaglio) return `<div class="fig rotolo" tabindex="0" aria-label="Rotolo da scorrere da destra a sinistra">${x.rotolo.map(s => `<img src="${s}" alt="" draggable="false">`).join('')}</div>`;
      return `<div class="fig"><img src="${x.im}" alt=""></div>`;
    };
    const cita = x => `<figure>${fig(x, 1)}<figcaption><b>${esc(x.t)}</b>${esc(x.r)}${x.cr ? ` <small>Foto: ${esc(x.cr)}</small>` : ''}</figcaption></figure>`;
    // p: passaggio (0 limite, 1 scelta, 2 incontro, 3 domanda); passi: cose che compaiono una alla volta
    function prepara(t) {
      const l = lab(t), s = [];
      if (l) {
        s.push({p: 0, h: () => `<h2>${esc(l.c)}</h2>${l.l ? `<p>${esc(l.l)}</p>` : ''}`});
        s.push({p: 1, h: () => `<h2 class="lunga">${esc(l.s)}</h2>${l.s2 ? `<p>${esc(l.s2)}</p>` : ''}`});
        s.push({p: 1, op: 1, h: () => foto.length
          ? `<div class="foto">${foto.map((f, i) => `<button type="button" data-f="${i}" aria-pressed="${scelte.includes(i)}"><img src="${f}" alt="Lavoro ${i + 1}"></button>`).join('')}</div><p class="mut">Guardiamo in silenzio.</p>`
          : `<div class="fig"><h2>Guardiamo i lavori in silenzio.</h2></div>${docente ? '<div class="fila"><button type="button" data-foto>Mostra le foto dei lavori</button></div><p class="mut">Le foto restano su questo schermo: non si salvano e non si inviano.</p>' : ''}`});
        s.push({p: 1, op: scelte.length === 2, passi: 1, h: () => (scelte.length === 2 ? `<div class="due">${scelte.map(i => `<div class="fig"><img src="${foto[i]}" alt="Lavoro ${i + 1}"></div>`).join('')}</div>` : '<h2>Due lavori lontani.</h2>') +
          `<p class="q via" data-v="1">${DOMANDA}</p>` + (scelte.length === 2 ? '' : '<p class="mut via" data-v="1">Chi l’ha fatto parla per ultimo, solo se vuole.</p>')});
      }
      const guarda = (x, q) => s.push({p: 2, op: 1, passi: x.manca ? 0 : 1, h: () => fig(x) + `<p class="q${x.manca ? '' : ' via'}" data-v="1">${esc(q)}</p>`});
      const a = t.a && !(t.a.docente && !docente) ? t.a : null;
      guarda(t.o, t.o.d || DOMANDA);
      if (a) guarda(a, a.manca ? a.t : a.d || DOMANDA);
      s.push({p: 2, op: 1, h: () => `<div class="due" style="--n:${a && !a.docente ? 2 : 1}">${cita(t.o)}${a && !a.docente ? cita(a) : ''}</div><span></span>`});
      s.push({p: 2, passi: t.tri ? 3 : 0, h: () => '<ol>' + ['Che cosa bisognava ottenere?', 'Con che cosa si poteva?', 'Che cosa è stato scelto?'].map((q, i) => `<li>${q}${t.tri ? `<span class="via" data-v="${i + 1}">${esc(t.tri[i])}</span>` : ''}</li>`).join('') + '</ol>'});
      s.push({p: 3, h: () => `<h2 class="${t.fine ? 'lunga' : ''}">${esc(t.fine || t.q)}</h2>`});
      s.push({p: 3, passi: 3, h: () => '<ol>' + ['All’inizio pensavamo…', 'Poi abbiamo notato…', 'Adesso possiamo dire…', 'Ci manca ancora…'].map((q, i) => `<li class="${i ? 'via' : ''}" data-v="${i}">${q}</li>`).join('') + '</ol>'});
      const dopo = K.tappe[K.tappe.indexOf(t) + 1];
      s.push({p: 3, h: () => `${t.fine && t.fine !== t.q && t.id !== 'oggi' ? `<p>${esc(t.nome)}. ${esc(t.q)}</p>` : ''}<h2 class="lunga">${esc(t.passa)}</h2><div class="fila"><button type="button" class="si" data-slide>Vai alle slide</button>${dopo ? `<button type="button" data-tappa="${dopo.id}">Tappa dopo: ${esc(dopo.nome)}</button>` : ''}</div>${dopo ? '' : `<p>${esc(K.madre)}</p>`}`});
      return s;
    }
    const filo = p => {
      const nomi = ['Limite', 'Scelta', 'Incontro', 'Domanda'];
      return '<nav id="koraFilo" aria-label="Passaggi">' + nomi.map((n, i) => schermi.some(s => s.p === i) ? `<button type="button" data-p="${i}"${i === p ? ' aria-current="step"' : ''}>${n}</button>` : '').join('') + '<button type="button" class="esci" data-slide>Slide</button></nav>';
    };
    function copertina(scrivi) {
      T = null; k = -1; schermi = [];
      box.innerHTML = `<div class="sc"><div class="tappe">${mie.map(t => {
        const l = lab(t);
        return `<div><b>${esc(t.nome)}</b><span class="fila">${!t.lab && docente ? `<button type="button" data-scrivi="${t.id}">${l ? 'Cambia la consegna' : 'Scrivi la consegna'}</button>` : ''}<button type="button" class="si" data-tappa="${t.id}">${l ? 'Comincia dal laboratorio' : 'Comincia dall’opera'}</button></span>` +
          (scrivi === t.id ? `<form data-id="${t.id}"><textarea maxlength="220" aria-label="Consegna per ${esc(t.nome)}" placeholder="Una frase, un vincolo">${esc(consegne[t.id] || '')}</textarea><span class="fila" style="justify-content:start"><button class="si">Salva su questo dispositivo</button></span></form>` : '') + '</div>';
      }).join('')}</div></div><nav id="koraFilo" aria-label="Passaggi"><button type="button" class="esci" data-slide>Vai alle slide</button></nav>`;
      mostra(true); box.querySelector('textarea')?.focus();
    }
    function disegna() {
      const s = schermi[k];
      box.innerHTML = `<div class="sc${s.op ? ' op' : ''}">${s.h()}</div>${filo(s.p)}`;
      s.fatti = 0;
      const r = box.querySelector('.rotolo'); if (r) scorri(r);
      mostra(true);
    }
    // il rotolo si apre da destra; col dito scorre da solo, col mouse si trascina
    function scorri(r) {
      const fine = () => { r.scrollLeft = r.scrollWidth * .981 - r.clientWidth; };  // la pittura finisce prima dei sigilli
      let toccato = false;
      r.querySelectorAll('img').forEach(i => i.addEventListener('load', () => { if (!toccato) fine(); })); fine();
      let x = null;
      r.addEventListener('pointerdown', e => { toccato = true; if (e.pointerType === 'mouse') { x = e.clientX; r.setPointerCapture(e.pointerId); } });
      r.addEventListener('pointermove', e => { if (x !== null) { r.scrollLeft -= e.clientX - x; x = e.clientX; } });
      for (const t of ['pointerup', 'pointercancel']) r.addEventListener(t, () => { x = null; });
      r.addEventListener('wheel', e => { toccato = true; if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); r.scrollLeft -= e.deltaY; } }, {passive:false});
    }
    function mostra(si) { box.hidden = !si; html.classList.toggle('kora-su', si); if (!si) setTimeout(cambio, 60); }
    function apriTappa(id) {
      const t = K.tappe.find(x => x.id === id);
      if (!t) return copertina();
      if (!t.lez.includes(lezione)) { location.href = '/lezioni/' + t.lez[0] + '/?kora=' + id; return; }
      T = t; scelte = []; schermi = prepara(t); k = 0; disegna();
    }
    function muovi(v) {
      if (!T) { if (v > 0) mie.length === 1 ? apriTappa(mie[0].id) : mostra(false); return; }
      const s = schermi[k];
      if (v > 0 && s.fatti < (s.passi || 0)) { s.fatti++; box.querySelectorAll('[data-v="' + s.fatti + '"]').forEach(e => e.classList.remove('via')); return; }
      if (v < 0 && k === 0) { copertina(); return; }
      if (k + v >= schermi.length) { mostra(false); return; }
      k += v; disegna();
    }
    box.addEventListener('submit', e => {
      e.preventDefault(); const id = e.target.dataset.id, v = e.target.querySelector('textarea').value.trim();
      if (v) consegne[id] = v; else delete consegne[id];
      try { localStorage.setItem('arte-kora-consegne', JSON.stringify(consegne)); } catch (x) {}
      copertina();
    });
    box.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const x = b.dataset;
      if (x.tappa) apriTappa(x.tappa);
      else if (x.scrivi) copertina(x.scrivi);
      else if ('slide' in x) mostra(false);
      else if (x.p) { k = schermi.findIndex(s => s.p === +x.p); disegna(); }
      else if ('foto' in x) {
        const i = d.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.multiple = true;
        i.onchange = () => { foto.forEach(URL.revokeObjectURL); foto = [...i.files].filter(f => /^image\//.test(f.type)).map(f => URL.createObjectURL(f)); scelte = []; schermi = prepara(T); disegna(); };
        i.click();
      } else if (x.f) {
        const n = +x.f; scelte = scelte.includes(n) ? scelte.filter(j => j !== n) : [...scelte, n].slice(-2);
        const era = k; schermi = prepara(T); k = era;
        box.querySelectorAll('[data-f]').forEach(q => q.setAttribute('aria-pressed', String(scelte.includes(+q.dataset.f))));
      }
    });
    // Avanti e indietro, prima del lettore
    addEventListener('keydown', e => {
      if (box.hidden || e.ctrlKey || e.altKey || e.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (/^F\d+$/.test(e.key) || e.key === 'Tab' || ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('button,a'))) return;
      const v = ['ArrowRight', 'PageDown', ' '].includes(e.key) ? 1 : ['ArrowLeft', 'PageUp'].includes(e.key) ? -1 : 0;
      if (e.key === 'f' || e.key === 'F') return;
      e.preventDefault(); e.stopImmediatePropagation();
      if (e.key === 'Escape') mostra(false); else if (v) muovi(v);
    }, true);
    addEventListener('click', e => {
      if (box.hidden) return;
      const b = e.target.closest?.('#limViews [data-command=prev],#limViews [data-command=next]');
      if (!b) return;
      e.preventDefault(); e.stopImmediatePropagation(); muovi(b.dataset.command === 'next' ? 1 : -1);
    }, true);
    addEventListener('hashchange', () => { if (!box.hidden) mostra(false); });
    apri.onclick = () => T ? disegna() : copertina();
    window.Kora.tappa = apriTappa;
    /* all'apertura: la tappa chiesta nell'indirizzo, oppure la copertina se non si arriva a una slide precisa */
    const q = new URLSearchParams(location.search), chiesta = q.get('kora');
    let scelto = false; try { scelto = sessionStorage.getItem('arte-kora-apri') === '1'; sessionStorage.removeItem('arte-kora-apri'); } catch (e) {}
    if (chiesta) apriTappa(chiesta);
    else if (scelto || (!/^#(?:slide-)?[1-9]\d*$/.test(window.HASH_INIZIALE ?? location.hash) && !['percorso', 'guida', 'galleria'].some(x => q.has(x)))) copertina();
  }
  function $(id) { return d.getElementById(id); }
})();
