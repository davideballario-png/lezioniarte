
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
/* ---------- mappa dei luoghi della lezione (stessa grafica della Mappa della Preistoria; i contorni sono in geo.js e si scaricano alla prima mappa) ---------- */
{
const cssL = document.createElement('style');
cssL.textContent = `
.lw{position:absolute;inset:0;display:flex;gap:10px;
--sea:light-dark(#c9d3d0,#1c2829);--land:light-dark(#e6dccb,#3a2f26);--coast:light-dark(#b9aa94,#291f1a);--bord:light-dark(#c7b69d,#5a4a3c);
--grat:light-dark(rgba(60,80,80,.08),rgba(200,220,220,.08));--halo:light-dark(#e6dccb,#2a211b);--c-mon:light-dark(#b23f1c,#ea7a4b);--c-cit:light-dark(#2d6a8a,#8ec5e0);--c-alt:light-dark(#8a7a68,#9b8b78)}
.lmap{position:relative;flex:1;min-width:0;border-radius:12px;overflow:hidden;background:var(--sea);touch-action:none;user-select:none;cursor:grab}
.lmap.drag{cursor:grabbing}
.lmap svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.lmap .lland{fill:var(--land);stroke:var(--coast);stroke-width:.6;vector-effect:non-scaling-stroke}
.lmap .lbord{fill:none;stroke:var(--bord);stroke-width:.7;vector-effect:non-scaling-stroke}
.lmap .lgrat{fill:none;stroke:var(--grat);stroke-width:.8;vector-effect:non-scaling-stroke}
.lpt{cursor:pointer}.lpt circle.d{stroke:var(--halo);stroke-width:2}.lpt circle.hit{fill:transparent}
.lpt text{font:600 14px var(--fut);fill:var(--ink);paint-order:stroke;stroke:var(--halo);stroke-width:3.5px;stroke-linejoin:round}
.lpt.alt text{font-weight:500;fill:var(--mut);font-size:12.5px}
.lpt.foc text{font-size:16px;fill:var(--c-mon)}.lpt.anc text{font-size:12.5px;font-weight:500;fill:var(--ink)}.lpt.anc[data-id=gerus] text{font-size:15px;font-weight:700}.lpt.foc.cit text{fill:var(--c-cit)}
.lpt.on circle.d{fill:#fff!important;stroke-width:3}
.ltools{position:absolute;top:10px;left:10px;display:flex;flex-wrap:wrap;gap:6px;z-index:2;max-width:calc(100% - 20px)}
.ltools button{font:500 14px/1 var(--fut);color:var(--ink);min-height:36px;padding:0 13px;border-radius:999px;border:1px solid var(--line);background:color-mix(in srgb,var(--card) 88%,transparent);backdrop-filter:blur(4px);cursor:pointer}
.ltools button.sq{width:36px;padding:0;font-size:19px}
.ltools button[aria-pressed=true]{background:var(--och);border-color:var(--och);color:var(--paper)}
.lload{position:absolute;inset:0;display:grid;place-items:center;font:500 14px var(--fut);color:var(--mut)}
.lpop{position:absolute;right:10px;bottom:10px;width:min(360px,calc(100% - 20px));max-height:calc(100% - 64px);overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px 16px 12px;z-index:3;box-shadow:0 10px 30px rgba(0,0,0,.3);cursor:auto;text-align:left}
.lpop[hidden]{display:none}
.lpop .x{position:absolute;top:6px;right:6px;width:34px;height:34px;border:0;background:none;font-size:22px;color:var(--mut);cursor:pointer}
.lpop .ls+.ls{margin-top:10px;border-top:2px solid var(--line);padding-top:10px}
.lpop h4{font:600 19px/1.15 var(--fut);margin:0 30px 2px 0;color:var(--ink)}
.lpop .wh{color:var(--mut);font-size:14px;margin:0 0 6px}
.lpop img{width:100%;max-height:150px;object-fit:cover;border-radius:6px;display:block;margin:6px 0}
.lpop p{margin:0;font-size:15px;line-height:1.4;color:var(--ink)}
.lpop .go{margin-top:8px;font:500 14px var(--fut);color:var(--och);background:none;border:0;padding:4px 0;text-decoration:underline;cursor:pointer}
.lreg{stroke:rgba(60,40,20,.45);stroke-width:1;vector-effect:non-scaling-stroke;fill-opacity:.62}
.lwat{fill:var(--sea);stroke:var(--coast);stroke-width:.6;vector-effect:non-scaling-stroke}.lriv{fill:none;stroke:light-dark(#7fa3b5,#4d7d8f);stroke-width:2;vector-effect:non-scaling-stroke}
.lrl{font:700 13px var(--fut);letter-spacing:.12em;fill:light-dark(#4a3a2c,#e8dccb);paint-order:stroke;stroke:var(--halo);stroke-width:3px;pointer-events:none}
.lwl{font:italic 500 12.5px var(--fut);fill:light-dark(#3f6f86,#8ec5e0);pointer-events:none}
.lrt path.r{fill:none;stroke-width:3;stroke-linecap:round;opacity:.9}.lrt path.r.dim{opacity:.18}
.lrt .dx{cursor:pointer}.lrt .dx text{font:600 13px var(--fut);paint-order:stroke;stroke:var(--halo);stroke-width:3.5px}
.lrt .dx.dim{opacity:.25}
.lleg{position:absolute;left:10px;bottom:10px;z-index:2;background:color-mix(in srgb,var(--card) 90%,transparent);border:1px solid var(--line);border-radius:10px;padding:6px 10px;font:500 12.5px/1.5 var(--fut);color:var(--ink);pointer-events:none}
.lls{flex:0 0 min(250px,30%);margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:4px;overflow:auto;counter-reset:l}
@media(max-height:900px){.lls.lng button{min-height:34px;padding:4px 10px}}.lls button{width:100%;display:flex;align-items:center;gap:8px;text-align:left;font:500 15px/1.2 var(--fut);color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:10px;padding:7px 10px;min-height:38px;cursor:pointer}
.lls button i{flex:none;width:22px;height:22px;border-radius:11px;background:var(--c-mon);color:#fff;font:700 12px/22px var(--fut);text-align:center;font-style:normal}
.lls button.on{border-color:var(--och);color:var(--och)}
@media(max-width:640px){.lls{display:none}.lpop{left:8px;right:8px;width:auto;max-height:60%}}
`;
document.head.append(cssL);
const VW = {
  roma: ['Roma', [12.38, 41.83, 12.62, 41.96]], ravenna: ['Ravenna', [12.16, 44.37, 12.26, 44.43]],
  istanbul: ['Istanbul', [28.88, 40.97, 29.08, 41.08]], italia: ['Italia', [6, 36.4, 19, 47.3]],
  mediterraneo: ['Mediterraneo', [-8, 29, 42, 50]], europa: ['Europa', [-10, 35, 32, 60]],
  grecia: ['Grecia e Bosforo', [19.5, 35, 30, 42.5]], terrasanta: ['Terra Santa', [34.2, 31.2, 36.2, 33.5]],
  oriente: ['Egitto e Siria', [26, 25, 42, 39]], palestina: ['Terra Santa', [34.15, 31.1, 36.6, 33.7]], apostoli: ['Tutti i viaggi', [-12, 6, 84, 52]], tracia: ['Edirne e Istanbul', [25.8, 40.6, 29.6, 42.1]]
};
const MW = 1000;
const proj = (lon, lat) => [(lon + 180) / 360 * MW, MW / (2 * Math.PI) * (Math.PI - Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)))];
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let gratD = '';
for (let lon = -180; lon <= 180; lon += 10) { const [x] = proj(lon, 0); gratD += `M${x.toFixed(2)} 0V1000`; }
for (let lat = -70; lat <= 80; lat += 10) { const [, y] = proj(0, lat); gratD += `M0 ${y.toFixed(2)}H1000`; }
const loadGeo = () => { if (loadGeo.on) return; loadGeo.on = 1; const s = document.createElement('script'); s.src = 'geo-luoghi.js'; s.onerror = () => dispatchEvent(new Event('geo-fail')); document.head.append(s); };
const PLX = (window.PL || []).map(p => { const [x, y] = proj(p.lon, p.lat); return { ...p, x, y }; });
const byId = id => PLX.find(p => p.id === id);

