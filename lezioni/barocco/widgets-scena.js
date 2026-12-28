/* Animazioni del Barocco: maschere, pianta della cupola, colonnato, camera ottica, acconciatura.
   Si aggiungono ai widget di Preistoria e widgets-lezione.js. I testi sono nodi normali: li traduce lingue.js. */
{
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.innerHTML=x;return e};
const calmo=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
const st=el("style");st.textContent=`
.cmpf{position:absolute;inset:0;width:100%;height:100%}.cmp{position:absolute;inset:0;display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:0 6px;padding:12% 2.5% 1.2%}
.cmp button{display:flex;flex-direction:column;min-width:0;min-height:0;height:100%;padding:0;border:0;background:none;color:inherit;cursor:pointer;justify-content:flex-end;align-items:stretch}
.cmp i{flex:1;min-height:0;position:relative;display:block}
.cmp img{position:absolute;left:-17%;top:0;width:134%;height:100%;object-fit:contain;object-position:50% 100%;transform-origin:50% 100%}
.cmp b{flex:none;padding-top:10px;font:700 clamp(13px,1.35vw,22px)/1.2 var(--fut);text-align:center;color:light-dark(#2a1a10,#fff3df)}
.cmp.via button{animation:cmpsu .7s cubic-bezier(.2,.9,.3,1.25) both;animation-delay:calc(var(--k)*.22s)}
.cmp.via img{animation:cmpin 3.2s ease-in-out calc(2.4s + var(--k)*.3s) 2}
.cmp button:focus-visible{outline:2px solid var(--och);outline-offset:-2px}
@keyframes cmpsu{from{opacity:0;transform:translateY(16%) scale(.86)}}
@keyframes cmpin{0%,100%{transform:rotate(0)}25%{transform:rotate(-2.4deg)}75%{transform:rotate(2.4deg)}}
@media(max-width:700px){.cmp{grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:8px 4px;padding-top:26%}.cmp img{left:-6%;width:112%}.cmp b{padding-top:4px;font-size:12px}}
@media(prefers-reduced-motion:reduce){.cmp.via button,.cmp.via img{animation:none}}
.sce svg{flex:1;min-height:0;width:100%}.sce .bwn{font-size:clamp(13px,1.15vw,18px);color:var(--ink);min-height:2.6em;line-height:1.3}
.sce .btns{align-items:center}.sce .btns button{min-height:36px;color:var(--ink)}.sce .btns button.on{color:#fff}
.sce input[type=range]{width:min(260px,46%);height:36px;margin:0;accent-color:var(--och);touch-action:none}
.sce .riga{display:flex;align-items:center;justify-content:center;gap:10px;font:500 14px var(--fut);min-height:36px}.sce .riga[data-no]{visibility:hidden}
.stl .co{fill:none;stroke:var(--mut);stroke-width:3}.stl .lu{fill:#f6cf6a;opacity:0;transition:opacity 1s}.stl.fine .lu{opacity:.55}.stl.fine .ce{opacity:.95}
.stl .ar{fill:none;stroke:light-dark(#8d7a63,#cdb99c);stroke-width:13;stroke-dasharray:1;stroke-dashoffset:1}.stl .ab{fill:none;stroke:light-dark(#fbf5ea,#2b221b);stroke-width:9;stroke-dasharray:1;stroke-dashoffset:1}
.stl :is(.ar,.ab).on{stroke-dashoffset:0;transition:stroke-dashoffset .65s ease-in-out}
.pfu [data-p]{transition:opacity .6s,transform .6s cubic-bezier(.2,.9,.3,1.15);transform-origin:165px 270px}.pfu [data-p].no{opacity:0;transform:translateY(24px) scale(.9)}
.pfu .cap{fill:#7a4b2c;stroke:#5a3620;transition:fill .8s,stroke .8s}.pfu .ci .cap{fill:#ddd6cd;stroke:#a79c90}.pfu .vol{fill:light-dark(#2a211b,#efe3d2)}
@media(prefers-reduced-motion:reduce){.pfu [data-p],.pfu .cap,.stl :is(.ar,.ab).on,.stl .lu{transition:none}}
`;document.head.append(st);

