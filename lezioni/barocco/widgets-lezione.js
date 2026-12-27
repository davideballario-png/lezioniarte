/* Widget propri del Barocco (si aggiungono a quelli della Preistoria) */
{
const _st=document.createElement("style");_st.textContent=":root{--ff:var(--fut);--ft:var(--hel);--shade:light-dark(rgba(60,40,10,.14),rgba(0,0,0,.5))}\n/* widgets */\n.bw{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px}\n.btns{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}\n.btns button{border:1px solid var(--line);background:var(--card);border-radius:999px;padding:6px 12px;font-family:var(--ff);font-size:13px}\n.btns button.on{background:var(--och);border-color:var(--och);color:#fff}\n.bwn{text-align:center;color:var(--mut);font-size:14px;min-height:1.4em}\n.stack{position:relative;flex:1;min-height:0}\n.stack img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .7s}\n.stack img.on{opacity:1}\n.cmp{position:relative;flex:1;min-height:0;touch-action:none;cursor:ew-resize}\n.cmp .box{position:absolute;overflow:hidden;box-shadow:0 6px 18px var(--shade)}\n.cmp img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.cmp .b{clip-path:inset(0 0 0 50%)}\n.cmp .ln{position:absolute;top:0;bottom:0;width:3px;margin-left:-1.5px;background:#fff;box-shadow:0 0 6px rgba(0,0,0,.5)}\n.cmp .ln:after{content:\"⇆\";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:38px;height:38px;border-radius:50%;background:var(--och);color:#fff;font:700 18px/38px var(--ff);text-align:center}\n.cmp .lb{position:absolute;top:8px;background:rgba(0,0,0,.6);color:#fff;font:600 12px var(--ff);letter-spacing:.08em;text-transform:uppercase;padding:4px 8px;border-radius:4px}\n.sd{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;flex:1;min-height:0;overflow:auto;align-content:start}\n.sd h3{font-family:var(--ff);font-size:clamp(13px,2.4vw,17px);letter-spacing:.06em;overflow-wrap:anywhere;text-transform:uppercase;text-align:center;padding:8px;border-bottom:3px solid var(--och)}\n.sd li{list-style:none;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:9px 12px;margin-top:8px;font-size:15px;line-height:1.35;opacity:0;transform:translateY(8px);transition:.4s}\n.sd li.on{opacity:1;transform:none}\n.sd .both{grid-column:1/3;text-align:center;font-size:15px;color:var(--mut)}\n.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px;overflow:auto;flex:1;min-height:0;align-content:start;padding:2px}\n.card{perspective:900px;height:190px;cursor:pointer}\n.card .in{position:relative;width:100%;height:100%;transition:transform .6s;transform-style:preserve-3d}\n.card.flip .in{transform:rotateY(180deg)}\n.card .f,.card .r{position:absolute;inset:0;backface-visibility:hidden;border-radius:12px;border:1px solid var(--line);background:var(--card);overflow:hidden;display:flex;flex-direction:column}\n.card .r{transform:rotateY(180deg);padding:12px;font-size:14px;line-height:1.4;justify-content:center}\n.card .f img{flex:1 1 0;min-height:0;object-fit:cover;width:100%}\n.card .f b{padding:8px 10px;font-family:var(--ff);font-size:15px}\n.card .r b{font-family:var(--ff);color:var(--och);margin-bottom:6px;font-size:15px}\n.card.q .f{padding:14px;justify-content:center;font-size:15.5px;line-height:1.4}\n.card.q .f i{font-style:normal;font:600 12px var(--ff);color:var(--och);letter-spacing:.1em;margin-bottom:8px;text-transform:uppercase}\n.sum{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;overflow:auto;flex:1;min-height:0;align-content:start}\n.sum button{display:flex;gap:10px;text-align:left;background:var(--card);border:1px solid var(--line);border-radius:10px;overflow:hidden;align-items:stretch;min-height:92px}\n.sum button:hover{border-color:var(--och)}\n.sum img{width:84px;object-fit:cover;flex:0 0 84px}\n.sum span{padding:8px 8px 8px 0;font-size:13.5px;line-height:1.35}\n.sum b{display:block;font-family:var(--ff);color:var(--och);font-size:13px;margin-bottom:2px}\n.tl{position:relative;flex:1;min-height:0;overflow-x:auto;overflow-y:hidden}\n.tl svg{position:absolute;left:0;top:0;height:100%}\n.tl .ev{cursor:pointer}\n.tl .card2{position:sticky;float:right;top:calc(100% - 130px);right:8px;bottom:8px;width:min(330px,70%);background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px;display:none;gap:10px;box-shadow:0 10px 30px var(--shade);font-size:14px;line-height:1.35}\n.tl .card2.on{display:flex}\n.tl .card2 img{width:90px;height:90px;object-fit:cover;border-radius:6px}\n.tl .card2 button{color:var(--och);font-family:var(--ff);margin-top:6px;font-size:13px}\n.leg{display:flex;flex-wrap:wrap;gap:10px 16px;justify-content:center;font-size:12.5px;color:var(--mut)}\n.leg span{display:inline-flex;align-items:center;gap:5px}\n.leg i{width:16px;height:8px;border-radius:2px;display:inline-block}\n@media (max-aspect-ratio:1/1){.cov .veil{background:linear-gradient(180deg,light-dark(rgba(239,231,216,.55),rgba(22,17,13,.5)) 0%,light-dark(rgba(239,231,216,.93),rgba(22,17,13,.9)) 35%,light-dark(rgba(239,231,216,.93),rgba(22,17,13,.9)) 75%,light-dark(rgba(239,231,216,.4),rgba(22,17,13,.4)))}}\n";document.head.append(_st);
const IMG=I, el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.innerHTML=x;return e};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const byTitle=t=>{const i=S.findIndex(s=>s.h===t&&!s.sec);return i>=0?i:S.findIndex(s=>s.h===t)};
const capHTML=c=>{const m=/(, |\. |: )/.exec(c);return m?`<b>${esc(c.slice(0,m.index+1))}</b> ${esc(c.slice(m.index+2))}`:`<b>${esc(c)}</b>`};


