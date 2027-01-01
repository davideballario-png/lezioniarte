/* «La tua mostra in tre oggetti». 1 domanda, tre modelli e la loro disposizione; 2 un compagno guarda lo scaffale e prova a indovinare il filo; 3 si scoprono domanda e didascalie.
   La mostra sta nell'indirizzo (#g/<dati>), quindi si può passare con un collegamento: niente nomi, niente invii. La bozza resta in localStorage «arte-mostra-tre». */
(() => {
'use strict';
const main = document.querySelector('main'), M = window.MODELLINI, K = 'arte-mostra-tre', di = id => M.find(m => m.id === id);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const codifica = o => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify([o.q, o.o, o.d])))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const pulisci = o => ({q: String(o.q || '').slice(0, 160), o: [0, 1, 2].map(i => di((o.o || [])[i]) ? o.o[i] : ''), d: [0, 1, 2].map(i => String((o.d || [])[i] || '').slice(0, 160))});
const decodifica = t => { try { const [q, o, d] = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)))); return pulisci({q, o, d}); } catch (e) { return null; } };
let D = pulisci({}); try { D = pulisci(JSON.parse(localStorage.getItem(K)) || {}); } catch (e) {}
let posto = Math.max(0, D.o.indexOf(''));
const im = id => `<img src="/img/galleria/${id}.webp" alt="${esc(di(id).n)}">`;
function cura() {
  document.title = 'La tua mostra in tre oggetti · Galleria modellini'; posto = Math.min(2, Math.max(0, posto));
  main.innerHTML = `<div class="gs-testa"><h1 class="pp-h1">La tua mostra in tre oggetti</h1><a href="/galleria/">Galleria</a></div>
  <label class="gt-q">Inventa una domanda. Chi guarda dovrà scoprirla. <input maxlength="160" value="${esc(D.q)}" placeholder="Come si fa a farsi ricordare?" autocomplete="off"></label>
  <div class="gt-ripiano">${D.o.map((id, i) => `<div class="posto${i === posto ? ' qui' : ''}" data-p="${i}"><button type="button" class="og" aria-label="Posto ${i + 1}${id ? ': ' + esc(di(id).n) : ', vuoto'}">${id ? im(id) : ''}</button><div class="gt-riga">${id ? `<button type="button" data-m="-1" aria-label="Sposta a sinistra"${i ? '' : ' disabled'}>←</button><b>${esc(di(id).n)}</b><button type="button" data-m="1" aria-label="Sposta a destra"${i < 2 ? '' : ' disabled'}>→</button>` : '<b>Scegli un oggetto qui sotto</b>'}</div><textarea rows="2" maxlength="160" aria-label="Didascalia" placeholder="Perché l’hai scelto? Una frase.">${esc(D.d[i])}</textarea></div>`).join('')}</div>
  <div class="pp-barra"><button type="button" class="primo" data-vai${D.o.every(Boolean) && D.q.trim() ? '' : ' disabled'}>Passa lo scaffale a un compagno</button></div>
  <ul class="gt-scelta">${M.map(m => `<li><button type="button" data-id="${m.id}"${D.o.includes(m.id) ? ' aria-pressed="true"' : ''}>${`<img src="/img/galleria/${m.id}.webp" alt="" loading="lazy">`}<span>${esc(m.n)}</span></button></li>`).join('')}</ul>`;
}
const salva = () => { try { localStorage.setItem(K, JSON.stringify(D)); } catch (e) {} const v = main.querySelector('[data-vai]'); if (v) v.disabled = !(D.o.every(Boolean) && D.q.trim()); };
function indovina(o, svela) {
  document.title = 'Che cosa hanno in comune? · Galleria modellini';
  main.innerHTML = `<div class="gs-testa"><h1 class="pp-h1">${svela ? 'La mostra' : 'Trova il filo'}</h1><a href="#">Prepara la tua</a></div><p class="gt-domanda">${svela ? esc(o.q) : 'Che cosa hanno in comune questi tre oggetti?'}</p>
  <div class="gt-ripiano grande">${o.o.map((id, i) => `<div class="posto"><span class="og">${im(id)}</span>${svela ? `<div class="gt-dida"><b>${esc(di(id).n)}</b><small>${esc(di(id).l)}, ${esc(di(id).d)}</small>${o.d[i] ? `<p>${esc(o.d[i])}</p>` : ''}</div>` : ''}</div>`).join('')}</div>
  ${svela ? '<p class="gs-frase">Quale dei tre oggetti cambieresti se volessi raccontare la storia di qualcuno che nessuno conosce?</p>' : '<div class="pp-barra gt-centro"><button type="button" class="primo" data-svela>Ho detto la mia: scopri la domanda</button></div>'}`;
}
main.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const p = b.closest('[data-p]');
  if (b.dataset.id) { const i = D.o.indexOf(b.dataset.id); if (i >= 0) { D.o[i] = ''; posto = i; } else { D.o[posto] = b.dataset.id; const v = D.o.indexOf(''); posto = v < 0 ? posto : v; } const y = scrollY; salva(); cura(); scrollTo(0, y); }
  else if (b.dataset.m) { const i = +p.dataset.p, j = i + +b.dataset.m; for (const v of [D.o, D.d]) [v[i], v[j]] = [v[j], v[i]]; posto = j; salva(); cura(); }
  else if (b.classList.contains('og')) { posto = +p.dataset.p; cura(); }
  else if ('vai' in b.dataset) location.hash = 'g/' + codifica(D);
  else if ('svela' in b.dataset) indovina(decodifica(location.hash.slice(3)), true);
});
main.addEventListener('input', e => { if (e.target.matches('.gt-q input')) D.q = e.target.value; else if (e.target.matches('textarea')) D.d[+e.target.closest('[data-p]').dataset.p] = e.target.value; salva(); });
function mostra() { const o = /^#g\//.test(location.hash) && decodifica(location.hash.slice(3)); if (o && o.o.every(Boolean)) indovina(o, false); else cura(); }
addEventListener('hashchange', () => { mostra(); scrollTo(0, 0); }); mostra();
})();
