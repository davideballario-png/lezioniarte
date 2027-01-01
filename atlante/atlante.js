import {asse,storico,data,periodo,aree,tipi,normalizza,carica} from '/dati/catalogo.js?v=5662a71e';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
const oggi=new Date().getFullYear(),min=asse(-40000),max=oggi;
const track=$('traccia'),board=$('tavola');
let db,ids,shown=[],left=1300,span=401,cursor=1436,selected=null,frame=0;
let width,gutter,step,land,loading=false,editing=false;
const group=(key,values)=>Object.entries(values).map(([v,s])=>`<label><input type="checkbox" name="${key}" value="${v}" checked>${s}</label>`).join('');
const percent=t=>100*(t-left)/span;
const dateRange=x=>x.a<=cursor&&x.b>=cursor;
const visible=x=>x.b>=left&&x.a<=left+span;
const short=x=>(x.circa?'≈ ':'')+data(x.a)+(x.b!==x.a?' – '+data(x.b):'');
const button=x=>`<button class="${x.tipo}" data-id="${x.id}">${esc(x.titolo)} · ${short(x)}</button>`;
function drawSoon(){
 if(!frame)frame=requestAnimationFrame(()=>{frame=0;draw()});
}
function bounds(){
 gutter=parseFloat(getComputedStyle(track).getPropertyValue('--gutter'));
 width=track.clientWidth-gutter-(innerWidth<=800?6:12);
 width=Math.max(width,90);
}
function setView(l,s,c){
 editing=false;
 span=clamp(s,Math.min(3,Math.max(1,width/110)),max-min);
 left=clamp(l,min,max-span);
 cursor=clamp(Math.round(c),Math.ceil(left),Math.floor(left+span));
 drawSoon();
}
function zoom(f,r=(cursor-left)/span){
 const next=clamp(span*f,Math.min(3,Math.max(1,width/110)),max-min);
 setView(left+r*(span-next),next,cursor);
}
function move(dx){const dest=clamp(left+dx,min,max-span);setView(dest,span,cursor+dest-left)}
function focusDate(y){setView(y-span/2,span,y)}
function pin(y){
 cursor=clamp(Math.round(y),Math.ceil(left),Math.floor(left+span));
 if(!editing){
  $('anno').value=Math.abs(storico(cursor));
  $('era').selectedIndex=cursor<=0?0:1;
 }
 $('cursore').value=cursor;
 $('cursore').setAttribute('aria-valuetext',data(cursor));
 $('quando').textContent=data(cursor);
 const needle=track.querySelector('.needle');
 if(needle)needle.style.left=(gutter+width*percent(cursor)/100-1)+'px';
 const list=shown.filter(dateRange);
 $('insieme').textContent='Al cursore · '+data(cursor);
 $('coeve').innerHTML=list.map(button).join('')||'Nessuna scheda datata in questo anno con i filtri attivi.';
 generations();map();
}
function generations(){
 const n=+$('media').value;
 const elapsed=oggi-cursor;
 $('distanza').textContent=n>=1&&n<=120&&Number.isInteger(n)?
 elapsed.toLocaleString('it-IT')+' anni · circa '+(elapsed/n).toLocaleString('it-IT',{maximumFractionDigits:1})+' generazioni':'Inserisci da 1 a 120 anni.';
}
function draw(){
 bounds();
 const unit=span*105/width-1e-8;
 step=[1,2,5,10,20,50,100,200,500,1000,2000,5000,10000,20000,50000].find(v=>v>=unit)||50000;
 $('misura').textContent=data(left)+' → '+data(left+span)+' · '+step.toLocaleString('it-IT')+(step===1?' anno':' anni')+' per tacca';
 $('cursore').min=Math.ceil(left);$('cursore').max=Math.floor(left+span);
 const ticks=[];
 for(let t=Math.ceil(left/step)*step;t<=left+span;t+=step)ticks.push(t);
 let html='<div class="axis">';
 for(const t of ticks){
  const pos=percent(t);
  if(pos*width/100>43 && (100-pos)*width/100>43)html+=`<span class="tick" style="left:${pos}%">${data(t)}</span>`;
 }
 html+='</div>';
 ticks.forEach(t=>html+=`<i class="gridline" style="left:${gutter+percent(t)*width/100}px"></i>`);
 const inView=shown.filter(visible);
 const label=Math.min(width-4,span>4000?120:span>500?155:198);
 const enabled=checked('aree');
 aree.forEach((name,area)=>{
  if(!enabled.includes(String(area)))return;
  const items=inView.filter(x=>x.area===area).sort((a,b)=>a.a-b.a||a.b-b.b);
  const groups=[];
  for(const x of items){
   const start=clamp(width*percent(x.a)/100,0,width);
   const end=clamp(width*percent(x.b)/100,0,width);
   const pos=clamp(start,2,width-label-2);
   const last=groups[groups.length-1];
   if(last&&pos-last.right<label+7){last.right=pos;last.items.push({x,start,end})}
   else groups.push({pos,right:pos,items:[{x,start,end}]});
  }
  let out='',height=50;
  for(const g of groups){
   const compact=g.items.length>3;
   const displayed=compact?[g.items.find(i=>i.x.id===selected)||g.items[0]]:g.items;
   height=Math.max(height,displayed.length*49+2);
   displayed.forEach(({x,start,end},i)=>{
    const text=compact?g.items.length+' voci · '+x.titolo:(x.circa?'≈ ':'')+x.titolo;
    const desc=compact?text+' · apri le schede di '+name:x.titolo+' · '+periodo(x);
    const target=compact?'data-set="'+g.items.map(v=>v.x.id).join(',')+'"':'data-id="'+x.id+'"';
    out+=`<button class="mark ${x.tipo} ${selected===x.id?'active':''}" ${target} style="left:${compact?g.pos:clamp(start,2,width-label-2)}px;top:${i*49+3}px;width:${label}px" title="${esc(desc)}" aria-label="${esc(desc)}">${x.link.foto?'<img loading="lazy" decoding="async" alt="" src="'+esc(x.thumb||x.link.foto)+'">':''}<span>${esc(text)}</span></button>`;
   });
   g.items.forEach(({x,start,end},i)=>{
    out+=`<i class="band ${x.tipo}" style="top:${(compact?0:i)*49+42}px;left:${Math.min(start,width-2)}px;width:${Math.max(2,end-start)}px"></i>`;
   });
  }
  html+=`<div class="lane" style="height:${height}px"><div class="region">${name}</div>${out}</div>`;
 });
 const focused=track.contains(document.activeElement)?document.activeElement.dataset.id:null;
 track.innerHTML=html+'<i class="needle"></i>';
 $('avviso').textContent=inView.length+' di '+shown.length+' schede nella finestra · ≈ data indicativa · trascina per spostarti';
 if(focused)track.querySelector('[data-id="'+focused+'"]')?.focus({preventScroll:true});
 pin(cursor);
}
function checked(key){return [...document.querySelectorAll('input[name="'+key+'"]:checked')].map(e=>e.value)}
function results(list){
 $('risultati').hidden=false;
 $('risultati').innerHTML='<button id="chiudi">Chiudi ×</button>'+ (list.map(button).join('')||'Nessuna corrispondenza nel catalogo.');
 $('chiudi').onclick=()=>{$('risultati').hidden=true;altrove('')};
 altrove(list.length?'':$('cerca').value.trim());
}
/* Nessuna scheda trovata: propone artisti, opere, slide e laboratori delle altre sezioni (motore /ricerca.js, caricato solo qui) */
let altroveT=0;
function altrove(q){
 let box=$('altrove');
 if(!q||/^-?\d/.test(q)){if(box)box.hidden=true;return}
 if(!box){box=document.createElement('div');box.id='altrove';box.className='ric-altrove';$('risultati').after(box)}
 clearTimeout(altroveT);
 altroveT=setTimeout(()=>{
  const go=()=>window.Ricerca.carica().then(()=>{
   if($('cerca').value.trim()!==q)return;
   const r=window.Ricerca.cerca(q);r.atlante=[];
   const tot=r.vuota?0:r.totale;
   box.hidden=false;
   box.innerHTML=tot?`<p>Nell’Atlante non ci sono schede per «${esc(q)}». Nelle altre sezioni del sito:</p>`:`<p>Nessun risultato per «${esc(q)}» neanche nelle lezioni e nei laboratori.</p>`;
   if(tot){box.append(window.Ricerca.html(r,{compatto:true}));const a=document.createElement('p');a.innerHTML=`<a href="/studio/#cerca/?q=${encodeURIComponent(q)}">Tutti i risultati della ricerca →</a>`;box.append(a)}
  },()=>{box.hidden=true});
  if(window.Ricerca)return go();
  const l=document.createElement('link');l.rel='stylesheet';l.href='/ricerca.css?v=61734d25';document.head.append(l);
  const s=document.createElement('script');s.src='/ricerca.js?v=9efd9fce';s.onload=go;document.head.append(s);
 },200);
}
function filter(){
 const q=normalizza($('cerca').value.trim());
 const year=q.match(/^(-?\d{1,5})\s*([ad])?\.?\s*c?\.?$/);
 const y=year?asse(year[2]==='a'?-Math.abs(+year[1]):+year[1]):null;
 const regions=checked('aree'),types=checked('tipi');
 shown=db.filter(x=>regions.includes(String(x.area))&&types.includes(x.tipo)&&
  (year?+year[1]!==0&&x.a<=y&&x.b>=y:q.split(/\s+/).every(w=>x.cerca.includes(w))));
 if(q)results(shown);else{$('risultati').hidden=true;altrove('')}
 if(selected&&!shown.includes(ids.get(selected)))clearCard();
 if(year&&+year[1]!==0&&y>=min&&y<=max)focusDate(y);
 else if(shown.length&&!shown.some(visible))focusDate(shown[0].a);
 drawSoon();
}
function clearCard(){
 selected=null;$('scheda').innerHTML='';history.replaceState(null,'',location.pathname);
}
function choose(id,scroll=true){
 const x=ids.get(id);if(!x)return;
 if(!shown.includes(x))$('tutti').click();
 else if($('cerca').value){
  // Una volta trovata la scheda, ripristina le altre testimonianze contemporanee.
  $('cerca').value='';filter();
 }
 selected=id;
 const {link}=x;
 $('risultati').hidden=true;
 const anchor=(url,s)=>url?`<a href="${esc(url)}">${esc(s)}</a>`:'';
 const extra=[x.autoreCultura,x.luogo,x.tecnica,x.materiali,x.dimensioni,x.conservazione].filter(Boolean).map(esc).join(' · ');
 $('scheda').innerHTML=`${link.foto?`<a href="${esc(link.foto)}"><img alt="${esc(x.titolo)}" src="${esc(link.foto)}"></a>`:''}
 <div><small>${aree[x.area]} · ${periodo(x)} · ${esc(x.natura)}</small>
 <h2 tabindex="-1">${esc(x.titolo)}</h2><p>${extra}</p><p>${esc(x.nota)}</p>
 <div class="tools">${x.unita?anchor('/approfondimenti/#'+x.unita,'Approfondimento'):''}
 ${anchor(link.slide,link.nome+' · slide '+numSlide(x.lezione,x.slide))}${anchor(link.lettura,'Lettura')}${anchor(link.confronto,'Confronta')}${anchor(link.lezione,'Lezione completa')}
 ${anchor(x.fonte,x.fonte?.includes('unesco')?'Fonte UNESCO':'Fonte e documentazione')}
 ${x.slideFonte?anchor(link.slide.replace(/\d+$/,x.slideFonte),'Fonte · slide '+numSlide(x.lezione,x.slideFonte)):''}
 <button id="torna">Torna alla cronologia ↑</button></div></div>`;
 $('torna').onclick=()=>{board.focus();board.scrollIntoView({block:'center'})};
 // Fonti e crediti (/fonti/fonti.js, dati in /dati/fonti.json): pannello discreto sotto i collegamenti.
 window.Fonti?.carica().then(db=>{
  if(selected!==x.id)return;
  $('scheda').querySelector(':scope>div')?.append(window.Fonti.pannelloCatalogo(db,x,periodo(x)));
 }).catch(()=>{});
 history.replaceState(null,'','#'+x.id);
 const mid=Math.round((x.a+x.b)/2);
 const fit=Math.max(15,(x.b-x.a)*1.45,mid< -4000?3000:mid<1300?280:mid<1800?100:30);
 if(!visible(x)||span>fit*3||span<x.b-x.a)setView(mid-fit/2,fit,mid);
 else if(dateRange(x))drawSoon();else focusDate(mid);
 if(scroll)requestAnimationFrame(()=>{$('scheda').querySelector('h2').focus({preventScroll:true});$('scheda').scrollIntoView({block:'nearest'})});
}