W.growth=(f)=>{
 const w=el("div","bw");const st=el("div","stack"),bt=el("div","btns"),nt=el("div","bwn");w.append(st,nt,bt);f.append(w);
 const ims=G.map(g=>{const im=new Image();im.src=IMG(g[0]);im.alt=g[1];st.append(im);return im});
 const bs=G.map((g,k)=>{const b=el("button",null,esc(g[1]));b.onclick=e=>{e.stopPropagation();stop();show(k)};bt.append(b);return b});
 const play=el("button",null,"▶ Guarda tutto");bt.append(play);
 let k=0,tm=null;function show(j){k=j;ims.forEach((im,i)=>im.classList.toggle("on",i===j));bs.forEach((b,i)=>b.classList.toggle("on",i===j));nt.textContent=G[j][2]}
 function stop(){clearInterval(tm);tm=null;play.textContent="▶ Guarda tutto"}
 play.onclick=e=>{e.stopPropagation();if(tm)return stop();show(0);play.textContent="❚❚ Pausa";tm=setInterval(()=>{if(k>=G.length-1)return stop();show(k+1)},1800)};
 show(0);return{leave:stop};
};
W.compare=(f,m)=>{
 const w=el("div","bw"),c=el("div","cmp");w.append(c);f.append(w);
 const box=el("div","box");c.append(box);
 box.innerHTML=`<img class="a" src="${IMG(m.a)}" alt="${esc(m.la)}"><img class="b" src="${IMG(m.b)}" alt="${esc(m.lb)}"><div class="ln"></div><span class="lb" style="left:8px">${esc(m.la)}</span><span class="lb" style="right:8px">${esc(m.lb)}</span>`;
 let p=.5;const set=v=>{p=Math.max(0,Math.min(1,v));box.querySelector(".b").style.clipPath=`inset(0 0 0 ${p*100}%)`;box.querySelector(".ln").style.left=p*100+"%"};
 const mv=e=>{const r=box.getBoundingClientRect();set((e.clientX-r.left)/r.width)};
 let drag=false;c.addEventListener("pointerdown",e=>{drag=true;c.setPointerCapture(e.pointerId);mv(e);e.stopPropagation()});
 c.addEventListener("pointermove",e=>drag&&mv(e));c.addEventListener("pointerup",()=>drag=false);c.addEventListener("click",e=>e.stopPropagation());
 set(.5);
 return{resize(){const W0=c.clientWidth,H0=c.clientHeight;const r=Math.max(R[m.a]||1,R[m.b]||1)*0.5+Math.min(R[m.a]||1,R[m.b]||1)*0.5;let w=W0,h=w/r;if(h>H0){h=H0;w=h*r}
  Object.assign(box.style,{width:w+"px",height:h+"px",left:(W0-w)/2+"px",top:(H0-h)/2+"px"})}};
};
W.camera=(f)=>{
 const w=el("div","bw cam");f.append(w);
 w.innerHTML=`<svg viewBox="0 0 400 260" style="flex:1;min-height:0;width:100%"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc8e8"/><stop offset="1" stop-color="#e6f0f5"/></linearGradient></defs>
 <rect x="0" y="0" width="150" height="260" fill="url(#sky)" opacity=".5"/>
 <g id="obj"><rect x="40" y="120" width="44" height="60" fill="#c9773b"/><polygon points="34,120 62,92 90,120" fill="#8f3b1b"/><rect x="56" y="150" width="12" height="30" fill="#5a3a20"/><circle cx="40" cy="55" r="14" fill="#f5c443"/></g>
 <rect x="0" y="180" width="150" height="80" fill="#7fae5a" opacity=".6"/>
 <rect x="200" y="30" width="150" height="200" fill="#1d1712" stroke="#000"/><rect x="196" y="30" width="8" height="200" fill="#3a2e24"/><rect x="346" y="30" width="4" height="200" fill="#efe7d8" opacity=".25"/><circle cx="200" cy="130" r="3.5" fill="#fff"/>
 <g id="rays" stroke="#f5c443" stroke-width="1.4" stroke-dasharray="5 5" opacity=".9"></g>
 <g id="img" transform="translate(0,0)"></g>
 <text x="275" y="248" text-anchor="middle" font-size="11" fill="currentColor">La scatola buia</text><text x="200" y="22" text-anchor="middle" font-size="11" fill="currentColor">Il foro</text><text x="75" y="250" text-anchor="middle" font-size="11" fill="currentColor">Il paesaggio</text>
 </svg><div class="bwn">L'immagine sulla parete in fondo è capovolta. Tocca per muovere la casa.</div>`;
 const svg=w.querySelector("svg"),rays=w.querySelector("#rays"),img=w.querySelector("#img"),obj=w.querySelector("#obj");
 let dy=0,dir=1,raf=0,off=0;
 function draw(){
  obj.setAttribute("transform",`translate(0,${dy})`);
  const P=[[62,92+dy],[40,180+dy],[84,180+dy],[40,55+dy]];
  const hx=200,hy=130,X=346;
  rays.innerHTML=P.map(([x,y])=>{const t=(X-hx)/(hx-x);const yy=hy+(hy-y)*t;return `<line x1="${x}" y1="${y}" x2="${X}" y2="${yy}" stroke-dashoffset="${-off}"/>`}).join("");
  const proj=(x,y)=>{const t=(X-hx)/(hx-x);return[X-2,hy+(hy-y)*t]};
  // draw inverted house on back wall (compressed horizontally as perspective)
  const roof=proj(62,92+dy),b1=proj(40,180+dy),top1=proj(40,120+dy),sun=proj(40,55+dy);
  img.innerHTML=`<g opacity=".95"><rect x="${X-14}" y="${Math.min(b1[1],top1[1])}" width="12" height="${Math.abs(b1[1]-top1[1])}" fill="#c9773b"/><polygon points="${X-17},${top1[1]} ${X-8},${roof[1]} ${X+1},${top1[1]}" fill="#8f3b1b"/><circle cx="${X-8}" cy="${sun[1]}" r="5" fill="#f5c443"/></g>`;
 }
 function loop(){off+=0.6;draw();raf=requestAnimationFrame(loop)}
 svg.addEventListener("click",e=>{e.stopPropagation();dy+=dir*10;if(dy>=20||dy<=-20)dir*=-1;draw()});
 draw();
 return{enter(){cancelAnimationFrame(raf);if(!matchMedia("(prefers-reduced-motion: reduce)").matches)loop()},leave(){cancelAnimationFrame(raf)}};
};
W.simdiff=(f)=>{
 const A=["Ordine e simmetria","Linee dritte, forme semplici","Luce chiara e uniforme","Figure calme e ferme","Spazio misurato con la prospettiva","Colori calmi e chiari"];
 const B=["Movimento e sorpresa","Linee curve, facciate che ondeggiano","Luce forte e buio profondo","Figure in azione, emozioni forti","Illusioni: soffitti che si aprono sul cielo","Ori, marmi colorati, stucchi"];
 const w=el("div","bw");const g=el("div","sd");w.append(g);f.append(w);
 g.innerHTML=`<div class="both">In comune: colonne, archi, cupole e frontoni presi dall'arte antica.</div><div><h3>Rinascimento</h3><ul>${A.map(a=>`<li>${a}</li>`).join("")}</ul></div><div><h3>Barocco</h3><ul>${B.map(a=>`<li>${a}</li>`).join("")}</ul></div>`;
 const lis=[...g.querySelectorAll("li")];const order=[];for(let i=0;i<A.length;i++){order.push(lis[i],lis[i+A.length])}
 let tms=[];
 return{enter(){order.forEach((li,k)=>tms.push(setTimeout(()=>li.classList.add("on"),300+k*350)))},leave(){tms.forEach(clearTimeout);tms=[]}};
};
const GLO=[["Barocco","Dal portoghese barroco, una perla irregolare. È lo stile del Seicento e del primo Settecento, pieno di movimento e meraviglia.","p/s77_0.webp"],
 ["Chiaroscuro","Il contrasto forte tra zone di luce e zone di buio. Caravaggio lo usa per far uscire le figure dall'ombra.","p/s87_0.webp"],
 ["Cupola","Copertura a forma di mezza sfera sopra un edificio. Guarini le costruisce con archi che si incrociano.","p/s21_0.webp"],
 ["Facciata ondulata","Una facciata che non è piatta ma si piega in curve, come un'onda. Esempio: Palazzo Carignano.","p/s42_0.webp"],
 ["Veduta","Un dipinto che mostra una città o un paesaggio in modo preciso e riconoscibile.","p/s65_0.webp"],
 ["Camera ottica","Scatola buia con un piccolo foro: la luce che entra proietta l'immagine capovolta del paesaggio.","p/s68_0.webp"],
 ["Quadratura","Pittura che crea finte architetture in prospettiva su soffitti e pareti, per ingannare l'occhio.","p/s122_0.webp"],
 ["Croce greca","Pianta di chiesa con quattro bracci uguali. Era l'idea di Bramante e di Michelangelo per San Pietro.","p/s133_0.webp"],
 ["Croce latina","Pianta di chiesa con un braccio più lungo degli altri. Maderno la usa per allungare San Pietro.","p/s134_0.webp"],
 ["Colonnato","Una fila di colonne. Quello di Bernini in piazza San Pietro sembra due braccia che accolgono.","p/s141_0.webp"],
 ["Baldacchino","Copertura sopra un altare o un trono. Quello di Bernini in San Pietro è di bronzo, con colonne a spirale.","p/s150_1.webp"],
 ["Ostensione","Quando la Sindone viene mostrata al pubblico, in occasioni speciali.","p/s40_0.webp"]];