/* ---------- la compagnia: otto maschere, un tocco apre la storia ---------- */
W.compagnia=f=>{
 const M=[["arlecchino","Arlecchino"],["pantalone","Pantalone"],["balanzone","Il dottor Balanzone"],["colombina","Colombina"],["capitano","Il Capitano"],["pulcinella","Pulcinella"],["rugantino","Rugantino"],["gianduja","Gianduja"]];
 let sm="";for(let i=0;i<12;i++)sm+=`Q${i*100+50} ${i%2?205:235} ${i*100+100} 118`;
 f.append(el("div",null,`<svg class="cmpf" viewBox="0 0 1200 640" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="cmpt" x1="0" x2="50" y1="0" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="repeat"><stop offset="0" stop-color="#7d1418"/><stop offset=".45" stop-color="#b3262b"/><stop offset="1" stop-color="#7d1418"/></linearGradient></defs><path d="M0 0H1200V640H0z" fill="light-dark(#f0dfc0,#3a2a20)"/><path d="M0 520H1200V640H0z" fill="light-dark(#c79a63,#6e4b2c)"/><path d="M0 560H1200M0 604H1200" stroke="light-dark(#a87c48,#543720)" stroke-width="2"/><path d="M0 0V118${sm}V0z" fill="url(#cmpt)"/><path d="M0 118${sm}" fill="none" stroke="#e2b04a" stroke-width="7"/></svg>`).firstChild);
 const w=el("div","cmp",M.map(([n,t],k)=>`<button type="button" style="--k:${k}" data-t="${t}"><i><img src="${I("p/x_"+n+".webp")}" alt=""></i><b>${t}</b></button>`).join(""));f.append(w);
 w.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;e.stopPropagation();const i=S.findIndex(s=>s.h===b.dataset.t);if(i>=0)goSlide(i)});
 return{enter(){w.classList.remove("via");w.getBoundingClientRect();w.classList.add("via")},leave(){w.classList.remove("via")}};
};

/* ---------- San Lorenzo: gli otto archi si incrociano (stella {8/3}) ---------- */
W.stella=f=>{
 const P=[...Array(8)].map((_,i)=>{const a=(i*45-67.5)*Math.PI/180;return[150+128*Math.cos(a),150+128*Math.sin(a)]}),q=p=>p.map(v=>v.toFixed(1)).join(" ");
 const r=128*Math.cos(3*Math.PI/8)/Math.cos(Math.PI/8),O=[...Array(8)].map((_,i)=>{const a=(i*45-67.5)*Math.PI/180;return q([150+r*Math.cos(a),150+r*Math.sin(a)])}).join("L");
 const w=el("div","bw sce stl");
 w.innerHTML=`<svg viewBox="8 8 284 284" role="img" aria-label="Pianta della cupola di San Lorenzo"><circle class="co" cx="150" cy="150" r="136"/><circle class="lu" cx="150" cy="150" r="134"/><path class="lu ce" d="M${O}Z"/>${P.map((p,i)=>{const d=`M${q(p)}L${q(P[(i+3)%8])}`;return`<path class="ar" pathLength="1" d="${d}"/><path class="ab" pathLength="1" d="${d}"/>`}).join("")}</svg><div class="bwn"></div><div class="btns"><button type="button">Rivedi</button></div>`;
 f.append(w);const L=[...w.querySelectorAll(".ar,.ab")],n=w.querySelector(".bwn");let T=[];
 const ferma=()=>{T.forEach(clearTimeout);T=[]};
 const fine=()=>{w.classList.add("fine");n.textContent="Otto archi formano una stella a otto punte. Al centro resta un ottagono pieno di luce."};
 const via=()=>{ferma();w.classList.remove("fine");L.forEach(p=>p.classList.remove("on"));n.textContent="Gli archi si incrociano, uno dopo l’altro.";
  if(calmo()){L.forEach(p=>p.classList.add("on"));return fine()}
  L.forEach((p,i)=>T.push(setTimeout(()=>p.classList.add("on"),300+(i>>1)*560)));T.push(setTimeout(fine,5200))};
 w.querySelector("button").onclick=e=>{e.stopPropagation();via()};
 return{enter:via,leave:ferma};
};

