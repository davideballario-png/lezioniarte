/* Widget propri della lezione (si aggiungono a quelli della Preistoria) */
{
const _st=document.createElement("style");_st.textContent=":root{\n  --shadow:light-dark(0 2px 10px rgba(40,30,20,.16),0 2px 12px rgba(0,0,0,.55));\n  --yel:#efc000;--blu:#1f4fa3;--red:#d12a1e;\n  --ff-t:Futura,\"Futura PT\",\"Jost\",\"Century Gothic\",sans-serif;\n  --ff-b:\"Helvetica Neue\",Helvetica,Arial,sans-serif;\n  --barH:48px}\n.m.w [hidden]{display:none !important}\n.m.w button{font:inherit;color:inherit;cursor:pointer}\n.m.w img{user-select:none;-webkit-user-drag:none}\n.m.w .lesson{font-weight:600;font-size:16px;letter-spacing:.02em;white-space:nowrap}\n.m.w .lesson::before{content:\"\";display:inline-block;width:10px;height:10px;background:var(--och);margin-right:8px;vertical-align:0}\n.m.w .chip{border:1px solid var(--line);background:var(--card);border-radius:20px;padding:5px 11px;font-size:13px;font-family:var(--ff-t);display:inline-flex;align-items:center;gap:6px}\n.m.w .chip:hover{border-color:var(--och)}\n.m.w .chip img{height:22px;border-radius:2px}\n.m.w .chip.off{opacity:.65;cursor:default}\n.m.w #count{font-size:14px;color:var(--mut);font-variant-numeric:tabular-nums;white-space:nowrap}\n.m.w 50%{box-shadow:0 0 0 8px color-mix(in srgb,var(--och) 25%,transparent)}\n.m.w .sh{flex:none;margin-bottom:10px}\n.m.w .kick{font-family:var(--ff-t);font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--och);font-weight:500}\n.m.w from{opacity:0;transform:translateY(6px)}\n.m.w to{opacity:1;transform:none}\n.m.w .pic{position:relative;cursor:zoom-in}\n.m.w .pic img,.m.w .pic video{display:block;width:100%;height:100%;object-fit:contain;box-shadow:var(--shadow);background:var(--card)}\n.m.w .pic video{cursor:default;background:#000}\n.m.w .num{position:absolute;top:6px;left:6px;width:24px;height:24px;border-radius:50%;background:var(--och);color:#fff;font:600 13px/24px var(--ff-t);text-align:center;display:none;z-index:2}\n.m.w .one1 .num{display:none !important}\n.m.w .open{flex-direction:row;align-items:center;gap:clamp(16px,4vw,60px);padding:clamp(14px,3vh,40px) clamp(16px,5vw,80px)}\n.m.w .omedia{flex:1.15;align-self:stretch;position:relative;min-width:0}\n.m.w .omedia img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;cursor:zoom-in;filter:drop-shadow(0 3px 10px rgba(0,0,0,.2));animation:fin .6s ease}\n.m.w .otext{flex:1;min-width:0;position:relative}\n.m.w .otext h1{font-family:var(--ff-t);font-weight:500;font-size:clamp(34px,5.4vw,78px);line-height:1;margin:8px 0 14px;letter-spacing:-.01em}\n.m.w .otext p{font-size:clamp(16px,1.6vw,22px);line-height:1.45;margin:0;max-width:34em}\n.m.w .otext .ocap{font-size:13px;color:var(--mut);margin-top:16px}\n.m.w .otext .ocap b{color:var(--och)}\n.m.w .deco{display:grid;grid-template-columns:3fr 1fr 2fr;grid-template-rows:18px 10px;gap:4px;width:min(240px,60%);margin-bottom:18px;background:var(--ink);border:4px solid var(--ink)}\n.m.w .deco i{background:var(--bg)}\n.m.w .deco i:nth-child(1){background:var(--red)}\n.m.w .deco i:nth-child(3){background:var(--yel)}\n.m.w .deco i:nth-child(5){background:var(--blu)}\n.m.w .ov{position:fixed;inset:0;z-index:50;display:none}\n.m.w .ov.on{display:block}\n.m.w .x{position:absolute;top:10px;right:10px;width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:var(--card);font-size:20px;line-height:1;z-index:5}\n.m.w .x:hover{border-color:var(--och);color:var(--och)}\n.m.w .seg{display:inline-flex;border:1px solid var(--line);border-radius:20px;overflow:hidden}\n.m.w .seg button{border:0;background:var(--card);padding:6px 12px;font-size:14px;font-family:var(--ff-t)}\n.m.w .seg button.on{background:var(--och);color:#fff}\n.m.w .ig{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:10px}\n.m.w .it{border:1px solid var(--line);background:var(--card);border-radius:4px;padding:0;text-align:left;overflow:hidden;display:flex;flex-direction:column}\n.m.w .it:hover{border-color:var(--och)}\n.m.w .it.cur{outline:3px solid var(--och)}\n.m.w .it .th{aspect-ratio:4/3;background:color-mix(in srgb,var(--line) 45%,transparent);display:flex;align-items:center;justify-content:center;overflow:hidden}\n.m.w .it .th img{width:100%;height:100%;object-fit:cover}\n.m.w .it .th .wi{font-family:var(--ff-t);font-size:12px;color:var(--och);letter-spacing:.08em;text-transform:uppercase}\n.m.w .it .tt{font-size:12px;line-height:1.25;padding:6px 7px 7px}\n.m.w .it .tt b{color:var(--och);font-family:var(--ff-t);font-weight:500;margin-right:4px}\n.m.w .zcap{font-size:15px;line-height:1.4;margin:0 0 12px;color:#cfc8bd}\n.m.w .zcap b{color:#ff7a66 !important}\n.m.w .ztx{font-size:16px;line-height:1.5;margin:0 0 14px}\n.m.w .zhl{list-style:none;padding:0;margin:0}\n.m.w .zhl li{margin:0 0 8px}\n.m.w .zhl button{background:none;border:1px solid #3a3530;border-radius:6px;color:inherit;text-align:left;padding:7px 9px;width:100%;display:flex;gap:8px;align-items:flex-start;font-size:14px}\n.m.w .zhl button:hover,.m.w .zhl button.on{border-color:#ff7a66}\n.m.w .hsb{position:absolute;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;border:2px solid #fff;background:#d12a1e;color:#fff;font:600 14px/26px var(--ff-t);text-align:center;box-shadow:0 1px 6px rgba(0,0,0,.6);padding:0}\n.m.w .hsb.on{background:#fff;color:#d12a1e}\n.m.w .zhl i{flex:none;width:22px;height:22px;border-radius:50%;background:#d12a1e;color:#fff;font:600 12px/22px var(--ff-t);text-align:center;font-style:normal}\n.m.w .wbox{position:absolute;inset:0}\n.m.w .wbtn{border:1px solid var(--line);background:var(--card);border-radius:18px;padding:6px 13px;font-size:14px;font-family:var(--ff-t)}\n.m.w .wbtn:hover{border-color:var(--och)}\n.m.w .wbtn.on{background:var(--och);border-color:var(--och);color:#fff}\n.m.w .card2{position:absolute;background:var(--card);border:1px solid var(--line);box-shadow:0 6px 24px rgba(0,0,0,.18);border-radius:6px;padding:10px;z-index:5;width:min(260px,70%)}\n.m.w .card2 img{width:100%;max-height:160px;object-fit:contain;display:block;margin-bottom:6px;background:color-mix(in srgb,var(--line) 30%,transparent)}\n.m.w .card2 h4{font-family:var(--ff-t);font-weight:500;margin:0 0 4px;font-size:16px}\n.m.w .card2 p{margin:0 0 8px;font-size:13.5px;line-height:1.35}\n.m.w .card2 .go{color:var(--och);font-family:var(--ff-t);font-weight:500;background:none;border:0;padding:0;font-size:14px}\n.m.w .card2 .cx{position:absolute;top:4px;right:6px;background:none;border:0;font-size:18px;color:var(--mut)}\n.m.w .tlw{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px}\n.m.w .tlh{display:flex;flex-wrap:wrap;gap:8px;align-items:center}\n.m.w .tlh .sp{flex:1}\n.m.w .tlv{position:relative;flex:1;min-height:160px;border:1px solid var(--line);background:var(--card);border-radius:4px;overflow:hidden;touch-action:none;cursor:grab}\n.m.w .tlv.drag{cursor:grabbing}\n.m.w .tlwar{position:absolute;top:0;bottom:0;background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--mut) 13%,transparent) 0 6px,transparent 6px 12px)}\n.m.w .tlwar span{position:absolute;top:4px;left:4px;font-size:11px;color:var(--mut);white-space:nowrap}\n.m.w .tlp{position:absolute;height:22px;border-radius:11px;color:#fff;font:500 12px/22px var(--ff-t);padding:0 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border:0;text-align:left;box-shadow:0 1px 3px rgba(0,0,0,.2)}\n.m.w .tlax{position:absolute;left:0;right:0;height:1px;background:var(--ink)}\n.m.w .tltk{position:absolute;width:1px;background:var(--ink)}\n.m.w .tltl{position:absolute;font-size:11.5px;color:var(--mut);transform:translateX(-50%);font-variant-numeric:tabular-nums}\n.m.w .tle{position:absolute;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:var(--och);border:2px solid var(--card);padding:0;box-shadow:0 0 0 1px var(--och)}\n.m.w .tlel{position:absolute;font-size:12px;line-height:1.15;white-space:nowrap;color:var(--ink);padding-left:4px;border-left:1px solid var(--och);pointer-events:none}\n.m.w .tlleg{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:12.5px;color:var(--mut)}\n.m.w .tlleg span{display:inline-flex;align-items:center;gap:5px}\n.m.w .tlleg i{width:18px;height:9px;border-radius:5px;display:inline-block}\n.m.w .tlzb{font-size:13.5px;border-left:4px solid var(--och);background:var(--card);padding:6px 10px;display:flex;gap:10px;align-items:center;flex-wrap:wrap}\n.m.w .mapw{position:absolute;inset:0;display:flex;flex-direction:column;gap:6px}\n.m.w .maph{display:flex;gap:6px;flex-wrap:wrap;align-items:center}\n.m.w .mapv{position:relative;flex:1;min-height:0;border:1px solid var(--line);border-radius:4px;overflow:hidden;background:light-dark(#dfe9ee,#17232a);touch-action:none;cursor:grab}\n.m.w .mapv svg{position:absolute;inset:0;width:100%;height:100%}\n.m.w .mapv .land path{fill:light-dark(#f6f2ea,#2b2925);stroke:light-dark(#bdb3a5,#4b463f);vector-effect:non-scaling-stroke;stroke-width:.6}\n.m.w .mapv .sea{fill:light-dark(#dfe9ee,#17232a)}\n.m.w .mapv .pl circle{fill:var(--och);stroke:var(--card);vector-effect:non-scaling-stroke;stroke-width:2;cursor:pointer}\n.m.w .mapv .pl text{font-family:var(--ff-t);fill:var(--ink);paint-order:stroke;stroke:light-dark(#f6f2ea,#2b2925);stroke-width:3px;stroke-linejoin:round;pointer-events:none}\n.m.w .mapv .pl.on circle{fill:var(--ink)}\n.m.w .mapv .lnk{position:absolute;inset:0;pointer-events:none}\n.m.w .mapv .lnk line{stroke:var(--och);stroke-width:2;stroke-dasharray:4 3}\n.m.w .mapz{position:absolute;right:8px;bottom:8px;display:flex;flex-direction:column;gap:4px;z-index:4}\n.m.w .mapz button{width:34px;height:34px;border-radius:6px;border:1px solid var(--line);background:var(--card);font-size:18px}\n.m.w .mapn{font-size:12.5px;color:var(--mut)}\n.m.w .amw{position:absolute;inset:0;background:#1b1a19;border-radius:4px;overflow:hidden}\n.m.w .amw .am{position:absolute;padding:0;border:0;background:none;transition:transform .2s}\n.m.w .amw .am:hover{transform:scale(1.05)}\n.m.w .amw .am img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5))}\n.m.w .amw .hint2{position:absolute;left:12px;bottom:10px;color:#bdb5aa;font-size:13px}\n.m.w .amz{position:absolute;inset:0;background:rgba(15,14,13,.92);display:none;align-items:center;justify-content:center;gap:24px;padding:20px;color:#f0ece4}\n.m.w .amz.on{display:flex}\n.m.w .amz img{max-width:45%;max-height:90%;object-fit:contain}\n.m.w .amz h4{font-family:var(--ff-t);font-weight:500;font-size:clamp(20px,2.4vw,30px);margin:0 0 8px;color:#ff7a66}\n.m.w .amz p{font-size:17px;line-height:1.45;margin:0;max-width:24em}\n.m.w .pow{position:absolute;inset:0;display:flex;gap:20px}\n.m.w .pow .pt{flex:1;display:flex;flex-direction:column;min-width:0;min-height:0}\n.m.w .pow .cols{flex:1;overflow:auto;display:grid;grid-template-columns:1fr 1fr;gap:6px 30px;align-content:start;padding-top:8px}\n.m.w .pow .cols.one{grid-template-columns:1fr}\n.m.w .pow .v{font-size:clamp(13px,1.3vw,17px);line-height:1.45;min-height:1em}\n.m.w .pow .v.vfr{font-style:italic}\n.m.w .pow .v.vit{color:var(--mut)}\n.m.w .pow .cols .hd{font-family:var(--ff-t);color:var(--och);font-size:13px;letter-spacing:.12em;text-transform:uppercase}\n.m.w .siw{position:absolute;inset:0;display:flex;gap:20px}\n.m.w .siw .si{flex:0 0 42%;display:flex;gap:10px;min-height:0}\n.m.w .siw .si figure{flex:1;margin:0;display:flex;flex-direction:column;min-width:0}\n.m.w .siw .si img{flex:1;min-height:0;width:100%;object-fit:contain;cursor:zoom-in}\n.m.w .siw .si figcaption{font-family:var(--ff-t);text-align:center;font-size:14px;padding-top:4px}\n.m.w .siw .sl{flex:1;display:flex;flex-direction:column;gap:10px;min-width:0;overflow:auto}\n.m.w .siw .cols{display:grid;grid-template-columns:1fr 1fr;gap:16px}\n.m.w .siw h4{font-family:var(--ff-t);font-weight:500;font-size:20px;margin:0 0 6px;padding-bottom:4px;border-bottom:3px solid var(--och)}\n.m.w .siw .cols div:nth-child(2) h4{border-color:var(--blu)}\n.m.w .siw ul{margin:0;padding:0;list-style:none}\n.m.w .siw li{font-size:clamp(14px,1.3vw,17px);line-height:1.35;margin:0 0 8px;padding:8px 10px;background:var(--card);border:1px solid var(--line);border-radius:4px;animation:fin .4s ease}\n.m.w .siw .ctr{display:flex;gap:8px;flex-wrap:wrap}\n.m.w .mow{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px}\n.m.w .mow .st{position:relative;flex:1;min-height:0}\n.m.w .mow .st img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .8s}\n.m.w .mow .st img.on{opacity:1}\n.m.w .mow .ct{display:flex;align-items:center;gap:12px;flex-wrap:wrap}\n.m.w .mow input[type=range]{flex:1;min-width:160px;accent-color:var(--och)}\n.m.w .mow .yr{font-family:var(--ff-t);font-weight:600;color:var(--och);font-size:20px;min-width:110px}\n.m.w .mow .tx{font-size:16px;flex-basis:100%;min-height:1.4em}\n.m.w .mow .steps{display:flex;gap:4px;justify-content:space-between;font-size:11px;color:var(--mut)}\n.m.w .popw{position:absolute;inset:0;display:flex;gap:16px}\n.m.w .popw .grid{flex:1;min-width:0;min-height:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:6px;align-content:center;justify-content:center}\n.m.w .popw canvas{width:100%;height:100%;object-fit:contain;cursor:pointer;display:block;outline-offset:2px}\n.m.w .popw canvas.sel{outline:3px solid var(--och)}\n.m.w .popw .side{flex:0 0 250px;display:flex;flex-direction:column;gap:10px;font-size:14px}\n.m.w .popw .pal{display:flex;flex-wrap:wrap;gap:6px}\n.m.w .popw .pal button{width:34px;height:34px;border-radius:50%;border:2px solid var(--line);padding:0}\n.m.w .popw label{display:flex;flex-direction:column;gap:4px}\n.m.w .popw input[type=range]{accent-color:var(--och)}\n.m.w .popw .row{display:flex;gap:8px;align-items:center}\n.m.w .popw input[type=color]{width:44px;height:30px;border:1px solid var(--line);padding:0;background:none}\n.m.w .glw{position:absolute;inset:0;overflow:auto;display:grid;gap:10px;align-content:start}\n.m.w .flip{position:relative;perspective:900px;border:0;padding:0;background:none}\n.m.w .flip .in{position:absolute;inset:0;transition:transform .55s;transform-style:preserve-3d}\n.m.w .flip.on .in{transform:rotateY(180deg)}\n.m.w .flip .fa,.m.w .flip .fb{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border:1px solid var(--line);border-radius:6px;background:var(--card);display:flex;flex-direction:column;overflow:hidden}\n.m.w .flip .fb{transform:rotateY(180deg);padding:10px;justify-content:center;text-align:left;border-top:4px solid var(--och)}\n.m.w .flip .fa img{flex:1;min-height:0;width:100%;object-fit:cover}\n.m.w .flip .fa b,.m.w .flip .fb b{font-family:var(--ff-t);font-weight:500;font-size:clamp(14px,1.25vw,17px);padding:6px 8px;text-align:left}\n.m.w .flip .fb b{padding:0 0 6px;color:var(--och)}\n.m.w .flip .fb span{font-size:clamp(12.5px,1.1vw,15px);line-height:1.35}\n.m.w .rpw{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;gap:12px}\n.m.w .rpw .flip{width:min(640px,100%);flex:1;max-height:380px}\n.m.w .rpw .fa,.m.w .rpw .fb{padding:22px;justify-content:center;align-items:center;text-align:center}\n.m.w .rpw .fa{border-top:4px solid var(--blu)}\n.m.w .rpw .fa span,.m.w .rpw .fb span{font-size:clamp(18px,2.2vw,26px);line-height:1.35;font-family:var(--ff-t)}\n.m.w .rpw .fa small,.m.w .rpw .fb small{position:absolute;top:10px;left:14px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--mut);font-family:var(--ff-t)}\n.m.w .rpw .ct{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center}\n.m.w .rpw .n{font-family:var(--ff-t);min-width:70px;text-align:center;color:var(--mut)}\n.m.w .rsw{position:absolute;inset:0;overflow:auto;display:grid;gap:10px;align-content:start}\n.m.w .rs{border:1px solid var(--line);background:var(--card);border-radius:6px;padding:0;display:flex;text-align:left;overflow:hidden}\n.m.w .rs:hover{border-color:var(--och)}\n.m.w .rs img{width:38%;object-fit:cover;flex:none}\n.m.w .rs div{padding:8px 10px;display:flex;flex-direction:column;gap:3px;min-width:0}\n.m.w .rs b{font-family:var(--ff-t);font-weight:500;color:var(--och);font-size:14px}\n.m.w .rs span{font-size:clamp(12.5px,1.1vw,15px);line-height:1.3}";document.head.append(_st);
const openZoom=m=>window.openZoomM&&window.openZoomM(m);
const _W0=new Set(Object.keys(W));
const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>[...e.querySelectorAll(s)];
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const RM=(()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}})();
const SID={};
S.forEach((s,i)=>{if(s.id)SID[s.id]=i});
const N=S.length;
const LANGS=[["it","Italiano"],["bn","বাংলা"],["ary","الدارجة"],["ar","العربية"],["zh","中文"],["es","Español"],["wo","Wolof"]];
const RTL={ary:1,ar:1};
const BOOK=typeof LIB!=="undefined"?LIB:{};
function capHTML(c){const m=String(c).match(/^([^,.]+)([,.])([\s\S]*)$/);return m?`<b>${esc(m[1])}</b>${m[2]}${esc(m[3])}`:esc(c)}
function img(k,cls){const i=new Image();i.decoding="async";i.alt="";if(cls)i.className=cls;if(IMGS[k])i.src=IMGS[k];return i}
function key(s){return s.id||s.h}
function goId(id){if(id in SID)goSlide(SID[id])}
function fitGrid(box,n,aspect,minW){
  const Wd=box.clientWidth,H=box.clientHeight,gap=10;let best=null;
  for(let c=1;c<=Math.min(n,10);c++){const rows=Math.ceil(n/c);const cw=(Wd-gap*(c-1))/c,chh=(H-gap*(rows-1))/rows;const w=Math.min(cw,chh*aspect);if(!best||w>best.w)best={c,w}}
  let c=best.c,w=best.w;
  if(w<minW){c=Math.max(1,Math.floor((Wd+gap)/(minW+gap)));w=(Wd-gap*(c-1))/c}
  box.style.gridTemplateColumns=`repeat(${c},${w}px)`;box.style.gridAutoRows=(w/aspect)+"px";box.style.justifyContent="center";
}
function card2(host,o){
  const c=el("div","card2");c.dataset.noswipe="";
  c.innerHTML=`<button class="cx" aria-label="Chiudi">×</button>${o.f&&IMGS[o.f]?`<img src="${IMGS[o.f]}" alt="">`:""}<h4>${esc(o.t)}</h4>${o.p?`<p>${esc(o.p)}</p>`:""}${o.go!=null?`<button class="go">Vai alla slide →</button>`:""}`;
  $(".cx",c).addEventListener("click",e=>{e.stopPropagation();c.remove();o.close&&o.close()});
  if(o.go!=null)$(".go",c).addEventListener("click",()=>goId(o.go));
  host.appendChild(c);return c;
}
W.timeline=(f)=>{
  const T=TL;let v0=T.from,v1=T.to;const MIN=6,MAXS=T.to-T.from+4;
  f.innerHTML=`<div class="tlw"><div class="tlh"><span class="mapn">Dal ${T.from} al ${T.to}. Strisce = movimenti · pallini = opere famose · fasce a righe = guerre mondiali. Trascina per scorrere, usa + e − per ingrandire.</span><span class="sp"></span><button class="wbtn" data-z="in" aria-label="Ingrandisci">+</button><button class="wbtn" data-z="out" aria-label="Rimpicciolisci">−</button><button class="wbtn" data-z="all">Tutto</button></div><div class="tlv" data-noswipe></div><div class="tlleg"></div><div class="tlzb"><b>Zoom sulla storia</b><span>Tra il 1905 e il 1916, in soli 11 anni, nascono Fauves, Die Brücke, Cubismo, Futurismo, Astrattismo e Dada!</span><button class="wbtn" data-z="zoom">Guarda da vicino →</button></div></div>`;
  const view=$(".tlv",f),leg=$(".tlleg",f);let card=null;
  T.periods.forEach(p=>{const s=el("span",null,`<i style="background:${p[3]}"></i>${esc(p[2])} (${p[0]}–${p[1]>=2025?"oggi":p[1]})`);leg.appendChild(s)});
  const lanes=[];const lane=T.periods.map(p=>{let l=lanes.findIndex(e=>e+1<=p[0]);if(l<0){l=lanes.length;lanes.push(0)}lanes[l]=p[1];return l});
  function anim(a,b){const s0=v0,s1=v1,t0=performance.now(),D=RM?0:450;const step=t=>{const k=D?Math.min(1,(t-t0)/D):1;const e=k<.5?2*k*k:1-(-2*k+2)**2/2;v0=s0+(a-s0)*e;v1=s1+(b-s1)*e;draw();if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
  function clamp(){let s=v1-v0;if(s<MIN){const c=(v0+v1)/2;v0=c-MIN/2;v1=c+MIN/2;s=MIN}if(s>MAXS){v0=T.from-2;v1=T.to+2;return}if(v0<T.from-2){v1+=T.from-2-v0;v0=T.from-2}if(v1>T.to+2){v0-=v1-T.to-2;v1=T.to+2}}
  function draw(){
    const Wd=view.clientWidth,H=view.clientHeight;if(!Wd)return;
    const X=y=>(y-v0)/(v1-v0)*Wd;
    view.querySelectorAll(":scope>*:not(.card2)").forEach(e=>e.remove());
    const frag=document.createDocumentFragment();
    T.wars.forEach(w=>{const d=el("div","tlwar");d.style.left=X(w[0])+"px";d.style.width=Math.max(2,X(w[1])-X(w[0]))+"px";d.appendChild(el("span",null,esc(w[2])));frag.appendChild(d)});
    const LH=Math.max(22,Math.min(28,(H*.45)/lanes.length));
    T.periods.forEach((p,k)=>{const b=el("button","tlp",esc(p[2]));const x0=X(p[0]),x1=X(Math.min(p[1],T.to));b.style.left=x0+"px";b.style.width=Math.max(10,x1-x0)+"px";b.style.top=(22+lane[k]*LH)+"px";b.style.background=p[3];b.title=`${p[2]} (${p[0]}–${p[1]})`;if(p[4])b.addEventListener("click",ev=>{ev.stopPropagation();showCard({t:`${p[2]} · ${p[0]}–${p[1]>=2025?"oggi":p[1]}`,go:p[4]},x0+10,22+lane[k]*LH+26)});frag.appendChild(b)});
    const ay=22+lanes.length*LH+12;
    const ax=el("div","tlax");ax.style.top=ay+"px";frag.appendChild(ax);
    const span=v1-v0;const st=[1,2,5,10,20,50].find(s=>Wd/(span/s)>=56)||50;
    for(let y=Math.ceil(v0/st)*st;y<=v1;y+=st){const x=X(y);const t=el("div","tltk");t.style.left=x+"px";t.style.top=(ay-4)+"px";t.style.height="9px";frag.appendChild(t);const l=el("div","tltl",String(y));l.style.left=x+"px";l.style.top=(ay+8)+"px";frag.appendChild(l)}
    const levels=[];const maxL=Math.max(1,Math.floor((H-ay-34)/30));
    T.events.map((e,k)=>[e,k]).sort((a,b)=>a[0][0]-b[0][0]).forEach(([e])=>{
      const x=X(e[0]);if(x<-10||x>Wd+10)return;
      const d=el("button","tle");d.style.left=x+"px";d.style.top=(ay-7)+"px";d.title=`${e[0]} · ${e[1]}`;
      d.addEventListener("click",ev=>{ev.stopPropagation();showCard({t:`${e[0]} · ${e[1]}`,f:e[3],go:e[2]},x,ay+10)});
      const lw=e[1].length*6.6+40;let lv=levels.findIndex(r=>r<x-4);if(lv<0&&levels.length<maxL){lv=levels.length;levels.push(-1e9)}
      if(lv>=0&&x+lw<Wd+40){levels[lv]=x+lw;const l=el("div","tlel",`<b>${e[0]}</b> ${esc(e[1])}`);l.style.left=x+"px";l.style.top=(ay+26)+"px";l.style.paddingTop=(lv*30)+"px";frag.appendChild(l)}
      frag.appendChild(d);
    });
    view.appendChild(frag);
  }
  function showCard(o,x,y){if(card)card.remove();card=card2(view,{...o,close:()=>card=null});const cw=card.offsetWidth,chh=card.offsetHeight;card.style.left=Math.max(6,Math.min(view.clientWidth-cw-6,x-cw/2))+"px";card.style.top=Math.max(6,Math.min(view.clientHeight-chh-6,y))+"px"}
  function zoomAt(fac,cx){const Wd=view.clientWidth;const yc=v0+(cx==null?.5:cx/Wd)*(v1-v0);const n0=yc-(yc-v0)*fac,n1=yc+(v1-yc)*fac;v0=n0;v1=n1;clamp();draw()}
  $$("[data-z]",f).forEach(b=>b.addEventListener("click",()=>{const z=b.dataset.z;if(z==="in"){const c=(v0+v1)/2,s=(v1-v0)/1.6;anim(c-s/2,c+s/2)}else if(z==="out"){const c=(v0+v1)/2;let s=Math.min(MAXS,(v1-v0)*1.6);let a=c-s/2,bb=c+s/2;if(a<T.from-2){bb+=T.from-2-a;a=T.from-2}if(bb>T.to+2){a-=bb-T.to-2;bb=T.to+2}anim(a,bb)}else if(z==="all")anim(T.from-2,T.to+2);else anim(1902,1920)}));
  const pts=new Map();let pd=0;
  view.addEventListener("pointerdown",e=>{if(e.target.closest("button,.card2"))return;view.setPointerCapture(e.pointerId);pts.set(e.pointerId,e.clientX);view.classList.add("drag");if(pts.size===2){const a=[...pts.values()];pd=Math.abs(a[0]-a[1])}});
  view.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;const px=pts.get(e.pointerId);
    if(pts.size===1){const dx=e.clientX-px;const dv=-dx/view.clientWidth*(v1-v0);v0+=dv;v1+=dv;clamp();draw()}
    else{pts.set(e.pointerId,e.clientX);const a=[...pts.values()];const d=Math.abs(a[0]-a[1]);if(pd>0&&d>0){const r=view.getBoundingClientRect();zoomAt(pd/d,(a[0]+a[1])/2-r.left)}pd=d;return}
    pts.set(e.pointerId,e.clientX)});
  const up=e=>{pts.delete(e.pointerId);if(!pts.size)view.classList.remove("drag")};view.addEventListener("pointerup",up);view.addEventListener("pointercancel",up);
  view.addEventListener("wheel",e=>{e.preventDefault();const r=view.getBoundingClientRect();zoomAt(e.deltaY>0?1.15:1/1.15,e.clientX-r.left)},{passive:false});
  v0=T.from-2;v1=T.to+2;
  return{enter:draw,resize:draw};
};
function nproj(lo,la){const l=lo*Math.PI/180,p=la*Math.PI/180,p2=p*p,p4=p2*p2;return[180*l*(0.8707-0.131979*p2+p4*(-0.013791+p4*(0.003971*p2-0.001529*p4))),-180*p*(1.007226+p2*(0.015085+p4*(-0.044475+0.028874*p2-0.005916*p4)))]}
const VIEWS={mondo:[-170,-52,180,74],europa:[-11,35.5,41,61.5],italia:[6.3,36.4,18.8,47.2],spagna:[-10,35.6,4.6,44.2]};
function vbOf(v){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<=8;i++)for(let j=0;j<=8;j++){const[x,y]=nproj(v[0]+(v[2]-v[0])*i/8,v[1]+(v[3]-v[1])*j/8);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}return[x0,y0,x1-x0,y1-y0]}
W.mappa=(f,m)=>{
  const pl=m.chs?PLACES.filter(p=>p[3].some(c=>m.chs.includes(c))):PLACES;
  const vs=m.view==="spagna"?["spagna","europa","mondo"]:m.chs?["luoghi","mondo","europa","italia"]:["mondo","europa","italia"];
  f.innerHTML=`<div class="mapw"><div class="maph">${vs.map(v=>`<button class="wbtn" data-v="${v}">${v[0].toUpperCase()+v.slice(1)}</button>`).join("")}<span class="mapn">Tocca un punto rosso · trascina per spostarti · ${pl.length} luoghi</span></div><div class="mapv" data-noswipe><svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"><rect class="sea" x="-700" y="-400" width="1400" height="800"/><g class="land">${MAP.c}</g><g class="pls"></g></svg><svg class="lnk"><line x1="0" y1="0" x2="0" y2="0" style="display:none"/></svg><div class="mapz"><button data-zz="1" aria-label="Ingrandisci">+</button><button data-zz="-1" aria-label="Rimpicciolisci">−</button></div></div></div>`;
  const mv=$(".mapv",f),svg=$("svg",mv),g=$(".pls",svg),ln=$(".lnk line",mv);let vb=[0,0,1,1],card=null,sel=-1,curV=m.chs&&m.view!=="spagna"?"luoghi":m.view||"europa";
  const P=pl.map(p=>nproj(p[2],p[1]));
  const marks=pl.map((p,k)=>{const gg=document.createElementNS("http://www.w3.org/2000/svg","g");gg.setAttribute("class","pl");gg.innerHTML=`<text>${esc(p[0])}</text><circle/>`;gg.addEventListener("click",ev=>{ev.stopPropagation();pick(k)});g.appendChild(gg);return gg});
  function fit(b){const Wd=mv.clientWidth,H=mv.clientHeight;if(!Wd)return;let[x,y,w,h]=b;const a=Wd/H;if(w/h<a){const nw=h*a;x-=(nw-w)/2;w=nw}else{const nh=w/a;y-=(nh-h)/2;h=nh}vb=[x,y,w,h];upd()}
  function setView(v){curV=v;$$("[data-v]",f).forEach(b=>b.classList.toggle("on",b.dataset.v===v));let b;if(v==="luoghi"){const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]);const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);const w=Math.max(14,x1-x0),h=Math.max(10,y1-y0);b=[(x0+x1)/2-w*.62,(y0+y1)/2-h*.62,w*1.24,h*1.24]}else b=vbOf(VIEWS[v]);const pad=b[2]*.04;fit([b[0]-pad,b[1]-pad,b[2]+2*pad,b[3]+2*pad])}
  function scr(k){return[(P[k][0]-vb[0])/vb[2]*mv.clientWidth,(P[k][1]-vb[1])/vb[3]*mv.clientHeight]}
  function upd(){
    svg.setAttribute("viewBox",vb.join(" "));const u=vb[2]/mv.clientWidth;const boxes=[];
    const order=pl.map((p,k)=>k).sort((a,b)=>(b===sel)-(a===sel)||pl[b][3].length-pl[a][3].length);
    order.forEach(k=>{const gg=marks[k];const[x,y]=P[k];const c=gg.lastChild,t=gg.firstChild;c.setAttribute("cx",x);c.setAttribute("cy",y);c.setAttribute("r",(k===sel?9:7)*u);
      t.setAttribute("x",x+9*u);t.setAttribute("y",y+4.5*u);t.setAttribute("font-size",13*u);
      const[sx,sy]=scr(k);const bx=[sx+8,sy-9,sx+12+pl[k][0].length*7.2,sy+9];const vis=sx>-20&&sx<mv.clientWidth+20&&sy>-20&&sy<mv.clientHeight+20;
      const hit=boxes.some(o=>!(bx[2]<o[0]||bx[0]>o[2]||bx[3]<o[1]||bx[1]>o[3]));t.style.display=vis&&(!hit||k===sel)?"":"none";if(vis&&!hit)boxes.push(bx);gg.classList.toggle("on",k===sel)});
    link();
  }
  function link(){if(!card||sel<0){ln.style.display="none";return}const[sx,sy]=scr(sel);const r=card.getBoundingClientRect(),mr=mv.getBoundingClientRect();const cx=r.left-mr.left+(sx<r.left-mr.left?0:r.width),cy=Math.max(r.top-mr.top+10,Math.min(r.bottom-mr.top-10,sy));ln.setAttribute("x1",sx);ln.setAttribute("y1",sy);ln.setAttribute("x2",cx);ln.setAttribute("y2",cy);ln.style.display=""}
  function pick(k){sel=k;const p=pl[k];if(card)card.remove();card=card2(mv,{t:p[0],p:p[4],f:p[6],go:p[5],close:()=>{card=null;sel=-1;upd()}});
    const[sx]=scr(k);card.style.top="8px";if(sx>mv.clientWidth/2){card.style.left="8px"}else{card.style.right="54px"}upd()}
  $$("[data-v]",f).forEach(b=>b.addEventListener("click",()=>setView(b.dataset.v)));
  function zoom(fac,cx,cy){const Wd=mv.clientWidth,H=mv.clientHeight;cx=cx==null?Wd/2:cx;cy=cy==null?H/2:cy;const ux=vb[0]+cx/Wd*vb[2],uy=vb[1]+cy/H*vb[3];let nw=vb[2]*fac;nw=Math.max(8,Math.min(1100,nw));const k=nw/vb[2];vb=[ux-(ux-vb[0])*k,uy-(uy-vb[1])*k,vb[2]*k,vb[3]*k];upd()}
  $$("[data-zz]",f).forEach(b=>b.addEventListener("click",()=>zoom(b.dataset.zz==="1"?1/1.5:1.5)));
  const pts=new Map();let pd=0,moved=0;
  mv.addEventListener("pointerdown",e=>{if(e.target.closest("button,.card2,.pl"))return;mv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);moved=0;if(pts.size===2){const a=[...pts.values()];pd=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])}});
  mv.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;const[px,py]=pts.get(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);
    if(pts.size===1){const u=vb[2]/mv.clientWidth;vb[0]-=(e.clientX-px)*u;vb[1]-=(e.clientY-py)*u;moved+=Math.abs(e.clientX-px)+Math.abs(e.clientY-py);upd()}
    else{const a=[...pts.values()];const d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);const r=mv.getBoundingClientRect();if(pd>0&&d>0)zoom(pd/d,(a[0][0]+a[1][0])/2-r.left,(a[0][1]+a[1][1])/2-r.top);pd=d}});
  const up=e=>{pts.delete(e.pointerId)};mv.addEventListener("pointerup",up);mv.addEventListener("pointercancel",up);
  mv.addEventListener("wheel",e=>{e.preventDefault();const r=mv.getBoundingClientRect();zoom(e.deltaY>0?1.2:1/1.2,e.clientX-r.left,e.clientY-r.top)},{passive:false});
  let started=false;
  return{enter(){setView(curV);started=true},resize(){if(started){const c=[vb[0]+vb[2]/2,vb[1]+vb[3]/2];const w=vb[2];fit([c[0]-w/2,c[1]-vb[3]/2,w,vb[3]])}}};
};
W.amuleti=(f)=>{
  const A=AMULETI;const ci=2;
  f.innerHTML=`<div class="amw" data-noswipe><div class="hint2">Tocca un oggetto per scoprire che cosa simboleggia.</div><div class="amz"><img alt=""><div><h4></h4><p></p></div></div></div>`;
  const box=$(".amw",f),z=$(".amz",f);
  const bs=A.map((a,k)=>{const b=el("button","am");b.setAttribute("aria-label","Oggetto "+(k+1));b.appendChild(img(a.f));b.addEventListener("click",()=>{$("img",z).src=IMGS[a.f];$("h4",z).textContent=a.n;$("p",z).textContent=a.t;z.classList.add("on")});box.appendChild(b);return b});
  z.addEventListener("click",()=>z.classList.remove("on"));
  function lay(){
    const Wd=box.clientWidth,H=box.clientHeight-30;if(!Wd)return;const pad=14;
    const others=A.map((a,k)=>k).filter(k=>k!==ci);
    const place=u=>{const R0=[];const sz=k=>{const r=R[A[k].f]||1;const hh=u*A[k].s*(k===ci?1.7:1);return[hh*Math.sqrt(r),hh/Math.sqrt(r)]};
      const[cw,chh]=sz(ci);R0[ci]={x:Wd/2-cw/2,y:H/2-chh/2,w:cw,h:chh};
      others.forEach((k,j)=>{const[w,h]=sz(k);const th=-Math.PI/2+j*2*Math.PI/others.length+Math.PI/others.length;const ax=Wd/2-w/2-pad,ay=H/2-h/2-pad;if(ax<0||ay<0){R0[k]=null;return}R0[k]={x:Wd/2+ax*Math.cos(th)-w/2,y:H/2+ay*Math.sin(th)-h/2,w,h}});
      return R0};
    const ok=R0=>{if(R0.some(r=>!r))return false;for(let i=0;i<R0.length;i++)for(let j=i+1;j<R0.length;j++){const a=R0[i],b=R0[j];if(a.x<b.x+b.w+pad&&b.x<a.x+a.w+pad&&a.y<b.y+b.h+pad&&b.y<a.y+a.h+pad)return false}return true};
    let lo=10,hi=Math.min(Wd,H);for(let i=0;i<26;i++){const mid=(lo+hi)/2;if(ok(place(mid)))lo=mid;else hi=mid}
    const R0=place(lo);bs.forEach((b,k)=>{const r=R0[k];if(!r)return;Object.assign(b.style,{left:r.x+"px",top:r.y+"px",width:r.w+"px",height:r.h+"px"})});
  }
  return{enter:lay,resize:lay};
};
W.poesia=(f)=>{
  const P=POESIA;
  f.innerHTML=`<div class="pow"><div class="ph"></div><div class="pt"><div class="maph"><button class="wbtn on" data-m="2">Francese e italiano</button><button class="wbtn" data-m="fr">Solo francese</button><button class="wbtn" data-m="it">Solo italiano</button></div><div class="cols"></div></div></div>`;
  const ph=$(".ph",f);const im=img(P.img);im.addEventListener("click",()=>openZoom({f:P.img,c:P.cap}));ph.appendChild(im);ph.appendChild(el("small",null,capHTML(P.cap)));
  const cols=$(".cols",f);
  function draw(mode){cols.className="cols"+(mode==="2"?"":" one");cols.innerHTML="";
    if(mode==="2"){cols.appendChild(el("div","hd","Charles Baudelaire, 1857"));cols.appendChild(el("div","hd","Traduzione italiana"))}else cols.appendChild(el("div","hd",mode==="fr"?"Charles Baudelaire, 1857":"Traduzione italiana"));
    P.fr.forEach((v,i)=>{if(mode!=="it")cols.appendChild(el("div","v vfr",esc(v)||"&nbsp;"));if(mode!=="fr")cols.appendChild(el("div","v vit",esc(P.it[i])||"&nbsp;"))});
    $$("[data-m]",f).forEach(b=>b.classList.toggle("on",b.dataset.m===mode))}
  $$("[data-m]",f).forEach(b=>b.addEventListener("click",()=>draw(b.dataset.m)));
  draw(innerWidth<600?"it":"2");
  return{};
};
W.simili=(f)=>{
  const D=SIMILI;const items=[];D.sim.forEach((t,i)=>{items.push([0,t]);if(D.dif[i])items.push([1,D.dif[i]])});
  f.innerHTML=`<div class="siw"><div class="si"></div><div class="sl"><div class="ctr"><button class="wbtn on" data-a="next">Mostra la prossima →</button><button class="wbtn" data-a="all">Mostra tutto</button><button class="wbtn" data-a="reset">Ricomincia</button></div><div class="cols"><div><h4>Simili</h4><ul></ul></div><div><h4>Diversi</h4><ul></ul></div></div></div></div>`;
  const si=$(".si",f);[D.a,D.b].forEach(x=>{const fg=el("figure");const im=img(x.f);im.addEventListener("click",()=>openZoom(S.flatMap(s=>s.m||[]).find(m=>m.f===x.f)||{f:x.f,c:x.n}));fg.appendChild(im);fg.appendChild(el("figcaption",null,esc(x.n)));si.appendChild(fg)});
  const uls=$$("ul",f);let n=0;
  const show=()=>{if(n>=items.length)return;const[c,t]=items[n++];uls[c].appendChild(el("li",null,esc(t)))};
  $$("[data-a]",f).forEach(b=>b.addEventListener("click",()=>{const a=b.dataset.a;if(a==="next")show();else if(a==="all"){while(n<items.length)show()}else{n=0;uls.forEach(u=>u.innerHTML="")}}));
  return{};
};
W.mondrian=(f)=>{
  const M=MONDRIAN;
  f.innerHTML=`<div class="mow"><div class="st"></div><div class="ct" data-noswipe><button class="wbtn on" data-p>▶ Avvia</button><input type="range" min="0" max="${M.length-1}" step="1" value="0" aria-label="Passaggio"><span class="yr"></span><div class="tx"></div></div></div>`;
  const st=$(".st",f),rg=$("input",f),yr=$(".yr",f),tx=$(".tx",f),pb=$("[data-p]",f);
  const ims=M.map(m=>{const i=img(m.f);i.addEventListener("click",()=>openZoom(S.flatMap(s=>s.m||[]).find(x=>x.f===m.f)||{f:m.f,c:m.t}));st.appendChild(i);return i});
  let k=0,tm=null;
  const set=i=>{k=i;rg.value=i;ims.forEach((im,j)=>im.classList.toggle("on",j===i));yr.textContent=M[i].y;tx.textContent=`${i+1} di ${M.length} · ${M[i].t}`};
  const stop=()=>{clearInterval(tm);tm=null;pb.textContent="▶ Avvia"};
  pb.addEventListener("click",()=>{if(tm){stop();return}pb.textContent="❚❚ Pausa";if(k===M.length-1)set(0);tm=setInterval(()=>{if(k>=M.length-1){stop();return}set(k+1)},2200)});
  rg.addEventListener("input",()=>{stop();set(+rg.value)});
  set(0);
  return{leave:stop};
};
W.pop=(f,m)=>{
  const PAL=[["#f7d000","#ff5fa2","#1b1b1b"],["#3fd0e0","#f6a6c8","#1e1e5a"],["#ff7a00","#8be36a","#2a1608"],["#ff3b3b","#ffd6ea","#111111"],["#9b5de5","#fee440","#00121f"],["#00bbf9","#f15bb5","#1d1d1d"],["#ffffff","#bdbdbd","#000000"],["#2ec4b6","#ffbf69","#3d0c11"]];
  f.innerHTML=`<div class="popw"><div class="grid" data-noswipe></div><div class="side" data-noswipe><div>Tocca un riquadro, poi scegli i suoi colori.</div><div class="pal"></div><div class="row"><label>Luci <input type="color" data-c="0"></label><label>Pelle <input type="color" data-c="1"></label><label>Inchiostro <input type="color" data-c="2"></label></div><label>Quanto inchiostro nero <input type="range" min="40" max="140" value="88" data-t="1"></label><label>Quanta luce <input type="range" min="120" max="230" value="185" data-t="2"></label><button class="wbtn" data-r>Colori a caso</button></div></div>`;
  const grid=$(".grid",f),pal=$(".pal",f);let sel=0,lum=null,cw=0,chh=0;const cfg=[0,1,2,3].map(i=>PAL[i].slice());let t1=88,t2=185;
  const cvs=[0,1,2,3].map(i=>{const c=document.createElement("canvas");c.addEventListener("click",()=>{sel=i;mark()});grid.appendChild(c);return c});
  PAL.forEach(p=>{const b=el("button");b.style.background=`conic-gradient(${p[0]} 0 33%,${p[1]} 0 66%,${p[2]} 0)`;b.setAttribute("aria-label","Tavolozza");b.addEventListener("click",()=>{cfg[sel]=p.slice();paint(sel);mark()});pal.appendChild(b)});
  $$("[data-c]",f).forEach(inp=>inp.addEventListener("input",()=>{cfg[sel][+inp.dataset.c]=inp.value;paint(sel)}));
  $$("[data-t]",f).forEach(inp=>inp.addEventListener("input",()=>{if(inp.dataset.t==="1")t1=+inp.value;else t2=+inp.value;[0,1,2,3].forEach(paint)}));
  $("[data-r]",f).addEventListener("click",()=>{[0,1,2,3].forEach(i=>{cfg[i]=PAL[Math.floor(Math.random()*PAL.length)].slice();paint(i)});mark()});
  function mark(){cvs.forEach((c,i)=>c.classList.toggle("sel",i===sel));$$("[data-c]",f).forEach(inp=>inp.value=cfg[sel][+inp.dataset.c])}
  const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
  function paint(i){if(!lum)return;const c=cvs[i],x=c.getContext("2d");const d=x.createImageData(cw,chh);const p=cfg[i].map(hex);for(let j=0;j<lum.length;j++){const v=lum[j];const q=v<t1?p[2]:v<t2?p[1]:p[0];d.data[j*4]=q[0];d.data[j*4+1]=q[1];d.data[j*4+2]=q[2];d.data[j*4+3]=255}x.putImageData(d,0,0)}
  const src=new Image();src.onload=()=>{const r=src.width/src.height;cw=360;chh=Math.round(cw/r);const o=document.createElement("canvas");o.width=cw;o.height=chh;const ox=o.getContext("2d");ox.drawImage(src,0,0,cw,chh);const dd=ox.getImageData(0,0,cw,chh).data;lum=new Float32Array(cw*chh);
    for(let j=0;j<lum.length;j++)lum[j]=.3*dd[j*4]+.59*dd[j*4+1]+.11*dd[j*4+2];
    // leggera sfocatura per macchie più "stampate"
    const b=new Float32Array(lum.length);for(let y=0;y<chh;y++)for(let xx=0;xx<cw;xx++){let s=0,n=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const yy=y+dy,x2=xx+dx;if(yy>=0&&yy<chh&&x2>=0&&x2<cw){s+=lum[yy*cw+x2];n++}}b[y*cw+xx]=s/n}lum=b;
    cvs.forEach(c=>{c.width=cw;c.height=chh});[0,1,2,3].forEach(paint);mark();size()};
  src.src=IMGS[m.f];
  function size(){if(!cw)return;const gw=grid.clientWidth,gh=grid.clientHeight;const r=cw/chh;let w=(gw-6)/2,h=w/r;if(h>(gh-6)/2){h=(gh-6)/2;w=h*r}grid.style.gridTemplateColumns=`${w}px ${w}px`;grid.style.gridTemplateRows=`${h}px ${h}px`}
  return{resize:size,enter:size};
};
W.glossario=(f)=>{
  const g=el("div","glw");f.appendChild(g);
  GLOS.forEach(x=>{const b=el("button","flip");b.innerHTML=`<div class="in"><div class="fa"><img alt=""><b>${esc(x.t)}</b></div><div class="fb"><b>${esc(x.t)}</b><span>${esc(x.d)}</span></div></div>`;const im=$("img",b);im.src=IMGS[x.f]||"";b.addEventListener("click",()=>b.classList.toggle("on"));g.appendChild(b)});
  const lay=()=>fitGrid(g,GLOS.length,.8,130);
  return{enter:lay,resize:lay};
};
W.ripasso=(f)=>{
  let order=QUIZ.map((q,i)=>i),k=0;
  f.innerHTML=`<div class="rpw"><button class="flip"><div class="in"><div class="fa"><small>Domanda</small><span></span></div><div class="fb"><small>Risposta</small><span></span></div></div></button><div class="ct"><button class="wbtn" data-a="-1" aria-label="Precedente">‹</button><span class="n"></span><button class="wbtn" data-a="1" aria-label="Successiva">›</button><button class="wbtn" data-a="mix">Mescola</button></div><div class="mapn">Tocca la carta per vedere la risposta.</div></div>`;
  const c=$(".flip",f);
  const show=()=>{const q=QUIZ[order[k]];c.classList.remove("on");$(".fa span",c).textContent=q[0];setTimeout(()=>{$(".fb span",c).textContent=q[1]},RM?0:250);$(".n",f).textContent=`${k+1} / ${QUIZ.length}`};
  c.addEventListener("click",()=>c.classList.toggle("on"));
  $$("[data-a]",f).forEach(b=>b.addEventListener("click",()=>{const a=b.dataset.a;if(a==="mix"){order.sort(()=>Math.random()-.5);k=0}else k=(k+ +a+QUIZ.length)%QUIZ.length;show()}));
  show();return{};
};
W.riassunto=(f)=>{
  const g=el("div","rsw");f.appendChild(g);
  SUMMARY.forEach(([ci,im,t])=>{const b=el("button","rs");b.innerHTML=`<img alt=""><div><b>${ci}. ${esc(CH[ci])}</b><span>${esc(t)}</span></div>`;$("img",b).src=IMGS[im]||"";b.addEventListener("click",()=>{const i=S.findIndex(s=>s.ch===ci&&s.sec);if(i>=0)goSlide(i)});g.appendChild(b)});
  const lay=()=>fitGrid(g,SUMMARY.length,2.3,260);
  return{enter:lay,resize:lay};
};
/* Mappe nello stile della Preistoria, video */
{
const V={mondo:{id:"mondo",label:"Mondo",b:[-170,-58,190,80]},europa:{id:"europa",label:"Europa",b:[-11,35,32,62]},italia:{id:"italia",label:"Italia",b:[6,36.3,19,47.3]},spagna:{id:"spagna",label:"Spagna",b:[-10,35.5,4.5,44.2]}};
const base=W.worldmap;
W.mappa=(f,m)=>{
  const pl=m.chs?PLACES.filter(p=>p[3].some(c=>m.chs.includes(c))):PLACES;
  const points=pl.map(p=>({lvl:"w",n:p[0],lat:p[1],lon:p[2],t:p[4],go:p[5]&&SID[p[5]]!=null?S[SID[p[5]]].h:null}));
  let views=[];
  if(m.chs&&m.view!=="spagna"){const la=points.map(p=>p.lat),lo=points.map(p=>p.lon);
    const pad=Math.max(1.5,(Math.max(...lo)-Math.min(...lo))*.15);
    views.push({id:"luoghi",label:"Luoghi",b:[Math.min(...lo)-pad,Math.min(...la)-pad*.7,Math.max(...lo)+pad,Math.max(...la)+pad*.7]});}
  if(m.view==="spagna")views.push(V.spagna);
  views=views.concat([V.europa,V.mondo,V.italia].filter(v=>!views.includes(v)));
  return base(f,{points,views,start:views[0].id,c:m.c});
};
W.video=(f,m)=>{
  f.innerHTML=`<video src="${VIDS[m.v]}" controls playsinline preload="metadata" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000"></video>`;
  const v=f.firstChild;v.addEventListener("click",e=>e.stopPropagation());
  return {leave:()=>v.pause()};
};
}

Object.keys(W).forEach(k=>{if(_W0.has(k)||k==="mappa")return;const fn=W[k];W[k]=(f,m,s)=>{const a=fn(f,m,s||{})||{};const sz=()=>[f.clientWidth,f.clientHeight];return Object.assign({},a,{resize:()=>a.resize&&a.resize(...sz()),enter:()=>{a.enter&&a.enter(...sz());a.resize&&a.resize(...sz());}});};});
}