W.luoghi = (f, m) => {
  const foc = (m.on || []).map(byId).filter(Boolean);
  const listed = m.list ? foc : [];
  const AP = m.apost ? (window.APOS || []).map(a => ({ ...a, route: a.route.map(q => proj(q[1], q[0])), dxy: a.death ? proj(a.death[1], a.death[0]) : null })) : [];
  let apSel = null;
  const views = (m.v || ['qui']).map(k => k === 'qui' ? ['Qui', null] : VW[k]);
  f.innerHTML = `<div class="lw">${listed.length ? `<ol class="lls${listed.length > 12 ? ' lng' : ''}">${listed.map((p, j) => `<li><button data-id="${p.id}"><i>${j + 1}</i>${esc(p.n)}</button></li>`).join('')}</ol>` : ''}${AP.length ? `<ol class="lls">${AP.map(a => `<li><button data-ap="${a.id}"><i style="background:${a.col}">✝</i>${esc(a.n)}</button></li>`).join('')}</ol>` : ''}
    <div class="lmap"><svg aria-label="Mappa"><g class="lgeo"><path class="lgrat" d="${gratD}"/><path class="lland"/><path class="lland lfine" style="display:none"/><g class="lregs"></g><path class="lbord"/></g><g class="lrt"></g><g class="lpts"></g></svg>${m.apost ? `<div class="lleg">→ viaggi &nbsp; ✝ dove morì (secondo la tradizione)</div>` : ''}
    <div class="lload">Carico la mappa…</div>
    <div class="ltools">${views.map((v, j) => `<button data-v="${j}" aria-pressed="${j === 0}">${esc(v[0])}</button>`).join('')}<button class="sq" data-z="1.8" aria-label="Avvicina">+</button><button class="sq" data-z="0.5556" aria-label="Allontana">−</button></div>
    <div class="lpop" hidden><button class="x" aria-label="Chiudi">×</button><div class="lpc"></div></div></div></div>`;
  const map = f.querySelector('.lmap'), geo = f.querySelector('.lgeo'), ptsG = f.querySelector('.lpts'), pop = f.querySelector('.lpop');
  let v = null, raf = null, vi = 0, moved = false, sel = null, group = [], ready = false;
  const box = () => [map.clientWidth, map.clientHeight];
  const quiBox = () => {
    const lons = foc.map(p => p.lon), lats = foc.map(p => p.lat), sp = m.span || .12;
    let a = Math.min(...lons), b = Math.max(...lons), c = Math.min(...lats), d = Math.max(...lats);
    const pw = Math.max(sp * 1.4, (b - a) * 1.5), ph = Math.max(sp, (d - c) * 1.5), cx = (a + b) / 2, cy = (c + d) / 2;
    return [cx - pw / 2, cy - ph / 2, cx + pw / 2, cy + ph / 2];
  };
  const fit = j => { const b = views[j][1] || quiBox(), [x0, y0] = proj(b[0], b[3]), [x1, y1] = proj(b[2], b[1]), [w, h] = box();
    return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, k: Math.min(w / (x1 - x0), h / (y1 - y0)) }; };
  const toS = (x, y) => { const [w, h] = box(); return [(x - v.cx) * v.k + w / 2, (y - v.cy) * v.k + h / 2]; };
  const clampK = k => Math.max(1.2, Math.min(60000, k));
  const setBtn = j => f.querySelectorAll('.ltools [data-v]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === j));
  const kind = p => foc.includes(p) ? 'foc' : p.only ? 'anc' : 'alt';
  const nm = p => (m.nm && m.nm[p.id]) || p.n;
  function draw() {
    if (!ready || !v) return;
    const [w, h] = box(); if (!w || !h) return;
    geo.setAttribute('transform', `translate(${w / 2 - v.cx * v.k} ${h / 2 - v.cy * v.k}) scale(${v.k})`);
    /* da vicino (dentro Europa e Mediterraneo) le coste precise */
    const [lx0, ly0] = proj(-12, 62), [lx1, ly1] = proj(46, 22), vx0 = v.cx - w / 2 / v.k, vx1 = v.cx + w / 2 / v.k, vy0 = v.cy - h / 2 / v.k, vy1 = v.cy + h / 2 / v.k;
    const fine = !!(window.GEO_LUOGHI && GEO_LUOGHI.fine) && vx1 - vx0 < 60 && vx0 > lx0 && vx1 < lx1 && vy0 > ly0 && vy1 < ly1;
    f.querySelector('.lfine').style.display = fine ? '' : 'none'; f.querySelectorAll('.lland:not(.lfine)').forEach(p => p.style.display = fine ? 'none' : '');
    let vis = PLX.filter(p => foc.includes(p) || (m.apost ? false : m.layer ? p.only === m.layer : !p.only)).map(p => { const [sx, sy] = toS(p.x, p.y); return { p, sx, sy }; }).filter(o => o.sx > -30 && o.sx < w + 30 && o.sy > -30 && o.sy < h + 30);
    /* un punto secondario troppo vicino a uno di quelli di questa slide non si disegna */
    const fv = vis.filter(o => foc.includes(o.p) || group.includes(o.p));
    vis = vis.filter(o => fv.includes(o) || !fv.some(q => Math.hypot(q.sx - o.sx, q.sy - o.sy) < 16));
    const dots = vis.map(o => ({ x0: o.sx - 7, y0: o.sy - 7, x1: o.sx + 7, y1: o.sy + 7, o })), boxes = [];
    const ov = (b, o) => b.x0 < o.x1 && b.x1 > o.x0 && b.y0 < o.y1 && b.y1 > o.y0;
    const hit = (b, self, soft) => boxes.some(o => ov(b, o)) || (!soft && dots.some(d => d.o !== self && ov(b, d)));
    const tb = f.querySelector('.ltools').getBoundingClientRect(), mr = map.getBoundingClientRect();
    boxes.push({ x0: 0, y0: 0, x1: tb.right - mr.left + 4, y1: tb.bottom - mr.top + 4 });
    const lg = f.querySelector('.lleg'); if (lg) { const r = lg.getBoundingClientRect(); boxes.push({ x0: r.left - mr.left, y0: r.top - mr.top, x1: r.right - mr.left, y1: r.bottom - mr.top }); }
    if (sel || apSel) { const pr = pop.getBoundingClientRect(); boxes.push({ x0: pr.left - mr.left, y0: pr.top - mr.top, x1: pr.right - mr.left, y1: pr.bottom - mr.top }); }
    /* viaggi degli apostoli */
    let rt = '';
    if (AP.length) {
      const seg = a => { const S = a.route.map(q => toS(q[0], q[1])); let d = `M${S[0][0].toFixed(1)} ${S[0][1].toFixed(1)}`;
        for (let i = 1; i < S.length; i++) { const [x0, y0] = S[i - 1], [x1, y1] = S[i], mx = (x0 + x1) / 2, my = (y0 + y1) / 2, L = Math.hypot(x1 - x0, y1 - y0), bend = (a.bend || .12) * L;
          d += `Q${(mx - (y1 - y0) / L * bend).toFixed(1)} ${(my + (x1 - x0) / L * bend).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`; } return d; };
      rt += AP.map(a => `<marker id="ah-${a.id}-${f.dataset.s}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${a.col}"/></marker>`).join('');
      rt += AP.filter(a => a.route.length > 1).map(a => `<path class="r${apSel && apSel !== a ? ' dim' : ''}" d="${seg(a)}" stroke="${a.col}" marker-end="url(#ah-${a.id}-${f.dataset.s})"/>`).join('');
      const placed = [];
      for (const a of [...AP].sort((x, y) => (y === apSel) - (x === apSel))) { if (!a.dxy) continue; const [sx, sy] = toS(a.dxy[0], a.dxy[1]);
        const n = placed.filter(q => Math.hypot(q[0] - sx, q[1] - sy) < 14).length; placed.push([sx, sy]); const ly = sy + n * 16;
        const tw = a.n.length * 7.3; let lab = { x: sx + 11, an: 'start' }; const b = { x0: sx + 9, y0: ly - 8, x1: sx + 11 + tw, y1: ly + 8 };
        if (hit(b) || b.x1 > w - 4) { lab = { x: sx - 11, an: 'end' }; Object.assign(b, { x0: sx - 11 - tw, x1: sx - 9 }); }
        const show = !hit(b) || a === apSel; if (show) boxes.push(b);
        rt += `<g class="dx${apSel && apSel !== a ? ' dim' : ''}" data-ap="${a.id}"><circle cx="${sx}" cy="${sy}" r="12" fill="transparent"/><text x="${sx}" y="${sy + 1}" text-anchor="middle" dominant-baseline="central" style="font-size:17px;fill:${a.col}">✝</text>${show ? `<text x="${lab.x}" y="${ly}" text-anchor="${lab.an}" dominant-baseline="central" style="fill:${a.col}">${esc(a.n)}</text>` : ''}</g>`; }
    }
    f.querySelector('.lrt').innerHTML = rt;
    const rank = o => (group.includes(o.p) ? 0 : foc.includes(o.p) ? 1 : o.p.id === 'gerus' ? 1 : o.p.only ? 2 : o.p.t === 'cit' ? 2 : 3);
    const order = [...vis].sort((a, b) => rank(a) - rank(b));
    for (const o of order) {
      o.lab = null; const fs = kind(o.p) === 'foc' ? 16 : 12.5, tw = nm(o.p).length * fs * .56, th = fs + 2;
      for (const [dx, dy, an] of [[13, 0, 'start'], [-13, 0, 'end'], [0, -18, 'middle'], [0, 20, 'middle']]) {
        const x0 = an === 'start' ? o.sx + dx : an === 'end' ? o.sx + dx - tw : o.sx - tw / 2, yc = o.sy + dy, b = { x0: x0 - 2, y0: yc - th / 2, x1: x0 + tw + 2, y1: yc + th / 2 };
        if (b.x0 < 4 || b.x1 > w - 4 || b.y0 < 4 || b.y1 > h - 4) continue;
        if (!hit(b, o, rank(o) <= 1)) { boxes.push(b); o.lab = { x: o.sx + dx, y: yc, an }; break; }
      }
    }
    /* nomi delle regioni e delle acque */
    let regLab = '';
    if (m.layer && window.REG) for (const r of REG) { if (r.layer !== m.layer || !r.lab) continue;
      const [x, y] = proj(r.lab[1], r.lab[0]), [sx, sy] = toS(x, y), txt = r.t === 'water' || r.t === 'river' ? r.n : r.n.toUpperCase(), fs = r.t === 'water' || r.t === 'river' ? 12.5 : 13, tw = txt.length * fs * (r.t ? .55 : .72);
      const b = { x0: sx - tw / 2, y0: sy - 9, x1: sx + tw / 2, y1: sy + 9 }; if (b.x0 < 2 || b.x1 > w - 2 || b.y0 < 2 || b.y1 > h - 2 || hit(b)) continue; boxes.push(b);
      regLab += `<text class="${r.t ? 'lwl' : 'lrl'}" x="${sx}" y="${sy}" text-anchor="middle" dominant-baseline="central">${esc(txt)}</text>`; }
    const num = p => listed.indexOf(p);
    ptsG.innerHTML = regLab + order.slice().reverse().map(o => {
      const k = kind(o.p), on = group.includes(o.p), r = k === 'foc' ? 9 : k === 'anc' ? (o.p.id === 'gerus' ? 7 : 4.5) : 5.5, col = k === 'anc' ? 'light-dark(#3b2e24,#efe3d0)' : k === 'foc' ? (o.p.t === 'cit' ? 'var(--c-cit)' : 'var(--c-mon)') : o.p.t === 'cit' ? 'var(--c-cit)' : 'var(--c-alt)', n = num(o.p);
      return `<g class="lpt ${k}${o.p.t === 'cit' ? ' cit' : ''}${on ? ' on' : ''}" data-id="${o.p.id}" role="button" tabindex="0" aria-label="${esc(o.p.n)}">
        <circle class="hit" cx="${o.sx}" cy="${o.sy}" r="17"/><circle class="d" cx="${o.sx}" cy="${o.sy}" r="${n >= 0 ? 10 : r}" style="fill:${col};opacity:${k === 'foc' ? 1 : .85}"/>
        ${n >= 0 ? `<text x="${o.sx}" y="${o.sy + .5}" text-anchor="middle" dominant-baseline="central" style="fill:#fff;stroke:none;font-size:11px">${n + 1}</text>` : ''}
        ${o.lab ? `<text x="${o.lab.x}" y="${o.lab.y}" text-anchor="${o.lab.an}" dominant-baseline="central">${esc(nm(o.p))}</text>` : ''}</g>`;
    }).join('');
  }
  function animateTo(t) {
    cancelAnimationFrame(raf);
    if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches) { v = t; draw(); return; }
    const s = { ...v }, t0 = performance.now(), D = 650, l0 = Math.log(s.k), l1 = Math.log(t.k);
    const step = now => { let q = Math.min(1, (now - t0) / D); q = q < .5 ? 4 * q * q * q : 1 - (-2 * q + 2) ** 3 / 2;
      v = { cx: s.cx + (t.cx - s.cx) * q, cy: s.cy + (t.cy - s.cy) * q, k: Math.exp(l0 + (l1 - l0) * q) }; draw(); if (q < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  }
  const zoomBy = (q, sx, sy) => { const [w, h] = box(); sx ??= w / 2; sy ??= h / 2; const mx = (sx - w / 2) / v.k + v.cx, my = (sy - h / 2) / v.k + v.cy, k = clampK(v.k * q);
    v = { k, cx: mx - (sx - w / 2) / k, cy: my - (sy - h / 2) / k }; moved = true; setBtn(-1); draw(); };
  function openPop(p) {
    sel = p; const [x0, y0] = toS(p.x, p.y);
    group = PLX.filter(o => { const [x, y] = toS(o.x, o.y); return Math.hypot(x - x0, y - y0) < 10; });
    if (!group.includes(p)) group.unshift(p); group.sort((a, b) => (b === p) - (a === p));
    const here = +f.dataset.s;
    f.querySelector('.lpc').innerHTML = group.map(o => {
      const si = o.pg ? S.findIndex(s => s.pg === o.pg) : -1;
      return `<div class="ls"><h4>${esc(o.n)}</h4><p class="wh">${esc(o.c)}</p>${o.img ? `<img src="${(window.IMGDATA && IMGDATA[o.img]) || o.img}" alt="">` : ''}<p>${esc(o.d)}</p>${si >= 0 && si !== here ? `<button class="go" data-go="${si}">Vai alla slide ${window.NUMERI_SLIDE ? NUMERI_SLIDE.numero(si + 1) : si + 1} →</button>` : ''}</div>`;
    }).join('');
    pop.hidden = false; pop.scrollTop = 0;
    f.querySelectorAll('.lls button').forEach(b => b.classList.toggle('on', b.dataset.id === p.id));
    draw();
  }
  function openAp(a) {
    apSel = a; sel = null; group = [];
    f.querySelector('.lpc').innerHTML = `<div class="ls"><h4 style="color:${a.col}">${esc(a.n)}</h4><p class="wh">${esc(a.where)}</p><p>${esc(a.d)}</p></div>`;
    pop.hidden = false; pop.scrollTop = 0; f.querySelectorAll('.lls button').forEach(b => b.classList.toggle('on', b.dataset.ap === a.id));
    const xs = [...a.route, ...(a.dxy ? [a.dxy] : [])], x0 = Math.min(...xs.map(q => q[0])), x1 = Math.max(...xs.map(q => q[0])), y0 = Math.min(...xs.map(q => q[1])), y1 = Math.max(...xs.map(q => q[1])), [w, h] = box();
    moved = true; setBtn(-1); animateTo({ cx: (x0 + x1) / 2 + (w > 600 ? 0 : 0), cy: (y0 + y1) / 2, k: clampK(Math.min(v.k * 3, (w - 120) / Math.max(x1 - x0, 2), (h - 120) / Math.max(y1 - y0, 2))) });
  }
  f.querySelector('.lrt').addEventListener('click', e => { const g = e.target.closest('[data-ap]'); if (g) openAp(AP.find(a => a.id === g.dataset.ap)); });
  f.querySelectorAll('.lls [data-ap]').forEach(b => b.addEventListener('click', () => openAp(AP.find(a => a.id === b.dataset.ap))));
  const closePop = () => { apSel = null; sel = null; group = []; pop.hidden = true; f.querySelectorAll('.lls button.on').forEach(b => b.classList.remove('on')); draw(); };
  /* niente cambi di slide da dentro la mappa */
  ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach(t => f.querySelector('.lw').addEventListener(t, e => e.stopPropagation()));
  f.querySelector('.ltools').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.v != null) { vi = +b.dataset.v; moved = false; setBtn(vi); animateTo(fit(vi)); }
    else { moved = true; setBtn(-1); animateTo({ ...v, k: clampK(v.k * +b.dataset.z) }); } });
  pop.querySelector('.x').addEventListener('click', closePop);
  pop.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b && window.goSlide) goSlide(+b.dataset.go); });
  ptsG.addEventListener('click', e => { const g = e.target.closest('.lpt'); if (g) openPop(byId(g.dataset.id)); });
  ptsG.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { const g = e.target.closest('.lpt'); if (g) { e.preventDefault(); e.stopPropagation(); openPop(byId(g.dataset.id)); } } });
  f.querySelectorAll('.lls [data-id]').forEach(b => b.addEventListener('click', () => { const p = byId(b.dataset.id), [w, h] = box();
    moved = true; setBtn(-1); cancelAnimationFrame(raf); v = { cx: p.x, cy: p.y, k: Math.max(v.k, fit(0).k) }; openPop(p); }));
  const ptrs = new Map(); let pinch0 = null;
  map.addEventListener('pointerdown', e => { if (e.target.closest('.ltools,.lpop,.lpt')) return; map.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); map.classList.add('drag');
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = { d: Math.hypot(a.x - b.x, a.y - b.y), k: v.k }; } });
  map.addEventListener('pointermove', e => { const p = ptrs.get(e.pointerId); if (!p || !v) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (ptrs.size === 1) { cancelAnimationFrame(raf); v.cx -= dx / v.k; v.cy -= dy / v.k; if (Math.abs(dx) + Math.abs(dy) > 2) { moved = true; setBtn(-1); } draw(); }
    else if (ptrs.size === 2 && pinch0) { const [a, b] = [...ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y), r = map.getBoundingClientRect(); zoomBy(clampK(pinch0.k * d / pinch0.d) / v.k, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top); } });
  const up = e => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch0 = null; if (!ptrs.size) map.classList.remove('drag'); };
  map.addEventListener('pointerup', up); map.addEventListener('pointercancel', up);
  map.addEventListener('wheel', e => { if (e.target.closest('.lpop') || !v) return; e.preventDefault(); e.stopPropagation(); cancelAnimationFrame(raf); const r = map.getBoundingClientRect(); zoomBy(Math.exp(-e.deltaY * .0018), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  const start = () => { if (ready || !window.GEO_LUOGHI) return; ready = true;
    f.querySelector('.lland').setAttribute('d', GEO_LUOGHI.land); f.querySelector('.lfine').setAttribute('d', GEO_LUOGHI.fine || ''); f.querySelector('.lbord').setAttribute('d', GEO_LUOGHI.borders);
    const l = f.querySelector('.lload'); l && l.remove();
    if (m.layer && window.REG) { const P = pts => pts.map((q, j) => { const [x, y] = proj(q[1], q[0]); return (j ? 'L' : 'M') + x.toFixed(4) + ' ' + y.toFixed(4); }).join('');
      f.querySelector('.lregs').innerHTML = REG.filter(r => r.layer === m.layer && r.pts).map(r => r.t === 'river' ? `<path class="lriv" d="${P(r.pts)}"/>` : `<path class="${r.t === 'water' ? 'lwat' : 'lreg'}" d="${P(r.pts)}Z" ${r.col ? `style="fill:${r.col}"` : ''}/>`).join(''); }
    v = fit(vi); draw(); };
  addEventListener('geo-ready', start);
  addEventListener('geo-fail', () => { const l = f.querySelector('.lload'); if (l) l.textContent = 'Non riesco a caricare la mappa.'; });
  return { enter: () => { if (!window.GEO_LUOGHI) loadGeo(); else start(); draw(); },
    resize: () => { if (!ready) return; if (!moved) v = fit(vi); draw(); },
    leave: () => { if (sel) closePop(); } };
};
}
/* ---------- linea del tempo: dieci date, con le distanze vere fra una e l'altra (dati in window.DATE, data.js) ---------- */
{
const st = document.createElement('style');
st.textContent = `
.tmp{position:absolute;inset:0;display:flex;flex-direction:column;padding:clamp(12px,2.2%,26px);gap:clamp(8px,1.6%,18px);color:var(--ink);font-family:var(--fut)}
.tmp-s{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;gap:clamp(16px,4%,56px)}
.tmp-s img{height:100%;max-width:44%;object-fit:contain;border-radius:4px}
.tmp-s div{flex:0 1 26em;min-width:0}
.tmp-s b{display:block;font:700 clamp(44px,7vw,104px)/1 var(--fut);color:var(--och);font-variant-numeric:tabular-nums}
.tmp-s h3{font:600 clamp(20px,2.3vw,36px)/1.15 var(--fut);margin:.15em 0 .3em;text-wrap:balance}
.tmp-s p{font-size:clamp(16px,1.45vw,24px);line-height:1.35;margin:0}
.tmp-a{flex:none;display:block;width:100%;height:clamp(44px,9vh,80px);overflow:visible}
.tmp-a .as{stroke:var(--ink);stroke-width:2}.tmp-a .me{fill:var(--och);opacity:.2}.tmp-a .fi{fill:none;stroke:var(--mut);stroke-width:1.2;opacity:.55}.tmp-a .fi.on{stroke:var(--och);stroke-width:2.5;opacity:1}
.tmp-a circle{fill:var(--ink)}.tmp-a circle.on{fill:var(--och)}.tmp-a text{font:500 14px var(--fut);fill:var(--mut)}
.tmp-b{flex:none;display:grid;grid-template-columns:repeat(10,1fr);gap:4px}
.tmp-b button{min-height:46px;padding:0;border:0;border-radius:6px;background:none;color:var(--ink);font:600 clamp(16px,1.6vw,24px)/1 var(--fut);font-variant-numeric:tabular-nums;cursor:pointer}
.tmp-b button[aria-pressed=true]{background:var(--och);color:#fff}
.bsl{position:absolute;inset:0;display:flex;align-items:center;gap:clamp(10px,4%,30px);color:var(--ink);font-family:var(--fut)}
.bsl svg{flex:0 1 auto;height:100%;max-width:52%;display:block}.bsl-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:clamp(8px,2vh,18px)}
.bsl .pt{cursor:pointer}.bsl .pt path,.bsl .pt rect{fill:light-dark(#efe5d4,#3a2f26);transition:fill .25s}
.bsl .pt.on .z{fill:var(--och)}.bsl .mu{fill:none;stroke:var(--ink);stroke-width:9;stroke-linejoin:miter}.bsl .co{fill:var(--ink)}
.bsl .nu circle{fill:var(--ink)}.bsl .nu text{font:700 19px var(--fut);fill:var(--paper);text-anchor:middle;dominant-baseline:central}
.bsl .on .nu circle{fill:#fff}.bsl .on .nu text{fill:#8c2f12}
.bsl-b{flex:none;display:grid;gap:6px}
.bsl-b button{min-height:42px;display:flex;align-items:center;gap:8px;padding:4px 10px;text-align:start;border:1px solid var(--line);border-radius:6px;background:none;color:var(--ink);font:500 clamp(14px,1.15vw,19px)/1.15 var(--fut);cursor:pointer}
.bsl-b i{font-style:normal;font-weight:700}.bsl-b button[aria-pressed=true]{background:var(--och);border-color:var(--och);color:#fff}
.bsl p{flex:none;margin:0;font-size:clamp(16px,1.35vw,23px);line-height:1.3;min-height:6.5em}
@media(max-width:640px){.tmp-s{flex-direction:column;gap:8px;text-align:center}.tmp-s img{height:auto;max-height:42%;max-width:90%}.tmp-s div{flex:none}.tmp-s b{font-size:40px}.tmp-a{display:none}.tmp-b{grid-template-columns:repeat(5,1fr)}}
@media(prefers-reduced-motion:reduce){.bsl .pt path,.bsl .pt rect{transition:none}}`;
document.head.append(st);
const ferma = el => ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach(t => el.addEventListener(t, e => { if (e.target.closest('button,.pt')) e.stopPropagation(); }));

W.tempo = f => {
  const D = window.DATE || []; let sc = 0;
  f.style.cssText += ';background:none;border:0';
  f.innerHTML = `<div class="tmp"><div class="tmp-s" aria-live="polite"></div><svg class="tmp-a" aria-hidden="true"></svg><div class="tmp-b">${D.map((d, i) => `<button data-i="${i}">${d.a}</button>`).join('')}</div></div>`;
  const s = f.querySelector('.tmp-s'), a = f.querySelector('.tmp-a');
  const asse = () => {
    const w = a.clientWidth, h = a.clientHeight; if (!w) return;
    const X = y => 10 + (y - 300) / 510 * (w - 20), y0 = 24, n = D.length;
    a.setAttribute('viewBox', `0 0 ${w} ${h}`);
    a.innerHTML = `<rect class="me" x="${X(476)}" y="${y0 - 6}" width="${X(810) - X(476)}" height="12"/><line class="as" x1="${X(300)}" x2="${X(810)}" y1="${y0}" y2="${y0}"/>` +
      `<text x="${(X(476) + X(810)) / 2}" y="${y0 - 11}" text-anchor="middle">Medioevo</text>` +
      D.map((d, i) => `<path class="fi${i === sc ? ' on' : ''}" d="M${X(d.a)} ${y0}V${y0 + 9}L${(i + .5) / n * w} ${h - 5}V${h}"/><circle class="${i === sc ? 'on' : ''}" cx="${X(d.a)}" cy="${y0}" r="${i === sc ? 7 : 5}"/>`).join('');
  };
  const vai = i => { sc = i; const d = D[i];
    s.innerHTML = `${d.f ? `<img src="${d.f}" alt="">` : ''}<div><b>${d.a}</b><h3>${d.n}</h3><p>${d.d}</p></div>`;
    f.querySelectorAll('.tmp-b button').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); asse(); };
  f.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) vai(+b.dataset.i); }); ferma(f);
  vai(0);
  return {enter: asse, leave() {}, resize: asse};
};