/* ---------- piazza San Pietro: dal punto giusto le quattro file diventano una ---------- */
W.colonne=f=>{
 const w=el("div","bw sce");
 const F=[86,150],CO=[];for(let a=-64;a<=64;a+=4)[118,132,146,160].forEach((R,k)=>CO.push([F[0]+R*Math.cos(a*Math.PI/180),F[1]+R*Math.sin(a*Math.PI/180),R*.0165,k]));
 w.innerHTML=`<svg viewBox="0 0 640 300" role="img" aria-label="Il colonnato visto dall’alto e visto da te"><rect x="6" y="6" width="272" height="288" rx="6" fill="light-dark(#e6dcc8,#2b231c)"/><rect x="296" y="6" width="338" height="288" rx="6" fill="light-dark(#cfe0ea,#25323a)"/><path d="M296 214H634V288a6 6 0 0 1-6 6H302a6 6 0 0 1-6-6z" fill="light-dark(#d8c9ae,#3a3027)"/>
 ${CO.map(c=>`<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="3.1" fill="light-dark(#8d7a63,#d8c6aa)"/>`).join("")}<path class="cono" fill="#e08a3c" opacity=".22"/><circle cx="${F[0]}" cy="${F[1]}" r="9" fill="none" stroke="var(--och)" stroke-width="2" stroke-dasharray="3 3"/><circle class="oc" r="6.5" fill="var(--och)" stroke="#fff" stroke-width="1.5"/><g class="vi"></g></svg>
 <div class="bwn"></div><div class="riga"><input type="range" min="-100" max="100" value="0" aria-label="Sposta chi guarda"><button type="button" class="btnf">Vai sul punto</button></div>`;
 const b=w.querySelector(".btnf");b.style.cssText="min-height:36px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:6px 14px;font:500 14px var(--fut)";
 f.append(w);const vi=w.querySelector(".vi"),oc=w.querySelector(".oc"),co=w.querySelector(".cono"),n=w.querySelector(".bwn"),rg=w.querySelector("input"),G=["#fff6e6","#d9c7aa","#b39d7e","#8d7960"];let raf=0;
 function draw(v){
  const O=[F[0],F[1]+v*.9],mz=.72,sc=165/mz,mira=Math.atan2(F[1]-O[1],F[0]+139-O[0]);
  oc.setAttribute("cx",O[0]);oc.setAttribute("cy",O[1]);
  co.setAttribute("d",`M${O[0]} ${O[1]}L${O[0]+170*Math.cos(mira-mz)} ${O[1]+170*Math.sin(mira-mz)}A170 170 0 0 1 ${O[0]+170*Math.cos(mira+mz)} ${O[1]+170*Math.sin(mira+mz)}Z`);
  vi.innerHTML=CO.map(c=>{const dx=c[0]-O[0],dy=c[1]-O[1];return[Math.hypot(dx,dy),Math.atan2(dy,dx)-mira,c[2],c[3]]}).filter(c=>Math.abs(c[1])<mz-.03).sort((a,b)=>b[0]-a[0]).map(([d,a,r,k])=>{
   const x=465+a*sc,l=r/d*sc*2,h=118*139/d,y=172+h*.36;return`<path fill="${G[k]}" stroke="#6b5a45" stroke-width=".5" d="M${(x-l/2).toFixed(1)} ${y.toFixed(1)}v${(-h).toFixed(1)}h${l.toFixed(1)}v${h.toFixed(1)}z"/>`}).join("");
  const s=Math.abs(v)<4?"Sei sul punto giusto: le quattro file sembrano una sola.":"Fuori dal punto le file si separano: sembra una foresta di colonne.";if(n.textContent!==s&&n.dataset.s!==s){n.dataset.s=s;n.textContent=s}
 }
 const va=(a,z,ms)=>{cancelAnimationFrame(raf);if(calmo()){rg.value=z;return draw(z)}const t0=performance.now(),p=t=>{const q=Math.min(1,(t-t0)/ms),s=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2,v=a+(z-a)*s;rg.value=v;draw(v);if(q<1)raf=requestAnimationFrame(p)};raf=requestAnimationFrame(p)};
 rg.addEventListener("input",e=>{cancelAnimationFrame(raf);draw(+rg.value)});b.onclick=e=>{e.stopPropagation();va(+rg.value,0,1400)};
 draw(80);
 return{enter(){va(80,0,4200)},leave(){cancelAnimationFrame(raf)}};
};

