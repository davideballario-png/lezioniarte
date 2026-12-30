
/* Widget interattivi. Ogni widget riceve il <figure> e restituisce { enter, leave, resize }. */
const W = {};
{
const NS = 'http://www.w3.org/2000/svg';
const css = document.createElement('style');
css.textContent = `
.hax{stroke:var(--mut);stroke-width:1}
.hc{stroke:var(--mut);stroke-width:2;opacity:0;transition:opacity .4s}.hc.on{opacity:.8}.hc.dash{stroke-dasharray:4 4}
.hb{stroke:var(--ink);stroke-width:9;stroke-linecap:round}.hb.me{stroke:var(--och);stroke-width:12}
.hsp{opacity:0;transition:opacity .4s;cursor:pointer}.hsp.on{opacity:1}
.hl{font:700 16px var(--fut);fill:var(--ink);opacity:0;transition:opacity .5s}.hsp.on .hl{opacity:1}
.hsp.sel .hl{fill:var(--och)}.hsm .hl{font-size:11.5px}.hsm .hx{font-size:12px}.hsm .ax{font-size:10px}.hsm .hnow{font-size:12px}.hsm .hb{stroke-width:6}.hsm .hb.me{stroke-width:8}.hsp.sel .hb{stroke:var(--och)}
.hx{font:700 15px var(--fut);fill:var(--mut);opacity:0}.hsp.dead .hx{opacity:1}
.hsw{stroke:var(--och);stroke-width:1.5;stroke-dasharray:3 4}.hnow{font:700 15px var(--fut);fill:var(--och)}
.hcount{font:500 14px var(--fut);color:var(--ink)}

.pp{transform-box:fill-box;transform-origin:50% 100%}
.run .pp{animation:pop .55s cubic-bezier(.2,.9,.3,1.3) both;animation-delay:calc(var(--i)*.32s)}
@keyframes pop{from{opacity:0;transform:scale(.3)}}
.crd{display:grid;gap:0;text-align:center}
.crd b{font:700 clamp(22px,3vw,32px)/1 var(--fut);font-variant-numeric:tabular-nums}
.crd span{font-size:14px;color:var(--mut)}.crd .cev{color:var(--ink);font:500 16px/1.25 var(--fut);min-height:2.5em}
.tlw{position:absolute;inset:0;display:flex;flex-direction:column;gap:10px;padding:14px}
.tlbar{position:relative;flex:1;min-height:220px;border-radius:10px;background:var(--bg);overflow:hidden}
.tlax{position:absolute;left:0;right:0;height:2px;background:var(--ink)}
.tlp{position:absolute;height:30px;border-radius:4px;color:#fff;font:500 12.5px/30px var(--fut);padding:0 6px;white-space:nowrap;overflow:hidden;text-overflow:clip}
.tlh{position:absolute;height:22px;border-radius:4px;background:var(--och);color:#fff;font:700 12.5px/22px var(--fut);padding:0 6px;white-space:nowrap;overflow:hidden}
.tlt{position:absolute;font:500 12px var(--fut);color:var(--mut);transform:translateX(-50%);white-space:nowrap}
.tlt::before{content:"";position:absolute;left:50%;top:-8px;height:6px;border-left:1px solid var(--mut)}
.tle{position:absolute;transform:translateX(-50%);border:0;background:none;padding:0;display:flex;flex-direction:column;align-items:center}
.tle i{width:14px;height:14px;border-radius:50%;background:var(--ink);border:2px solid var(--bg);display:block}
.tle.big i{width:30px;height:30px;background:center/cover var(--ink)}
.tle.on i{outline:3px solid var(--och)}
.tle s{position:absolute;bottom:100%;left:50%;width:1px;background:var(--mut);text-decoration:none}
.tll{position:absolute;font:500 13px/1.2 var(--fut);white-space:nowrap;background:var(--card);border:1px solid var(--line);border-radius:6px;padding:3px 7px;transform:translateX(-50%);cursor:pointer}
.tll.on{border-color:var(--och);color:var(--och)}
.sd{container-type:size}.sd .sdg{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:12px;min-height:0}.sdc{display:flex;flex-direction:column;gap:8px;min-height:0}.sdc h4{margin:0;font:700 clamp(15px,5cqh,26px) var(--fut)}.sdc.same h4{color:#3d8a5f}.sdc.diff h4{color:var(--och)}.sd .sdg{overflow:auto}.sd .sdc{min-height:max-content}.sdi{flex:1 0 auto;background:var(--bg);border-radius:10px;padding:8px 10px;border-left:4px solid #3d8a5f;display:flex;flex-direction:column;justify-content:center;gap:2px;padding:4px 10px;font-size:clamp(11px,3.7cqh,19px);line-height:1.25}.diff .sdi{border-left-color:var(--och)}.sdi b{font-family:var(--fut)}.sdi.on{animation:fade .5s calc(var(--k)*.35s + .1s) both}.sdc.diff .sdi.on{animation-delay:calc(var(--k)*.35s + 1.2s)}@media(max-width:600px){.sd{overflow:auto}.sd .sdg{grid-template-columns:1fr;grid-auto-rows:max-content;flex:none;overflow:visible}.sd .sdi{flex:none}}.frw{position:absolute;inset:0;background:var(--bg)}.frw iframe{position:absolute;inset:0;width:100%;height:100%;border:0;opacity:0;transition:opacity .4s}.frw.ok iframe{opacity:1}.frl{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;font:500 15px var(--fut);color:var(--mut)}.frl a{color:var(--och)}.frx{position:absolute;right:8px;bottom:8px;z-index:2;background:var(--card);border:1px solid var(--line);border-radius:999px;padding:5px 12px;font:500 13px var(--fut);color:var(--och);text-decoration:none}.mpend{position:absolute;top:12%;bottom:16%;left:50%;width:30%;transform:translateX(-50%);border:2px dashed var(--line);border-radius:50% 50% 45% 45%;display:flex;align-items:center;justify-content:center;text-align:center;font:500 15px/1.4 var(--fut);color:var(--mut)}.tlinfo{min-height:3.2em;font-size:15px;line-height:1.4}.tlw{position:absolute}.tlbar{flex:1}.tlz{flex:1.05!important}@media(min-width:1000px){.tll{font-size:clamp(13px,.95vw,18px)}.tlt{font-size:clamp(12px,.8vw,15px)}.tlzb .tll{font-size:clamp(13px,1.05vw,19px)}.tlzh{font-size:clamp(14px,1vw,18px)!important}.tlp,.tlh{font-size:clamp(12.5px,.85vw,15px)!important}}.tlz{flex:1;min-height:170px;display:flex;flex-direction:column;border-radius:10px;background:var(--bg);border:2px solid var(--och);overflow:hidden}.tlzh{font:500 14px var(--fut);padding:8px 12px 0;color:var(--mut)}.tlzh b{color:var(--och)}.tlzb{position:relative;flex:1}.tllens{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}.tllens .lz{fill:var(--och);fill-opacity:.12;stroke:var(--och);stroke-width:1.5;stroke-dasharray:5 4}.tlh.z{height:24px;line-height:24px;animation:none;box-shadow:none}.tlp.z{height:22px;line-height:22px;font-size:12px}.tlzn{position:absolute;font:italic 500 12.5px var(--fut);color:var(--mut);white-space:nowrap}
.br{fill:none;stroke-width:4;stroke-linecap:round;stroke:var(--ink);stroke-dasharray:1;stroke-dashoffset:0}
.br.hu{stroke:var(--och);stroke-width:6}
.lf{font:700 14px var(--fut);fill:var(--ink)}.lf.hu{fill:var(--och)}
.dt{font:500 12.5px var(--fut);fill:var(--mut)}.ax{font:500 12px var(--fut);fill:var(--mut)}
.nd{fill:var(--bg);stroke:var(--ink);stroke-width:2}
.grow .br{stroke-dashoffset:1;animation:xdraw .5s ease-out forwards;animation-delay:var(--t)}
.grow .lf,.grow .dt,.grow .nd{opacity:0;animation:show .4s forwards;animation-delay:var(--t)}
@keyframes show{to{opacity:1}}
.tlinfo{display:flex;gap:14px;align-items:center}
.tlbig{font:700 clamp(30px,4.2vw,58px)/1 var(--fut);color:var(--och);font-variant-numeric:tabular-nums;white-space:nowrap;min-width:3.4em}
.tlspan{font:700 clamp(18px,2vw,26px)/1.1 var(--fut);color:var(--ink)}
.tlh{box-shadow:0 0 0 3px rgba(178,63,28,.25);animation:pulse 1.8s infinite}
.tlinfo b{font-family:var(--fut)}
.tlinfo button{border:0;background:none;color:var(--och);font:500 15px var(--fut);padding:0 0 0 6px;text-decoration:underline}
.pies{position:absolute;inset:0;display:flex;flex-direction:column;gap:12px;padding:14px;overflow:auto}
.pgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;flex:1;min-height:0}
.pc{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;background:var(--bg);border-radius:10px;padding:10px;min-height:0;cursor:pointer;border:2px solid transparent}
.pc.on{border-color:var(--och)}
.pc h4{font:700 15px/1.2 var(--fut);margin:0;min-height:2.4em;text-wrap:balance}
.pc svg{flex:1;min-height:90px;width:100%}
.pc .pv{font:700 clamp(22px,2.6vw,34px)/1 var(--fut);color:var(--his)}.pies{--pre:light-dark(#3d6b80,#5f8fa6);--his:light-dark(#d9480f,#ff8a3d)}.pleg{display:flex;gap:18px;justify-content:center;font:500 14px var(--fut)}.pleg i{display:inline-block;width:14px;height:14px;border-radius:3px;vertical-align:-2px;margin-right:6px}
.pc small{font-size:13px;color:var(--mut)}
.day{background:var(--bg);border-radius:10px;padding:12px}
.day p{margin:0 0 8px;font-size:15px}
.dbar{position:relative;height:30px;border-radius:6px;background:var(--pre);margin:4px 0 22px}
.dbar .h{position:absolute;top:100%;font:500 12px var(--fut);color:var(--mut);transform:translateX(-50%);margin-top:3px}
.dbar .st{position:absolute;right:0;top:-4px;bottom:-4px;width:4px;background:var(--his)}
.lens{position:absolute;right:8px;top:50%;transform:translateY(-50%);background:var(--card);border:2px solid var(--och);border-radius:8px;padding:2px 8px;font:500 13px/1.3 var(--fut);color:var(--och);white-space:nowrap}
.lens::after{display:none;content:"";position:absolute;right:0;top:100%;height:10px;border-right:2px solid var(--och)}
@media(max-width:640px){.pgrid{grid-template-columns:none;flex:none}.pc{display:grid;grid-template-columns:96px minmax(0,1fr);grid-template-rows:auto auto auto;column-gap:12px;text-align:left;align-items:center}.pc svg{grid-row:1/4;width:96px;height:96px;min-height:0}.pc h4{min-height:0}}
.pig{display:flex;gap:6px;flex:1;min-height:0}
.pig button{flex:1;border:0;border-radius:8px;position:relative;padding:0;min-height:80px;box-shadow:inset 0 0 0 3px transparent;transition:flex .4s}
.pig button.on{flex:1.8;box-shadow:inset 0 0 0 3px #fff,0 0 0 3px var(--och)}
.pig button span{position:absolute;left:0;right:0;bottom:6px;font:700 13px var(--fut);color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.6)}
.tech{display:flex;gap:6px;flex-wrap:wrap}
.tech button{min-height:36px;padding:0 12px;border-radius:999px;border:1px solid var(--line);background:var(--bg);font:500 13px var(--fut)}
.tech button.on{border-color:var(--och);color:var(--och)}
.rosa{display:flex;align-items:center;justify-content:center;gap:8px;flex:1;min-height:0}
.rosa figure{margin:0;flex:1;height:100%;max-height:100%;display:flex;flex-direction:column;align-items:center;gap:6px;opacity:.35;transform:scale(.9);transition:all .6s;cursor:pointer}
.rosa figure.on{opacity:1;transform:scale(1)}
.rosa img{width:100%;flex:1;min-height:0;object-fit:contain;border-radius:6px}
.rosa figcaption{font:700 14px var(--fut)}
.rosa .ar{font:700 22px var(--fut);color:var(--och);flex:none}
.gl{position:absolute;inset:0;overflow:auto;padding:12px;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;align-content:start}
.card{perspective:800px;border:0;background:none;padding:0;aspect-ratio:3/4;text-align:left}
.card>div{position:relative;width:100%;height:100%;transition:transform .6s;transform-style:preserve-3d}
.card.fl>div{transform:rotateY(180deg)}
.card .fr,.card .bk{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:10px;overflow:hidden;border:1px solid var(--line);background:var(--bg)}
.card .fr img{width:100%;height:72%;object-fit:cover;display:block}
.card .fr b,.card .bk b{display:block;font:700 15px/1.15 var(--fut);padding:8px 10px}
.card .bk{transform:rotateY(180deg);background:var(--och);color:#fff;padding:4px 2px}
.card .bk p{margin:0;padding:0 10px;font-size:14px;line-height:1.35}
.m3{position:relative;flex:1;min-height:0;border-radius:8px;background:radial-gradient(circle at 50% 40%,#3a2d24,#120d0a);overflow:hidden;touch-action:none}
.m3 canvas{display:block;width:100%;height:100%}
.mload{position:absolute;inset:0;display:grid;place-items:center;color:#f2e9dc;font:500 15px var(--fut);pointer-events:none;text-align:center;padding:10px}
.m3.torch{cursor:crosshair}
`;
document.head.append(css);
const svg = (vb, cls = 'wsvg') => `<svg class="${cls}" viewBox="${vb}" preserveAspectRatio="xMidYMid meet">`;
const fmt = (n, d = 0) => n.toLocaleString('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d });

/* ---------- crescita / evoluzione ---------- */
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

/* ---------- video (file mp4 della lezione) dentro la slide: si scarica solo quando si arriva alla slide ---------- */
W.vid = (f, m) => {
  f.innerHTML = `<div class="frw ok"><img class="vpo" src="${m.f}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain"><button class="frx frfs" type="button" style="top:8px;bottom:auto;right:auto;left:8px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;z-index:2"><svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true"><path d="M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4" fill="none" stroke="currentColor" stroke-width="2"/></svg>Video a schermo intero</button></div>`;
  const box = f.querySelector('.frw'); let v = null;
  const fsb = f.querySelector('.frfs'), stop = e => e.stopPropagation();
  ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup', 'click'].forEach(t => box.addEventListener(t, stop));
  fsb.onclick = e => { e.stopPropagation(); if (!v) return; const go = v.requestFullscreen || v.webkitRequestFullscreen || v.webkitEnterFullscreen; if (go) { const p = go.call(v); p && p.catch && p.catch(() => {}); } };
  return { enter: () => { if (v) return; v = document.createElement('video'); v.src = m.v; v.poster = m.f; v.controls = true; v.preload = 'metadata'; v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', '');
      v.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000'; box.append(v); const p = v.play(); p && p.catch && p.catch(() => {}); },
    leave: () => { if (v) { v.pause(); v.remove(); v = null; } } };
};
}

/* modelli Blender con il visore comune (partenone-3d.js, ordini-3d.js) */
W.partenone3d = pagina3D('partenone-3d.html', 'Partenone · modello 3D');
W.ordini3d = pagina3D('ordini-3d.html', 'Ordini architettonici · modello 3D');
// Il modello contiene già le texture e il visore WebGL.
W.francois = f => {
  f.dataset.modello = 'francois';
  f.style.cssText += ';background:none;border:0;box-shadow:none';
  let frame;
  return {
    enter() {
      if (frame) return;
      frame = document.createElement('iframe');
      frame.title = 'Vaso François · modello 3D interattivo'; frame.dataset.chiaro = '';
      frame.style.cssText = 'display:block;width:100%;height:100%;border:0';
      frame.src = 'vaso-francois.html';
      f.append(frame);
    },
    leave() { frame?.remove(); frame = null; }
  };
};
