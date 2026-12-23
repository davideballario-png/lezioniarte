/* Widget interattivi. Ogni widget riceve il <figure> e restituisce { enter, leave, resize }.
   In questa lezione: il video YouTube e il modello 3D (stessi widget di lezioni/preistoria). */
const W = {};
{
const css = document.createElement('style');
css.textContent = `.frw{position:absolute;inset:0;background:var(--bg)}.frw iframe{position:absolute;inset:0;width:100%;height:100%;border:0;opacity:0;transition:opacity .4s}.frw.ok iframe{opacity:1}.frl{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;font:500 15px var(--fut);color:var(--mut)}.frl a{color:var(--och)}.frx{position:absolute;right:8px;bottom:8px;z-index:2;background:var(--card);border:1px solid var(--line);border-radius:999px;padding:5px 12px;font:500 13px var(--fut);color:var(--och);text-decoration:none}`;
document.head.append(css);
/* ---------- video YouTube dentro la slide ---------- */
W.yt = (f, m) => {
  f.innerHTML = `<div class="frw"><div class="frl">Carico il video…<br><a href="${m.href}" target="_blank" rel="noopener">Se non parte, guardalo su YouTube ↗</a></div><a class="frx" style="top:8px;bottom:auto" href="${m.href}" target="_blank" rel="noopener">Apri su YouTube ↗</a><button class="frx frfs" type="button" style="top:8px;bottom:auto;right:auto;left:8px;cursor:pointer;display:inline-flex;align-items:center;gap:6px"><svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true"><path d="M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4" fill="none" stroke="currentColor" stroke-width="2"/></svg>Video a schermo intero</button></div>`;
  const box = f.querySelector('.frw'); let fr = null;
  /* il video stesso a tutto schermo (funziona anche se il tasto di YouTube non compare); Esc per uscire */
  const fsb = f.querySelector('.frfs'), stop = e => e.stopPropagation();
  ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach(t => fsb.addEventListener(t, stop));
  if (!(document.fullscreenEnabled || document.webkitFullscreenEnabled)) fsb.hidden = true;
  fsb.onclick = e => { e.stopPropagation(); if (!fr) return; const go = fr.requestFullscreen || fr.webkitRequestFullscreen; if (go) { const p = go.call(fr); p && p.catch && p.catch(() => {}); } };
  return { enter: () => { if (fr) return; fr = document.createElement('iframe'); fr.src = 'https://www.youtube-nocookie.com/embed/' + m.yt + '?rel=0&playsinline=1'; fr.title = m.c || 'Video'; fr.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen'; fr.allowFullscreen = true; fr.referrerPolicy = 'strict-origin-when-cross-origin'; fr.onload = () => box.classList.add('ok'); box.append(fr); },
    leave: () => { if (fr) { fr.remove(); fr = null; box.classList.remove('ok'); } } };
};
}

/* ---------- Modello 3D (come in lezioni/preistoria): si ruota con il dito, Torcia, Rimetti a posto ---------- */
const MODELS = { maschera: 'models/tutankhamun_gold_mask.glb' };
{
const loadV3D = () => { if (loadV3D.on) return; loadV3D.on = 1; const s = document.createElement('script'); s.type = 'module'; s.src = 'viewer3d.js'; s.onerror = () => {
    loadV3D.on = 0;
    document.querySelectorAll('.slide.on .mload').forEach(l => l.textContent = 'Visore 3D non disponibile.');
  }; document.head.append(s); };
W.model = (f, m) => {
  f.innerHTML = `<div class="wb"><div class="m3"><div class="mload">Carico il modello 3D…</div></div>
    <div class="wbtns"><button class="btn tor" aria-pressed="false">Torcia</button><button class="btn rst">Rimetti a posto</button></div>
    </div>`;
  const box = f.querySelector('.m3'); let v = null, want = false;
  const center = () => {
    if (!v) return;
    if (f.matches('.fs-host,.fs-alternativa')) v.center(.5, .5, 1, 1);
    else if (f.dataset.cx) {
      // Il disegno 3D occupa tutta la finestra: il centro calcolato sulla slide va riportato alla finestra.
      const a = f.getBoundingClientRect(), b = box.getBoundingClientRect();
      if (!a.width || !b.width || !b.height) return;
      const kx = a.width / b.width, ky = a.height / b.height;
      v.center((a.left - b.left) / b.width + f.dataset.cx * kx, (a.top - b.top) / b.height + f.dataset.cy * ky, f.dataset.rw * kx, f.dataset.rh * ky);
    }
  };
  const mount = () => { if (v) return; if (!window.V3D) { loadV3D(); return; } v = V3D.mount(box, MODELS[m.model], { museum: true, onProgress: p => { const l = box.querySelector('.mload'); if (l) l.textContent = p < 1 ? `Carico il modello 3D… ${Math.round(p * 100)}%` : ''; } }); if (want) v.start(); center(); };
  addEventListener('v3d-ready', () => want && mount());
  f.querySelector('.tor').onclick = e => { if (!v) return; const on = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', on); box.classList.toggle('torch', on); v.torch(on); };
  f.querySelector('.rst').onclick = () => v && v.reset();
  let releaseTimer;
  return { enter: () => { clearTimeout(releaseTimer); want = true; mount(); v && v.start(); center(); },
    leave: () => {
      want = false;
      v?.stop();
      clearTimeout(releaseTimer);
      releaseTimer = setTimeout(() => {
        if (!want && v?.dispose) { v.dispose(); v = null; }
      }, 8000);
    }, resize: () => { center(); v && v.resize(); } };
};
}