/* ---------- camera ottica: un vero quadro di Canaletto attraversa il foro ---------- */
W.camera=f=>{
 const w=el("div","bw sce"),id="cam"+Math.random().toString(36).slice(2,7),foto=I("p/s64_0.webp"),H=[330,150],K=.86,
 SC=`<g clip-path="url(#${id}a)"><image href="${foto}" x="24" y="82" width="242" height="136" preserveAspectRatio="xMidYMid slice"/><g class="go"><path d="M-26 0C-16 9 16 9 28 -3L31 -9 27 -4C14 3 -12 3 -26 0Z" fill="#17110d"/><path d="M-9 1v-8h11v8z" fill="#a52a1a"/><path d="M-19 1v-15M-19 -9l-6 14" stroke="#17110d" stroke-width="2"/><circle cx="-19" cy="-16" r="2.4" fill="#17110d"/></g></g>`;
 w.innerHTML=`<svg viewBox="0 0 640 300" role="img" aria-label="Come funziona la camera ottica"><defs><clipPath id="${id}a"><rect x="24" y="82" width="242" height="136"/></clipPath><filter id="${id}b" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="0"/></filter></defs>
 ${SC}
 <rect x="24" y="82" width="242" height="136" fill="none" stroke="var(--line)"/>
 <path d="M330 18H624V282H330Z" fill="#17120e"/><g class="fuori" filter="url(#${id}b)"><g class="pr">${SC}</g></g>
 <g class="ra" fill="none" stroke="#f3c04a" stroke-width="1.8" stroke-dasharray="7 6"><path/><path/></g>
 <path class="pa" d="M330 18V140M330 160V282" stroke="#6b4a2e" stroke-width="9"/><path d="M326 18H628V282H326" fill="none" stroke="#6b4a2e" stroke-width="7"/><ellipse class="le" cx="330" cy="150" rx="5" ry="15" fill="#bfe3f2" stroke="#6b8fa0"/><path class="sp" d="M600 40L618 262" stroke="#cfe4ee" stroke-width="5"/></svg>
 <div class="bwn"></div><div class="riga"><span>Foro piccolo</span><input type="range" min="0" max="100" value="12" aria-label="Grandezza del foro"><span>Foro grande</span></div>
 <div class="btns"><button type="button">Il foro</button><button type="button">La lente</button><button type="button">Lo specchio</button></div>`;
 f.append(w);const q=s=>w.querySelector(s),go=[...w.querySelectorAll(".go")],pr=q(".pr"),fu=q(".fuori"),bl=q("feGaussianBlur"),ra=[...w.querySelectorAll(".ra path")],n=q(".bwn"),rg=q("input"),B=[...w.querySelectorAll(".btns button")];
 let m=0,raf=0,gira=-1,sx=70,v=1.1,t1=0;
 const TX=["La luce passa dal foro e i raggi si incrociano: l’immagine è capovolta. La gondola va da una parte, la sua immagine dall’altra.","Con una lente l’immagine è luminosa e anche nitida.","Uno specchio la raddrizza: ora il pittore può ricalcarla sul foglio. Destra e sinistra restano scambiate."];
 function luce(){const g=+rg.value/100,h=m?0:g;bl.setAttribute("stdDeviation",(m?0:.3+4.6*h).toFixed(2));fu.setAttribute("opacity",m?1:(.38+.6*h).toFixed(2));q(".pa").setAttribute("d",`M330 18V${m?134:146-10*h}M330 ${m?166:154+10*h}V282`)}
 function posa(){go.forEach(x=>x.setAttribute("transform",`translate(${sx.toFixed(1)} 206) scale(1.15)`));pr.setAttribute("transform",`translate(${H[0]} ${H[1]}) scale(${-K} ${(gira*K).toFixed(3)}) translate(${-H[0]} ${-H[1]})`);
  [[sx,190],[200,104]].forEach(([x,y],i)=>ra[i].setAttribute("d",`M${x} ${y}L${H[0]-(x-H[0])*K} ${H[1]+(y-H[1])*K*gira}`));q(".ra").setAttribute("opacity",m===2?0:.9)}
 function passo(t){const d=Math.min(50,t-t1||16);t1=t;sx+=v*d*.03;if(sx>236||sx<56){v=-v;sx=Math.max(56,Math.min(236,sx))}gira+=((m===2?1:-1)-gira)*Math.min(1,d*.006);posa();raf=requestAnimationFrame(passo)}
 function modo(k){m=k;n.textContent=TX[k];B.forEach((b,i)=>{b.classList.toggle("on",i===k);b.setAttribute("aria-pressed",i===k)});q(".riga").toggleAttribute("data-no",k>0);q(".le").style.display=k?"":"none";q(".sp").style.display=k===2?"":"none";if(calmo())gira=k===2?1:-1;luce();posa()}
 B.forEach((b,i)=>b.onclick=e=>{e.stopPropagation();modo(i)});rg.addEventListener("input",luce);modo(0);
 return{enter(){cancelAnimationFrame(raf);t1=0;if(calmo())posa();else raf=requestAnimationFrame(passo)},leave(){cancelAnimationFrame(raf)}};
};

