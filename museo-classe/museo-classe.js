/* Museo della classe: mostre digitali con i lavori degli alunni, anonimi e autorizzati. Nessun invio: foto e frasi restano in questo browser
   (IndexedDB «arte-museo», archivio «sale»: {id, nome, domanda, creata, opere:[{id, img:Blob, frase}]}). Le foto vengono ridisegnate: ridotte e senza dati nascosti (luogo, telefono).
   Una mostra ha più sale (campo mostra, un nome): ogni sala apre con la domanda, poi i lavori insieme, poi uno alla volta con la frase.
   Indirizzo: # elenco, #sala/<id> cura la sala, #visita/<id>/<passo> a tutto schermo. */
(() => {
'use strict';
const main = document.querySelector('main'), A = window.ARTE;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])), docente = () => !A || !A.studente();
const nuovo = () => 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
let S = [], URLS = new Map(), DBI = null;
const db = () => DBI || (DBI = new Promise((ok, no) => { const r = indexedDB.open('arte-museo', 1); r.onupgradeneeded = () => r.result.createObjectStore('sale', {keyPath: 'id'}); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
const fai = async (modo, fn) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction('sale', modo), r = fn(t.objectStore('sale')); t.oncomplete = () => ok(r && r.result); t.onerror = t.onabort = () => no(t.error); }); };
let tAvviso; function avviso(t) {
  let el = document.querySelector('.pp-avviso'); if (!el) { el = document.createElement('p'); el.className = 'pp-avviso'; el.setAttribute('role', 'status'); document.body.append(el); }
  el.textContent = t; el.hidden = false; clearTimeout(tAvviso); tAvviso = setTimeout(() => { el.hidden = true; }, 5000);
}
const salva = s => fai('readwrite', o => o.put(s)).catch(() => avviso('Salvataggio non riuscito: la memoria di questo dispositivo è piena.'));
const url = o => { if (!URLS.has(o.id)) URLS.set(o.id, URL.createObjectURL(o.img)); return URLS.get(o.id); };
const sala = id => S.find(s => s.id === id);
async function riduci(file) {   // al massimo 1800 px, ridisegnata: il file nuovo non contiene i dati della macchina fotografica
  const im = await createImageBitmap(file), k = Math.min(1, 1800 / Math.max(im.width, im.height)), c = document.createElement('canvas');
  c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); im.close();
  return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error('immagine')), 'image/jpeg', .86));
}
const inTesto = b => new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); });

