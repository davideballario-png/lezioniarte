/* Galleria modellini. Prima si caricano solo le miniature; il file 3D parte quando si sceglie un oggetto.
   Il modello scelto sta nell'indirizzo (#vaso-francois): il tasto Indietro lo chiude, e tornando dalla lezione si ritrova l'oggetto sul suo ripiano. */
(() => {
  'use strict';
  const M = window.MODELLINI, F = window.MODELLINI_FILTRI, casa = document.querySelector('main.gm'), radice = document.documentElement;
  const SS = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } };
  const NOMI = {e: 'Epoca', a: 'Luogo', t: 'Tipo'};
  let scelte = {}; try { scelte = JSON.parse(SS('arte-galleria') || '{}') || {}; } catch (e) {}
  const passa = (m, senza) => ['e', 'a', 't'].every(k => k === senza || scelte[k] == null || m[k] === scelte[k]);
  casa.innerHTML = `<div class="gm-testa"><h1>Galleria modellini</h1><p id="quanti" aria-live="polite"></p></div>
    <nav class="gm-attivita" aria-label="Attività con i modelli"><a href="/galleria/scala.html">Quanto è grande davvero?</a><a href="/galleria/sappiamo.html">Che cosa sappiamo davvero?</a><a href="/galleria/mostra.html">La tua mostra in tre oggetti</a></nav>
    <div class="gm-filtri" role="group" aria-label="Filtri">${Object.keys(NOMI).map(k => `<div role="group" aria-label="${NOMI[k]}"><b>${NOMI[k]}</b><button type="button" data-k="${k}" data-v="">Tutto</button>${F[k].map((n, i) => `<button type="button" data-k="${k}" data-v="${i}">${n}</button>`).join('')}</div>`).join('')}</div>
    <ul class="gm-scaffale">${M.map(m => `<li id="ri-${m.id}"><button type="button" data-id="${m.id}"><span class="im"><img src="/img/galleria/${m.id}.webp" alt="" loading="lazy" decoding="async"></span><span class="gm-cart">${m.n}<small>${m.l}<br>${m.d}</small></span></button></li>`).join('')}</ul>
    <p class="gm-vuoto" hidden>Nessun modello con questi filtri. Tocca «Tutto» in una riga.</p>`;
  const scaffale = casa.querySelector('.gm-scaffale');
  function filtra() {
    let n = 0; M.forEach(m => { const si = passa(m); document.getElementById('ri-' + m.id).hidden = !si; n += si; });
    document.getElementById('quanti').textContent = n === 1 ? '1 modello' : n + ' modelli';
    casa.querySelector('.gm-vuoto').hidden = n > 0;
    casa.querySelectorAll('[data-k]').forEach(b => { const k = b.dataset.k, v = b.dataset.v === '' ? null : +b.dataset.v; b.setAttribute('aria-pressed', (scelte[k] ?? null) === v); b.disabled = v !== null && scelte[k] !== v && !M.some(m => m[k] === v && passa(m, k)); });
    SS('arte-galleria', JSON.stringify(scelte));
  }
  casa.addEventListener('click', e => {
    const f = e.target.closest('[data-k]'); if (f) { const v = f.dataset.v === '' ? null : +f.dataset.v; scelte[f.dataset.k] = scelte[f.dataset.k] === v ? null : v; filtra(); return; }
    const b = e.target.closest('[data-id]'); if (b) { SS('arte-galleria-y', String(scrollY)); history.pushState({galleria: 1}, '', '#' + b.dataset.id); mostra(); }
  });
  /* vista a tutto schermo */
  const vista = document.createElement('section'); vista.className = 'gm-vista'; vista.hidden = true; vista.setAttribute('role', 'dialog'); vista.setAttribute('aria-modal', 'true'); document.body.append(vista);
  let aperto = null;
  const chiudi = () => { if (history.state && history.state.galleria) history.back(); else { history.replaceState(null, '', '#' + (aperto ? 'ripiano-' + aperto.id : '')); mostra(); } };
  function ritrova(id) { // stesso oggetto, stesso ripiano
    const li = document.getElementById('ri-' + id); if (!li) return;
    if (li.hidden) { scelte = {}; filtra(); }
    scaffale.querySelectorAll('.qui').forEach(x => x.classList.remove('qui')); li.classList.add('qui');
    const r = li.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight - 40) li.scrollIntoView({block: 'center'});
    li.firstElementChild.focus({preventScroll: true});
  }
  function mostra() {
    const h = decodeURIComponent(location.hash.slice(1)), m = M.find(x => x.id === h);
    if (m === aperto && m) return;
    const era = aperto; aperto = m || null; radice.classList.toggle('gm-aperta', !!m); vista.hidden = !m; document.querySelector('header.top').inert = !!m; casa.inert = !!m;
    if (!m) { vista.textContent = ''; document.title = 'Galleria modellini · Lezioni di arte'; const id = era ? era.id : h.replace(/^ripiano-/, ''); if (id) ritrova(id); return; }
    vista.setAttribute('aria-label', m.n + ', modello 3D'); document.title = m.n + ' · Galleria modellini';
    vista.innerHTML = `<iframe title="${m.n}, modello 3D" allow="fullscreen" src="${MODELLINO.pagina(m)}"></iframe><div class="gm-barra"><button type="button" class="via">← Galleria</button><span>${(window.SCALA || []).some(s => s.id === m.id) ? `<a href="/galleria/scala.html#${m.id}">Quanto è grande?</a>` : ''}${(window.SAPPIAMO || []).some(s => s.id === m.id) ? `<a href="/galleria/sappiamo.html#${m.id}">Che cosa sappiamo?</a>` : ''}</span><a class="vai" href="${MODELLINO.slide(m)}">Vai alla lezione →</a></div><p class="gm-aiuto">Trascina per ruotare, usa due dita o la rotella per avvicinarti.<br>Tastiera: frecce, + e −, 0 per tornare alla vista iniziale.</p>`;
    const fr = vista.querySelector('iframe'); vista.querySelector('.via').onclick = chiudi;
    vista.querySelector('.vai').onclick = () => { history.replaceState(null, '', '#ripiano-' + m.id); };
    fr.onload = () => { try { fr.contentWindow.focus(); fr.contentWindow.addEventListener('keydown', e => { if (e.key === 'Escape') chiudi(); }); } catch (x) {} };
  }
  addEventListener('popstate', mostra); addEventListener('hashchange', mostra);
  addEventListener('keydown', e => { if (e.key === 'Escape' && aperto) chiudi(); });
  addEventListener('pageshow', e => { if (e.persisted) mostra(); });
  filtra(); mostra();
})();
