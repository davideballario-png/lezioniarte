/* Widget propri della lezione (si aggiungono a quelli della Preistoria) */
{
const _st=document.createElement("style");_st.textContent=":root{ --sea:#e3dccf; --land:#d4c8b4;\n  --bar:56px; --ff-h: Futura, \"Futura PT\", Jost, \"Century Gothic\", \"Avenir Next\", sans-serif; --ff-t: \"Helvetica Neue\", Helvetica, Arial, sans-serif}\n.m.w button{font:inherit;color:inherit}\n.m.w a{color:var(--och)}\n.m.w .hf{font-family:var(--ff-h)}\n.m.w #lname{font-family:var(--ff-h);font-weight:600;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:32vw}\n.m.w #book{display:flex;align-items:center;gap:6px;font-family:var(--ff-h);font-size:12px;color:var(--mut);border:1px solid var(--line);border-radius:8px;padding:3px 8px;background:var(--card);cursor:default;white-space:nowrap}\n.m.w #book img{height:34px;border-radius:3px}\n.m.w #book.has{cursor:zoom-in;color:var(--ink)}\n.m.w .sp{flex:1}\n.m.w #cnt{font-family:var(--ff-h);font-size:14px;color:var(--mut);font-variant-numeric:tabular-nums;white-space:nowrap}\n.m.w .pill{font-family:var(--ff-h);font-size:14px;font-weight:500;border:1px solid var(--line);background:var(--card);border-radius:999px;padding:7px 14px;cursor:pointer;white-space:nowrap}\n.m.w .pill:hover{border-color:var(--och);color:var(--och)}\n.m.w .pill.on{background:var(--och);border-color:var(--och);color:var(--bg)}\n.m.w #nextl{font-family:var(--ff-h);font-weight:500;font-size:16px;letter-spacing:.03em;color:var(--och);pointer-events:none}\n.m.w .sl{position:absolute;inset:0;padding:0 18px 6px;display:flex;flex-direction:column}\n.m.w .sl.in{animation:slin .38s ease both}\n.m.w .sl.inb{animation:slinb .38s ease both}\n.m.w from{opacity:0;transform:translateX(24px)}\n.m.w to{opacity:1;transform:none}\n.m.w from{opacity:0;transform:translateX(-24px)}\n.m.w to{opacity:1;transform:none}\n.m.w .sl h2{font-family:var(--ff-h);font-weight:600;font-size:clamp(20px,3.1vw,34px);margin:2px 0 10px;line-height:1.1;text-align:center;letter-spacing:.01em}\n.m.w .sl h2::after{content:\"\";display:block;width:46px;height:3px;background:var(--och);border-radius:2px;margin:7px auto 0;opacity:.85}\n.m.w .it{position:absolute;margin:0;animation:fin .55s ease both;animation-delay:calc(var(--k,0)*110ms)}\n.m.w from{opacity:0;transform:translateY(8px)}\n.m.w to{opacity:1;transform:none}\n.m.w figcaption{font-size:13px;line-height:1.3;color:var(--mut);padding-top:6px;text-align:center;overflow-wrap:anywhere}\n.m.w figcaption b,.m.w .caplist b{color:var(--och);font-family:var(--ff-h);font-weight:600}\n.m.w .caplist{position:absolute;left:0;right:0;bottom:0;overflow:auto;margin:0;padding:6px 4px 4px 28px;font-size:13.5px;line-height:1.35;color:var(--mut);border-top:1px solid var(--line)}\n.m.w .caplist li{margin:0 0 6px}\n.m.w .caplist li::marker{color:var(--och);font-family:var(--ff-h);font-weight:700}\n.m.w .wbox{position:absolute;inset:0}\n.m.w .sec h1{font-family:var(--ff-h);font-weight:600;font-size:clamp(30px,5vw,64px);line-height:1.02;margin:0}\n.m.w .sec .sub{font-family:var(--ff-h);font-size:clamp(15px,1.7vw,22px);color:var(--mut);margin:.4em 0 .8em}\n.m.w #tlangs{display:flex;flex-wrap:wrap;gap:5px;padding:10px 12px;border-bottom:1px solid var(--line)}\n.m.w #tlangs button{border:1px solid var(--line);background:transparent;border-radius:999px;padding:4px 10px;font-size:13.5px;cursor:pointer}\n.m.w #tlangs button.on{background:var(--och);color:var(--bg);border-color:var(--och)}\n.m.w #tbody{padding:12px 16px 16px;overflow:auto}\n.m.w #tbody h3{font-family:var(--ff-h);font-weight:600;margin:0 0 8px;font-size:20px;color:var(--och)}\n.m.w #tbody p{margin:0;font-size:17px;line-height:1.55}\n.m.w #tbody .note{font-size:12px;color:var(--mut);margin-top:10px}\n.m.w #tclose{position:absolute;right:8px;top:8px;border:0;background:transparent;font-size:20px;cursor:pointer;color:var(--mut)}\n.m.w [dir=rtl] p,.m.w [dir=rtl] h3{text-align:right}\n.m.w .ov{position:fixed;inset:0;z-index:40;display:none}\n.m.w .ov.on{display:block}\n.m.w .x{position:absolute;right:12px;top:10px;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:rgba(0,0,0,.45);color:#fff;font-size:22px;cursor:pointer;z-index:5;display:grid;place-items:center}\n.m.w #zimgbox{position:relative;flex:1;overflow:hidden;touch-action:none}\n.m.w #zframe{position:absolute;transform-origin:0 0;transition:transform .55s cubic-bezier(.2,.7,.2,1)}\n.m.w #zframe img{width:100%;height:100%;display:block;user-select:none;-webkit-user-drag:none}\n.m.w .hs{position:absolute;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;border:2px solid #fff;background:var(--och);color:#fff;font-family:var(--ff-h);font-weight:700;font-size:14px;display:grid;place-items:center;cursor:pointer;box-shadow:0 0 0 4px rgba(0,0,0,.25),0 4px 10px rgba(0,0,0,.4);transition:transform .2s}\n.m.w .hs:hover{transform:scale(1.15)}\n.m.w .hs::after{content:\"\";position:absolute;inset:-7px;border-radius:50%;border:2px solid rgba(255,255,255,.6);animation:pulse 2s infinite}\n.m.w from{transform:scale(.8);opacity:1}\n.m.w to{transform:scale(1.5);opacity:0}\n.m.w #zbub{position:absolute;z-index:4;max-width:min(320px,80vw);background:var(--card);color:var(--ink);border-radius:12px;padding:10px 14px 12px;box-shadow:0 12px 30px rgba(0,0,0,.5);display:none;font-size:15px;line-height:1.4}\n.m.w #zbub b{display:block;font-family:var(--ff-h);color:var(--och);font-size:16px;margin-bottom:3px}\n.m.w #zside{width:min(360px,34vw);padding:62px 22px 22px;overflow:auto;border-left:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03)}\n.m.w #zside .zc{font-size:15px;line-height:1.45;color:#d9cdbb}\n.m.w #zside .zc b{color:#f2b38f;font-family:var(--ff-h);font-weight:600;display:block;font-size:19px;margin-bottom:4px;color:#ffd2b8}\n.m.w #zside .zi{font-size:16px;line-height:1.55;margin-top:14px}\n.m.w #zside ol{padding-left:0;list-style:none;margin:18px 0 0}\n.m.w #zside li{display:flex;gap:10px;align-items:flex-start;padding:8px;border-radius:10px;cursor:pointer;font-size:15px;line-height:1.35}\n.m.w #zside li:hover,.m.w #zside li.on{background:rgba(255,255,255,.08)}\n.m.w #zside li span.n{flex:0 0 26px;height:26px;border-radius:50%;background:var(--och);color:#fff;display:grid;place-items:center;font-family:var(--ff-h);font-weight:700;font-size:13px}\n.m.w #zback{position:absolute;left:12px;top:10px;z-index:5;display:none}\n.m.w .themes{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:8px;font-family:var(--ff-h);font-size:14px;color:var(--mut)}\n.m.w .wtxt{font-size:14px;color:var(--mut);line-height:1.4}\n.m.w .wbtn{font-family:var(--ff-h);font-size:13.5px;border:1px solid var(--line);background:var(--card);border-radius:999px;padding:6px 12px;cursor:pointer}\n.m.w .wbtn:hover{border-color:var(--och);color:var(--och)}\n.m.w .wbtn.on{background:var(--och);color:var(--bg);border-color:var(--och)}\n.m.w .card{background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:0 14px 34px -16px rgba(0,0,0,.5)}\n.m.w .goto{font-family:var(--ff-h);font-weight:500;color:var(--och);cursor:pointer;border:0;background:none;padding:4px 0;font-size:15px}\n.m.w .tl{position:absolute;inset:0;display:flex;flex-direction:column;gap:6px}\n.m.w .tl .top{display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n.m.w .tl .leg{display:flex;gap:12px;flex-wrap:wrap;font-size:12.5px;color:var(--mut)}\n.m.w .tl .leg i{display:inline-block;width:14px;height:10px;border-radius:2px;margin-right:5px;vertical-align:-1px}\n.m.w .tl .sc{position:relative;flex:1;overflow:auto;border:1px solid var(--line);border-radius:10px;background:color-mix(in srgb,var(--card) 70%,transparent)}\n.m.w .tl .inner{position:relative;height:100%}\n.m.w .tl .per{position:absolute;top:0;bottom:0;opacity:.13}\n.m.w .tl .tick{position:absolute;top:0;bottom:0;border-left:1px dashed color-mix(in srgb,var(--ink) 16%,transparent)}\n.m.w .tl .tick span{position:absolute;top:2px;left:3px;font-family:var(--ff-h);font-size:11px;color:var(--mut)}\n.m.w .tl .ev{position:absolute;font-size:11px;line-height:1.1;white-space:nowrap;color:var(--ink);padding-left:5px;border-left:2px solid var(--och)}\n.m.w .tl .ev b{font-family:var(--ff-h);color:var(--och);font-weight:600;margin-right:3px}\n.m.w .tl .life{position:absolute;height:10px;border-radius:5px;background:color-mix(in srgb,var(--ink) 22%,transparent);cursor:pointer}\n.m.w .tl .life span{position:absolute;right:calc(100% + 6px);top:50%;transform:translateY(-50%);font-family:var(--ff-h);font-size:12px;white-space:nowrap;color:var(--ink)}\n.m.w .tl .dot{position:absolute;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;border:2px solid var(--card);cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,.4);transition:transform .15s}\n.m.w .tl .dot:hover,.m.w .tl .dot.on{transform:scale(1.45)}\n.m.w .tl .pop{position:absolute;z-index:3;width:230px;padding:8px;display:none}\n.m.w .tl .pop img{width:100%;height:120px;object-fit:contain;background:color-mix(in srgb,var(--ink) 6%,transparent);border-radius:6px}\n.m.w .tl .pop b{display:block;font-family:var(--ff-h);margin-top:6px;font-size:15px}\n.m.w .tl .pop small{color:var(--mut)}\n.m.w .por{position:absolute;inset:0;display:flex;flex-wrap:wrap;justify-content:center;align-content:safe center;overflow:auto}\n.m.w .por button{border:0;background:none;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;animation:fin .5s both;animation-delay:calc(var(--k)*60ms)}\n.m.w .por .pi{border-radius:50% 50% 46% 46%;background:center 18%/cover no-repeat;box-shadow:0 0 0 3px var(--card),0 0 0 4px var(--line),0 8px 18px -8px rgba(0,0,0,.6);transition:transform .2s}\n.m.w .por button:hover .pi{transform:scale(1.05);box-shadow:0 0 0 3px var(--card),0 0 0 5px var(--och)}\n.m.w .por .pn{font-family:var(--ff-h);font-size:13px;margin-top:8px;text-align:center;line-height:1.15}\n.m.w .por .pm{font-size:11px;color:var(--och);font-family:var(--ff-h);text-transform:uppercase;letter-spacing:.08em;hyphens:manual;line-height:1.15}\n.m.w .por.sm .pn{font-size:11px;margin-top:5px}\n.m.w .por.sm .pm{font-size:8px;letter-spacing:.02em}\n.m.w .por.nomv .pm{display:none}\n.m.w .por.nomv .pn{font-size:10.5px}\n.m.w .map{position:absolute;inset:0;display:flex;flex-direction:column;gap:6px}\n.m.w .map .box{position:relative;flex:1;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--sea);touch-action:none;cursor:grab}\n.m.w .map svg{position:absolute;inset:0;width:100%;height:100%;display:block}\n.m.w .map .land{fill:var(--land);stroke:color-mix(in srgb,var(--ink) 25%,transparent)}\n.m.w .map .bord{fill:none;stroke:color-mix(in srgb,var(--ink) 22%,transparent)}\n.m.w .map .sph{fill:var(--sea);stroke:var(--line)}\n.m.w .map .pt{fill:var(--och);stroke:var(--card);cursor:pointer}\n.m.w .map .pt.sel{fill:#d9542b}\n.m.w .map .lb{font-family:var(--ff-h);fill:var(--ink);paint-order:stroke;stroke:var(--sea);stroke-linejoin:round;pointer-events:none}\n.m.w .map .ln{stroke:var(--och);fill:none}\n.m.w .map .thumb{pointer-events:none}\n.m.w .map .info{position:absolute;right:10px;top:10px;width:min(300px,calc(100% - 20px));max-height:calc(100% - 20px);overflow:auto;padding:12px;display:none;z-index:2;cursor:auto}\n.m.w .map .info h4{margin:0 0 2px;font-family:var(--ff-h);font-size:18px;color:var(--och)}\n.m.w .map .info p{margin:0 0 8px;font-size:13.5px;color:var(--mut)}\n.m.w .map .info .w{display:flex;gap:8px;align-items:center;padding:5px;border-radius:8px;cursor:pointer}\n.m.w .map .info .w:hover{background:color-mix(in srgb,var(--och) 10%,transparent)}\n.m.w .map .info .w img{width:58px;height:44px;object-fit:cover;border-radius:4px;flex:none}\n.m.w .map .info .w span{font-size:13.5px;line-height:1.2}\n.m.w .map .info .w em{display:block;font-style:normal;color:var(--och);font-family:var(--ff-h);font-size:12px}\n.m.w .map .zb{position:absolute;left:10px;bottom:10px;display:flex;flex-direction:column;gap:4px;z-index:2}\n.m.w .map .zb button{width:34px;height:34px;border-radius:8px;border:1px solid var(--line);background:var(--card);cursor:pointer;font-size:18px}\n.m.w .sim{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;gap:6px 16px;align-content:start;overflow:auto;padding:4px}\n.m.w .sim .hd{font-family:var(--ff-h);font-weight:600;font-size:clamp(17px,2vw,24px);text-align:center;padding:8px;border-radius:10px;background:var(--och);color:var(--bg)}\n.m.w .sim .hd.b{background:var(--ink);color:var(--bg)}\n.m.w .sim .c{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px 16px;font-size:clamp(15px,1.9vw,24px);line-height:1.35;opacity:0;transform:translateY(8px);transition:opacity .45s,transform .45s;display:flex;align-items:center}\n.m.w .sim .c.on{opacity:1;transform:none}\n.m.w .sim .foot{grid-column:1/3;text-align:center;padding-top:6px}\n.m.w .cmp{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px}\n.m.w .cmp .st{position:relative;flex:1;min-height:0}\n.m.w .cmp .st img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;transition:opacity .08s}\n.m.w .cmp .ctl{display:flex;align-items:center;gap:12px}\n.m.w .cmp .ctl button{flex:1;border:0;background:none;cursor:pointer;font-size:13px;line-height:1.3;color:var(--mut);text-align:left;padding:2px}\n.m.w .cmp .ctl button:last-child{text-align:right}\n.m.w .cmp .ctl button.on{color:var(--ink)}\n.m.w .cmp .ctl button b{color:var(--och);font-family:var(--ff-h)}\n.m.w .cmp input[type=range]{flex:1.4;accent-color:var(--och);height:28px}\n.m.w .dots{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px}\n.m.w .dots .cv{position:relative;flex:1;min-height:0;display:flex;align-items:center;justify-content:center}\n.m.w .dots canvas{max-width:100%;max-height:100%;border-radius:4px;box-shadow:0 10px 24px -12px rgba(0,0,0,.5)}\n.m.w .dots .ctl{display:flex;align-items:center;gap:12px;font-family:var(--ff-h);font-size:14px;color:var(--mut)}\n.m.w .dots input{flex:1;accent-color:var(--och)}\n.m.w .quo{position:absolute;inset:0;display:flex;gap:4vw;align-items:center}\n.m.w .quo blockquote{flex:1.4;margin:0;font-family:Georgia,\"Times New Roman\",serif;font-style:italic;font-size:clamp(15px,1.9vw,23px);line-height:1.5;overflow:auto;max-height:100%;padding-left:20px;border-left:4px solid var(--och)}\n.m.w .quo blockquote cite{display:block;margin-top:12px;font-family:var(--ff-h);font-style:normal;font-size:14px;color:var(--och)}\n.m.w .quo .qi{flex:1;height:100%;display:flex;align-items:center;justify-content:center;min-width:0}\n.m.w .quo .qi img{max-width:100%;max-height:100%;object-fit:contain;border-radius:3px}\n.m.w .lnk{container-type:size;overflow:hidden;position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:14px;border:2px dashed var(--line);border-radius:12px}\n.m.w .lnk b{font-family:var(--ff-h);font-size:18px}\n.m.w .lnk a{font-family:var(--ff-h);font-size:15px}\n.m.w .lnk .wtxt{display:none}\n.m.w .lnk b{font-size:13px}\n.m.w .lnk a{font-size:12px}\n.m.w .gl{position:absolute;inset:0;overflow:auto;display:grid;gap:12px;align-content:start;padding:4px}\n.m.w .flip{perspective:900px;cursor:pointer;border:0;background:none;padding:0;text-align:inherit}\n.m.w .flip .fi{position:relative;width:100%;height:100%;transition:transform .55s;transform-style:preserve-3d}\n.m.w .flip.on .fi{transform:rotateY(180deg)}\n.m.w .flip .fa,.m.w .flip .fb{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:12px;overflow:hidden;border:1px solid var(--line);background:var(--card)}\n.m.w .flip .fb{transform:rotateY(180deg);display:flex;flex-direction:column;justify-content:center;padding:12px 14px;font-size:clamp(13px,1.35vw,16px);line-height:1.4;overflow:auto}\n.m.w .flip .fb b{font-family:var(--ff-h);color:var(--och);font-size:1.15em;margin-bottom:4px}\n.m.w .gl .fa{display:flex;flex-direction:column}\n.m.w .gl .fa div{flex:1;background:center/cover no-repeat}\n.m.w .gl .fa span{font-family:var(--ff-h);font-weight:600;font-size:clamp(14px,1.5vw,18px);padding:7px 10px;text-align:center}\n.m.w .rp{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;gap:10px}\n.m.w .rp .flip{flex:1;width:min(640px,100%);min-height:0}\n.m.w .rp .fa{display:flex;flex-direction:column;justify-content:center;align-items:center;padding:20px 26px;text-align:center}\n.m.w .rp .fa small,.m.w .rp .fb small{font-family:var(--ff-h);text-transform:uppercase;letter-spacing:.14em;color:var(--och);font-size:12px;margin-bottom:10px}\n.m.w .rp .fa p{font-family:var(--ff-h);font-size:clamp(19px,2.6vw,30px);line-height:1.25;margin:0}\n.m.w .rp .fb{align-items:center;text-align:center;font-size:clamp(16px,2vw,22px);padding:20px 26px}\n.m.w .rp .nav{display:flex;align-items:center;gap:12px;font-family:var(--ff-h);color:var(--mut)}\n.m.w .sum{position:absolute;inset:0;overflow:auto;display:grid;gap:10px;align-content:start;padding:2px}\n.m.w .sum button{border:1px solid var(--line);background:var(--card);border-radius:10px;padding:0;cursor:pointer;overflow:hidden;display:flex;flex-direction:column;text-align:left;animation:fin .5s both;animation-delay:calc(var(--k)*60ms)}\n.m.w .sum button:hover{border-color:var(--och)}\n.m.w .sum .si{aspect-ratio:16/9;background:center/cover no-repeat;width:100%}\n.m.w .sum .st{padding:7px 10px 9px;font-size:13.5px;line-height:1.3}\n.m.w .sum .st b{display:block;font-family:var(--ff-h);font-size:15px;color:var(--och)}\n.m.w .sum .st i{font-style:normal;font-size:10.5px;text-transform:uppercase;letter-spacing:.1em;color:var(--mut);font-family:var(--ff-h)}\n.m.w .cred{position:absolute;inset:0;overflow:auto;display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:10px}\n.m.w .cred .big{font-family:var(--ff-h);font-weight:600;font-size:clamp(26px,4vw,48px);margin:2vh 0 0}\n.m.w .cred p{max-width:44em;line-height:1.5;margin:4px 0}\n.m.w .cred small{color:var(--mut);max-width:52em;line-height:1.5;font-size:12.5px}";document.head.append(_st);
const openZoom=m=>window.openZoomM&&window.openZoomM(m);
const _W0=new Set(Object.keys(W));
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(t,a={},...k)=>{const e=document.createElement(t);for(const[n,v]of Object.entries(a)){if(n==="cls")e.className=v;else if(n==="html")e.innerHTML=v;else if(n==="style"&&typeof v==="object")Object.assign(e.style,v);else if(n.startsWith("on"))e.addEventListener(n.slice(2),v);else if(v!==undefined&&v!==null)e.setAttribute(n,v)}for(const c of k.flat())if(c!=null)e.append(c.nodeType?c:document.createTextNode(c));return e};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const img=k=>IMGS[k]||"", thumb=k=>THUMBS[k]||IMGS[k]||"";
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const RM=matchMedia("(prefers-reduced-motion: reduce)");
const SID={};
S.forEach((s,i)=>{SID[s.id]=i});
const N=S.length;
function capHTML(c){ if(!c) return ""; const m=c.match(/^([^,.]+?)([,.])(.*)$/s); return m?`<b>${esc(m[1])}</b>${esc(m[2]+m[3])}`:`<b>${esc(c)}</b>`; }
function goId(id){ if(id in SID) goSlide(SID[id]); }
const LANGS=[["it","Italiano"],["bn","বাংলা"],["ary","الدارجة"],["ar","العربية"],["zh","中文"],["es","Español"],["wo","Wolof"]];
const RTL=new Set(["ar","ary"]);
W.timeline=(box)=>{
  const D=TL; const span=D.to-D.from;
  const root=el("div",{cls:"tl"}); box.append(root);
  let z=1;
  const top=el("div",{cls:"top"});
  const zoomOut=el("button",{cls:"wbtn","aria-label":"Allontana"},"−"), zoomIn=el("button",{cls:"wbtn","aria-label":"Avvicina"},"+"), all=el("button",{cls:"wbtn"},"Tutto");
  top.append(el("span",{cls:"wtxt",style:{flex:"1",minWidth:"220px"}},`La linea va dal ${D.from} al ${D.to}: ${span} anni. Ogni barra grigia è la vita di un artista; ogni pallino è un'opera, colorato come il movimento dell'artista.`),zoomOut,zoomIn,all);
  const leg=el("div",{cls:"leg"}); D.periods.forEach(p=>leg.append(el("span",{},el("i",{style:{background:p.c}}),p.a===D.from?p.n:`${p.n} (${p.a}–${p.b})`)));
  const sc=el("div",{cls:"sc","data-noswipe":""}), inner=el("div",{cls:"inner"}); sc.append(inner);
  const pop=el("div",{cls:"pop card"}); sc.append(pop);
  root.append(top,leg,sc);
  const arts=D.artists.slice().sort((a,b)=>a.a-b.a);
  function draw(){
    const vw=sc.clientWidth, vh=sc.clientHeight; if(vw<20) return;
    const L=128, Rp=26; const iw=Math.max(vw,Math.max(vw-L-Rp,640)*z+L+Rp); inner.style.width=iw+"px";
    const X=y=>L+(y-D.from)/span*(iw-L-Rp);
    inner.innerHTML=""; pop.style.display="none";
    // periods
    D.periods.forEach(p=>inner.append(el("div",{cls:"per",style:{left:X(p.a)+"px",width:(X(p.b)-X(p.a))+"px",background:p.c,opacity:p.a===D.from?.07:.16}})));
    const ppy=(iw-L-Rp)/span, step=ppy*5>=38?5:ppy*10>=38?10:20; for(let y=Math.ceil(D.from/step)*step;y<=D.to;y+=step) inner.append(el("div",{cls:"tick",style:{left:X(y)+"px"}},el("span",{},String(y))));
    // events in levels
    const evTop=20, lvH=26; const lv=[]; let maxLv=0;
    D.events.forEach(([y,t])=>{ const x=X(y), w=t.length*6.2+40; let l=0; while(lv[l]!==undefined&&lv[l]>x-4) l++; lv[l]=x+w; maxLv=Math.max(maxLv,l);
      inner.append(el("div",{cls:"ev",style:{left:x+"px",top:(evTop+l*lvH)+"px"}},el("b",{},String(y)),t)); });
    const y0=evTop+(maxLv+1)*lvH+12; const rowH=Math.max(24,(vh-y0-10)/arts.length);
    inner.style.height=Math.max(vh-2,y0+rowH*arts.length+10)+"px";
    arts.forEach((a,r)=>{ const cy=y0+r*rowH+rowH/2;
      const life=el("div",{cls:"life",title:`${a.n} (${a.a}–${a.b})`,style:{left:X(a.a)+"px",width:(X(a.b)-X(a.a))+"px",top:(cy-5)+"px"},onclick:()=>goId(a.s)},el("span",{},a.n));
      inner.append(life);
      const mvi=MV.findIndex(q=>q.c.includes(a.ch)); const col=(D.periods[mvi]||D.periods[0]).c;
      a.w.forEach(([y,t,sid,f])=>{
        const d=el("button",{cls:"dot","aria-label":`${t}, ${y}`,style:{left:X(y)+"px",top:cy+"px",background:col}});
        d.addEventListener("click",e=>{e.stopPropagation(); $$(".dot",inner).forEach(q=>q.classList.remove("on")); d.classList.add("on");
          pop.innerHTML=""; pop.append(el("img",{src:thumb(f),alt:""}),el("b",{},t),el("small",{},`${a.n} · ${y}`),el("br"),el("button",{cls:"goto",onclick:()=>goId(sid)},"Vai alla slide →"));
          pop.style.display="block"; const px=Math.min(inner.offsetWidth-240,Math.max(4,X(y)-115)); const py=cy+16+pop.offsetHeight>inner.offsetHeight?cy-16-pop.offsetHeight:cy+16; pop.style.left=px+"px"; pop.style.top=Math.max(4,py)+"px"; inner.append(pop); });
        inner.append(d); });
    });
  }
  function setZ(nz){ const c=(sc.scrollLeft+sc.clientWidth/2)/Math.max(1,sc.scrollWidth); z=Math.max(1,Math.min(8,nz)); draw(); sc.scrollLeft=c*sc.scrollWidth-sc.clientWidth/2; }
  zoomIn.onclick=()=>setZ(z*1.6); zoomOut.onclick=()=>setZ(z/1.6); all.onclick=()=>setZ(1);
  sc.addEventListener("click",()=>{pop.style.display="none";$$(".dot",inner).forEach(q=>q.classList.remove("on"))});
  return {resize:()=>draw(), enter:()=>draw()};
};
W.ritratti=(box)=>{
  const wrap=el("div",{cls:"por"}); box.append(wrap);
  const mvOf=sid=>{const ch=S[SID[sid]].ch;return ((MV.find(m=>m.c.includes(ch))||{}).n||"").replace(/^Post/,"Post\u00ad")};
  const items=PORTRAITS.map(([n,f,sid],k)=>el("button",{style:{"--k":k},onclick:()=>goId(sid)},el("div",{cls:"pi",style:{backgroundImage:`url("${thumb(f)}")`}}),el("div",{cls:"pn"},n),el("div",{cls:"pm"},mvOf(sid))));
  wrap.append(...items);
  return {resize:(Wd,Hd)=>{ const n=items.length, g=10, small=Wd<560||Hd<320, tiny=small&&Wd<360, lab=tiny?40:small?62:50, minW=tiny?60:small?76:0; let best=0,bc=0;
    for(let c=2;c<=n;c++){ const cw=(Wd-g*(c-1))/c; if(cw<minW) break; const r=Math.ceil(n/c); const s=Math.min(cw-8,((Hd-g*(r-1))/r-lab)/1.18); if(s>best){best=s;bc=c} }
    best=Math.max(36,Math.min(best,170)); const cw=Math.max(best+8,minW);
    wrap.classList.toggle("sm",small); wrap.classList.toggle("nomv",tiny);
    items.forEach(b=>{b.style.width=cw+"px";b.style.margin=(g/2)+"px";const p=$(".pi",b);p.style.width=best+"px";p.style.height=(best*1.18)+"px"});
  }};
};
W.mappa=(box,m)=>{
  const chs=m.chs; const places=PLACES.filter(p=>!chs||p[1].some(c=>chs.includes(c)));
  const NS="http://www.w3.org/2000/svg"; const sv=(t,a={})=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
  const root=el("div",{cls:"map"}); box.append(root);
  const bar=el("div",{cls:"bar"}); const mbox=el("div",{cls:"box","data-noswipe":""});
  root.append(bar,mbox);
  const svg=sv("svg",{"aria-label":"Mappa"}); mbox.append(svg);
  const g=sv("g"); svg.append(g);
  g.append(sv("path",{d:MAP.sphere,class:"sph"}),sv("path",{d:MAP.land,class:"land"}),sv("path",{d:MAP.borders,class:"bord"}));
  const gl=sv("g"), gp=sv("g"), gt=sv("g"); g.append(gl,gp,gt);
  const info=el("div",{cls:"info card"}); mbox.append(info);
  const zb=el("div",{cls:"zb"},el("button",{"aria-label":"Avvicina",onclick:e=>{e.stopPropagation();zoomAt(.6)}},"+"),el("button",{"aria-label":"Allontana",onclick:e=>{e.stopPropagation();zoomAt(1/.6)}},"−")); mbox.append(zb);
  const VIEWS={mondo:["Mondo",MAP.views.mondo],europa:["Europa",MAP.views.europa],francia:["Francia e Italia",MAP.views.francia],parigi:["Parigi e dintorni",MAP.views.parigi]};
  const vb={...MAP.views[m.view||"europa"]}; let anim=0;
  const vbtns={}; Object.entries(VIEWS).forEach(([k,[n]])=>{vbtns[k]=el("button",{cls:"wbtn",onclick:()=>flyTo(k)},n);bar.append(vbtns[k])});
  bar.append(el("span",{cls:"wtxt",style:{marginLeft:"6px"}},"Tocca un punto · trascina per spostarti"));
  let sel=-1; const pts=[];
  places.forEach((p,i)=>{ const [x,y]=MAP.pts[p[0]]; const c=sv("circle",{cx:x,cy:y,class:"pt",tabindex:0,role:"button","aria-label":p[0]}); const t=sv("text",{x,y,class:"lb"}); t.textContent=p[0];
    c.addEventListener("pointerdown",e=>e.stopPropagation()); c.addEventListener("click",e=>{e.stopPropagation();pick(i)}); c.addEventListener("keydown",e=>{if(e.key==="Enter")pick(i)});
    gp.append(c); gt.append(t); pts.push({p,x,y,c,t}); });
  function pick(i){
    sel=i; const {p,x,y}=pts[i]; pts.forEach((q,j)=>q.c.classList.toggle("sel",j===i));
    info.innerHTML=""; info.append(el("h4",{},p[0]),el("p",{},p[3]||""));
    p[2].forEach(([t,sid,f])=>info.append(el("div",{cls:"w",onclick:()=>goId(sid)},el("img",{src:thumb(f),alt:""}),el("span",{},t,el("em",{},"Vai alla slide →")))));
    info.append(el("button",{cls:"wbtn",style:{marginTop:"6px"},onclick:()=>{sel=-1;info.style.display="none";pts.forEach(q=>q.c.classList.remove("sel"));draw()}},"Chiudi"));
    info.style.display="block"; draw();
  }
  function draw(){
    svg.setAttribute("viewBox",`${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
    const pxw=mbox.clientWidth||1; const k=Math.max(vb.w/pxw, vb.h/(mbox.clientHeight||1)); // units per px
    $$(".land,.bord,.sph",svg).forEach(p=>p.style.strokeWidth=(0.6*k)+"px");
    gl.innerHTML=""; const shown=[];
    pts.forEach((q,i)=>{ q.c.setAttribute("r",(i===sel?8:6)*k); q.c.style.strokeWidth=(2*k)+"px"; q.t.setAttribute("font-size",13*k); q.t.style.strokeWidth=(3*k)+"px"; q.t.setAttribute("x",q.x+9*k); q.t.setAttribute("y",q.y+4.5*k);
      const clash=shown.some(s=>Math.hypot(s.x-q.x,s.y-q.y)/k<34); const vis=i===sel||!clash; q.t.style.display=vis?"":"none"; if(vis) shown.push(q); });
    if(sel>=0){ const q=pts[sel]; const f=q.p[2][0][2]; const tw=110*k, th=78*k; let tx=q.x+30*k, ty=q.y-th-30*k; if(ty<vb.y) ty=q.y+30*k; if(tx+tw>vb.x+vb.w) tx=q.x-30*k-tw;
      gl.append(sv("line",{x1:q.x,y1:q.y,x2:tx+tw/2,y2:ty+th/2,class:"ln","stroke-width":2*k}));
      const r=sv("rect",{x:tx-3*k,y:ty-3*k,width:tw+6*k,height:th+6*k,rx:4*k,fill:"var(--card)",stroke:"var(--och)","stroke-width":2*k}); const im=sv("image",{x:tx,y:ty,width:tw,height:th,href:thumb(f),preserveAspectRatio:"xMidYMid slice",class:"thumb"}); gl.append(r,im); }
    Object.entries(VIEWS).forEach(([kk,[n,v]])=>vbtns[kk].classList.toggle("on",Math.abs(v.w-vb.w)/v.w<.02&&Math.abs(v.x-vb.x)<v.w*.02));
  }
  function fitAspect(v){ const W=mbox.clientWidth||1,H=mbox.clientHeight||1; const r=W/H; let {x,y,w,h}=v; if(w/h<r){const nw=h*r;x-=(nw-w)/2;w=nw}else{const nh=w/r;y-=(nh-h)/2;h=nh} return {x,y,w,h}; }
  function flyTo(k){ const t=fitAspect(MAP.views[k]); const s={...vb}; const t0=performance.now(); cancelAnimationFrame(anim); const D=RM.matches?1:450;
    const st=now=>{const u=Math.min(1,(now-t0)/D), e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2; for(const kk of["x","y","w","h"]) vb[kk]=s[kk]+(t[kk]-s[kk])*e; draw(); if(u<1) anim=requestAnimationFrame(st)}; anim=requestAnimationFrame(st); }
  function zoomAt(f,cx,cy){ cx=cx??vb.x+vb.w/2; cy=cy??vb.y+vb.h/2; const nw=Math.max(8,Math.min(1400,vb.w*f)); const ff=nw/vb.w; vb.x=cx-(cx-vb.x)*ff; vb.y=cy-(cy-vb.y)*ff; vb.w*=ff; vb.h*=ff; draw(); }
  const toU=(e)=>{const r=mbox.getBoundingClientRect(); return [vb.x+(e.clientX-r.left)/r.width*vb.w, vb.y+(e.clientY-r.top)/r.height*vb.h]};
  mbox.addEventListener("wheel",e=>{e.preventDefault(); const [x,y]=toU(e); zoomAt(e.deltaY>0?1.15:1/1.15,x,y)},{passive:false});
  const ptrs=new Map(); let last=null, pinch=null;
  mbox.addEventListener("pointerdown",e=>{ if(e.target.closest(".info,.zb")) return; mbox.setPointerCapture(e.pointerId); ptrs.set(e.pointerId,[e.clientX,e.clientY]); last=[e.clientX,e.clientY]; if(ptrs.size===2){const a=[...ptrs.values()];pinch=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])} });
  mbox.addEventListener("pointermove",e=>{ if(!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId,[e.clientX,e.clientY]); const r=mbox.getBoundingClientRect();
    if(ptrs.size===2&&pinch){ const a=[...ptrs.values()]; const d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]); const mx=(a[0][0]+a[1][0])/2, my=(a[0][1]+a[1][1])/2; zoomAt(pinch/d, vb.x+(mx-r.left)/r.width*vb.w, vb.y+(my-r.top)/r.height*vb.h); pinch=d; return; }
    if(last){ vb.x-=(e.clientX-last[0])/r.width*vb.w; vb.y-=(e.clientY-last[1])/r.height*vb.h; last=[e.clientX,e.clientY]; draw(); } });
  const up=e=>{ptrs.delete(e.pointerId); if(ptrs.size<2) pinch=null; if(!ptrs.size) last=null; else last=[...ptrs.values()][0]};
  mbox.addEventListener("pointerup",up); mbox.addEventListener("pointercancel",up);
  let first=true;
  return {resize:()=>{ if(first){ Object.assign(vb,fitAspect(MAP.views[m.view||"europa"])); first=false } else Object.assign(vb,fitAspect(vb)); draw(); }, leave:()=>cancelAnimationFrame(anim)};
};
W.simili=(box,m)=>{
  const g=el("div",{cls:"sim"}); box.append(g);
  g.append(el("div",{cls:"hd"},m.a),el("div",{cls:"hd b"},m.b));
  const cells=[]; m.rows.forEach(([a,b])=>{const x=el("div",{cls:"c"},a),y=el("div",{cls:"c"},b);g.append(x,y);cells.push(x,y)});
  const more=el("button",{cls:"wbtn"},"Mostra tutto"); g.append(el("div",{cls:"foot"},more));
  g.style.gridTemplateRows=`auto repeat(${m.rows.length},minmax(min-content,1fr)) auto`; g.style.alignContent="stretch";
  let t=0,k=0; const step=()=>{ if(k<cells.length){cells[k].classList.add("on");cells[k+1]&&cells[k+1].classList.add("on");k+=2;t=setTimeout(step,1100)} else more.style.visibility="hidden" };
  more.onclick=()=>{clearTimeout(t);cells.forEach(c=>c.classList.add("on"));more.style.visibility="hidden"};
  return {enter:()=>{ if(RM.matches) more.onclick(); else t=setTimeout(step,400)}, leave:()=>clearTimeout(t)};
};
W.glossario=(box,m)=>{
  const g=el("div",{cls:"gl"}); box.append(g);
  const cards=(m&&m.set==="neo"?GLOSSNEO:GLOSS).map(([w,f,d])=>{ const b=el("button",{cls:"flip","aria-label":w},el("div",{cls:"fi"},el("div",{cls:"fa"},el("div",{style:{backgroundImage:`url("${thumb(f)}")`}}),el("span",{},w)),el("div",{cls:"fb"},el("b",{},w),d))); b.onclick=()=>b.classList.toggle("on"); g.append(b); return b; });
  return {resize:(Wd,Hd)=>{ const n=cards.length, gap=12; let best=0,bc=2;
    for(let c=2;c<=6;c++){const r=Math.ceil(n/c); const cw=(Wd-gap*(c-1)-8)/c; const ch=Math.min(cw*0.95,(Hd-gap*(r-1)-8)/r); const sc=Math.min(cw,ch*1.25)*ch; if(ch>=110&&sc>best){best=sc;bc=c}}
    if(!best) bc=Wd<500?2:3;
    const cw=(Wd-gap*(bc-1)-8)/bc; const r=Math.ceil(n/bc); const ch=Math.max(150,Math.min(cw*0.95,(Hd-gap*(r-1)-8)/r));
    g.style.gridTemplateColumns=`repeat(${bc},1fr)`; cards.forEach(c=>c.style.height=ch+"px"); }};
};
W.ripasso=(box)=>{
  const r=el("div",{cls:"rp"}); box.append(r); let i=0;
  const card=el("button",{cls:"flip"}); const cnt=el("span"); const go2=el("button",{cls:"goto"},"Vai alla slide →");
  r.append(card,el("div",{cls:"nav"},el("button",{cls:"wbtn",onclick:()=>{i=(i-1+QA.length)%QA.length;show()}},"‹ Prima"),cnt,el("button",{cls:"wbtn",onclick:()=>{i=(i+1)%QA.length;show()}},"Dopo ›")),go2);
  card.onclick=()=>card.classList.toggle("on");
  function show(){ const [q,a,sid]=QA[i]; card.classList.remove("on"); card.innerHTML=""; card.append(el("div",{cls:"fi"},el("div",{cls:"fa"},el("small",{},"Domanda"),el("p",{},q)),el("div",{cls:"fb"},el("small",{},"Risposta"),el("div",{},a)))); cnt.textContent=`${i+1} / ${QA.length}`; go2.onclick=()=>goId(sid); }
  show();
};
W.riassunto=(box)=>{
  const g=el("div",{cls:"sum"}); box.append(g);
  const mvOf=ch=>(MV.find(m=>m.c.includes(ch))||{}).n||"";
  const items=SUM.map(([ch,f,t,sid],k)=>el("button",{style:{"--k":k},onclick:()=>goId(sid)},el("div",{cls:"si",style:{backgroundImage:`url("${thumb(f)}")`}}),el("div",{cls:"st"},el("i",{},mvOf(ch)),el("b",{},CH[ch]),t)));
  g.append(...items);
  return {resize:(Wd,Hd)=>{ let bc=2; for(let c=2;c<=7;c++){ const cw=(Wd-10*(c-1))/c; const ch=cw*9/16+70; const rows=Math.ceil(items.length/c); if(rows*ch+10*(rows-1)<=Hd){bc=c;break} bc=c; } if(Wd<520) bc=2; g.style.gridTemplateColumns=`repeat(${bc},1fr)`; }};
};
W.crediti=(box)=>{
  box.append(el("div",{cls:"cred"},
    el("div",{cls:"big"},"Grazie e… alla prossima!"),
    el("p",{},"Abbiamo visto la calma dei neoclassici e le emozioni dei romantici. Nella prossima lezione i pittori guarderanno la vita vera: arrivano il Realismo e l'Impressionismo."),
    el("button",{cls:"wbtn",onclick:()=>goSlide(0)},"‹ Ricomincia"),
    el("small",{},"Immagini: dalla presentazione dell'insegnante. Le opere sono di pubblico dominio; per le fotografie moderne valgono i diritti dei rispettivi autori. Mappa del mondo: Natural Earth (pubblico dominio). Carattere: Jost (SIL Open Font License).")));
};
/* 31/12/2026: linee nascoste nell'opera (Amore e Psiche, Giuramento degli Orazi). Testi in LINEE, data.js */
{
const DIS={
 psiche:{w:1579,h:1600,g:['<path d="M250 105C330 420 520 700 800 960S1330 1230 1530 1335M890 15C850 420 700 650 540 860S260 1230 175 1350"/>','<ellipse cx="495" cy="655" rx="258" ry="196"/>']},
 orazi:{w:1280,h:986,g:['<path d="M598 400L0 190M598 400L0 740M598 400L200 986M598 400L430 986M598 400L760 986M598 400L1130 986M598 400L1280 740M598 400L1280 190"/><circle cx="598" cy="400" r="20"/>','<path d="M132 720V230A132 132 0 0 1 396 230V720M488 720V230A140 134 0 0 1 768 230V720M862 720V230A133 133 0 0 1 1128 230V720"/>','<path d="M35 310L190 925M335 490L545 468M255 645L455 905M205 650L122 905M745 480L592 392M640 710L560 890M690 740L745 895"/><path class="cu" d="M1105 555C1000 620 900 740 850 880M1145 590C1265 640 1275 770 1190 905M935 575C850 565 800 630 798 695"/>']}};
W.linee=(f,m)=>{
  const D=DIS[m.id],T=LINEE[m.id];let c=-1;
  f.innerHTML=`<style>.liw{height:100%;display:flex;flex-direction:column;gap:10px;align-items:center;justify-content:center}.liw svg{flex:1;min-height:0;width:100%}.liw .li{fill:none;stroke-linecap:round;opacity:0;transition:opacity .5s}.liw .li.on{opacity:1}.liw .li *{vector-effect:non-scaling-stroke;stroke:#ffd84a;stroke-width:4px}.liw .li .cu{stroke:#5fd0e6}.liw .sc{fill:#17120f;opacity:0;transition:opacity .5s}.liw .sc.on{opacity:.38}.liw .k{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.liw .k button{min-height:40px}.liw .tx{text-align:center;font-size:20px;line-height:1.35;min-height:2.7em;max-width:56em}@media (prefers-reduced-motion:reduce){.liw .li,.liw .sc{transition:none}}</style><div class="liw"><svg viewBox="0 0 ${D.w} ${D.h}" role="img" aria-label="${esc(T.t)}"><image href="${IMGS[T.f]}" width="${D.w}" height="${D.h}"/><rect class="sc" width="${D.w}" height="${D.h}"/>${D.g.map(x=>`<g class="li">${x}</g>`).join("")}</svg><div class="k">${T.v.map((x,i)=>`<button class="wbtn" data-i="${i}">${esc(x.n)}</button>`).join("")}</div><div class="tx" aria-live="polite">${esc(T.inizio)}</div></div>`;
  const b=$$("[data-i]",f),g=$$(".li",f),s=$(".sc",f),tx=$(".tx",f);
  b.forEach((x,i)=>x.addEventListener("click",()=>{c=c===i?-1:i;g.forEach((y,j)=>y.classList.toggle("on",j===c));b.forEach((y,j)=>y.classList.toggle("on",j===c));s.classList.toggle("on",c>=0);tx.textContent=c<0?T.inizio:T.v[c].d}));
  return{};
};
}
/* Mappe nello stile della Preistoria */
{
const XY={"Parigi": [48.857, 2.352], "Roma": [41.9, 12.49], "Milano": [45.464, 9.19], "Dresda": [51.05, 13.738], "Londra": [51.507, -0.128], "Flatford": [51.959, 1.02], "Marocco": [34.02, -6.84], "Vienna": [48.208, 16.373], "Algeri": [36.754, 3.059], "Tokyo": [35.68, 139.76], "Venezia": [45.44, 12.316], "Caserta": [41.073, 14.327], "Pompei": [40.751, 14.487], "Possagno": [45.854, 11.878], "Madrid": [40.417, -3.704]};
const V={europa:{id:"europa",label:"Europa",b:[-11,33,30,60]},mondo:{id:"mondo",label:"Mondo",b:[-170,-58,190,80]}};
const base=W.worldmap;
W.mappa=(f,m)=>{
  const pl=PLACES.filter(p=>!m.chs||p[1].some(c=>m.chs.includes(c))).filter(p=>XY[p[0]]);
  const points=pl.map(p=>{const w=p[2]||[],g=w.length&&SID[w[0][1]]!=null?S[SID[w[0][1]]].h:null;
    return {lvl:"w",n:p[0],lat:XY[p[0]][0],lon:XY[p[0]][1],t:p[3]+(w.length?" Opere: "+w.map(x=>x[0]).join(", ")+".":""),go:g};});
  const start=m.view||"europa";
  const views=[V[start]].concat(Object.values(V).filter(v=>v.id!==start));
  return base(f,{points,views,start,c:m.c});
};
}

Object.keys(W).forEach(k=>{if(_W0.has(k)||k==="mappa")return;const fn=W[k];W[k]=(f,m,s)=>{const a=fn(f,m,s||{})||{};const sz=()=>[f.clientWidth,f.clientHeight];return Object.assign({},a,{resize:()=>a.resize&&a.resize(...sz()),enter:()=>{a.enter&&a.enter(...sz());a.resize&&a.resize(...sz());}});};});
}