W.basilica = f => {
  const P = window.BASILICA || [];
  f.style.cssText += ';background:none;border:0';
  const col = (x0, x1, y, n) => Array.from({length: n}, (_, i) => `<circle class="co" cx="${x0 + (x1 - x0) * i / (n - 1)}" cy="${y}" r="5"/>`).join('');
  const colv = (y0, y1, x, n) => Array.from({length: n}, (_, i) => `<circle class="co" cx="${x}" cy="${y0 + (y1 - y0) * i / (n - 1)}" r="5"/>`).join('');
  const G = {
    quad: ['<rect class="z" x="40" y="80" width="260" height="270"/><rect x="92" y="132" width="156" height="166" style="fill:light-dark(#cfd9b4,#3e4a34)"/>', 170, 106],
    nave: ['<rect class="z" x="304" y="132" width="436" height="166"/>', 520, 215],
    lato: ['<rect class="z" x="304" y="60" width="436" height="72"/><rect class="z" x="304" y="298" width="436" height="72"/>', 520, 96],
    tran: ['<rect class="z" x="740" y="18" width="104" height="394"/>', 792, 60],
    abs: ['<path class="z" d="M844 145A70 70 0 0 1 844 285Z"/>', 876, 215],
    alt: ['<rect x="770" y="175" width="56" height="80" style="fill:transparent"/><rect class="z" x="784" y="192" width="26" height="46" style="stroke:var(--ink);stroke-width:4"/>', 797, 272]
  };
  f.innerHTML = `<div class="bsl"><svg viewBox="8 16 414 896" role="img" aria-label="Pianta di una basilica"><g transform="translate(0 936) rotate(-90)">${['quad', 'nave', 'lato', 'tran', 'abs', 'alt'].map(k => { const n = P.findIndex(p => p.id === k), g = G[k];
      return `<g class="pt" data-p="${k}">${g[0]}<g class="nu"><circle cx="${g[1]}" cy="${g[2]}" r="17"/><text x="${g[1]}" y="${g[2] + 1}" transform="rotate(90 ${g[1]} ${g[2]})">${n + 1}</text></g></g>`; }).join('')}
    <g pointer-events="none"><path class="mu" d="M300 185V60H740V18H844V145A70 70 0 0 1 844 285V412H740V370H300V245M300 80H40V185M300 350H40V245"/>
    ${col(336, 706, 132, 12)}${col(336, 706, 298, 12)}${col(92, 248, 132, 5)}${col(92, 248, 298, 5)}${colv(132, 298, 92, 5)}${colv(132, 298, 248, 5)}</g></g></svg>
    <div class="bsl-t"><div class="bsl-b">${P.map((p, i) => `<button data-p="${p.id}" aria-pressed="false"><i>${i + 1}</i><span>${p.n}</span></button>`).join('')}</div><p aria-live="polite">Tocca una parte della pianta</p></div></div>`;
  const vai = k => { f.querySelectorAll('.pt').forEach(g => g.classList.toggle('on', g.dataset.p === k)); f.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === k)); f.querySelector('p').textContent = P.find(p => p.id === k).d; };
  f.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) vai(b.dataset.p); }); ferma(f);
  return {enter() {}, leave() {}, resize() {}};
};
}
/* ---------- modelli 3D completi in una pagina propria (San Pietro, Santa Sofia, Santa Costanza, Galla Placidia): si caricano solo quando si apre la slide ---------- */
/* Dentro la lezione il modello occupa tutta la finestra (come gli altri 3D): i suoi riquadri si spostano
   a destra, sotto «Indice» e lontano dalla colonna dei comandi e dal pannello T a sinistra. */