/* ---------- l'acconciatura a pouf, un passo alla volta ---------- */
W.pouf=f=>{
 const P=["Si comincia dai capelli veri, tirati indietro.","Sopra la testa si appoggia un cuscino, tenuto da fili di ferro.","I capelli coprono il cuscino. Se non bastano, si aggiungono ciocche finte.","Ai lati si arrotolano i ricci.","Si copre tutto di cipria bianca.","Per finire: nastri, perle, fiori e piume."];
 const ric=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})" ><ellipse class="cap" rx="21" ry="10.5" stroke-width="1.6"/><ellipse rx="8" ry="4.6" cx="-10" fill="none" stroke="currentColor" opacity=".45"/></g>`;
 const pi=(x,y,r,c)=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0C-20 -26 -17 -66 5 -86C24 -64 19 -28 0 0ZM1 -2C3 -28 5 -52 5 -78" fill="${c}" stroke="#fff" stroke-width="1.2"/>`,fi=(x,y,c)=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<circle cx="${(6.5*Math.cos(a*.01745)).toFixed(1)}" cy="${(6.5*Math.sin(a*.01745)).toFixed(1)}" r="5" fill="${c}"/>`).join("")}<circle r="3.6" fill="#f3c04a"/></g>`;
 const w=el("div","bw sce pfu");
 w.innerHTML=`<svg viewBox="20 -8 300 428" role="img" aria-label="Come si costruisce un’acconciatura del Settecento"><g data-p="5">${pi(236,92,34,"#c4574a")}${pi(216,78,12,"#5b8fb0")}${pi(196,78,-10,"#e2b04a")}</g>
 <g data-p="1"><path d="M136 262C116 206 128 112 186 88C244 84 262 140 226 276Z" fill="#cdb58c" stroke="#8d7a5a" stroke-width="2"/><path d="M128 226C158 214 206 220 238 238M127 184C158 172 218 178 246 196M138 142C168 132 220 136 248 150M160 106C184 98 216 100 234 110" fill="none" stroke="#6b5a45" stroke-width="2"/></g>
 <path class="vol" d="M168 250C150 246 136 256 133 272C131 281 133 286 130 291L121 306C120 309 124 310 128 310C127 314 125 316 127 319C129 320 127 323 128 326C130 328 128 333 131 337C135 342 146 341 155 340C159 349 158 361 152 373C138 381 112 387 96 404L92 420H252C250 402 226 385 207 377C198 366 199 348 203 332C210 318 214 290 204 268C196 254 182 250 168 250Z"/>
 <g data-p="0"><path class="cap" stroke-width="2" d="M137 262C146 236 192 230 212 258C226 280 220 322 204 338C206 312 200 292 186 284C166 280 148 276 137 262Z"/></g>
 <g data-p="2"><path class="cap" stroke-width="2" d="M136 268C126 252 118 226 112 196C106 144 130 86 184 72C246 62 282 110 268 172C260 214 240 252 214 292C198 300 194 284 186 280C166 276 148 278 136 268Z"/><path d="M150 266C130 220 122 140 172 80M172 270C152 214 154 130 200 72M194 278C190 220 196 140 228 80M212 284C226 226 246 170 254 104" fill="none" stroke="currentColor" opacity=".35" stroke-width="1.6"/></g>
 <g data-p="3">${ric(240,214,-38)}${ric(228,244,-38)}${ric(216,274,-38)}${ric(208,304,-30)}${ric(212,340,68)}</g>
 <g data-p="5"><path d="M110 178C142 206 214 204 272 152L270 172C214 222 144 224 113 198Z" fill="#5b8fb0"/><path d="M122 132C152 158 214 154 262 112" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray=".1 8" stroke-linecap="round"/>${fi(132,200,"#e58aa0")}${fi(153,209,"#f2b8c4")}${fi(175,211,"#d9607c")}${fi(196,82,"#e58aa0")}${fi(218,84,"#f2b8c4")}${fi(238,96,"#d9607c")}</g></svg>
 <div class="bwn"></div><div class="btns"><button type="button" aria-label="Passo precedente">←</button><button type="button" aria-label="Passo successivo">→</button></div>`;
 f.append(w);const g=[...w.querySelectorAll("[data-p]")],sv=w.querySelector("svg"),n=w.querySelector(".bwn"),[a,b]=w.querySelectorAll("button");let k=0,t=0;
 const mostra=j=>{k=Math.max(0,Math.min(5,j));g.forEach(x=>x.classList.toggle("no",+x.dataset.p>k||(+x.dataset.p===1&&k>1)));sv.classList.toggle("ci",k>3);n.textContent=P[k];a.disabled=!k;b.disabled=k===5};
 const ferma=()=>clearInterval(t);a.onclick=e=>{e.stopPropagation();ferma();mostra(k-1)};b.onclick=e=>{e.stopPropagation();ferma();mostra(k+1)};mostra(5);
 return{enter(){ferma();if(calmo())return mostra(5);mostra(0);t=setInterval(()=>{mostra(k+1);if(k===5)ferma()},2600)},leave:ferma};
};
}