W.glossary=(f)=>{const w=el("div","bw"),g=el("div","cards");w.append(g);f.append(w);
 GLO.forEach(([t,d,im])=>{const c=el("div","card",`<div class="in"><div class="f"><img src="${IMG(im)}" alt=""><b>${t}</b></div><div class="r"><b>${t}</b>${d}</div></div>`);c.onclick=e=>{e.stopPropagation();c.classList.toggle("flip")};g.append(c)});return{}};
const QZ=[["Perché si dice «barocco»?","Dal portoghese barroco: una perla dalla forma irregolare."],
 ["Chi sono i due grandi architetti del Barocco a Torino?","Guarino Guarini e Filippo Juvarra."],
 ["Che forma ha la Cittadella di Torino?","Una stella a cinque punte."],
 ["Che cosa ha di speciale la cupola di San Lorenzo?","È fatta di archi che si incrociano e formano una stella a otto punte."],
 ["Perché fu costruita la Basilica di Superga?","Per un voto del duca Vittorio Amedeo II durante l'assedio di Torino del 1706."],
 ["Che cosa accadde a Superga il 4 maggio 1949?","L'aereo della squadra del Grande Torino si schiantò contro la collina."],
 ["A che cosa serviva la camera ottica?","A proiettare l'immagine del paesaggio per disegnarlo con precisione."],
 ["Come usa la luce Caravaggio?","Con forti contrasti: figure illuminate che escono dal buio (chiaroscuro)."],
 ["Perché la prima versione di San Matteo e l'angelo fu rifiutata?","Il santo sembrava un contadino rozzo, con i piedi sporchi, guidato dall'angelo come un bambino."],
 ["Che cos'è la quadratura?","Una pittura di finte architetture in prospettiva, come nel soffitto di Sant'Ignazio di Andrea Pozzo."],
 ["Quale momento del mito scolpisce Bernini in Apollo e Dafne?","Il momento esatto in cui Dafne si trasforma in albero di alloro."],
 ["Che differenza c'è tra il David di Michelangelo e quello di Bernini?","Michelangelo lo mostra prima della lotta, Bernini nel mezzo dell'azione, mentre lancia il sasso."],
 ["Che cosa rappresenta il colonnato di piazza San Pietro?","Due braccia che accolgono i fedeli."],
 ["Chi allungò San Pietro trasformandola in una croce latina?","Carlo Maderno."]];