// Proiezione Natural Earth usata anche in lezioni/preistoria/worldmap.js.
function project([lon,lat]){
 const p=lat*Math.PI/180,u=p*p,v=u*u;
 return [GEO.t[0]+GEO.k*lon*Math.PI/180*(.8707-.131979*u+v*(-.013791+v*(.003971*u-.001529*v))),
 GEO.t[1]-GEO.k*p*(1.007226+u*(.015085+v*(-.044475+.028874*u-.005916*v)))];
}
function map(){
 if($('terra').hidden)return;
 const time=$('maptime');
 time.min=Math.ceil(left);time.max=Math.floor(left+span);time.value=cursor;
 time.setAttribute('aria-valuetext',data(cursor));time.hidden=!$('sync').checked;
 if(!land){
  if(loading)return;
  loading=true;
  const script=document.createElement('script');
  script.src='/lezioni/comune/geo.js?v=8887b359';
  script.onload=()=>{
   land=new Path2D(GEO.land);
   $('geo').innerHTML='<canvas width="2000" height="1040" aria-label="Mappa dei luoghi indicativi"></canvas><svg viewBox="0 0 2000 1040" aria-hidden="true"></svg>';
   const ctx=$('geo').firstChild.getContext('2d');
   ctx.fillStyle='#ab9981';ctx.fill(land);map();
  };
  script.onerror=()=>{loading=false;$('geonota').textContent='Base cartografica non disponibile. Riapri la mappa per riprovare.'};
  document.head.append(script);return;
 }
 const list=shown.filter($('sync').checked?dateRange:visible).filter(x=>x.coordinate);
 $('geonota').textContent=($('sync').checked?data(cursor):'Finestra temporale')+' · '+list.length+' riferimenti geografici indicativi. '+(!list.length?'Disattiva la sincronizzazione o amplia la finestra.':'Le schede senza coordinate sono escluse.');
 $('geo').lastChild.innerHTML=list.map(x=>{
  const [a,b]=project(x.coordinate);
  return `<circle data-id="${x.id}" cx="${a}" cy="${b}" r="14"><title>${esc(x.titolo)}</title></circle>`;
 }).join('');
 $('luoghi').innerHTML=list.map(button).join('');
}
function controls(){
 $('tipi').insertAdjacentHTML('beforeend',group('tipi',tipi));
 $('aree').insertAdjacentHTML('beforeend',group('aree',aree));
 $('scelte').onchange=filter;$('cerca').oninput=filter;
 $('tutti').onclick=()=>{
  document.querySelectorAll('fieldset input').forEach(e=>e.checked=true);
  $('cerca').value='';filter();
 };
 for(const [id,panel] of [['filtri','scelte'],['mappa','terra']]){
  $(id).onclick=()=>{
   $(panel).hidden=!$(panel).hidden;$(id).setAttribute('aria-expanded',!$(panel).hidden);
   if(panel==='terra'&&!$(panel).hidden){map();$(panel).scrollIntoView({block:'start'})}
  };
 }
 $('sync').onchange=map;
 $('maptime').oninput=e=>{editing=false;pin(+e.target.value)};$('media').oninput=generations;
 $('full').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
  catch{$('avviso').textContent='Schermo intero non disponibile in questo browser.'}
 };
 document.onfullscreenchange=()=>{$('full').textContent=document.fullscreenElement?'Esci dallo schermo intero':'Schermo intero';drawSoon()};
 $('prev').onclick=()=>move(-span*.5);$('next').onclick=()=>move(span*.5);
 $('piu').onclick=()=>zoom(.5);$('meno').onclick=()=>zoom(2);
 $('cursore').oninput=e=>{editing=false;pin(+e.target.value)};
 $('anno').oninput=$('era').onchange=()=>{editing=true};
 $('vai').onclick=()=>{
  const n=Number($('anno').value);
  const t=asse($('era').selectedIndex===0?-n:n);
  if(!Number.isInteger(n)||n<1||t<min||t>max){$('avviso').textContent='Inserisci un anno tra 40000 a.C. e '+oggi+' d.C. Non esiste un anno zero.';return}
  if($('cerca').value){$('cerca').value='';filter()}
  editing=false;focusDate(t);
 };
 $('anno').onkeydown=e=>{if(e.key==='Enter')$('vai').click()};
 $('scala').onchange=e=>{
  const s=+e.target.value*Math.max(1,Math.floor(width/105));
  if(s)setView(cursor-s/2,s,cursor);
  e.target.selectedIndex=0;
 };
 $('epoca').onchange=e=>{
  const a=+e.target.value;
  if(!a)return;
  if($('cerca').value){$('cerca').value='';filter()}
  const b=({'-39000':-3500,'-3500':-500,'-600':500,400:1450,1400:1800})[a]||oggi;
  const l=asse(a),r=asse(b);
  setView(l,r-l,(l+r)/2);e.target.selectedIndex=0;
 };
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-id],[data-set]');if(!b)return;
  if(b.dataset.id)choose(b.dataset.id);
  else {results(b.dataset.set.split(',').map(id=>ids.get(id)));$('risultati').scrollIntoView({block:'nearest'})}
 });
 board.onkeydown=e=>{
  const run={ArrowLeft:()=>move(-span/5),ArrowRight:()=>move(span/5),'+':()=>zoom(.5),'-':()=>zoom(2)}[e.key];
  if(run){e.preventDefault();run()}
 };
 window.addEventListener('hashchange',()=>choose(location.hash.slice(1)));
 new ResizeObserver(drawSoon).observe(board);
}
function gestures(){
 const fraction=x=>clamp((x-track.getBoundingClientRect().left-gutter)/width,0,1);
 board.addEventListener('wheel',e=>{
  if(e.target.closest('.region'))return;
  e.preventDefault();
  if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey)move((e.deltaX||e.deltaY)*span/width);
  else zoom(Math.exp(clamp(e.deltaY*.0025,-.65,.65)),fraction(e.clientX));
 },{passive:false});
 const touches=new Map();
 let moved=false,origin,previous,panStart,panCursor;
 const gap=()=>Math.abs([...touches.values()][0]-[...touches.values()][1]);
 track.onpointerdown=e=>{
  if(e.button!==0)return;
  if(!touches.size){moved=false;origin=e.clientX;panStart=left;panCursor=cursor}
  touches.set(e.pointerId,e.clientX);
  if(touches.size===2){previous=gap();moved=true}
 };
 track.onpointermove=e=>{
  if(!touches.has(e.pointerId))return;
  if(!moved&&Math.abs(e.clientX-origin)<5)return;
  moved=true;track.setPointerCapture(e.pointerId);
  touches.set(e.pointerId,e.clientX);
  if(touches.size===2){
   const d=gap();
   if(previous>8&&d>8)zoom(previous/d,fraction([...touches.values()].reduce((a,b)=>a+b)/2));
   previous=d;
  }else {
   const dest=clamp(panStart+(origin-e.clientX)*span/width,min,max-span);
   setView(dest,span,panCursor+dest-panStart);
  }
 };
 track.onpointerup=track.onpointercancel=e=>{
  touches.delete(e.pointerId);
  if(touches.size===1){origin=touches.values().next().value;panStart=left;panCursor=cursor}
 };
 track.onpointerleave=e=>{if(!track.hasPointerCapture(e.pointerId))touches.delete(e.pointerId)};
 track.addEventListener('click',e=>{
  if(moved&&e.detail){moved=false;e.stopPropagation();return}
  if(!e.target.closest('button,.region')){editing=false;pin(left+fraction(e.clientX)*span)}
 },true);
}
try{
 ({dati:db,ids}=await carica());
 shown=db;bounds();controls();gestures();draw();
 if(location.hash)choose(location.hash.slice(1),false);
}catch(e){console.error(e);$('avviso').textContent='Impossibile caricare l’atlante. Ricarica la pagina dal sito.'}
