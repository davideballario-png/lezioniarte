/* Guida dal vivo e ritorno alla galleria.
   ?guida=preparo|classe|casa  un cartellino accompagna passo per passo sulla pagina vera e indica il tasto da toccare (pagina /guida/).
   ?galleria=<id>              tasto «Torna alla galleria»: riporta al modellino sul suo ripiano (pagina /galleria/).
   Nelle lezioni lo carica museo.js solo se l'indirizzo lo chiede; in /prepara/ c'è un piccolo script nella pagina. */
(() => {
  'use strict';
  const d = document, u = new URLSearchParams(location.search);
  const css = d.createElement('style');
  css.textContent = `
#guidaCart,#tornaGalleria{font-family:Archivo,system-ui,sans-serif;z-index:2147483000;position:fixed}
#guidaCart{left:18px;bottom:18px;width:min(370px,calc(100vw - 36px));box-sizing:border-box;padding:14px 16px 12px;background:#254e87;color:#fff;box-shadow:0 8px 30px rgba(0,0,0,.35)}
#guidaCart.destra{left:auto;right:84px}#guidaCart.alto{bottom:auto;top:64px}
#guidaCart small{display:block;font:500 14px/1.2 Archivo,system-ui,sans-serif;color:#cfe0f7;margin:0 0 4px}
#guidaCart p{margin:0;font:500 19px/1.35 Archivo,system-ui,sans-serif;color:#fff}
#guidaCart div{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
#guidaCart :is(button,a){min-height:42px;box-sizing:border-box;display:inline-flex;align-items:center;padding:0 14px;border:1px solid rgba(255,255,255,.55);border-radius:0;background:none;color:#fff;font:500 16px/1 Archivo,system-ui,sans-serif;text-decoration:none;cursor:pointer}
#guidaCart .si{background:#fff;color:#1b3c6b;border-color:#fff}
#guidaCart :is(button,a):focus-visible,#tornaGalleria:focus-visible{outline:3px solid #f2a65a;outline-offset:2px}
.guida-qui{outline:4px solid #f07a3a!important;outline-offset:4px!important;opacity:1!important;visibility:visible!important;animation:guidaQui 1.4s ease-in-out infinite}
@keyframes guidaQui{50%{outline-offset:9px}}
#tornaGalleria{left:50%;transform:translateX(-50%);top:10px;min-height:40px;box-sizing:border-box;display:inline-flex;align-items:center;padding:0 14px;background:#254e87;color:#fff;font:500 16px/1 Archivo,system-ui,sans-serif;text-decoration:none}
@media (max-width:640px){#guidaCart{left:8px;bottom:8px;width:calc(100vw - 16px);padding:10px 12px}#guidaCart p{font-size:17px}#tornaGalleria{top:56px}}
@media (prefers-reduced-motion:reduce){.guida-qui{animation:none}}
@media print{#guidaCart,#tornaGalleria{display:none}}`;
  d.head.append(css);
  const fermo = el => ['pointerdown', 'pointerup', 'click', 'keydown', 'touchstart', 'wheel'].forEach(t => el.addEventListener(t, e => e.stopPropagation(), {passive: true}));

  /* ---------- ritorno alla galleria ---------- */
  const g = u.get('galleria');
  if (g && /^[a-z0-9-]+$/.test(g)) {
    const a = d.createElement('a');
    a.id = 'tornaGalleria'; a.href = '/galleria/#ripiano-' + g; a.textContent = '← Torna alla galleria';
    fermo(a); d.body.append(a);
  }

  /* ---------- guida passo per passo ---------- */
  const cmd = k => '#limViews [data-command=' + k + ']';
  const visibile = s => [...d.querySelectorAll(s)].find(e => e.getClientRects().length) || null;
  const PASSI = {
    classe: [
      {p: 'Vai avanti con la freccia a destra. Va bene anche un dito che scorre sull’immagine.', qui: cmd('next'), slide: 1},
      {p: 'Mostra la spiegazione: tocca la T. Un altro tocco lascia solo le immagini.', qui: cmd('text')},
      {p: 'Riempi la LIM: tocca «Schermo intero».', qui: cmd('full')},
      {p: 'Apri l’indice per saltare a un capitolo o a una slide. Poi richiudilo.', qui: '#idxb,#uidxb'},
      {p: 'Nascondi tutto e lascia l’opera: tocca «Solo opera». Per tornare: «Esci da Solo opera», in alto.', qui: cmd('solo')}
    ],
    casa: [
      {p: 'Fai comparire il testo: tocca la T.', qui: cmd('text')},
      {p: 'Scegli la lingua in cui vuoi leggere.', qui: '#tl,#tp .langs', dentro: '[data-l]'},
      {p: 'Vai avanti di qualche slide.', qui: cmd('next'), slide: 3},
      {p: 'Ora esci dalla lezione, come se avessi finito per oggi.', va: '/guida/#ritorno', dice: 'Esci'},
      {p: 'Sei tornato. Tocca «Riprendi» in alto: riparti da dove eri rimasto.', qui: '#museoAvviso .museo-azione', slide: 1}
    ],
    preparo: [
      {p: 'Scegli la lezione da cui partire.', qui: '.pp-breve [name=lez]', cambia: true, salta: 'Va bene questa'},
      {p: 'Imposta la durata: 10, 25, 30 o 50 minuti.', qui: '.pp-breve .pp-durate', cambia: true, salta: 'Va bene questa'},
      {p: 'Togli i capitoli che non ti servono. Sotto vedi quante slide ci stanno.', qui: '.pp-breve .pp-capitoli', cambia: true, salta: 'Li tengo tutti'},
      {p: 'Crea il percorso. Si salva su questo dispositivo e si può cambiare o eliminare.', qui: '.pp-breve [type=submit]'},
      {p: 'Ecco la sequenza: sposta, nascondi o aggiungi le slide. Con «Presenta» la lezione comincia.', qui: '.pp-presenta', salta: 'Ho capito'}
    ]
  };
  const nome = u.get('guida'), P = PASSI[nome];
  if (!P) return;
  let k = Math.min(P.length - 1, Math.max(0, (+u.get('passo') || 1) - 1)), segno = null, dove = location.hash, mosse = 0;
  const cart = d.createElement('aside');
  cart.id = 'guidaCart'; cart.setAttribute('role', 'region'); cart.setAttribute('aria-label', 'Guida');
  fermo(cart); d.body.append(cart);
  const togli = () => { d.querySelectorAll('.guida-qui').forEach(e => e.classList.remove('guida-qui')); segno = null; };
  function chiudi() {
    togli(); clearInterval(giro); cart.remove();
    const q = new URLSearchParams(location.search); q.delete('guida'); q.delete('passo');
    history.replaceState(history.state, '', location.pathname + (String(q) ? '?' + q : '') + location.hash);
  }
  function mostra() {
    togli(); mosse = 0; dove = location.hash;
    const s = P[k];
    cart.innerHTML = s ? `<small><span>Passo</span> <span>${k + 1}/${P.length}</span></small><p aria-live="polite"></p><div>${s.va ? `<a class="si" href="${s.va}">${s.dice}</a>` : `<button type="button" class="${s.salta ? 'si' : ''}" data-g="avanti">${s.salta || 'Salta'}</button>`}<button type="button" data-g="chiudi">Chiudi la guida</button></div>`
      : `<small>Fatto</small><p>Hai provato tutto. Puoi restare qui oppure tornare alla guida.</p><div><a class="si" href="/guida/#${nome}">Torna alla guida</a><button type="button" data-g="chiudi">Resto qui</button></div>`;
    if (s) cart.querySelector('p').textContent = s.p;
    segna();
  }
  // I comandi possono comparire dopo o essere ridisegnati: il segno li insegue.
  function segna() {
    const s = P[k], e = s && s.qui ? visibile(s.qui) : null;
    if (e === segno && (!e || e.classList.contains('guida-qui'))) return;
    togli(); segno = e;
    if (e) {
      e.classList.add('guida-qui');
      if (nome === 'preparo') e.scrollIntoView({block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'});
      setTimeout(scansa, nome === 'preparo' ? 500 : 0);
    }
  }
  // Il cartellino si mette nel primo angolo che non copre il tasto da toccare.
  function scansa() {
    if (!segno) return;
    const r = segno.getBoundingClientRect();
    for (const c of ['', 'destra', 'alto', 'alto destra']) {
      cart.className = c;
      const q = cart.getBoundingClientRect();
      if (r.right + 14 < q.left || r.left - 14 > q.right || r.bottom + 14 < q.top || r.top - 14 > q.bottom) return;
    }
  }
  const avanti = () => { if (k < P.length) { k++; setTimeout(mostra, 250); } };
  cart.addEventListener('click', e => {
    const b = e.target.closest('[data-g]'); if (!b) return;
    if (b.dataset.g === 'chiudi') chiudi(); else avanti();
  });
  d.addEventListener('click', e => {
    const s = P[k]; if (!s || s.slide || s.cambia || !segno || !segno.contains(e.target)) return;
    if (s.dentro && !e.target.closest(s.dentro)) return;
    avanti();
  }, true);
  d.addEventListener('change', e => { const s = P[k]; if (s && s.cambia && segno && segno.contains(e.target)) avanti(); });
  const giro = setInterval(() => {
    if (location.hash !== dove) { dove = location.hash; mosse++; const s = P[k]; if (s && s.slide && mosse >= s.slide) { mosse = 0; avanti(); } }
    segna();
  }, 150);
  mostra();
})();