W.quiz=(f)=>{const w=el("div","bw"),g=el("div","cards");w.append(g);f.append(w);
 QZ.forEach(([q,a],k)=>{const c=el("div","card q",`<div class="in"><div class="f"><i>Domanda ${k+1}</i>${q}</div><div class="r"><b>Risposta</b>${a}</div></div>`);c.onclick=e=>{e.stopPropagation();c.classList.toggle("flip")};g.append(c)});return{}};
const SUM=[[1,"Da città romana a scacchiera, Torino diventa capitale e cresce tre volte, difesa dalla Cittadella a stella."],
 [2,"Intorno a piazza Castello nascono i palazzi dei Savoia, ricchi di ori, specchi e lampadari."],
 [3,"Guarini costruisce cupole di archi incrociati a San Lorenzo e nella Cappella della Sindone."],
 [4,"Juvarra firma Palazzo Madama, Superga, la Venaria e Stupinigi."],
 [5,"Canaletto e Bellotto dipingono le città con la precisione della camera ottica."],
 [6,"Il Barocco è movimento, curve, luce e meraviglia; il Rinascimento è ordine e calma."],
 [7,"Caravaggio dipinge storie sacre con persone vere e con la luce che esce dal buio."],
 [8,"Pietro da Cortona e Andrea Pozzo aprono i soffitti sul cielo."],
 [9,"Bernini rende il marmo vivo: Apollo e Dafne, il David, Santa Teresa."],
 [10,"San Pietro: cento anni di progetti, la cupola di Michelangelo, il colonnato di Bernini."]];
