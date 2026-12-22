/* Lezioni di arte · uso senza connessione.
   Si registra dalla pagina /offline/ e da lì in poi controlla tutto il sito, ma in modo prudente:
   - con la connessione ogni richiesta va alla rete, come se il service worker non ci fosse;
   - la copia salvata si usa solo se la rete manca, risponde con un errore del server o tarda più di ATTESA ms
     (e solo per i file che il docente ha salvato da /offline/);
   - una pagina che non è stata salvata, senza connessione, porta a /offline/ con l'elenco delle lezioni salvate.
   Le lezioni si salvano in cache «la-lez-<id>» (le scrive la pagina /offline/); la pagina /offline/ stessa in «la-base».
   Solo richieste GET dello stesso sito; video, YouTube, Sketchfab e laboratori esterni restano alla rete. */
const ATTESA = 6000;
const BASE = 'la-base';
const PAUSA = 30000;   // dopo un ritardo o un errore di rete, per 30 s le copie salvate si usano subito
let difficileFino = 0;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

async function salvata(req) {
  const r = await caches.match(req);
  if (r) return r;
  const nomi = (await caches.keys()).filter(n => n === BASE || n.startsWith('la-lez-'));
  for (const n of nomi) { const x = await (await caches.open(n)).match(req, {ignoreSearch: true}); if (x) return x; }
  if (req.mode === 'navigate') {
    // /lezioni/egitto/index.html e /lezioni/egitto/ sono la stessa pagina
    const p = new URL(req.url).pathname;
    const altra = p.endsWith('/index.html') ? p.slice(0, -10) : p.endsWith('/') ? p + 'index.html' : p + '/';
    for (const n of nomi) { const x = await (await caches.open(n)).match(altra); if (x) return x; }
  }
  return null;
}

/* prima la rete; la copia salvata solo se la rete manca, sbaglia (5xx) o tarda */
async function rispondi(req) {
  if (Date.now() < difficileFino) {
    // rete appena risultata assente o lenta: se c'è la copia la si usa subito, senza aspettare
    const c = await salvata(req);
    if (c) { fetch(req).then(r => { if (r.ok) difficileFino = 0; }, () => {}); return c; }
  }
  const rete = fetch(req);
  rete.catch(() => {});
  let timer;
  const lenta = new Promise(r => { timer = setTimeout(r, ATTESA, 'lenta'); });
  try {
    const primo = await Promise.race([rete, lenta]);
    if (primo !== 'lenta') {
      clearTimeout(timer);
      if (primo.status >= 500) { const c = await salvata(req); if (c) return c; }
      return primo;
    }
    difficileFino = Date.now() + PAUSA;
    const c = await salvata(req);
    return c || await rete;
  } catch (err) {
    clearTimeout(timer);
    difficileFino = Date.now() + PAUSA;
    const c = await salvata(req);
    if (c) return c;
    if (req.mode === 'navigate') { const o = await caches.match('/offline/', {cacheName: BASE}); if (o) return o; }
    throw err;
  }
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const u = new URL(req.url);
  if (u.origin !== self.location.origin) return;
  if (/\.(mp4|webm|mov|m4v)$/i.test(u.pathname) || u.pathname.startsWith('/lab/')) return;
  e.respondWith(rispondi(req));
});
