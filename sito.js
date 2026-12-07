/* Disegna la home (tre classi) e le pagine delle classi (lezioni | laboratori).
   I contenuti stanno in dati/lezioni.js e laboratori/laboratori.js. */
{
const B = document.body, ROOT = B.dataset.root || '';
const CL = window.CLASSI || [], LZ = window.LEZIONI || [];
const LB = (window.LABORATORI || []).filter(x => x && x.titolo && x.foto && x.foto.length);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const N = (n, one, many) => n === 1 ? '1 ' + one : n + ' ' + many;
const arrow = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="#fff" stroke-width="2.2"/></svg>';
const num = c => esc(c.n.replace('ª', '')) + '<sup>a</sup>';
const ICON_LEZ = '<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="3" y="5" width="22" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 9.5v6l5-3z" fill="currentColor"/><path d="M9 24h10" stroke="currentColor" stroke-width="2"/></svg>';
const ICON_LAB = '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M5 23c3 0 5-1.5 5-4 0-1.6-1.2-2.8-2.7-2.8S5 17.5 5 19c0 2-1 3-2 3.6.6.3 1.2.4 2 .4z" fill="currentColor"/><path d="M11 16.5 23.5 4a1.6 1.6 0 0 1 2.3 2.3L13.3 18.8" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

/* "anche": elenco di altre classi in cui la lezione o il laboratorio compare */
const inClass = (x, id) => x.classe === id || (x.anche || []).includes(id);
const labsOf = id => LB.filter(x => inClass(x, id));
const lezOf = id => LZ.filter(x => inClass(x, id));

/* ---------- HOME ---------- */
if (B.dataset.page === 'home') {
  document.getElementById('classi').innerHTML = CL.map(c => {
    const lz = lezOf(c.id), lb = labsOf(c.id);
    const cover = c.copertina || (lz[0] && lz[0].copertina) || (lb[0] && 'laboratori/img/' + lb[0].foto[0]);
    return `<a class="cl" href="${c.id}/index.html" aria-label="Classe ${esc(c.nome.toLowerCase())}: ${esc(c.periodo)}">
      <div class="ph">${cover ? `<img src="${esc(cover)}" alt="" fetchpriority="high" decoding="async">` : ''}</div>
      <div class="num" aria-hidden="true">${num(c)}</div>
      <div class="tx"><h2>${esc(c.nome)}</h2><p class="per">${esc(c.periodo)}</p>
        <div class="what"><span>${N(lz.length, 'lezione', 'lezioni')}</span><span>${lb.length ? N(lb.length, 'laboratorio', 'laboratori') : 'Laboratori'}</span></div></div>
      <span class="go">${arrow}</span></a>`;
  }).join('');
}

/* linea del tempo della home: ogni puntino porta alla sua lezione */
const rail = document.getElementById('rail');
if (rail) {
  const ENDS = [['Preistoria', 'Arte paleocristiana'], ['Medioevo', 'Cinquecento'], ['Barocco', '2027']];
  rail.innerHTML = ENDS.map((e, t) => {
    const ls = LZ.filter(l => l.linea && l.linea[0] === t).sort((a, b) => a.linea[1] - b.linea[1]);
    const taken = ls.map(l => l.linea[1]);
    const ends = [0, 1].map(k => taken.some(v => Math.abs(v - k) < 0.02) ? '' : `<span class="re re${k}">${esc(e[k])}</span>`).join('');
    const dots = ls.map((l, n) => `<a class="rd ${n % 2 ? 'up' : 'dn'}" style="left:${(l.linea[1] * 100).toFixed(1)}%" href="${ROOT + esc(l.cartella)}index.html" title="${esc(l.titolo)}"><i></i><span>${esc(l.titolo)}</span></a>`).join('');
    return `<div class="seg">${ends}${dots}</div>`;
  }).join('');
}
/* tasto tema chiaro / scuro */
const thb = document.getElementById('thb');
if (thb) thb.addEventListener('click', () => {
  const el = document.documentElement, cur = el.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const t = cur === 'dark' ? 'light' : 'dark'; el.dataset.theme = t;
  try { localStorage.setItem('lez-theme', t); } catch (e) {}
});

/* ---------- CLASSE ---------- */
if (B.dataset.page === 'classe') {
  const c = CL.find(x => x.id === B.dataset.classe) || CL[0];
  document.title = `${c.nome} · Lezioni di arte`;
  document.querySelectorAll('.tabs a').forEach(a => { if (a.dataset.c === c.id) a.setAttribute('aria-current', 'page'); });
  document.getElementById('head').innerHTML = `<div class="num" aria-hidden="true">${num(c)}</div><div><h1>Classe ${esc(c.nome.toLowerCase())}</h1><p>${esc(c.periodo)}</p></div>`;

  const lz = lezOf(c.id), lb = labsOf(c.id);
  document.getElementById('les').innerHTML = `<div class="ch">${ICON_LEZ}<h2>Lezioni</h2><small>${lz.length ? N(lz.length, 'lezione', 'lezioni') : ''}</small></div>
    <div class="cards">${lz.map(l => `<a class="lez" href="${ROOT + esc(l.cartella)}index.html">
      <div class="pic"><img src="${ROOT + esc(l.copertina)}" alt="" loading="lazy"></div>
      <div class="bd"><b>${esc(l.titolo)}${l.sottotitolo ? `<em>${esc(l.sottotitolo)}</em>` : ''}</b><p>${esc(l.testo)}</p>
      <div class="facts">${(l.info || []).map(f => `<span>${esc(f)}</span>`).join('')}</div></div></a>`).join('')}
      ${lz.length ? '' : `<div class="soon">${ICON_LEZ}<b>Lezioni in arrivo</b></div>`}</div>`;

  document.getElementById('lab').innerHTML = `<div class="ch">${ICON_LAB}<h2>Laboratori</h2><small>${lb.length ? N(lb.length, 'laboratorio', 'laboratori') : ''}</small></div>
    ${c.sitoLab ? `<div class="labsite"><iframe src="${esc(c.sitoLabFinestra || c.sitoLab)}" class="${c.sitoLabAltezza === 'tutto' ? 'auto' : 'scr'}" title="${esc(c.sitoLabNome || 'Sito dei laboratori')}" loading="lazy" allow="fullscreen; autoplay; clipboard-write" allowfullscreen></iframe></div>` : ''}
    <div class="cards">${lb.map(x => `<${x.pagina ? `a href="${ROOT + esc(x.pagina)}"` : 'button'} class="labc" data-i="${LB.indexOf(x)}">
      <div class="pic"><img src="${ROOT}laboratori/img/${esc(x.foto[0])}" alt="" loading="lazy">${x.foto.length > 1 ? `<span>${x.foto.length} foto</span>` : ''}</div>
      ${x.tecnica ? `<span class="tec">${esc(x.tecnica)}</span>` : ''}<b>${esc(x.titolo)}</b>${x.descrizione ? `<p>${esc(x.descrizione)}</p>` : ''}${x.pagina ? '<span class="open">Apri →</span>' : ''}</${x.pagina ? 'a' : 'button'}>`).join('')}
      ${lb.length ? '' : `<div class="soon">${ICON_LAB}<b>I laboratori della ${esc(c.nome.toLowerCase())} arriveranno qui</b><small>Foto in <code>laboratori/img</code> e una riga in <code>laboratori/laboratori.js</code>.</small></div>`}</div>`;

  /* finestra del sito dei laboratori: si allunga fino a mostrare tutte le app;
     quando dentro si apre un'app, torna alta come lo schermo */
  const lf = document.querySelector('.labsite iframe.auto');
  if (lf) {
    let main = null;
    const pick = d => {
      let best = null, bh = 0;
      d.querySelectorAll('body > *, body > * > *').forEach(e => {
        const oy = getComputedStyle(e).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && e.clientHeight > bh && e.offsetParent !== null) { best = e; bh = e.clientHeight; }
      });
      return best;
    };
    const fit = () => {
      let d; try { d = lf.contentDocument; } catch (e) { return; }
      if (!d || !d.body) return;
      if (!d.getElementById('nobar')) { const st = d.createElement('style'); st.id = 'nobar';
        st.textContent = 'html,body,*{scrollbar-width:none}::-webkit-scrollbar{width:0!important;height:0!important;display:none}';
        (d.head || d.documentElement).appendChild(st); }
      const play = d.getElementById('play'), H = lf.clientHeight;
      let want;
      if (play && !play.classList.contains('hidden') && play.offsetHeight > 0) {
        if (!lf.dataset.app) { lf.dataset.app = '1'; lf.parentNode.style.height = lf.offsetHeight + 'px'; lf.classList.add('big'); }
        return;
      } else {
        if (lf.dataset.app) { delete lf.dataset.app; lf.classList.remove('big'); lf.parentNode.style.height = ''; }
        if (!main || !main.isConnected || main.offsetParent === null) main = pick(d);
        const el = main || d.body, r = el.getBoundingClientRect();
        let bottom = 0;
        [].forEach.call(el.children, ch => { const b = ch.getBoundingClientRect(); if (b.height) bottom = Math.max(bottom, b.bottom); });
        const pad = parseFloat(getComputedStyle(el).paddingBottom) || 0;
        const content = bottom - r.top + (el.scrollTop || 0) + pad;
        want = Math.max(480, Math.ceil(H - el.clientHeight + content + 4));
      }
      if (Math.abs(want - H) > 2) lf.style.height = want + 'px';
    };
    lf.addEventListener('load', fit);
    setInterval(fit, 600);
  }

  /* galleria */
  const box = document.getElementById('lb'), im = box.querySelector('img'), cap = box.querySelector('.cap'),
        pv = box.querySelector('.pv'), nx = box.querySelector('.nx');
  let cur = null, k = 0, last = null;
  const show = () => {
    const f = cur.foto;
    im.src = ROOT + 'laboratori/img/' + f[k]; im.alt = cur.titolo;
    const d = (cur.didascalie && cur.didascalie[k]) || (k === 0 ? cur.descrizione : '');
    cap.innerHTML = `<b>${esc(cur.titolo)}</b>${f.length > 1 ? `<span class="n">${k + 1} / ${f.length}</span>` : ''}${d ? `<p>${esc(d)}</p>` : ''}`;
    pv.hidden = nx.hidden = f.length < 2;
  };
  const open = (x, btn) => { cur = x; k = 0; last = btn; show(); box.hidden = false; box.querySelector('.x').focus(); };
  const close = () => { box.hidden = true; im.removeAttribute('src'); if (last) last.focus(); };
  const step = d => { if (!cur) return; k = (k + d + cur.foto.length) % cur.foto.length; show(); };
  document.getElementById('lab').addEventListener('click', e => { const b = e.target.closest('button.labc'); if (b) open(LB[+b.dataset.i], b); });
  box.querySelector('.x').onclick = close; pv.onclick = () => step(-1); nx.onclick = () => step(1);
  box.addEventListener('click', e => { if (e.target === box || e.target.classList.contains('st')) close(); });
  addEventListener('keydown', e => { if (box.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
  let sx = null;
  box.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); sx = null; });
}
}