const pagina3D = (file, titolo, css) => f => {
  f.dataset.modello = file.replace('.html', '');
  f.style.cssText += ';background:none;border:0;box-shadow:none';
  let fr = null, oss = null;
  /* stesso tema della lezione: altrimenti il fondo della pagina 3D diventa opaco e il titolo non si legge */
  const segui = () => { const t = document.documentElement.dataset.theme, h = fr?.contentDocument?.documentElement; if (h && h.dataset.theme !== t) { if (t) h.dataset.theme = t; else delete h.dataset.theme; } };
  return {
    enter() {
      if (fr) return;
      oss = new MutationObserver(() => { try { segui(); } catch (e) {} }); oss.observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
      fr = document.createElement('iframe');
      fr.title = titolo; fr.dataset.chiaro = ''; fr.allow = 'fullscreen'; fr.allowFullscreen = true;
      fr.style.cssText = 'display:block;width:100%;height:100%;border:0;border-radius:8px';
      fr.onload = () => { try { const d = fr.contentDocument, st = d.createElement('style'); st.textContent = css; d.head.append(st); segui(); } catch (e) {} };
      fr.src = file; f.append(fr);
    },
    leave() { oss?.disconnect(); fr?.remove(); fr = null; document.body.classList.remove('dentro3d'); }
  };
};
W.spietro3d = pagina3D('san-pietro-3d.html', 'Antica basilica di San Pietro · modello 3D interattivo',
  'header{left:auto!important;right:56px!important;top:64px!important}#cutbox{top:auto!important;right:56px!important;bottom:72px!important}');
