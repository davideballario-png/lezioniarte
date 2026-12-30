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
W.confronto=(box,m)=>{
  const c=el("div",{cls:"cmp"}); box.append(c);
  const st=el("div",{cls:"st"}); const A=el("img",{src:img(m.a.f),alt:m.a.c}), B=el("img",{src:img(m.b.f),alt:m.b.c});
  st.append(A,B); st.addEventListener("click",()=>openZoom(+rng.value>50?m.b:m.a)); st.style.cursor="zoom-in";
  const rng=el("input",{type:"range",min:0,max:100,value:0,"aria-label":"Passa da un'immagine all'altra","data-noswipe":""});
  const la=el("button",{html:capHTML(m.a.c),onclick:()=>{rng.value=0;upd()}}), lb=el("button",{html:capHTML(m.b.c),onclick:()=>{rng.value=100;upd()}});
  const ctl=el("div",{cls:"ctl"},la,rng,lb); c.append(st,ctl);
  const upd=()=>{const v=rng.value/100; B.style.opacity=v; A.style.opacity=1-v*.0; la.classList.toggle("on",v<.5); lb.classList.toggle("on",v>=.5)}; rng.addEventListener("input",upd); upd();
  let t=0;
  return {enter:()=>{ if(RM.matches) return; let v=0; const t0=performance.now(); const an=n=>{const u=(n-t0)/2600; if(u>1.4){return} v=u<.5?0:u<1?(u-.5)*2*100:100; rng.value=v; upd(); t=requestAnimationFrame(an)}; setTimeout(()=>{t=requestAnimationFrame(an)},700); }, leave:()=>cancelAnimationFrame(t)};
};
W.puntini=(box,m)=>{
  const c=el("div",{cls:"dots"}); box.append(c);
  const cvw=el("div",{cls:"cv","data-noswipe":""}); const cv=el("canvas"); cvw.append(cv);
  const rng=el("input",{type:"range",min:0,max:100,value:0,"aria-label":"Distanza dal quadro","data-noswipe":""});
  c.append(el("div",{cls:"wtxt"},"Seurat non mescola i colori sulla tavolozza: mette puntini di colore uno accanto all'altro. È il tuo occhio, da lontano, a mescolarli."),cvw,el("div",{cls:"ctl"},el("span",{},"Da lontano"),rng,el("span",{},"Da vicino")));
  const im=new Image(); let cells=null, CX=0, CY=0; const fx=.56, fy=.5;
  im.onload=()=>{ CX=230; CY=Math.round(CX/(im.width/im.height)); const o=document.createElement("canvas"); o.width=CX;o.height=CY; const x=o.getContext("2d"); x.drawImage(im,0,0,CX,CY); cells=x.getImageData(0,0,CX,CY).data; draw(); };
  im.src=img(m.f);
  const rnd=(i)=>{let x=Math.sin(i*12.9898)*43758.5453;return x-Math.floor(x)};
  function draw(){
    if(!cells) return; const bw=cvw.clientWidth, bh=cvw.clientHeight; if(bw<10) return;
    const ar=CX/CY; let w=bw, h=w/ar; if(h>bh){h=bh;w=h*ar}
    const dpr=Math.min(2,devicePixelRatio||1); cv.width=Math.round(w*dpr); cv.height=Math.round(h*dpr); cv.style.width=w+"px"; cv.style.height=h+"px";
    const ctx=cv.getContext("2d"); ctx.setTransform(dpr,0,0,dpr,0,0); ctx.fillStyle="#f3ecdc"; ctx.fillRect(0,0,w,h);
    const z=1+Math.pow(rng.value/100,1.6)*13; const vw=CX/z, vh=CY/z; const x0=Math.max(0,Math.min(CX-vw,CX*fx-vw/2)), y0=Math.max(0,Math.min(CY-vh,CY*fy-vh/2));
    const s=w/vw; // px per cell
    const r=s*.5;
    for(let cy=Math.floor(y0);cy<Math.ceil(y0+vh);cy++) for(let cx=Math.floor(x0);cx<Math.ceil(x0+vw);cx++){
      const i=(cy*CX+cx)*4; let R0=cells[i],G0=cells[i+1],B0=cells[i+2];
      for(let d=0;d<3;d++){ const q=rnd(cy*1000+cx*3+d); const jx=(rnd(q*7+d)-.5)*.55, jy=(rnd(q*11+d)-.5)*.55;
        const sat=1.35, m0=(R0+G0+B0)/3; let rr=m0+(R0-m0)*sat, gg=m0+(G0-m0)*sat, bb=m0+(B0-m0)*sat;
        const j=(q-.5)*56; if(d===1){rr+=j;}else if(d===2){bb+=j;gg-=j*.4}else{gg+=j*.6}
        ctx.fillStyle=`rgb(${rr|0},${gg|0},${bb|0})`;
        ctx.beginPath(); ctx.arc((cx-x0+.5+jx*(d?1:0)+(d===1?.3:d===2?-.3:0))*s,(cy-y0+.5+jy*(d?1:0)+(d===0?-.22:.2))*s,r*(d?0.72:1),0,6.283); ctx.fill(); }
    }
  }
  rng.addEventListener("input",draw);
  return {resize:()=>draw()};
};
W.citazione=(box,m)=>{ const q=el("div",{cls:"quo"},el("blockquote",{},"«"+m.t+"»",el("cite",{},"— "+m.a)),el("div",{cls:"qi"},el("img",{src:img(m.f),alt:"",onclick:()=>openZoom({f:m.f,c:"Edvard Munch, L'urlo, 1893"}),style:{cursor:"zoom-in"}}))); box.append(q); };
W.link=(box,m)=>{ box.append(el("div",{cls:"lnk"},el("b",{},m.t),el("span",{cls:"wtxt"},"Un sito esterno con tutte le versioni dell'Urlo (in inglese)."),el("a",{href:m.u,target:"_blank",rel:"noopener"},"Apri in una nuova pagina ↗"))); };
W.glossario=(box)=>{
  const g=el("div",{cls:"gl"}); box.append(g);
  const cards=GLOSS.map(([w,f,d])=>{ const b=el("button",{cls:"flip","aria-label":w},el("div",{cls:"fi"},el("div",{cls:"fa"},el("div",{style:{backgroundImage:`url("${thumb(f)}")`}}),el("span",{},w)),el("div",{cls:"fb"},el("b",{},w),d))); b.onclick=()=>b.classList.toggle("on"); g.append(b); return b; });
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
    el("p",{},"Abbiamo visto artisti che dipingono emozioni, simboli e sogni. Nella prossima lezione arriveranno le avanguardie: Espressionismo, Cubismo, Futurismo…"),
    el("button",{cls:"wbtn",onclick:()=>goSlide(0)},"‹ Ricomincia"),
    el("small",{},"Immagini: dalla presentazione dell'insegnante. Le opere dell'Ottocento sono di pubblico dominio; per le fotografie moderne, le mappe e le immagini di Naruto valgono i diritti dei rispettivi autori. Mappa del mondo: Natural Earth (pubblico dominio). Carattere: Jost (SIL Open Font License).")));
};
/* Mappe nello stile della Preistoria */
{
const XY={"Parigi":[48.857,2.352],"Ornans":[47.105,6.144],"Livorno":[43.548,10.31],"Maremma":[42.75,11.1],"Firenze":[43.77,11.255],"Milano":[45.464,9.19],"Le Havre":[49.494,0.108],"Rouen":[49.443,1.099],"Londra":[51.507,-0.128],"Giverny":[49.075,1.534],"Aix-en-Provence":[43.529,5.447],"Arles":[43.677,4.63],"Saint-Rémy-de-Provence":[43.789,4.832],"Auvers-sur-Oise":[49.071,2.17],"Pont-Aven":[47.855,-3.747],"Tahiti":[-17.65,-149.43],"Grande Jatte":[48.889,2.27],"Oslo":[59.913,10.752],"Tokyo":[35.68,139.76],"Volpedo":[44.889,8.985],"Torino":[45.07,7.687],"Nuenen":[51.476,5.553],"Barcellona":[41.387,2.17],"Vienna":[48.208,16.373],"Bruxelles":[50.847,4.352]};
const V={mondo:{id:"mondo",label:"Mondo",b:[-170,-58,190,80]},europa:{id:"europa",label:"Europa",b:[-11,35,30,62]},francia:{id:"francia",label:"Francia e Italia",b:[-5,41,13.5,51.8]},parigi:{id:"parigi",label:"Parigi e dintorni",b:[0,48.3,3.6,49.7]}};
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

/* Simbolismo: gli oggetti simbolici e la poesia di Baudelaire */
{
const _s2=document.createElement("style");_s2.textContent=".m.w .maph{display:flex;gap:6px;flex-wrap:wrap;align-items:center}\n.m.w .amw{position:absolute;inset:0;background:#1b1a19;border-radius:4px;overflow:hidden}\n.m.w .amw .am{position:absolute;padding:0;border:0;background:none;transition:transform .2s}\n.m.w .amw .am:hover{transform:scale(1.05)}\n.m.w .amw .am img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5))}\n.m.w .amw .hint2{position:absolute;left:12px;bottom:10px;color:#bdb5aa;font-size:13px}\n.m.w .amz{position:absolute;inset:0;background:rgba(15,14,13,.92);display:none;align-items:center;justify-content:center;gap:24px;padding:20px;color:#f0ece4}\n.m.w .amz.on{display:flex}\n.m.w .amz img{max-width:45%;max-height:90%;object-fit:contain}\n.m.w .amz h4{font-family:var(--ff-t);font-weight:500;font-size:clamp(20px,2.4vw,30px);margin:0 0 8px;color:#ff7a66}\n.m.w .amz p{font-size:17px;line-height:1.45;margin:0;max-width:24em}\n.m.w .pow{position:absolute;inset:0;display:flex;gap:20px}\n.m.w .pow .pt{flex:1;display:flex;flex-direction:column;min-width:0;min-height:0}\n.m.w .pow .cols{flex:1;overflow:auto;display:grid;grid-template-columns:1fr 1fr;gap:6px 30px;align-content:start;padding-top:8px}\n.m.w .pow .cols.one{grid-template-columns:1fr}\n.m.w .pow .v{font-size:clamp(13px,1.3vw,17px);line-height:1.45;min-height:1em}\n.m.w .pow .v.vfr{font-style:italic}\n.m.w .pow .v.vit{color:var(--mut)}\n.m.w .pow .cols .hd{font-family:var(--ff-t);color:var(--och);font-size:13px;letter-spacing:.12em;text-transform:uppercase}";document.head.append(_s2);
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
function capHTML(c){const m=String(c).match(/^([^,.]+)([,.])([\s\S]*)$/);return m?`<b>${esc(m[1])}</b>${m[2]}${esc(m[3])}`:esc(c)}
function img(k,cls){const i=new Image();i.decoding="async";i.alt="";if(cls)i.className=cls;if(IMGS[k])i.src=IMGS[k];return i}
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
}

Object.keys(W).forEach(k=>{if(_W0.has(k)||k==="mappa")return;const fn=W[k];W[k]=(f,m,s)=>{const a=fn(f,m,s||{})||{};const sz=()=>[f.clientWidth,f.clientHeight];return Object.assign({},a,{resize:()=>a.resize&&a.resize(...sz()),enter:()=>{a.enter&&a.enter(...sz());a.resize&&a.resize(...sz());}});};});
}