function elenco() {
  document.title = 'Museo della classe · Lezioni di arte';
  const doc = docente(), M = [...new Set(S.map(s => s.mostra))];
  main.innerHTML = `<h1 class="pp-h1">Museo della classe</h1><p class="pp-intro">Una sala per ogni domanda. Ogni lavoro è una risposta diversa.</p>
  ${doc ? '<div class="pp-barra"><button type="button" class="primo" data-a="nuova">Nuova sala</button><button type="button" data-a="importa">Importa…</button><input type="file" accept=".json,application/json" hidden></div>' : ''}
  ${S.length ? M.map(m => `<section class="mc-mostra"><h2>${esc(m || 'Sale')}</h2><ul>${S.filter(s => s.mostra === m).map(s => `<li><a href="#${s.opere.length ? 'visita/' + s.id + '/0' : 'sala/' + s.id}"><span class="mc-muro">${s.opere.slice(0, 4).map(o => `<img src="${url(o)}" alt="">`).join('') || '<i></i>'}</span><b>${esc(s.nome)}</b><small>${esc(s.domanda)}</small></a>${doc ? `<a class="mc-cura" href="#sala/${s.id}">Prepara la sala</a>` : ''}</li>`).join('')}</ul></section>`).join('') : '<p class="pp-vuoto">Il museo è ancora vuoto.</p>'}
  <p class="pp-nota">Le foto e le frasi restano su questo dispositivo: il sito non le invia e non le pubblica.</p>`;
  const f = main.querySelector('input[type=file]'); if (!f) return;
  f.onchange = async () => {
    try {
      const o = JSON.parse(await f.files[0].text()); if (o.tipo !== 'lezioniarte-sala') throw 0;
      const opere = []; for (const x of (o.sala.opere || []).slice(0, 200)) if (/^data:image\/(jpeg|png|webp);base64,/.test(x.img)) opere.push({id: nuovo(), img: await riduci(await (await fetch(x.img)).blob()), frase: String(x.frase || '').slice(0, 300)});
      const s = {id: nuovo(), mostra: String(o.sala.mostra || '').slice(0, 80), nome: String(o.sala.nome || 'Sala').slice(0, 80), domanda: String(o.sala.domanda || '').slice(0, 200), opere}; S.push(s); await salva(s); elenco();
    } catch (e) { avviso('Il file non è una sala esportata da qui.'); }
  };
}
function cura(s) {
  document.title = s.nome + ' · Museo della classe · Lezioni di arte';
  main.innerHTML = `<p class="pp-torna"><a href="#">← Museo</a></p><h1 class="pp-h1">Prepara la sala</h1>
  <div class="mc-dati"><label>Nome della sala <input name="nome" value="${esc(s.nome)}" maxlength="80" placeholder="La distanza giusta" autocomplete="off"></label><label>Mostra di cui fa parte <input name="mostra" value="${esc(s.mostra)}" maxlength="80" autocomplete="off"></label>
  <label class="largo">La domanda da cui siete partiti <input name="domanda" value="${esc(s.domanda)}" maxlength="200" placeholder="Come si disegna un’amicizia usando solo cerchi?" autocomplete="off"></label></div>
  <div class="mc-carica"><label><input type="checkbox" name="ok"> I lavori sono anonimi e autorizzati: nelle foto non ci sono nomi, firme o volti.</label><button type="button" class="primo" data-a="foto" disabled>Aggiungi le foto dei lavori</button><input type="file" accept="image/*" multiple hidden></div>
  <ul class="mc-lavori"></ul>
  <div class="pp-barra"><a class="primo mc-visita" href="#visita/${s.id}/0">Visita la sala</a><button type="button" data-a="esporta">Esporta la sala</button><button type="button" data-a="elimina">Elimina la sala</button></div>`;
  const ul = main.querySelector('.mc-lavori'), f = main.querySelector('input[type=file]'), ok = main.querySelector('[name=ok]');
  const lista = () => { ul.innerHTML = s.opere.map((o, i) => `<li data-i="${i}"><img src="${url(o)}" alt="Lavoro ${i + 1}"><label>Una frase sulla scelta <textarea rows="2" maxlength="300" placeholder="Ho staccato i due cerchi perché…">${esc(o.frase)}</textarea></label><div class="pp-cmd"><button type="button" data-a="su" aria-label="Sposta prima"${i ? '' : ' disabled'}>←</button><button type="button" data-a="giu" aria-label="Sposta dopo"${i < s.opere.length - 1 ? '' : ' disabled'}>→</button><button type="button" data-a="via">Togli</button></div></li>`).join(''); main.querySelector('.mc-visita').hidden = !s.opere.length; };
  ok.onchange = () => { main.querySelector('[data-a=foto]').disabled = !ok.checked; };
  f.onchange = async () => { let no = 0; for (const x of f.files) { try { s.opere.push({id: nuovo(), img: await riduci(x), frase: ''}); } catch (e) { no++; } } f.value = ''; await salva(s); lista(); if (no) avviso(no === 1 ? 'Una foto non si è potuta leggere.' : no + ' foto non si sono potute leggere.'); };
  let t = 0; const poi = () => { clearTimeout(t); t = setTimeout(() => salva(s), 300); };
  main.oninput = e => { const li = e.target.closest('[data-i]'); if (li) s.opere[+li.dataset.i].frase = e.target.value; else if (['nome', 'mostra', 'domanda'].includes(e.target.name)) s[e.target.name] = e.target.value; else return; poi(); };
  main.foto = () => f.click(); main.lista = lista; lista();
}
main.onclick = async e => {
  const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a, s = sala(location.hash.split('/')[1]), li = b.closest('[data-i]'), i = li ? +li.dataset.i : -1;
  if (a === 'nuova') { const n = {id: nuovo(), mostra: (S[S.length - 1] || {}).mostra || '', nome: 'Nuova sala', domanda: '', opere: []}; S.push(n); await salva(n); location.hash = 'sala/' + n.id; }
  else if (a === 'importa') main.querySelector('input[type=file]').click();
  else if (a === 'foto') main.foto();
  else if (!s) return;
  else if (a === 'su' || a === 'giu') { s.opere.splice(a === 'su' ? i - 1 : i + 1, 0, s.opere.splice(i, 1)[0]); await salva(s); main.lista(); }
  else if (a === 'via') { if (!confirm('Togliere questo lavoro dalla sala?')) return; s.opere.splice(i, 1); await salva(s); main.lista(); }
  else if (a === 'elimina') { if (!confirm(`Eliminare la sala «${s.nome}» e i suoi lavori da questo dispositivo?`)) return; S = S.filter(x => x !== s); await fai('readwrite', o => o.delete(s.id)); location.hash = ''; }
  else if (a === 'esporta') {
    const opere = []; for (const o of s.opere) opere.push({img: await inTesto(o.img), frase: o.frase});
    const l = document.createElement('a'); l.href = URL.createObjectURL(new Blob([JSON.stringify({tipo: 'lezioniarte-sala', v: 1, sala: {mostra: s.mostra, nome: s.nome, domanda: s.domanda, opere}})], {type: 'application/json'})); l.download = 'sala-' + (s.nome.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').slice(0, 40) || 'museo') + '.json'; document.body.append(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(l.href), 4000);
  }
};
/* visita: 0 la domanda, 1 tutti i lavori insieme, poi uno alla volta; prima si guarda, poi compare la frase */
let vis = null, frase = false;
function visita(s, k) {
  const n = s.opere.length; k = Math.min(Math.max(0, k), n + 1); document.title = s.nome + ' · Museo della classe';
  if (!vis) { vis = document.createElement('section'); vis.className = 'mc-vis'; vis.setAttribute('role', 'dialog'); vis.setAttribute('aria-modal', 'true'); document.body.append(vis); document.documentElement.classList.add('mc-aperta'); }
  const o = k > 1 ? s.opere[k - 2] : null; frase = false; vis.dataset.k = k;
  vis.innerHTML = (k === 0 ? `<div class="mc-q"><small>${esc(s.nome)}</small><h2>${esc(s.domanda || s.nome)}</h2></div>` : o ? `<figure><img src="${url(o)}" alt="Lavoro ${k - 1}"><figcaption${o.frase ? '' : ' class="vuota"'} hidden>${esc(o.frase)}</figcaption></figure>`
    : `<div class="mc-parete" style="--c:${Math.ceil(Math.sqrt(n * 1.7))}">${s.opere.map((x, i) => `<a href="#visita/${s.id}/${i + 2}" aria-label="Lavoro ${i + 1}"><img src="${url(x)}" alt=""></a>`).join('')}</div>`) +
    `<nav><a href="#">Esci</a><button type="button" data-v="-1" aria-label="Indietro"${k ? '' : ' disabled'}>←</button><span>${k === 0 ? 'La domanda' : o ? `${k - 1} di ${n}` : 'Le risposte'}</span><button type="button" data-v="1" aria-label="Avanti"${k < n + 1 || (o && o.frase) ? '' : ' disabled'}>→</button></nav>`;
  vis.onclick = e => { const b = e.target.closest('[data-v]'); if (b) passo(+b.dataset.v); };
}
function passo(v) {
  const [, id] = location.hash.split('/'), s = sala(id), k = +vis.dataset.k, c = vis.querySelector('figcaption');
  if (v > 0 && c && c.textContent && !frase) { frase = true; c.hidden = false; if (k >= s.opere.length + 1) vis.querySelector('[data-v="1"]').disabled = true; return; }
  const n = k + v; if (n >= 0 && n <= s.opere.length + 1) location.replace('#visita/' + id + '/' + n);
}
addEventListener('keydown', e => { if (!vis || e.ctrlKey || e.altKey || e.metaKey) return; if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); passo(1); } else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); passo(-1); } else if (e.key === 'Escape') location.hash = ''; });
let x0 = null; addEventListener('pointerdown', e => { x0 = vis && e.isPrimary ? e.clientX : null; }); addEventListener('pointerup', e => { if (vis && x0 !== null && Math.abs(e.clientX - x0) > 60) passo(e.clientX < x0 ? 1 : -1); x0 = null; });
function mostra() {
  const [t, id, k] = location.hash.slice(1).split('/'), s = sala(id); main.oninput = null;
  if (t === 'visita' && s) { visita(s, +k || 0); return; }
  if (vis) { vis.remove(); vis = null; document.documentElement.classList.remove('mc-aperta'); }
  if (t === 'sala' && s && docente()) cura(s); else elenco();
}
fai('readonly', o => o.getAll()).then(v => { S = v || []; }).catch(() => avviso('Questo browser non permette di conservare le mostre.')).then(() => { mostra(); addEventListener('hashchange', () => { mostra(); if (!vis) scrollTo(0, 0); }); });
})();