W.sofia3d = pagina3D('santa-sofia-3d.html', 'Santa Sofia · modello 3D interattivo',
  'h1{left:auto!important;right:56px!important;top:112px!important;text-align:right}#vers{right:56px!important;top:64px!important}' +
  '#load{left:auto!important;right:56px!important;top:210px!important}#note{right:56px!important;top:64px!important}');
{ const c = document.createElement('style'); c.textContent = 'html:root body.dentro3d #tp#tp#tp{--velo:light-dark(rgba(248,243,234,.96),rgba(36,29,24,.96));background:var(--velo)!important;box-shadow:0 0 0 12px var(--velo)!important;border-radius:2px}'; document.head.append(c); }
/* Costanza, Galla Placidia e Aquisgrana: modelli Blender con lo stesso visore di Santa Sofia (edificio-3d.js) */
const EDIF = su => `h1{left:auto!important;right:56px!important;top:${su}px!important;text-align:right}#vers{right:56px!important;top:64px!important}#load{left:auto!important;right:56px!important;top:${su + 70}px!important}#note{right:56px!important;top:64px!important}`;
W.costanza3d = pagina3D('santa-costanza-3d.html', 'Mausoleo di Santa Costanza · modello 3D', EDIF(120));
W.galla3d = pagina3D('galla-placidia-3d.html', 'Mausoleo di Galla Placidia · modello 3D', EDIF(64));
W.aquisgrana3d = pagina3D('cappella-palatina-3d.html', 'Cappella Palatina di Aquisgrana · modello 3D', EDIF(64));
}
