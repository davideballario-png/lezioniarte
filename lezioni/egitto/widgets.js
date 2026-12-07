/* Widget interattivi. Ogni widget riceve il <figure> e restituisce { enter, leave, resize }.
   In questa lezione c'è solo il video YouTube (stesso widget di lezioni/preistoria). */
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
