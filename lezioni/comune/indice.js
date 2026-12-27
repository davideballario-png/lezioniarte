/* Indice delle presentazioni «a fasce orizzontali», coerente con la home.
   I motori delle lezioni continuano a generare titoli dei capitoli e schede ([data-go]): qui ogni capitolo
   diventa una riga. Chiusa mostra il nome e le slide che ci stanno; aperta le mostra tutte, con i titoli.
   Tema, materiali della lezione e tastiera stanno nel pannello «Strumenti». Lo stile è in fondo a lim.css.
   Uso: <script src="/lezioni/comune/indice.js"></script> dopo museo.js. */
(() => {
  'use strict';
  const d = document;
  function avvia() {
    const box = d.getElementById('uidx') || d.getElementById('idx'), dentro = d.getElementById('uidxin') || d.getElementById('idxin');
    if (!box || !dentro || box.classList.contains('ind')) return;
    box.classList.add('ind');

    /* ---------- barra in alto e pannello Strumenti ---------- */
    const barra = d.createElement('div'); barra.className = 'ind-barra';
    const titolo = d.createElement('strong'); titolo.textContent = (d.title.split(/ [·|–—] /)[0] || 'Indice').trim();
    const quante = d.createElement('small');
    const tasto = d.createElement('button'); tasto.type = 'button'; tasto.className = 'ind-tasto';
    tasto.setAttribute('aria-expanded', 'false'); tasto.setAttribute('aria-controls', 'indStrumenti');
    tasto.innerHTML = 'Strumenti <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    barra.append(titolo, quante, tasto);
    const pan = d.createElement('div'); pan.id = 'indStrumenti'; pan.className = 'ind-pan'; pan.hidden = true;
    box.prepend(barra, pan);
    const strumenti = si => { pan.hidden = !si; tasto.setAttribute('aria-expanded', String(si)); };
    const raccogli = () => box.querySelectorAll(':scope > .themes, :scope > .museo-tasti').forEach(e => pan.append(e));
    raccogli();

    /* ---------- righe ---------- */
    let righe = [];
    function trasforma() {
      if (dentro.querySelector('.ind-r')) return;
      righe = [...dentro.querySelectorAll('h3')].map(h => {
        const r = d.createElement('section'); r.className = 'ind-r';
        h.before(r);
        const nome = h.firstChild ? h.firstChild.textContent : '', b = d.createElement('button');
        b.type = 'button'; b.className = 'ind-capo'; b.textContent = nome; b.setAttribute('aria-expanded', 'false');
        if (h.firstChild) h.firstChild.replaceWith(b); else h.append(b);
        const griglia = h.nextElementSibling;
        r.append(h);
        if (griglia) r.append(griglia);
        while (r.nextElementSibling && r.nextElementSibling.matches('.ig.dev')) r.append(r.nextElementSibling);
        r.querySelectorAll('.ig > button').forEach(t => {
          const s = t.querySelector('span'), n = t.querySelector('.ixn'), im = t.querySelector('img');
          if (s) {
            const testo = d.createElement('b');
            while (s.firstChild && s.firstChild.nodeName !== 'SMALL') testo.append(s.firstChild);
            s.prepend(testo); if (n) s.prepend(n);
            if (!t.title) t.title = testo.textContent.trim();
          }
          if (!t.dataset.dev && (!im || /^data:/.test(im.getAttribute('src') || ''))) { t.classList.add('ind-piena'); if (im) im.remove(); }
        });
        /* il nome del capitolo sta sulla prima immagine che si trova */
        const prima = griglia && griglia.querySelector('img');
        if (prima) { const c = prima.cloneNode(); c.className = 'ind-sfondo'; h.prepend(c); }
        if (griglia) {
          const piu = d.createElement('button'); piu.type = 'button'; piu.className = 'ind-piu'; griglia.append(piu);
        }
        return r;
      });
      const n = dentro.querySelectorAll('.ig:not(.dev) > [data-go]').length;
      quante.textContent = n + ' slide';
    }

    /* Quante slide entrano nella riga chiusa e quante colonne servono in quella aperta. */
    function misura() {
      if (box.hidden || !righe.length) return;
      const largo = dentro.clientWidth, stretto = innerWidth < 700;
      const spazio = stretto ? largo : largo - righe[0].querySelector('h3').offsetWidth;
      const chiusa = Math.max(3, Math.floor(spazio / Math.min(130, Math.max(76, innerWidth * .062))));
      const aperta = Math.max(2, Math.floor(spazio / Math.min(300, Math.max(150, innerWidth * .12))));
      righe.forEach(r => {
        const g = r.querySelector('.ig'); if (!g) return;
        const t = [...g.children].filter(x => !x.classList.contains('ind-piu')), piu = g.querySelector('.ind-piu');
        const vis = t.length > chiusa ? chiusa - 1 : t.length;
        t.forEach((x, i) => x.classList.toggle('ind-oltre', i >= vis));
        piu.hidden = vis === t.length;
        piu.textContent = '+' + (t.length - vis);
        piu.setAttribute('aria-label', 'Mostra tutte le ' + t.length + ' slide del capitolo');
        const file = Math.ceil(t.length / aperta);
        r.style.setProperty('--ind-col', stretto ? 2 : Math.ceil(t.length / file));
        r.querySelectorAll('.ig.dev').forEach(v => v.style.setProperty('--ind-col', stretto ? 2 : Math.min(v.children.length, aperta)));
      });
    }
    function apri(r) {
      righe.forEach(x => {
        const si = x === r; x.classList.toggle('on', si);
        x.querySelector('.ind-capo').setAttribute('aria-expanded', String(si));
      });
    }
    /* La riga aperta si vede dall'inizio; se è più alta della finestra si parte dalla slide indicata. */
    function mostra(r, slide) {
      const alto = barra.offsetHeight, v = box.clientHeight - alto;
      const y = e => e.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - alto;
      if (slide && r.offsetHeight > v) { box.scrollTop = y(slide) - v / 3; return; }
      const cima = y(r);
      if (cima < box.scrollTop) box.scrollTop = cima;
      else if (cima + r.offsetHeight > box.scrollTop + v) box.scrollTop = Math.min(cima, cima + r.offsetHeight - v);
    }

    /* Ascolto in cattura: il motore vede solo i tocchi sulle slide e sulle deviazioni. */
    box.addEventListener('click', e => {
      const q = s => e.target.closest(s);
      if (q('.ind-tasto')) { e.stopPropagation(); strumenti(pan.hidden); return; }
      if (!pan.hidden && !q('.ind-pan')) strumenti(false);
      const r = q('.ind-r'); if (!r) return;
      if (q('.ind-capo') || q('.ind-piu') || q('h3')) {
        e.stopPropagation(); apri(r.classList.contains('on') && !q('.ind-piu') ? null : r); mostra(r); return;
      }
      const dev = q('[data-dev]');
      if (dev) {
        if (!r.classList.contains('on')) { dev.setAttribute('aria-expanded', 'false'); apri(r); }
        setTimeout(() => mostra(dev.getAttribute('aria-expanded') === 'true' ? d.getElementById(dev.getAttribute('aria-controls')) : r), 0);
      }
    }, true);
    addEventListener('resize', misura);

    function aperto() {
      if (box.hidden) { strumenti(false); return; }
      trasforma(); raccogli(); misura();
      const qui = dentro.querySelector('.museo-qui, [data-go].on');
      const r = qui ? qui.closest('.ind-r') : righe[0];
      apri(r); if (r) mostra(r, qui);
    }
    new MutationObserver(aperto).observe(box, {attributes:true, attributeFilter:['hidden']});
    if (!box.hidden) aperto();
  }
  if (d.readyState === 'complete') avvia(); else addEventListener('load', avvia);
})();