W.summary=(f)=>{const w=el("div","bw"),g=el("div","sum");w.append(g);f.append(w);
 SUM.forEach(([c,t])=>{const i=S.findIndex(s=>s.sec&&s.ch===c);const m=S[i].m[0];const b=el("button",null,`<img src="${IMG(m.f)}" alt=""><span><b>${esc(CH[c])}</b>${esc(t)}</span>`);b.onclick=e=>{e.stopPropagation(); goSlide(i)};g.append(b)});return{}};
const TL={y0:1560,y1:1760,per:[["Caravaggio",1571,1610,"#b0462a"],["Bernini",1598,1680,"#c99a2e"],["Guarini",1624,1683,"#4f7a8c"],["Juvarra",1678,1736,"#6d8a3e"]],
 ev:[[1563,"Torino capitale","Torino diventa capitale"],[1564,"La Cittadella","La Cittadella"],[1578,"La Sindone a Torino","La Sindone"],[1600,"Cappella Contarelli","La Cappella Contarelli"],
 [1606,"Cena in Emmaus (Brera)","La Cena in Emmaus"],[1612,"Facciata di Maderno","Da croce greca a croce latina"],[1620,"1° ampliamento","Torino cresce"],[1624,"Apollo e Dafne","Apollo e Dafne di Bernini"],
 [1633,"Baldacchino","Il Baldacchino"],[1639,"Volta Barberini","Il soffitto di Palazzo Barberini"],[1652,"Santa Teresa","L'Estasi di Santa Teresa"],[1667,"Colonnato","Il colonnato di Bernini"],
 [1673,"2° ampliamento","Torino cresce"],[1680,"San Lorenzo","San Lorenzo: una chiesa nascosta"],[1679,"Palazzo Carignano","Palazzo Carignano"],[1694,"Cappella della Sindone","Il Duomo e la cupola della Sindone"],[1694,"Volta di Sant'Ignazio","Il soffitto di Sant'Ignazio"],
 [1706,"Assedio di Torino","Superga, sulla collina"],[1714,"3° ampliamento","Torino cresce"],[1721,"Palazzo Madama","Palazzo Madama"],[1731,"Superga","La Basilica di Superga"],[1729,"Stupinigi","La Palazzina di Stupinigi"],[1745,"Bellotto a Torino","Bellotto a Torino"]]};
