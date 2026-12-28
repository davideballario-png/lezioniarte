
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
.sm{position:absolute;inset:0;overflow:auto;padding:12px;display:grid;grid-auto-rows:max-content;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px;align-content:start}.smi{display:flex;gap:10px;align-items:stretch;text-align:left;border:1px solid var(--line);background:var(--bg);border-radius:10px;padding:0;overflow:visible;min-height:96px;height:auto}.smi img{border-radius:9px 0 0 9px}.smi span{min-width:0;flex:1}.smi:hover{border-color:var(--och)}.smi img{width:34%;object-fit:cover;flex:none;background:#ddd}.smi span{display:flex;flex-direction:column;gap:3px;padding:8px 10px 8px 0}.smi i{font:700 12px var(--fut);font-style:normal;color:var(--och)}.smi b{font:700 16px/1.15 var(--fut)}.smi small{font-size:13px;line-height:1.35;color:var(--ink)}.rcf{position:absolute;left:12px;top:10px;z-index:2;display:flex;align-items:center;gap:8px;font:500 15px var(--fut);cursor:pointer;background:var(--card);padding:4px 10px 4px 6px;border-radius:999px;border:1px solid var(--line)}.rcf input{width:20px;height:20px;accent-color:var(--och);margin:0}.gl.rc{top:48px}.rc .card[hidden]{display:none}.rc .card .fr img{height:58%}.rc .card .fr b{font-size:14px;line-height:1.2}.rc .card .bk p{font-size:13.5px}@media(min-width:1000px){.sm{grid-template-columns:repeat(3,minmax(0,1fr))}}
.hgw{padding:0}.hgv{position:relative;flex:1;min-height:0;overflow:hidden;border-radius:12px 12px 0 0;background:linear-gradient(#cfe0ea,#efe6d4)}.hgv canvas{display:block;width:100%;height:100%;touch-action:none}.hgv .mload{position:absolute;inset:0;display:grid;place-items:center;color:var(--mut)}.hgl{position:absolute;left:0;top:0;pointer-events:none;font:700 13px var(--fut);color:#221a14;background:rgba(255,250,240,.85);padding:2px 7px;border-radius:6px;white-space:nowrap;margin:-11px 0 0 0;translate:-50% 0;box-shadow:0 1px 4px rgba(0,0,0,.2)}.hgl.hgn{background:#221a14;color:#fff;border-radius:50%;padding:2px 6px}.hgc{padding:8px 12px 10px}.hgc .wbtns{gap:6px}.hgs{flex:1}.hgc .wnote{min-height:2.8em;margin-top:6px;color:var(--ink)}@media(max-width:599px){.hgl{font-size:10.5px}.hgs{display:none}}
.hsp.dead .hb{opacity:.4}.hsp.dead .hl{opacity:.55!important}.hnow{paint-order:stroke;stroke:var(--card);stroke-width:5px}.hsw{stroke-width:2.5!important;stroke-dasharray:6 4!important}.hcount{font-size:16px!important}.hcount b{color:var(--och);font-size:20px}
.hleg{display:flex;flex-wrap:wrap;gap:4px 14px;font:500 12.5px var(--fut);color:var(--mut)}.hleg span{display:inline-flex;align-items:center;gap:6px}.hleg i{display:inline-block}.hleg .lb{width:7px;height:16px;border-radius:4px;background:var(--ink)}.hleg .lc{width:22px;border-top:2px solid var(--mut)}.hleg .ld{border-top-style:dashed}.hleg .ln{width:22px;border-top:2.5px dashed var(--och)}
.tlleg{display:flex;flex-wrap:wrap;gap:4px 14px;font:500 12.5px var(--fut);color:var(--ink);padding:2px 4px 6px}.tlleg span{display:inline-flex;align-items:center;gap:6px}.tlleg i{width:18px;height:10px;border-radius:3px;display:inline-block}@media(max-width:599px){.tlleg{font-size:10.5px;gap:1px 8px;padding:0 2px 2px}.tlleg i{width:12px;height:8px}.hleg{font-size:11px;gap:2px 10px}}
.ckl{font:600 11px var(--fut);fill:var(--mut)}.clg{display:flex;justify-content:center;gap:14px;font:500 12.5px var(--fut);color:var(--mut)}.clg i{display:inline-block;width:10px;height:10px;border-radius:50%;border:1.5px solid var(--ink);margin-right:5px;vertical-align:-1px}
.vg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#2a1f17,#120d0a 75%);border-radius:inherit;overflow:hidden}
.vgi{position:absolute;border:0;padding:0;background:none;cursor:zoom-in;transition:transform .3s}
.vgi img{width:100%;height:100%;object-fit:contain;display:block;filter:drop-shadow(0 6px 12px rgba(0,0,0,.65))}
.vgi:hover{transform:scale(1.07);z-index:2}
.vgz{position:absolute;inset:0;z-index:3;background:rgba(13,10,8,.95);display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:18px;align-items:center;padding:18px;color:#f3ebdf;border-radius:inherit;animation:fade .25s both}
.vgz[hidden]{display:none}.vgz img{width:100%;height:100%;max-height:100%;object-fit:contain;min-height:0}.vgz b{display:block;font:700 22px/1.15 var(--fut);color:#ea7a4b}.vgz small{display:block;font:500 14px var(--fut);color:#d9c9b2;margin:2px 0 8px}.vgz p{margin:0;font-size:16px;line-height:1.5}
.vgx{position:absolute;top:8px;right:8px;width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.15);color:#fff;font-size:24px;line-height:1}
@media(max-width:700px){.vgz{grid-template-columns:none;grid-template-rows:minmax(0,1fr) auto}}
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
W.gen = f => {
  const critter = (x, y, s, i) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="pp" style="--i:${i}">
    <ellipse cx="-14" cy="-3" rx="10" ry="5" style="fill:var(--och)"/><ellipse cx="14" cy="-3" rx="10" ry="5" style="fill:var(--och)"/>
    <ellipse cx="0" cy="-32" rx="30" ry="28" style="fill:var(--och2)"/><ellipse cx="0" cy="-24" rx="17" ry="14" fill="#f6dfb3"/>
    <circle cx="-10" cy="-42" r="6" fill="#fff"/><circle cx="10" cy="-42" r="6" fill="#fff"/><circle cx="-9" cy="-41" r="3" fill="#221a14"/><circle cx="11" cy="-41" r="3" fill="#221a14"/>
    <path d="M-4 -58 q12 -18 26 -10 q-8 12 -26 10z" fill="#6b8f3a"/></g></g>`;
  const giraffe = (x, y, L, i) => { const hx = 12 + L * .35, hy = -40 - L;
    return `<g transform="translate(${x} ${y})"><g class="pp" style="--i:${i + 3}">
    <g stroke="#7a4a22" stroke-width="3" stroke-linecap="round"><line x1="-12" y1="-28" x2="-13" y2="0"/><line x1="-5" y1="-28" x2="-5" y2="0"/><line x1="8" y1="-28" x2="8" y2="0"/><line x1="14" y1="-28" x2="15" y2="0"/></g>
    <line x1="12" y1="-36" x2="${hx}" y2="${hy}" stroke="#d29a4a" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="0" cy="-34" rx="20" ry="11" fill="#d29a4a"/><circle cx="-6" cy="-36" r="3" fill="#7a4a22"/><circle cx="5" cy="-31" r="2.5" fill="#7a4a22"/>
    <ellipse cx="${hx + 5}" cy="${hy}" rx="8" ry="4.5" fill="#d29a4a"/><line x1="${hx}" y1="${hy - 3}" x2="${hx - 1}" y2="${hy - 9}" stroke="#7a4a22" stroke-width="2"/></g></g>`; };
  const arrow = (x, y) => `<path d="M${x} ${y}h18m-6 -5l6 5l-6 5" fill="none" style="stroke:var(--mut)" stroke-width="2"/>`;
  f.innerHTML = `<div class="wb"><p class="wt">Crescita o evoluzione?</p>${svg('0 0 360 300')}
   <text x="6" y="16" style="fill:var(--mut);font:500 14px var(--fut)">Crescita: lo stesso individuo</text>
   ${critter(55, 128, .55, 0)}${arrow(92, 112)}${critter(160, 128, .8, 1)}${arrow(206, 108)}${critter(285, 128, 1.1, 2)}
   <line x1="6" x2="354" y1="146" y2="146" style="stroke:var(--line)"/>
   <text x="6" y="166" style="fill:var(--mut);font:500 14px var(--fut)">Evoluzione: tante generazioni</text>
   ${[0, 1, 2, 3, 4].map(i => giraffe(32 + i * 72, 292, 16 + i * 11, i)).join('')}</svg>
   <div class="wbtns"><button class="btn">Rivedi</button></div>
   <p class="wnote">Sotto: generazione dopo generazione, i figli con il collo un po’ più lungo arrivano alle foglie più alte e sopravvivono meglio.</p></div>`;
  const s = f.querySelector('svg'), run = () => { s.classList.remove('run'); void s.getBoundingClientRect(); s.classList.add('run'); };
  f.querySelector('.btn').onclick = run;
  return { enter: run };
};


/* ---------- mappa del mondo ---------- */
W.worldmap = (f, m = {}) => {
  f.innerHTML = '<div class="wmh" style="position:absolute;inset:0"></div>';
  const host = f.firstChild; let map = null, tm = 0;
  if (m.points) { f.classList.add('wsm'); f.insertAdjacentHTML('beforeend', '<button class="wmx" aria-label="Ingrandisci la mappa" title="Ingrandisci">⤢</button>'); f.querySelector('.wmx').onclick = e => { e.stopPropagation(); openMapZoom(m); };
    f.addEventListener('click', e => { if (e.target.closest('.wm-ctl,.wm-pt,.wm-fig,.wm-card,.wm-clu,.wmx')) return; openMapZoom(m); }); }
  const mk = () => { if (!map) map = WorldMap(host, { points: m.points || MAP.points, views: m.views || MAP.views, start: m.start || 'w', pianta: m.citta && typeof PIANTE === 'object' ? PIANTE[m.citta] : null, onGo: t => { const i = S.findIndex(s => s.h === t); if (i >= 0) goSlide(i); } }); };
  return { enter: () => { mk(); clearTimeout(tm); if (m.points) { map.view(m.start || 'e', 0); return; } map.view('w', 0); tm = setTimeout(() => map.view('e', 2600), 1700); }, leave: () => clearTimeout(tm), resize: () => map && map.place() };
};


/* ---------- un cespuglio di ominidi: il tempo scorre dal basso verso l'alto ---------- */
W.hominids = f => {
  const SP = [
    { n: 'Ardipithecus', a: 4.5, b: 4.3, x: .5, t: 'Ardipithecus ramidus: uno dei più antichi, circa 4,4 milioni di anni fa. Viveva tra gli alberi e il terreno.' },
    { n: 'Australopithecus (Lucy)', a: 3.9, b: 2.9, x: .5, p: 0, t: 'Australopithecus afarensis, la specie di Lucy, vissuta circa 3,2 milioni di anni fa: camminava già su due gambe.' },
    { n: 'Paranthropus', a: 2.3, b: 1.2, x: .86, p: 1, t: 'Paranthropus boisei, detto “uomo schiaccianoci” per i denti enormi. Un ramo che si è estinto senza discendenti.' },
    { n: 'Homo habilis', a: 2.4, b: 1.4, x: .1, p: 1, t: 'Homo habilis, “uomo abile”: lo si collega ai primi attrezzi di pietra scheggiata.' },
    { n: 'Homo erectus', a: 1.9, b: 0.11, x: .3, p: 3, t: 'Homo erectus: il primo a uscire dall’Africa e tra i primi a usare il fuoco. Visse per quasi due milioni di anni.' },
    { n: 'Uomo di Flores', a: 0.1, b: 0.05, x: .1, p: 4, t: 'Homo floresiensis, sull’isola di Flores (Indonesia): era alto circa un metro. Visse fino a circa 50.000 anni fa.' },
    { n: 'Homo sapiens', a: 0.3, b: 0, x: .5, p: 4, t: 'Homo sapiens: siamo noi. Comparsi in Africa circa 300.000 anni fa, unica specie umana rimasta.' },
    { n: 'Neanderthal', a: 0.4, b: 0.04, x: .7, p: 4, t: 'Homo neanderthalensis: vivevano in Europa e in Asia e si sono estinti circa 40.000 anni fa. Nel nostro DNA ne resta un pezzetto.' },
    { n: 'Denisoviani', a: 0.4, b: 0.03, x: .86, p: 4, d: 1, t: 'I Denisoviani: li conosciamo da pochissimi fossili e soprattutto dal DNA di un osso di dito trovato in Siberia. Le date sono ancora incerte.' }];
  const T0 = 5;
  f.innerHTML = `<div class="wb"><p class="wt">Un cespuglio, non una fila</p><svg class="wsvg"></svg>
    <div class="hleg"><span><i class="lb"></i>quando è vissuta la specie</span><span><i class="lc"></i>discende da</span><span><i class="lc ld"></i>parentela incerta</span><span><b>✝</b> estinta</span><span><i class="ln"></i>il tempo che scorre</span></div>
    <div class="wbtns"><button class="btn rv">Rivedi</button><span class="hcount"></span></div><p class="wnote msg">Il tempo scorre dal basso (5 milioni di anni fa) verso l’alto (oggi). Tocca una specie per saperne di più.</p></div>`;
  const s = f.querySelector('svg'), cnt = f.querySelector('.hcount'), msg = f.querySelector('.msg');
  let raf = 0, t = T0, sel = -1, Y, G = [], C = [], sw, now, X1, vw0 = 0, vh0 = 0;
  function build() {
    const vw = Math.max(260, s.clientWidth), vh = Math.max(220, s.clientHeight);
    if (Math.abs(vw - vw0) < 2 && Math.abs(vh - vh0) < 2 && G.length) return; vw0 = vw; vh0 = vh;
    const sm = vw < 560, top = sm ? 34 : 44, bot = vh - 12, X0 = sm ? 52 : 74; X1 = vw - 8;
    Y = t => top + (bot - top) * Math.sqrt(t / T0);
    const XX = x => X0 + (sm ? 34 : 50) + x * (X1 - X0 - (sm ? 70 : 110));
    s.setAttribute('viewBox', `0 0 ${vw} ${vh}`); s.classList.toggle('hsm', vw < 560);
    const ticks = [0, .1, .5, 1, 2, 3, 4, 5].map(t => `<line x1="${X0 - 4}" x2="${X0}" y1="${Y(t)}" y2="${Y(t)}" class="hax"/><text x="${X0 - 8}" y="${Y(t) + 4}" text-anchor="end" class="ax">${t === 0 ? 'oggi' : t < 1 ? fmt(t * 1000) + ' mila' : t + ' mln'}</text>`).join('');
    const conn = SP.map((q, i) => { if (q.p == null) return ''; const P = SP[q.p], gap = P.b > q.a, d = gap || q.d ? ' dash' : '';
      return (gap ? `<line class="hc${d}" data-i="${i}" x1="${XX(P.x)}" y1="${Y(P.b)}" x2="${XX(P.x)}" y2="${Y(q.a)}"/>` : '') + `<line class="hc${d}" data-i="${i}" x1="${XX(P.x)}" y1="${Y(q.a)}" x2="${XX(q.x)}" y2="${Y(q.a)}"/>`; }).join('');
    const lab = q => q.n === 'Ardipithecus' ? `<text class="hl" x="${XX(q.x) + 12}" y="${Y(4.4) + 5}">${q.n}</text>`
      : sm && q.n === 'Homo erectus' ? `<text class="hl" x="${XX(q.x) + 8}" y="${Y(.9)}">${q.n}</text>`
      : sm && q.n === 'Denisoviani' ? `<text class="hl" x="${XX(q.x)}" y="${Y(q.a) + 16}" text-anchor="middle">${q.n}</text>`
      : `<text class="hl" x="${XX(q.x)}" y="${Y(q.b) - 10}" text-anchor="middle">${q.n}</text>`;
    const bars = SP.map((q, i) => `<g class="hsp" data-i="${i}"><line class="hb${q.n === 'Homo sapiens' ? ' me' : ''}" x1="${XX(q.x)}" x2="${XX(q.x)}" y1="${Y(q.a)}" y2="${Y(q.a)}"/><rect x="${XX(q.x) - 34}" y="${Y(q.b) - 26}" width="68" height="${Y(q.a) - Y(q.b) + 34}" fill="transparent"/>
      ${lab(q)}<text class="hx" x="${XX(q.x)}" y="${Y(q.b) + 5}" text-anchor="middle">${q.b ? '✝' : ''}</text></g>`).join('');
    s.innerHTML = `<line x1="${X0}" x2="${X0}" y1="${top}" y2="${bot}" class="hax"/>${ticks}<text x="4" y="18" class="ax">quanti anni fa ↑ oggi</text>${conn}${bars}<line class="hsw" x1="${X0}" x2="${X1}"/><text class="hnow" x="${X1 - 2}" text-anchor="end"></text>`;
    G = [...s.querySelectorAll('.hsp')]; C = [...s.querySelectorAll('.hc')]; sw = s.querySelector('.hsw'); now = s.querySelector('.hnow');
    if (sel >= 0) G[sel].classList.add('sel');
    draw(t);
  }
  function draw(tn) {
    if (!sw) return;
    const yy = Y(tn); sw.setAttribute('y1', yy); sw.setAttribute('y2', yy); now.setAttribute('y', yy - 7);
    now.textContent = tn <= 0.001 ? 'Adesso: oggi' : 'Adesso: ' + (tn >= 1 ? fmt(tn, 1) + ' milioni di anni fa' : fmt(Math.round(tn * 1000)) + '.000 anni fa');
    let alive = 0;
    G.forEach((g, i) => { const q = SP[i], on = tn <= q.a; g.classList.toggle('on', on); g.classList.toggle('dead', tn < q.b);
      g.querySelector('.hb').setAttribute('y2', on ? Y(Math.max(q.b, tn)) : Y(q.a)); if (on && tn >= q.b) alive++; });
    C.forEach(c => c.classList.toggle('on', tn <= SP[+c.dataset.i].a));
    cnt.innerHTML = tn > 0.001 ? `Specie umane vive in quel momento: <b>${alive}</b>` : 'Oggi: <b>una sola</b> specie, la nostra';
    if (tn <= 0.001 && sel < 0) msg.textContent = 'Centomila anni fa sulla Terra vivevano almeno cinque specie umane diverse. Oggi siamo rimasti solo noi.';
  }
  function run() { cancelAnimationFrame(raf); build(); sel = -1; G.forEach(x => x.classList.remove('sel'));
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { t = 0; draw(0); return; }
    const t0 = performance.now(), D = 11000;
    const st = n => { const k = Math.min(1, (n - t0) / D); t = T0 * (1 - k) ** 2; draw(t); if (k < 1) raf = requestAnimationFrame(st); };
    raf = requestAnimationFrame(st); }
  f.querySelector('.rv').onclick = e => { e.stopPropagation(); run(); };
  s.addEventListener('click', e => { const g = e.target.closest('.hsp'); if (!g || !g.classList.contains('on')) return;
    sel = +g.dataset.i; G.forEach(x => x.classList.toggle('sel', x === g)); msg.textContent = SP[sel].t; });
  requestAnimationFrame(build);
  return { enter: run, leave: () => cancelAnimationFrame(raf), resize: () => requestAnimationFrame(build) };
};

/* ---------- simili e diversi: bambini e uomini della preistoria ---------- */
W.simdiff = f => {
  const A = [['Curiosi', 'Osservano tutto e si chiedono: che cos’è? Come funziona?'], ['Costruttori', 'Fanno ripari con quello che trovano: coperte e cuscini, oppure rami, pali e pelli.'], ['Ingegnosi', 'Appoggiano i pali l’uno all’altro, a cono: si reggono da soli.']];
  const B = [['Gioco o casa', 'Per i bambini la capanna è un gioco; per i cacciatori era la casa, contro freddo e pioggia.'], ['Sempre in viaggio', 'I bambini la sera tornano a casa; loro smontavano le tende per seguire gli animali.'], ['Tutto dalla natura', 'Legno, pelli, pietre, ossa: non c’erano negozi, tutto veniva da ciò che avevano intorno.']];
  const col = (t, L, c) => `<div class="sdc ${c}"><h4>${t}</h4>${L.map((x, i) => `<div class="sdi" style="--k:${i}"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>`;
  f.innerHTML = `<div class="wb sd"><div class="sdg">${col('Simili', A, 'same')}${col('Diversi', B, 'diff')}</div></div>`;
  const run = () => { f.querySelectorAll('.sdi').forEach(x => { x.classList.remove('on'); void x.offsetWidth; x.classList.add('on'); }); };
  return { enter: run };
};
/* ---------- laboratorio esterno dentro la slide ---------- */
W.frame = (f, m) => {
  f.innerHTML = `<div class="frw"><div class="frl">Carico il laboratorio…<br><a href="${m.src}" target="_blank" rel="noopener">Se non si apre, aprilo in una nuova pagina ↗</a></div><a class="frx" href="${m.src}" target="_blank" rel="noopener">Apri a schermo intero ↗</a></div>`;
  const box = f.querySelector('.frw'); let fr = null;
  return { enter: () => { if (fr) return; fr = document.createElement('iframe'); fr.src = m.src; fr.title = m.c || 'Laboratorio'; fr.allow = 'fullscreen'; fr.onload = () => box.classList.add('ok'); box.append(fr); }, leave() { fr?.remove(); fr = null; box.classList.remove('ok'); } };
};
/* ---------- video YouTube dentro la slide ---------- */
W.yt = (f, m) => {
  f.innerHTML = `<div class="frw"><div class="frl">Carico il video…<br><a href="${m.href}" target="_blank" rel="noopener">Se non parte, guardalo su YouTube ↗</a></div><a class="frx" style="top:8px;bottom:auto" href="${m.href}" target="_blank" rel="noopener">Apri su YouTube ↗</a></div>`;
  const box = f.querySelector('.frw'); let fr = null;
  return { enter: () => { if (fr) return; fr = document.createElement('iframe'); fr.src = 'https://www.youtube-nocookie.com/embed/' + m.yt + '?rel=0&playsinline=1'; fr.title = m.c || 'Video'; fr.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen'; fr.allowFullscreen = true; fr.referrerPolicy = 'strict-origin-when-cross-origin'; fr.onload = () => box.classList.add('ok'); box.append(fr); },
    leave: () => { if (fr) { fr.remove(); fr = null; box.classList.remove('ok'); } } };
};
/* ---------- contenuto esterno (Sketchfab ecc.) dentro la slide ---------- */
W.embed = (f, m) => {
  f.innerHTML = `<div class="frw"><div class="frl">${m.load || 'Carico…'}<br><a href="${m.href}" target="_blank" rel="noopener">Se non si apre, aprilo in una nuova pagina ↗</a></div><a class="frx" style="top:8px;bottom:auto" href="${m.href}" target="_blank" rel="noopener">${m.open || 'Apri ↗'}</a></div>`;
  const box = f.querySelector('.frw'); let fr = null;
  return { enter: () => { if (fr) return; fr = document.createElement('iframe'); fr.src = m.src; fr.title = m.c || 'Contenuto'; fr.allow = 'autoplay; fullscreen; xr-spatial-tracking'; fr.allowFullscreen = true; fr.onload = () => box.classList.add('ok'); box.append(fr); },
    leave: () => { if (fr) { fr.remove(); fr = null; box.classList.remove('ok'); } } };
};
/* ---------- albero: uomini e grandi scimmie ---------- */
W.apetree = f => {
  const Y = ma => 44 + ma / 20 * 246, R = [130, 300], H = [326, 44];
  const onLine = ma => { const y = Y(ma), t = (R[1] - y) / (R[1] - H[1]); return [R[0] + (H[0] - R[0]) * t, y]; };
  const L = [['Gibbone', 50, 18, '18'], ['Orango', 118, 15, '15'], ['Gorilla', 186, 9, '9'], ['Scimpanzé', 256, 6.5, '6-7']];
  let seg = '', i = 0;
  const line = (x1, y1, x2, y2, cls, d) => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" pathLength="1" class="br ${cls}" style="--t:${d}s"/>`;
  seg += line(R[0], 316, R[0], R[1], 'tr', 0);
  let prev = R, t = .35;
  L.forEach(([n, x, ma, lab]) => {
    const nd = onLine(ma);
    seg += line(prev[0], prev[1], nd[0], nd[1], 'tr', t); t += .45;
    seg += line(nd[0], nd[1], x, 44, 'ap', t);
    seg += `<circle cx="${nd[0].toFixed(1)}" cy="${nd[1].toFixed(1)}" r="4.5" class="nd" style="--t:${t}s"/><text x="${(nd[0] + 9).toFixed(1)}" y="${(nd[1] + 4).toFixed(1)}" class="dt" style="--t:${t}s">${lab} mln</text>`;
    seg += `<text x="${x}" y="30" text-anchor="middle" class="lf" style="--t:${t + .6}s">${n}</text>`;
    prev = nd; t += .25;
  });
  seg += line(prev[0], prev[1], H[0], H[1], 'hu', t);
  seg += `<text x="${H[0]}" y="30" text-anchor="middle" class="lf hu" style="--t:${t + .6}s">Uomo</text>`;
  const ax = [0, 5, 10, 15, 20].map(m => `<line x1="14" x2="20" y1="${Y(m)}" y2="${Y(m)}" style="stroke:var(--mut)"/><text x="24" y="${Y(m) + 4}" class="ax">${m}</text>`).join('');
  f.innerHTML = `<div class="wb"><p class="wt">Un antenato comune, strade diverse</p>${svg('0 0 360 330')}
    <line x1="14" x2="14" y1="${Y(0)}" y2="${Y(20)}" style="stroke:var(--mut)"/>${ax}
    <text x="10" y="${Y(20) + 22}" class="ax">milioni di anni fa</text>
    ${seg}<text x="${R[0] + 8}" y="326" class="dt" style="--t:0s">antenato comune</text></svg>
    <div class="wbtns"><button class="btn">Rivedi</button></div></div>`;
  const s = f.querySelector('svg'), run = () => { s.classList.remove('grow'); void s.getBoundingClientRect(); s.classList.add('grow'); };
  f.querySelector('.btn').onclick = run;
  return { enter: run };
};

/* ---------- orologio: la Terra in un'ora ---------- */
W.clock = f => {
  const EV = [[4600, 'Nasce la Terra'], [4000, 'Le rocce più antiche giunte fino a noi'], [3700, 'Primi segni di vita'], [3500, 'Primi batteri fossili'], [2400, 'L’ossigeno riempie l’aria'], [1800, 'Prime cellule con il nucleo'], [1000, 'Prime alghe fatte di tante cellule'], [600, 'Primi animali, come le meduse'], [540, 'Esplosione di vita nei mari'], [500, 'Primi pesci'], [470, 'Prime piante sulla terraferma'], [400, 'Primi insetti'], [370, 'Primi anfibi'], [320, 'Primi rettili'], [252, 'La più grande estinzione di sempre'], [230, 'Primi dinosauri'], [225, 'Primi mammiferi'], [150, 'Primi uccelli'], [66, 'Un asteroide: fine dei dinosauri'], [7, 'Primi antenati dell’uomo'], [3.3, 'Primi attrezzi di pietra'], [0.3, 'Nasce Homo sapiens: noi!'], [0.04, 'Pitture nelle grotte']]
    .map(([ma, l]) => ({ t: (4600 - ma) / 4600 * 60, ma, l }));
  const ticks = Array.from({ length: 60 }, (_, i) => { const a = i * 6 * Math.PI / 180, r1 = i % 5 ? 120 : 113;
    return `<line x1="${150 + Math.sin(a) * r1}" y1="${150 - Math.cos(a) * r1}" x2="${150 + Math.sin(a) * 128}" y2="${150 - Math.cos(a) * 128}" style="stroke:var(--mut)" stroke-width="${i % 5 ? 1 : 2}"/>`; }).join('');
  f.innerHTML = `<div class="wb"><p class="wt mode" style="text-align:center">1 ora = 4,6 miliardi di anni</p>${svg('0 0 300 300')}
   <circle cx="150" cy="150" r="140" style="fill:var(--bg);stroke:var(--och)" stroke-width="6"/>
   <path class="sec" style="fill:var(--och)" opacity=".18"/>${ticks}
   ${[0, 15, 30, 45].map((m, k) => { const a = k * Math.PI / 2; return `<text class="ckl" x="${150 + Math.sin(a) * 100}" y="${154 - Math.cos(a) * 100}" text-anchor="middle">${m}′</text>`; }).join('')}
   <g class="ev"></g>
   <g class="hand"><line x1="150" y1="162" x2="150" y2="34" style="stroke:var(--ink)" stroke-width="4" stroke-linecap="round"/><circle cx="150" cy="150" r="7" style="fill:var(--och)"/></g></svg>
   <div class="clg"><span><i style="background:var(--och)"></i>è già successo</span><span><i style="background:var(--bg)"></i>deve ancora succedere</span></div><div class="crd"><b class="ct">00:00</b><span class="ca"></span><span class="cev"></span></div>
   <div class="wbtns"><button class="btn f pl">Play</button><input type="range" min="0" max="1000" value="0" aria-label="Scorri il tempo" style="flex:1"></div></div>`;
  const q = s => f.querySelector(s), rng = q('input'), pl = q('.pl');
  let u = 0, phase = -1, raf = 0, last = 0, played = false;
  const P1 = .7;
  const tOf = u => u <= P1 ? u / P1 * 59 : 59 + (u - P1) / (1 - P1);
  const ang = (t, ph) => ph ? (t - 59) * 360 : t / 60 * 360;
  const pt = (a, r) => [150 + Math.sin(a * Math.PI / 180) * r, 150 - Math.cos(a * Math.PI / 180) * r];
  function dots(ph) {
    q('.ev').innerHTML = EV.filter(e => !ph || e.t >= 59).map(e => { const [x, y] = pt(ang(e.t, ph), 132); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" data-t="${e.t}" style="stroke:var(--ink)" stroke-width="1.5"/>`; }).join('');
    q('.mode').textContent = ph ? 'Ultimo minuto, ingrandito 60 volte: qui compaiono gli esseri umani' : '1 ora = 4,6 miliardi di anni: un minuto = circa 77 milioni di anni';
  }
  function ago(ma) {
    if (ma <= 0.00002) return 'Oggi';
    if (ma >= 1000) return fmt(ma / 1000, 1) + ' miliardi di anni fa';
    if (ma >= 1) return fmt(Math.round(ma)) + ' milioni di anni fa';
    return fmt(Math.round(ma * 1e6 / 1000) * 1000) + ' anni fa';
  }
  function draw() {
    const t = tOf(u), ph = u > P1 ? 1 : 0; if (ph !== phase) { phase = ph; dots(ph); }
    const a = Math.min(359.99, ang(t, ph)), [x, y] = pt(a, 140);
    q('.sec').setAttribute('d', a <= 0 ? '' : `M150 150L150 10A140 140 0 ${a > 180 ? 1 : 0} 1 ${x.toFixed(2)} ${y.toFixed(2)}Z`);
    q('.hand').setAttribute('transform', `rotate(${a} 150 150)`);
    const lastE = EV.filter(e => e.t <= t + 1e-9).pop();
    q('.ev').querySelectorAll('circle').forEach(c => { c.style.fill = +c.dataset.t <= t + 1e-9 ? 'var(--och)' : 'var(--bg)'; c.setAttribute('r', lastE && +c.dataset.t === lastE.t ? 7.5 : 4.5); });
    const m = Math.floor(t), s = (t - m) * 60;
    q('.ct').textContent = u >= 1 ? '60:00' : String(m).padStart(2, '0') + ':' + (ph ? fmt(s, 1).padStart(4, '0') : String(Math.floor(s)).padStart(2, '0'));
    q('.ca').textContent = ago(4600 * (1 - t / 60));
    const e = EV.filter(e => e.t <= t + 1e-9).pop();
    q('.cev').textContent = u >= 1 ? 'Tutta la storia umana sta nell’ultimo battito di ciglia!' : e ? e.l : '';
    rng.value = Math.round(u * 1000);
  }
  function loop(ts) { if (!last) last = ts; u = Math.min(1, u + (ts - last) / 1000 / 24); last = ts; draw(); if (u < 1) raf = requestAnimationFrame(loop); else stop(); }
  function play() { if (u >= 1) u = 0; last = 0; pl.textContent = 'Pausa'; played = true; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); }
  function stop() { cancelAnimationFrame(raf); raf = 0; pl.textContent = u >= 1 ? 'Ricomincia' : 'Play'; }
  pl.onclick = () => raf ? stop() : play();
  rng.oninput = () => { stop(); u = rng.value / 1000; draw(); };
  draw();
  return { enter: () => { if (!played) play(); }, leave: stop };
};

/* ---------- linea del tempo con lente ---------- */
W.timeline = f => {
  /* linea del tempo semplice: si muove solo quando la tocchi */
  const NOW = 2026;
  const P = [[-2500000, -8000, 'Paleolitico', '#a77a45'], [-8000, -6000, 'Mesolitico', '#7f8f4e'], [-6000, -3500, 'Neolitico', '#4f7d63'], [-3500, -2300, 'Età del rame', '#b5603a'], [-2300, -1000, 'Età del bronzo', '#b8862c'], [-1000, -500, 'Età del ferro', '#5f636d']];
  const E = [[-2500000, 'Primi attrezzi di pietra'], [-300000, 'Nasce Homo sapiens'],
    [-34000, 'Grotta di Chauvet', 'Grotta di Chauvet', 'b_leonesse.webp'], [-28000, 'Venere di Willendorf', 'Le Veneri della preistoria', 'b_willendorf.webp'],
    [-16500, 'Altamira', 'Altamira', 'b_altamira.webp'], [-15000, 'Lascaux', 'Lascaux'], [-6000, 'Agricoltura'], [-4500, 'Menhir di Carnac', 'I megaliti'],
    [-3500, 'Nasce la scrittura'], [-2500, 'Stonehenge', 'Stonehenge', 'b_stonehenge.webp'], [NOW, 'Oggi']];
  const PRE = [[2600000, 'Tutta la preistoria'], [320000, 'Da Homo sapiens'], [40000, 'Le grotte dipinte'], [12500, 'Gli ultimi 12.000 anni']];
  const LMIN = Math.log10(5000), LMAX = Math.log10(PRE[0][0]);
  f.innerHTML = `<div class="tlw tls"><div class="wbtns">${PRE.map((p, i) => `<button class="btn" data-p="${i}">${p[1]}</button>`).join('')}
    <label style="display:flex;align-items:center;gap:8px;flex:1;min-width:180px;font:500 14px var(--fut);color:var(--mut)">Lente <input type="range" min="0" max="1000" value="0" aria-label="Ingrandisci la linea del tempo"></label></div>
    <div class="tlbar"></div><div class="tlleg">${P.map(p => `<span><i style="background:${p[3]}"></i>${p[2]}</span>`).join('')}<span><i style="background:var(--och)"></i>Storia</span></div><div class="tlinfo"></div></div>`;
  const bar = f.querySelector('.tlbar'), info = f.querySelector('.tlinfo'), rng = f.querySelector('input');
  let span = PRE[0][0], anim = 0, sel = -1;
  const yr = y => y < -9999 ? 'circa ' + fmtAgo(NOW - y) : y < 0 ? fmt(-y) + ' a.C.' : y === NOW ? 'oggi' : y + ' d.C.';
  const fmtAgo = a => a >= 1e6 ? fmt(a / 1e6, a % 1e6 ? 1 : 0) + ' milioni di anni fa' : fmt(Math.round(a / 1000) * 1000) + ' anni fa';
  const tick = y => y === 0 ? '0' : y < 0 ? (y <= -1e6 ? fmt(-y / 1e6, (-y) % 1e6 ? 1 : 0) + (y === -1e6 ? ' milione a.C.' : ' milioni a.C.') : fmt(-y) + ' a.C.') : y + ' d.C.';
  function render() {
    const Wd = bar.clientWidth, Ht = bar.clientHeight; if (!Wd) return;
    const pad = 26, x0 = NOW - span, X = y => pad + (y - x0) / span * (Wd - 2 * pad), ay = Ht - 74;
    let h = `<div class="tlax" style="top:${ay}px"></div>`;
    P.forEach(([a, b, l, c]) => { if (b < x0) return; const l1 = X(Math.max(a, x0)), w = X(b) - l1; h += `<div class="tlp" style="left:${l1}px;width:${Math.max(w, 2)}px;top:${ay - 17}px;background:${c}" title="${l}">${w > 90 ? l : ''}</div>`; });
    const hs = X(-3500), hw = X(NOW) - hs;
    h += `<div class="tlh" style="left:${hs}px;width:${Math.max(hw, 3)}px;top:${ay + 22}px">${hw > 60 ? 'Storia' : ''}</div>`;
    const steps = [1e6, 5e5, 2e5, 1e5, 5e4, 2e4, 1e4, 5e3, 2e3, 1e3, 500], st = steps.find(s => span / s >= 4) || 500;
    let st2 = st; while (span / st2 > Math.max(3, Math.floor(Wd / 130))) st2 *= 2;
    for (let y = Math.ceil(x0 / st2) * st2; y <= NOW; y += st2) h += `<span class="tlt" style="left:${X(y)}px;top:${ay + 54}px">${tick(y)}</span>`;
    /* nomi degli eventi su più livelli, senza sovrapporsi */
    const tiers = [], th = 40, maxT = Math.max(1, Math.min(7, Math.floor((ay - 40) / th)));
    const ev = E.map((e, i) => ({ e, i, x: X(e[0]) })).filter(o => o.e[0] >= x0 - 1);
    const meas = document.createElement('span'); meas.className = 'tll'; meas.style.visibility = 'hidden'; bar.append(meas);
    ev.forEach(o => { meas.textContent = o.e[1]; const w = meas.offsetWidth; let t = -1;
      const L = Math.min(Math.max(o.x - w / 2, 2), Wd - w - 2);
      for (let k = 0; k < maxT; k++) if (!(tiers[k] > L - 8)) { t = k; break; }
      o.L = L; o.w = w; if (t >= 0) { tiers[t] = L + w; o.t = t; } });
    meas.remove();
    ev.forEach(o => {
      const big = !!o.e[3], top = o.t >= 0 ? ay - 52 - o.t * th : null;
      h += `<button class="tle${big ? ' big' : ''}${o.i === sel ? ' on' : ''}" data-e="${o.i}" style="left:${o.x}px;top:${ay - (big ? 15 : 7)}px" aria-label="${o.e[1]}"><i${big ? ` style="background-image:url(${I(o.e[3])})"` : ''}></i></button>`;
      if (top != null) h += `<span class="tll${o.i === sel ? ' on' : ''}" data-e="${o.i}" style="left:${o.L + o.w / 2}px;top:${top}px">${o.e[1]}</span><span style="position:absolute;left:${o.x}px;top:${top + 28}px;height:${ay - top - 28 - (big ? 15 : 7)}px;border-left:1px dashed var(--mut);opacity:.5"></span>`;
    });
    bar.innerHTML = h;
    if (sel === -1) {
      const pct = Math.min(100, 5526 / span * 100), p = fmt(pct, pct < 1 ? 2 : pct < 10 ? 1 : 0);
      info.innerHTML = `<span class="tlbig">${p}%</span><span>La linea va <b>da ${yr(x0 < -9999 ? Math.round(x0 / 1000) * 1000 : Math.round(x0 / 100) * 100)} a oggi</b>.<br>La <b style="color:var(--och)">storia</b> ne occupa solo il ${p}%: tutto il resto è <b>preistoria</b>.</span>`;
    }
    f.querySelectorAll('[data-p]').forEach((b, i) => b.setAttribute('aria-pressed', Math.abs(Math.log10(PRE[i][0] / span)) < .02));
  }
  function show(i) {
    sel = i; const e = E[i], si = e[2] ? S.findIndex(s => s.h === e[2]) : -1;
    info.innerHTML = `<span><b>${e[1]}</b>: ${yr(e[0])}.${si >= 0 ? `<button data-go="${si}">Vai alla slide →</button>` : ''}</span>`;
    render();
  }
  bar.addEventListener('click', e => { const t = e.target.closest('[data-e]'); if (t) show(+t.dataset.e); else { sel = -1; render(); } });
  info.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) goSlide(+b.dataset.go); });
  const setSpan = s => { span = s; rng.value = Math.round((LMAX - Math.log10(s)) / (LMAX - LMIN) * 1000); render(); };
  rng.oninput = () => { cancelAnimationFrame(anim); sel = -1; span = 10 ** (LMAX - rng.value / 1000 * (LMAX - LMIN)); render(); };
  function tween(to) {
    cancelAnimationFrame(anim); sel = -1; const a = Math.log10(span), b = Math.log10(to), t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1400), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; setSpan(10 ** (a + (b - a) * e)); if (k < 1) anim = requestAnimationFrame(step); };
    anim = requestAnimationFrame(step);
  }
  f.querySelectorAll('[data-p]').forEach(b => b.onclick = () => tween(PRE[+b.dataset.p][0]));
  return { resize: render, enter: () => { cancelAnimationFrame(anim); sel = -1; setSpan(PRE[0][0]); }, leave: () => cancelAnimationFrame(anim) };
};

/* ---------- torte: storia e preistoria ---------- */
W.pies = f => {
  const D = [['Da 2,5 milioni di anni fa a oggi', 2502026, 'Tutta la preistoria'], ['Dalla fine del Paleolitico', 10026, 'dall’8000 a.C.']];
  const C = 2 * Math.PI * 45;
  f.innerHTML = `<div class="pies p2"><div class="pleg"><span><i style="background:var(--pre)"></i>Preistoria</span><span><i style="background:var(--his)"></i>Storia</span></div><div class="pgrid">${D.map((d, i) => { const fr = 5526 / d[1];
    return `<div class="pc" data-i="${i}"><h4>${d[0]}</h4>${svg('0 0 200 200', '')}
      <circle cx="100" cy="100" r="90" style="fill:var(--pre)"/>
      <circle class="sl" cx="100" cy="100" r="45" fill="none" style="stroke:var(--his)" stroke-width="90" stroke-dasharray="0 ${C}" transform="rotate(-90 100 100)" data-fr="${fr}"/>
      ${fr < .03 ? `<path d="M${100 + Math.sin(fr * Math.PI) * 60} 24 C 150 4, 170 20, 168 44" fill="none" style="stroke:var(--ink)" stroke-width="2"/><text x="170" y="60" text-anchor="middle" style="fill:var(--ink);font:700 15px var(--fut);stroke:var(--bg);stroke-width:5px;paint-order:stroke">eccola!</text>` : ''}
      </svg><div class="pv">${fmt(fr * 100, fr < .01 ? 2 : 1)}%</div><small>è storia, il ${fmt(100 - fr * 100, fr < .01 ? 2 : 1)}% è preistoria</small></div>`; }).join('')}</div>
    <div class="day"><p>Se tutta la preistoria durasse <b>un giorno</b>, la storia comincerebbe alle <b>23:56:49</b>: solo gli ultimi 3 minuti e 11 secondi.</p>
      <div class="dbar">${[0, 6, 12, 18, 24].map(h => `<span class="h" style="left:${h / 24 * 100}%">${h === 24 ? '24:00' : h + ':00'}</span>`).join('')}<span class="st"></span><span class="lens">la storia: 3 min e 11 s</span></div>
      <p style="margin:0">E se durasse <b>un anno</b>? La storia comincerebbe il 31 dicembre alle 4:39 del mattino.</p></div></div>`;
  const run = () => f.querySelectorAll('.sl').forEach((c, i) => {
    const fr = +c.dataset.fr, a = c.animate([{ strokeDasharray: `0 ${C}` }, { strokeDasharray: `${fr * C} ${C}` }], { duration: 1200, delay: i * 400, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' });
    a.onfinish = () => c.setAttribute('stroke-dasharray', `${fr * C} ${C}`);
  });
  f.addEventListener('click', e => { const p = e.target.closest('.pc'); if (!p) return; f.querySelectorAll('.pc').forEach(x => x.classList.toggle('on', x === p)); });
  return { enter: run };
};

/* ---------- scheggia il ciottolo ---------- */
W.flake = f => {
  const cx = 150, cy = 135, ell = a => { const r = 1 + .04 * Math.sin(3 * a) + .03 * Math.cos(5 * a + 1); return [cx + Math.cos(a) * 108 * r, cy + Math.sin(a) * 80 * r]; };
  const path = 'M' + Array.from({ length: 72 }, (_, i) => ell(i / 72 * 2 * Math.PI).map(v => v.toFixed(1)).join(' ')).join('L') + 'Z';
  const HIT = [-40, -12, 14, 40, -66, 62].map(d => d * Math.PI / 180);
  const MSG = ['Il ciottolo è liscio e arrotondato. Colpiscilo con il percussore!', 'Crac! Una scheggia è volata via. Vedi la faccia piatta che è rimasta?', 'Un altro colpo: il bordo diventa più sottile.', 'Le schegge erano taglienti anche loro: si usavano come piccoli coltelli.', 'Il bordo ora è ondulato e affilato.', 'Ancora un colpo…', 'Fatto! Hai costruito un chopper, uno dei primi attrezzi: serviva per tagliare la carne, spezzare il legno e rompere le ossa per mangiarne il midollo.'];
  f.innerHTML = `<div class="wb">${svg('0 0 320 250')}<defs>
    <radialGradient id="fkg" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#b7b49c"/><stop offset=".65" stop-color="#85846d"/><stop offset="1" stop-color="#5c5c4b"/></radialGradient>
    <radialGradient id="fks" cx=".75" cy=".5" r=".8"><stop offset="0" stop-color="#d9d7c4"/><stop offset="1" stop-color="#9c9a82"/></radialGradient>
    <mask id="fkm"><path d="${path}" fill="#fff"/><g class="bites"></g></mask></defs>
    <ellipse cx="150" cy="222" rx="100" ry="11" fill="rgba(0,0,0,.18)"/>
    <g mask="url(#fkm)"><path d="${path}" fill="url(#fkg)"/><g class="scars"></g>
    ${Array.from({ length: 40 }, (_, i) => `<circle cx="${60 + (i * 53) % 190}" cy="${70 + (i * 37) % 130}" r="${1 + i % 3 * .6}" fill="rgba(40,40,30,.25)"/>`).join('')}</g>
    <g class="chips"></g>
    <g class="ham" style="transform:translate(282px,46px)"><ellipse rx="26" ry="18" fill="#b9a487" stroke="#7e6a50" stroke-width="2"/><ellipse rx="10" ry="5" cx="-6" cy="-6" fill="rgba(255,255,255,.3)"/></g></svg>
    <p class="wnote msg">${MSG[0]}</p><div class="wbtns"><button class="btn f hit">Colpisci</button><button class="btn rs">Ricomincia</button><span class="cnt" style="font:500 14px var(--fut);color:var(--mut)">0 / 6</span></div></div>`;
  const q = s => f.querySelector(s); let n = 0, busy = false;
  q('.hit').onclick = () => {
    if (busy || n >= HIT.length) return; busy = true;
    const a = HIT[n], [px, py] = ell(a), ox = Math.cos(a), oy = Math.sin(a);
    const ham = q('.ham'), hx = px + ox * 30, hy = py + oy * 24;
    const done = () => {
      q('.bites').insertAdjacentHTML('beforeend', `<circle cx="${px + ox * 10}" cy="${py + oy * 8}" r="26" fill="#000"/>`);
      q('.scars').insertAdjacentHTML('beforeend', `<circle cx="${px + ox * 10}" cy="${py + oy * 8}" r="40" fill="url(#fks)" stroke="rgba(0,0,0,.28)" stroke-width="1.5"/>`);
      const ch = document.createElementNS(NS, 'polygon');
      ch.setAttribute('points', `${px},${py} ${px + ox * 18 - oy * 8},${py + oy * 18 + ox * 8} ${px + ox * 22 + oy * 6},${py + oy * 22 - ox * 6}`); ch.setAttribute('fill', '#a9a68f');
      q('.chips').append(ch);
      ch.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${ox * 70}px,${oy * 50 + 40}px) rotate(${200 + n * 40}deg)`, opacity: 0 }], { duration: 800, easing: 'ease-out', fill: 'forwards' }).onfinish = () => ch.remove();
      n++; q('.msg').textContent = MSG[n]; q('.cnt').textContent = n + ' / 6'; q('.hit').disabled = n >= HIT.length;
    };
    const k = ham.animate([{ transform: 'translate(282px,46px)' }, { transform: `translate(${hx + ox * 30}px,${hy + oy * 30}px)`, offset: .55 }, { transform: `translate(${hx}px,${hy}px)`, offset: .7 }, { transform: 'translate(282px,46px)' }], { duration: 750, easing: 'ease-in-out' });
    setTimeout(done, 520); k.onfinish = () => busy = false;
  };
  q('.rs').onclick = () => { n = 0; q('.bites').innerHTML = q('.scars').innerHTML = ''; q('.msg').textContent = MSG[0]; q('.cnt').textContent = '0 / 6'; q('.hit').disabled = false; };
  return {};
};

/* ---------- pigmenti ---------- */
W.pigments = f => {
  const P = [['Nero', '#1d1a18', 'Dal carbone e dalla fuliggine, ottenuti bruciando la legna. Con un pezzo di carbone si poteva disegnare direttamente, come con una matita.'],
    ['Marrone', '#5a3322', 'Da minerali ricchi di manganese, un metallo che diventa scuro all’aria.'],
    ['Rosso', '#c0391f', 'Dall’ocra rossa, una terra ricca di ematite, cioè di ferro. Scaldando l’ocra gialla sul fuoco si otteneva un rosso ancora più acceso.'],
    ['Giallo', '#d6911e', 'Dall’ocra gialla, una terra che contiene limonite, un altro minerale di ferro.'],
    ['Bianco', '#e7e2d6', 'Da argille e terre chiare macinate finissime.']];
  const T = [['Con le dita', 'Il colore, mescolato con grasso o sangue animale, saliva o acqua, si spalmava con le dita.'], ['Con il pennello', 'Ciuffi di pelo animale o rametti con la punta sfilacciata facevano da pennelli.'], ['Soffiando', 'Si teneva il colore in bocca, mescolato con la saliva, e lo si spruzzava sulla pietra: così sono nate le mani in negativo.']];
  f.innerHTML = `<div class="wb"><p class="wt">Tocca un colore</p><div class="pig">${P.map((p, i) => `<button data-i="${i}" style="background:${p[1]} radial-gradient(rgba(255,255,255,.12) 1px,transparent 1.5px) 0 0/7px 7px"><span>${p[0]}</span></button>`).join('')}</div>
    <p class="wnote msg">I colori venivano dalla terra e dal fuoco: si macinavano su una pietra fino a farli diventare polvere.</p>
    <div class="tech">${T.map((t, i) => `<button data-t="${i}">${t[0]}</button>`).join('')}</div></div>`;
  const msg = f.querySelector('.msg');
  f.addEventListener('click', e => {
    const b = e.target.closest('[data-i],[data-t]'); if (!b) return;
    f.querySelectorAll('.on').forEach(x => x.classList.remove('on')); b.classList.add('on');
    const d = b.dataset.i != null ? P[+b.dataset.i] : T[+b.dataset.t];
    msg.innerHTML = `<b style="color:var(--ink);font-family:var(--fut)">${d[0]}.</b> ${d[d.length - 1]}`;
  });
  return {};
};

/* ---------- rosa camuna: da graffito a marchio ---------- */
W.rosa = f => {
  const ST = [['b_rosa.webp', 'L’incisione', 'Sulla roccia: una forma a quattro lobi con nove pallini. In Val Camonica la rosa camuna compare decine di volte.'],
    ['b_rosa_geo.webp', 'La geometria', 'I grafici la ridisegnano con riga e compasso, dentro una griglia: le curve diventano regolari e simmetriche.'],
    ['b_logo.webp', 'Il marchio', 'Via i pallini, resta solo la forma: bianca su fondo verde. Dal 1975 è il simbolo della Regione Lombardia.']];
  f.innerHTML = `<div class="wb"><div class="rosa">${ST.map((s, i) => `${i ? '<span class="ar">→</span>' : ''}<figure data-i="${i}"><img src="${I(s[0])}" alt="${s[1]}"><figcaption>${i + 1}. ${s[1]}</figcaption></figure>`).join('')}</div>
    <p class="wnote msg"></p><div class="wbtns"><button class="btn f pl">Guarda la trasformazione</button></div></div>`;
  let k = 0, tm = 0;
  const set = i => { k = i; f.querySelectorAll('.rosa figure').forEach((x, j) => x.classList.toggle('on', j === i)); f.querySelector('.msg').textContent = ST[i][2]; };
  const auto = () => { clearTimeout(tm); set(0); tm = setTimeout(() => { set(1); tm = setTimeout(() => set(2), 2600); }, 2600); };
  f.querySelector('.rosa').addEventListener('click', e => { const x = e.target.closest('figure[data-i]'); if (x && ST[+x.dataset.i]) { clearTimeout(tm); set(+x.dataset.i); } });
  f.querySelector('.pl').onclick = auto;
  set(0);
  return { enter: auto, leave: () => clearTimeout(tm) };
};

/* ---------- Stonehenge e il solstizio ---------- */
W.solstice = f => {
  const N = ['N'];
  f.innerHTML = `<div class="wb hgw"><div class="hgv"><div class="mload">Carico il diorama…</div><span class="hgl hgn">N</span></div>
    <span class="hgl hgt"></span><div class="hgc"><div class="wbtns"><button class="btn" data-st="1" aria-pressed="true">Com’è oggi</button><button class="btn" data-st="0" aria-pressed="false">Ricostruiscilo</button>
    <span class="hgs"></span><button class="btn" data-day="0" aria-pressed="true">21 giugno</button><button class="btn" data-day="1" aria-pressed="false">21 dicembre</button><button class="btn" data-sun="s">Alba, 21 giugno</button><button class="btn" data-sun="w">Tramonto, 21 dicembre</button></div>
    <p class="wnote msg"></p><p class="wnote hgr"></p></div></div>`;
  const host = f.querySelector('.hgv'), msg = f.querySelector('.msg'), hr = f.querySelector('.hgr'); let v = null, want = false;
  const onHit = n => { hr.innerHTML = n === 'il prato' ? 'Il raggio di sole arriva sul prato.' : 'Il raggio di sole tocca <b>' + n + '</b>.'; };
  const dirName = a => ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-ovest', 'ovest', 'nord-ovest'][Math.round(a / 45) % 8];
  const onSun = (a, e, t, d) => { const S1 = d === 0 && t < .07, S2 = d === 1 && t > .93;
    msg.innerHTML = S1 ? '<b>Alba del 21 giugno, il giorno più lungo.</b> Il sole sorge a nord-est, appena a sinistra della Pietra del tallone: il raggio corre lungo il viale, passa tra le pietre del cerchio e arriva fino al centro.'
      : S2 ? '<b>Tramonto del 21 dicembre, il giorno più corto.</b> Il sole tramonta a sud-ovest, dalla parte opposta, sullo stesso asse: il raggio passa nella fessura del Grande Trilite e arriva al centro. Se il monumento è in rovina, il trilite caduto lo blocca.'
      : d === 0 ? `<b>21 giugno:</b> il sole sorge a nord-est, sale alto verso sud e tramonta a nord-ovest. Ora è a <b>${dirName(a)}</b>. Trascina il sole lungo i puntini.`
      : `<b>21 dicembre:</b> il sole sorge a sud-est, resta basso verso sud e tramonta a sud-ovest. Ora è a <b>${dirName(a)}</b>. Trascina il sole lungo i puntini.`;
    f.querySelectorAll('[data-sun]').forEach(b => b.setAttribute('aria-pressed', b.dataset.sun === 's' ? S1 : S2));
    f.querySelectorAll('[data-day]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.day === d)); };
  const mk = () => { if (v) return; if (!window.HENGE) { if (!mk.on) { mk.on = 1; const s = document.createElement('script'); s.type = 'module'; s.src = 'stonehenge.js'; document.head.append(s); } return; } host.querySelector('.mload').remove(); v = HENGE.mount(host, { labels: [...host.querySelectorAll('.hgn')], onSun, onHit }); if (want) v.start(); };
  addEventListener('henge-ready', () => want && mk());
  f.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { if (!v) return; v.setState(+b.dataset.st); b.textContent = b.dataset.st === '0' ? 'Ricostruiscilo' : 'Com’è oggi'; f.querySelectorAll('[data-st]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  f.querySelectorAll('[data-sun]').forEach(b => b.onclick = () => v && (b.dataset.sun === 's' ? v.setSun(0, 0, 0) : v.setSun(1, 1, 1)));
  f.querySelectorAll('[data-day]').forEach(b => b.onclick = () => v && v.setDay(+b.dataset.day));
  return { enter: () => { want = true; mk(); v && v.start(); }, leave: () => { want = false; v && v.stop(); }, resize: () => v && v.resize() };
};

/* ---------- glossario a carte ---------- */
W.gloss = f => {
  const G = [['pittura_rupestre', 'Pittura rupestre', 'Immagine dipinta sulla roccia, di solito dentro le grotte, con colori presi dalla natura. Esempi: Chauvet, Altamira.'],
    ['graffito_rupestre', 'Graffito rupestre', 'Figura incisa sulla roccia picchiettando o graffiando con una pietra o un metallo, spesso all’aperto. Esempio: Val Camonica.'],
    ['venere_preistorica', 'Venere preistorica', 'Statuina femminile dalle forme abbondanti: forse un simbolo di fertilità. Esempio: Willendorf.'],
    ['statua_stele', 'Statua-stele', 'Lastra di pietra piantata nel terreno, con una figura umana scolpita a bassorilievo. Esempio: Lunigiana.'],
    ['megalitismo', 'Megalitismo', 'Costruire con enormi blocchi di pietra appena sbozzati. Dal greco mega, “grande”, e lithos, “pietra”.'],
    ['menhir', 'Menhir', 'Una grande pietra allungata piantata in verticale. In bretone vuol dire “pietra lunga”.'],
    ['piedritto', 'Piedritto', 'Pietra verticale che, insieme a un’altra, sostiene un elemento orizzontale.'],
    ['architrave', 'Architrave', 'La pietra orizzontale appoggiata sopra due piedritti.'],
    ['dolmen', 'Dolmen', 'Due o più piedritti con sopra una grande lastra: una “tavola di pietra”. Spesso era una tomba.'],
    ['cromlech', 'Cromlech', 'Menhir disposti in cerchio, a volte insieme a dei dolmen: forse un luogo sacro e un osservatorio del cielo.']];
  const GI = { pittura_rupestre: 'n/altamira_bisonti.webp', graffito_rupestre: 'n/vc_cervo.webp', venere_preistorica: 'b_willendorf.webp', statua_stele: 'n/stele_museo.webp', megalitismo: 'b_carnac.webp', menhir: 'p/p160.webp', dolmen: 'b_poulnabrone.webp', cromlech: 'p/p162.webp' };
  f.innerHTML = `<div class="gl gl2">${G.map(g => `<button class="card" aria-label="${g[1]}"><div><div class="fr"><img src="${I(GI[g[0]] || 'b_g_' + g[0] + '.webp')}" alt="" loading="lazy"><b>${g[1]}</b></div><div class="bk"><b>${g[1]}</b><p>${g[2]}</p></div></div></button>`).join('')}</div>`;
  f.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) c.classList.toggle('fl'); });
  const gl = f.querySelector('.gl');
  const resize = () => { const Wd = gl.clientWidth - 24, Ht = gl.clientHeight - 24; if (!Wd) return;
    const cols = Wd < 560 ? 2 : 5;
    gl.style.gridTemplateColumns = `repeat(${cols},minmax(0,1fr))`; };
  return { resize, enter: resize };
};

const eh = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/* ---------- galleria delle Veneri, Willendorf al centro ---------- */
W.venus = (f, m) => {
  if (m.nofr) f.classList.add('nofr');
  const V = m.v || [], e = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  f.innerHTML = `<div class="vg">${V.map((v, i) => `<button class="vgi" data-i="${i}" title="${e(v[1])}" aria-label="${e(v[1])}"><img src="${I(v[0])}" alt="" loading="lazy"></button>`).join('')}</div>
    <div class="vgz" hidden><button class="vgx" aria-label="Chiudi">×</button><img alt=""><div><b></b><small></small><p></p></div></div>`;
  const vg = f.querySelector('.vg'), B = [...vg.children], z = f.querySelector('.vgz');
  const ar = V.map(v => (typeof R !== 'undefined' && R[v[0]]) || .5);
  const wt = V.map(v => [.72, 1.12, 1.5, 1.25][v[4]] || .72);           /* altezza relativa: piccola, media, centrale, famosa */
  let rnd; const seed = n => { let x = n; rnd = () => (x = (x * 16807) % 2147483647) / 2147483647; };
  function pack(Wd, Ht, k, out) {
    const pad = Math.max(4, Wd * .006), boxes = [];
    const ci = V.findIndex(v => v[4] === 2), ch = Math.min(Ht * .78, Wd * .42 / ar[ci], Ht * .5 + Wd * .1), cw = ch * ar[ci];
    const cb = [(Wd - cw) / 2, (Ht - ch) / 2 - Ht * .01, cw, ch]; boxes.push(cb); out[ci] = cb;
    const order = V.map((_, i) => i).filter(i => i !== ci).sort((a, b) => wt[b] - wt[a] || a - b);
    seed(7);
    const step = Math.max(6, Math.round(Math.min(Wd, Ht) / 70));
    for (const i of order) {
      const h = Math.min(Ht - 2 * pad, k * wt[i]), w = h * ar[i];
      const side = (order.indexOf(i) % 2 ? 1 : -1), tx = Wd / 2 + side * (cw / 2 + (Wd - cw) / 4) * (.5 + rnd()), ty = Ht * (.2 + .6 * rnd());
      let best = null, bd = 1e18;
      for (let y = pad; y + h <= Ht - pad; y += step) for (let x = pad; x + w <= Wd - pad; x += step) {
        let ok = true; for (const b of boxes) if (x < b[0] + b[2] + pad && x + w + pad > b[0] && y < b[1] + b[3] + pad && y + h + pad > b[1]) { ok = false; break; }
        if (!ok) continue;
        const d = (x + w / 2 - tx) ** 2 * .5 + (y + h / 2 - ty) ** 2; if (d < bd) { bd = d; best = [x, y, w, h]; }
      }
      if (!best) return false; boxes.push(best); out[i] = best;
    }
    return true;
  }
  function layout() {
    const Wd = vg.clientWidth, Ht = vg.clientHeight; if (!Wd || !Ht) return;
    const ci = Math.max(0, V.findIndex(v => v[4] === 2)), wa = i => wt[i] * ar[i];
    const ord = V.map((_, i) => i).filter(i => i !== ci).sort((a, b) => wt[b] - wt[a] || a - b);
    const gx = Wd * .014, gy = Ht * .05; let best = null;
    for (let R = 1; R <= 3; R++) {
      const rows = Array.from({ length: R }, () => []), tw = Array(R).fill(0);
      rows[0].push(ci); tw[0] = wa(ci) * 1.6;
      ord.forEach(i => { let r = 0; for (let q = 1; q < R; q++) if (tw[q] < tw[r]) r = q; rows[r].push(i); tw[r] += wa(i); });
      /* in ogni riga: le più grandi al centro, poi a destra e a sinistra */
      const ar2 = rows.map((row, r) => { const s = [...row].sort((a, b) => (b === ci) - (a === ci) || wt[b] - wt[a]), out = [];
        s.forEach((i, k) => k % 2 ? out.unshift(i) : out.push(i)); return out; });
      let k = Infinity;
      ar2.forEach(row => { const sw = row.reduce((t, i) => t + wa(i), 0); k = Math.min(k, (Wd * .97 - gx * (row.length - 1)) / sw); });
      const th = ar2.reduce((t, row) => t + Math.max(...row.map(i => wt[i])), 0);
      k = Math.min(k, (Ht * .95 - gy * (R - 1)) / th);
      if (!best || k > best.k) best = { k, rows: ar2 };
    }
    const { k, rows } = best, rh = rows.map(row => k * Math.max(...row.map(i => wt[i])));
    let y = (Ht - rh.reduce((t, h) => t + h, 0) - gy * (rows.length - 1)) / 2;
    const pos = [];
    rows.forEach((row, r) => { const w = row.reduce((t, i) => t + k * wa(i), 0) + gx * (row.length - 1); let x = (Wd - w) / 2;
      row.forEach(i => { const h = k * wt[i], ww = h * ar[i]; pos[i] = [x, y + rh[r] - h, ww, h]; x += ww + gx; }); y += rh[r] + gy; });
    B.forEach((b, i) => { const r = pos[i]; b.style.display = ''; b.style.left = r[0] + 'px'; b.style.top = r[1] + 'px'; b.style.width = r[2] + 'px'; b.style.height = r[3] + 'px'; });
  }
  vg.addEventListener('click', ev => { const b = ev.target.closest('.vgi'); if (!b) return; const v = V[+b.dataset.i];
    z.querySelector('img').src = I(v[0]); z.querySelector('b').textContent = v[1]; z.querySelector('small').textContent = v[2] || ''; z.querySelector('p').textContent = v[3]; z.hidden = false; });
  z.addEventListener('click', () => z.hidden = true);
  new ResizeObserver(() => requestAnimationFrame(layout)).observe(vg);
  return { enter: layout, resize: layout, leave: () => z.hidden = true };
};
/* ---------- carte di ripasso (domanda davanti, risposta dietro) ---------- */
W.recap = (f, m) => {
  const C = m.cards || [];
  f.innerHTML = `<label class="rcf"><input type="checkbox"> Solo i contenuti del libro</label><div class="gl rc">${C.map(c => `<button class="card" data-lib="${c[3] ? 1 : 0}" aria-label="${eh(c[1])}"><div><div class="fr"><img src="${I(c[0])}" alt="" loading="lazy"><b>${eh(c[1])}</b></div><div class="bk"><b>Risposta</b><p>${eh(c[2])}</p></div></div></button>`).join('')}</div>`;
  f.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) c.classList.toggle('fl'); });
  const gl = f.querySelector('.gl'), cb = f.querySelector('.rcf input'); let n = C.length;
  cb.onchange = () => { gl.querySelectorAll('.card').forEach(c => c.hidden = cb.checked && c.dataset.lib !== '1'); n = gl.querySelectorAll('.card:not([hidden])').length; resize(); };
  const resize = () => { const Wd = gl.clientWidth - 24, Ht = gl.clientHeight - 24; if (!Wd) return;
    const cols = Wd < 560 ? 2 : Math.min(7, Math.max(3, Math.ceil(n / 2)));
    gl.style.gridTemplateColumns = `repeat(${cols},minmax(0,1fr))`; };
  return { resize, enter: () => { gl.querySelectorAll('.card.fl').forEach(c => c.classList.remove('fl')); resize(); } };
};
/* ---------- riassunto: una tappa per capitolo ---------- */
W.summary = (f, m) => {
  const T = m.t || [];
  const first = ci => S.findIndex(s => s.ch === ci);
  const pic = i => { const s = S[i] || {}; const im = (s.m || []).find(x => x.f); return im ? I(im.f) : ''; };
  f.innerHTML = `<div class="sm">${CH.map((c, ci) => { const i = first(ci); return `<button class="smi" data-go="${i}"><img src="${pic(i)}" alt="" loading="lazy"><span><i>${ci + 1}</i><b>${eh(c)}</b><small>${eh(T[ci] || '')}</small></span></button>`; }).join('')}</div>`;
  f.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b && +b.dataset.go >= 0) goSlide(+b.dataset.go); });
  return {};
};
/* ---------- come si alzava un menhir (animazione a tappe) ---------- */
W.menhir = f => {
  const NOTE = ['Il blocco di pietra è appoggiato su tronchi che fanno da rulli. Gli uomini davanti tirano le funi e il menhir scorre in avanti; i tronchi rimasti dietro vengono riportati davanti.',
    'Davanti è stata scavata una buca. Tirando ancora, il menhir supera il bordo e la sua base scivola dentro la buca.',
    'Dall’altra parte della buca gli uomini tirano le funi legate alla cima: il menhir si alza piano piano finché è dritto. Poi la buca viene riempita di pietre e terra, così non cade più.'];
  f.innerHTML = `<div class="wb mhw">${svg('0 30 800 300')}
    <rect x="0" y="250" width="800" height="80" class="mhs"/><path d="M545 250L625 250L615 322L555 322Z" class="mhp"/>
    <g class="fill"></g><g class="rol"></g><g class="st"><path d="M0,-22C30,-27 120,-26 190,-25C225,-24 248,-14 252,0C248,14 226,24 190,25C120,27 30,26 0,22C-4,10 -4,-10 0,-22Z" class="mhst"/><path d="M40,-8C80,-12 140,-6 200,-10M60,10C110,6 170,12 215,6" class="mhln"/></g>
    <g class="rope"></g><g class="ppl"></g>
    </svg><p class="wnote msg"></p>
    <div class="wbtns"><button class="btn" data-k="1">1. Trascinare</button><button class="btn" data-k="2">2. Nella buca</button><button class="btn" data-k="3">3. In piedi</button><button class="btn f pl">▶ Guarda tutto</button></div></div>`;
  const q = s => f.querySelector(s), st = q('.st'), rol = q('.rol'), rope = q('.rope'), ppl = q('.ppl'), fill = q('.fill');
  const L = 250, R0 = [70, 150, 230, 310], lerp = (a, b, k) => a + (b - a) * k, ease = k => k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
  let t = 0, raf = 0;
  /* un uomo che tira una fune verso destra: chino in avanti, la fune dietro, nelle mani */
  const man = (x, ph, op) => { const s1 = Math.sin(ph) * 7, hx = x - 10, hy = 214;
    return { hand: [hx, hy], svg: `<g class="mhm" style="opacity:${op}" transform="translate(${x} 250)">
      <path d="M0,-24L${-10 + s1},0M0,-24L${10 - s1},0"/><path d="M0,-24L13,-44"/><circle cx="18" cy="-52" r="7" class="mhh"/>
      <path d="M11,-41L-10,-36M9,-37L-10,-36"/></g>` }; };
  function draw() {
    const p1 = Math.min(1, t), p2 = Math.max(0, Math.min(1, t - 1)), p3 = Math.max(0, Math.min(1, t - 2));
    let bx = lerp(300, 525, ease(p1)), by = 204, rot = 180;
    if (t > 1) { bx = lerp(525, 585, ease(p2)); by = lerp(204, 300, ease(p2)); rot = lerp(180, 212, ease(p2)); }
    if (t > 2) rot = lerp(212, 270, ease(p3));
    st.setAttribute('transform', `translate(${bx} ${by}) rotate(${rot})`);
    const dx = lerp(300, 525, ease(p1)) - 300;
    rol.style.opacity = t < 1 ? 1 : Math.max(0, 1 - (t - 1) * 2);
    rol.innerHTML = R0.map(x => { const cx = x + dx / 2, a = dx / 11 * 57.3 / 2; return `<g transform="translate(${cx} 239) rotate(${a})"><circle r="11" class="mhr"/><path d="M-11 0H11M0 -11V11" class="mhrl"/></g>`; }).join('');
    const tr = rot * Math.PI / 180, tx = bx + Math.cos(tr) * (L - 6), ty = by + Math.sin(tr) * (L - 6);
    let r = '', pp = '';
    /* fase 1-2: la squadra davanti tira la fune legata alla punta del menhir */
    const o1 = t <= 1.6 ? 1 : Math.max(0, 1 - (t - 1.6) * 3);
    if (o1 > 0) { const walk = t <= 1 ? ease(p1) * 225 : 225 + ease(p2) * 30, base = 300 + walk, ph = (dx + p2 * 60) / 9;
      const ms = [95, 145, 195].map((d, i) => man(base + d, ph + i * 1.3, o1)), pts = [[bx + 4, by]].concat(ms.map(m => m.hand));
      r += `<polyline points="${pts.map(p => p.join(',')).join(' ')}" class="mhro" style="opacity:${o1}"/>`; pp += ms.map(m => m.svg).join(''); }
    /* fase 3: dall'altra parte della buca, la squadra tira la fune legata alla cima */
    const o3 = t >= 1.9 ? Math.min(1, (t - 1.9) * 4) : 0;
    if (o3 > 0) { const back = ease(p3) * 45, ph = p3 * 9;
      const ms = [665, 710, 755].map((x, i) => man(x - 20 + back, ph + i * 1.3, o3)), pts = [[tx, ty]].concat(ms.map(m => m.hand));
      r += `<polyline points="${pts.map(p => p.join(',')).join(' ')}" class="mhro" style="opacity:${o3}"/>`; pp += ms.map(m => m.svg).join(''); }
    rope.innerHTML = r; ppl.innerHTML = pp;
    const of = t > 2.7 ? Math.min(1, (t - 2.7) / .3) : 0;
    fill.innerHTML = of ? [[560, 262], [574, 276], [604, 262], [610, 286], [566, 300], [600, 306], [571, 316], [606, 318]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${7 + i % 3 * 2}" class="mhf" style="opacity:${of}"/>`).join('') : '';
    const k = t < 1 ? 0 : t < 2 ? 1 : 2; q('.msg').textContent = NOTE[k];
    f.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === Math.min(3, Math.max(1, Math.ceil(t - 1e-6)))));
  }
  function go(to, from) {
    cancelAnimationFrame(raf); if (from != null) t = from; const a = t, t0 = performance.now(), dur = Math.max(400, Math.abs(to - a) * 2800);
    const step = n => { const k = Math.min(1, (n - t0) / dur); t = a + (to - a) * k; draw(); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  }
  f.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = +b.dataset.k; go(k, k - 1); });
  q('.pl').onclick = () => go(3, 0);
  draw();
  return { enter: () => { cancelAnimationFrame(raf); t = 0; draw(); }, leave: () => cancelAnimationFrame(raf) };
};

/* ---------- mappe: si ingrandiscono a tutto schermo ---------- */
let MZ = null;
function closeMapZoom() { if (MZ) { MZ.hidden = true; MZ.querySelector('.mzh').replaceChildren(); } }
function openMapZoom(m) {
  if (!MZ) {
    MZ = document.createElement('div'); MZ.id = 'mapz'; MZ.hidden = true;
    MZ.innerHTML = '<div class="mzh"></div><button class="zx mzx" aria-label="Chiudi"><svg viewBox="0 0 20 20"><path d="M4 4l12 12M16 4L4 16" stroke="#fff" stroke-width="2.4"/></svg></button><p class="mzc"></p>';
    document.body.append(MZ);
    MZ.querySelector('.mzx').onclick = closeMapZoom;
    MZ.addEventListener('click', e => { if (e.target === MZ) closeMapZoom(); });
    addEventListener('keydown', e => { if (MZ && !MZ.hidden) { if (e.key === 'Escape') closeMapZoom(); e.stopImmediatePropagation(); } }, true);
  }
  const h = MZ.querySelector('.mzh'), host = document.createElement('div'); host.style.cssText = 'position:absolute;inset:0'; h.replaceChildren(host);
  MZ.querySelector('.mzc').textContent = m.c || ''; MZ.hidden = false;
  requestAnimationFrame(() => { const mp = WorldMap(host, { points: m.points, views: m.views, start: m.start || 'z', pianta: m.citta && typeof PIANTE === 'object' ? PIANTE[m.citta] : null, onGo: t => { const i = S.findIndex(s => s.h === t); if (i >= 0) { closeMapZoom(); goSlide(i); } } }); mp.view(m.start || 'z', 0); });
}

/* ---------- Mappa della Preistoria: una scheda per slide ---------- */
let _mapSrc = null;
let _mapLoad = null;
const mapSrc = () => _mapSrc;
W.mappa = (f, m) => {
  f.classList.add('mpw'); f.innerHTML = '<div class="mpl">Carico la mappa…</div>';
  let fr = null, active = false;
  const theme = () => { try { const d = fr.contentDocument.documentElement, t = document.documentElement.dataset.theme; if (t) d.dataset.theme = t; else delete d.dataset.theme; } catch (e) {} };
  const enter = () => { if (!active) return; if (fr) { theme(); return; }
    if (_mapSrc == null) {
      _mapLoad ||= fetch('mappa.html').then(r => {
        if (!r.ok) throw Error(String(r.status));
        return r.text();
      }).then(html => { _mapSrc = html; });
      _mapLoad.then(enter).catch(() => {
        _mapLoad = null;
        if (active) f.querySelector('.mpl').textContent = 'Mappa non disponibile. Controlla la connessione e riapri la slide.';
      });
      return;
    }
    fr = document.createElement('iframe'); fr.title = m.c || 'Mappa'; fr.onload = theme;
    fr.srcdoc = mapSrc().replace('<head>', '<head><script>window.__TAB=' + JSON.stringify(m.tab) + ';document.documentElement.classList.add("emb")<\/script><style>.emb .tabs{display:none}.emb .wrap{padding-top:12px}.emb .sub{display:none}.emb h1{font-size:30px}.emb header{margin-bottom:10px}.emb .hint{display:none}</style>').replace('</body>', '<script>{const fit=()=>{const m=document.getElementById(\'map\');if(m)m.style.height=Math.max(300,innerHeight-m.getBoundingClientRect().top-scrollY-14)+\'px\'};fit();addEventListener(\'resize\',fit);addEventListener(\'load\',fit)}<\/script></body>');
    f.append(fr);
    const bt = document.createElement('button'); bt.className = 'wmx'; bt.textContent = '⤢'; bt.title = 'Schermo intero'; bt.setAttribute('aria-label', 'Mappa a schermo intero');
    bt.onclick = () => window.apriMedia(fr);
    f.append(bt);
  };
  return {
    enter() { active = true; enter(); },
    leave() {
      active = false;
      fr?.remove();
      fr = null;
      f.querySelector('.wmx')?.remove();
    }
  };
};
/* ---------- modelli 3D (il visore è in viewer3d.js) ---------- */
/* il visore 3D (three.js, ~600 KB) si scarica solo quando serve */
const loadV3D = () => { if (loadV3D.on) return; loadV3D.on = 1; const s = document.createElement('script'); s.type = 'module'; s.src = 'viewer3d.js'; s.onerror = () => {
    loadV3D.on = 0;
    document.querySelectorAll('.slide.on .mload').forEach(l => l.textContent = 'Visore 3D non disponibile.');
  }; document.head.append(s); };
W.model = (f, m) => {
  if (m.pending) { f.innerHTML = `<div class="mpend">${m.pl || 'Qui andrà il modello 3D'}</div>`; const el = f.firstChild;
    const pos = () => { if (!f.dataset.cx) return; const W = f.clientWidth || 1, H = f.clientHeight || 1, rh = +f.dataset.rh * .9, cy = +f.dataset.cy;
      el.style.left = f.dataset.cx * 100 + '%'; el.style.width = Math.min(f.dataset.rw * 80, rh * H * .62 / W * 100) + '%'; el.style.top = (cy - rh / 2) * 100 + '%'; el.style.bottom = 'auto'; el.style.height = rh * 100 + '%'; }; return { enter: pos, resize: pos }; }
  const mak = m.model === 'makapansgat';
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
  const mount = () => { if (v) return; if (!window.V3D) { loadV3D(); return; } v = V3D.mount(box, MODELS[m.model], { pebble: mak, museum: ['willendorf', 'lionman', 'hohlefels'].includes(m.model), onProgress: p => { const l = box.querySelector('.mload'); if (l) l.textContent = p < 1 ? `Carico il modello 3D… ${Math.round(p * 100)}%` : ''; } }); if (want) v.start(); center(); };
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