W.timeline=(f)=>{
 const w=el("div","bw");const leg=el("div","leg",TL.per.map(p=>`<span><i style="background:${p[3]}"></i>${p[0]} (${p[1]}-${p[2]})</span>`).join("")+`<span><i style="background:var(--och);width:8px;height:8px;border-radius:50%"></i>opera o evento</span>`);
 const box=el("div","tl"),card=el("div","card2");box.append(card);w.append(leg,box);f.append(w);
 const sel=k=>{const e=TL.ev[k];const i=byTitle(e[2]);const s=S[i];const m=s&&s.m.find(x=>x.f);
  card.innerHTML=`${m?`<img src="${IMG(m.f)}" alt="">`:""}<div><b>${e[0]}</b> · ${esc(e[1])}<br><button>Vai alla slide →</button></div>`;card.classList.add("on");card.querySelector("button").onclick=ev=>{ev.stopPropagation(); goSlide(i)}};
 box.addEventListener("click",e=>e.stopPropagation());
 function draw(){
  const Hd=box.clientHeight;let Wd=box.clientWidth;if(!Wd)return;Wd=Math.max(Wd,1000);const ns="http://www.w3.org/2000/svg";
  const old=box.querySelector("svg");old&&old.remove();
  const svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox",`0 0 ${Wd} ${Hd}`);svg.style.width=Wd+"px";
  const pad=28,X=y=>pad+(y-TL.y0)/(TL.y1-TL.y0)*(Wd-2*pad),axisY=Hd*0.62;
  let h=`<line x1="${pad}" x2="${Wd-pad}" y1="${axisY}" y2="${axisY}" stroke="currentColor" stroke-width="2"/>`;
  for(let y=TL.y0;y<=TL.y1;y+=20)h+=`<line x1="${X(y)}" x2="${X(y)}" y1="${axisY-5}" y2="${axisY+5}" stroke="currentColor"/><text x="${X(y)}" y="${axisY+20}" font-size="12" text-anchor="middle" fill="currentColor">${y}</text>`;
  TL.per.forEach((p,k)=>{const y=axisY+30+k*14;h+=`<rect x="${X(p[1])}" y="${y}" width="${X(p[2])-X(p[1])}" height="9" rx="3" fill="${p[3]}"/><text x="${X(p[2])+4}" y="${y+8}" font-size="11" fill="currentColor">${p[0]}</text>`});
  // levels for labels
  const fs=Wd<600?11:14, lv=[], idx=TL.ev.map((e,k)=>k).sort((a,b)=>TL.ev[a][0]-TL.ev[b][0]);
  const maxL=Math.max(3,Math.floor((axisY-20)/(fs+8)));
  idx.forEach(k=>{const e=TL.ev[k],x=X(e[0]),tw=e[1].length*fs*0.56+8;let L=0;while(L<maxL-1&&lv[L]!=null&&lv[L]>x-2)L++;lv[L]=x+tw;
   const y=axisY-14-L*(fs+8);
   h+=`<g class="ev" data-k="${k}"><line x1="${x}" x2="${x}" y1="${axisY}" y2="${y+3}" stroke="var(--och)" stroke-width="1" opacity=".6"/><circle cx="${x}" cy="${axisY}" r="5" fill="var(--och)"/><text x="${x+3}" y="${y}" font-size="${fs}" fill="currentColor">${esc(e[1])}</text><rect x="${x-2}" y="${y-fs}" width="${tw}" height="${fs+5}" fill="transparent"/><circle cx="${x}" cy="${axisY}" r="10" fill="transparent"/></g>`});
  svg.innerHTML=h;box.prepend(svg);
  svg.querySelectorAll(".ev").forEach(g=>g.addEventListener("click",e=>{e.stopPropagation();sel(+g.dataset.k)}));
 }
 return{resize:draw,enter:draw};
};


}
