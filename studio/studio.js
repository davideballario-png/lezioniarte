const $ = s => document.querySelector(s);
const esc = s => String(s??'').replace(/[&<>"]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]));
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const read = k => {try{return localStorage.getItem(k)}catch{}};
const save = (k,v) => {try{localStorage.setItem(k,v)}catch{}};
const lessons = [...window.LEZIONI].sort((a,b)=>a.linea[0]-b.linea[0]||a.linea[1]-b.linea[1]);
const byId = Object.fromEntries(lessons.map(l=>[l.id,l]));
const title = id => esc(byId[id].titolo);
const full = (id,n) => window.INDIRIZZO_SLIDE(window.LEZIONI.find(l=>l.id===id),n);
const picture = (id,p) => '/lezioni/'+id+'/'+esc(p[0]);
const link = (url,text) => `<a href="${url}">${text}</a>`;
const main = $('main');
let db,notes,catalogPromise;
// Modalità e sezioni: /dati/sezioni.js. Docente/Studente cambia solo ciò che si vede (non è un accesso protetto).
const A = window.ARTE;
const student = () => A ? A.studente() : read('arte-modo')==='studente';
const K = k => A ? A.chiave(k) : k;   // avanzamento separato per sezione quando si arriva da un collegamento condiviso
const mode = $('#modo');
mode.value = student()?'studente':'docente';
mode.onchange=()=>{A?A.impostaModo(mode.value):save('arte-modo',mode.value);render()};
/* «Condividi con la classe» (solo docente): condividi.js, caricato al primo uso */
const share = (titolo,scelte) => mode.value==='studente'||!A?'':`<button type="button" class="condividi" data-share='${esc(JSON.stringify({titolo,scelte})).replace(/'/g,'&#39;')}'>Condividi con la classe</button>`;
document.addEventListener('click',e=>{
 const b=e.target.closest&&e.target.closest('.condividi');if(!b)return;
 const o=JSON.parse(b.dataset.share);o.gruppo=read('arte-ultima')||'';
 const apri=()=>window.Condividi.apri(o);
 if(window.Condividi)return apri();
 const s=document.createElement('script');s.src='/condividi.js';s.onload=apri;document.head.append(s);
});
const jump=(id,n)=>mode.value==='studente'?'#leggi/'+id+'/'+n:full(id,n);
const opts = id => lessons.map(l=>`<option value="${l.id}" ${l.id===id?'selected':''}>${title(l.id)}</option>`).join('');
const picker = (id,page) => `<label>Lezione <select id="topic" data-page="${page}">${opts(id)}</select></label>`;
const image = (id,p,alt) => `<img loading="lazy" src="${picture(id,p)}" alt="${esc(p[1]||alt)}">`;
const kora=id=>byId[id]?.unita?link('/approfondimenti/#'+id,'Approfondimento'):'';
const tabs=(id)=>`<div class="actions">${link('#leggi/'+id+'/1','Lettura')}${link('#ripasso/'+id,'Ripasso')}${link('#laboratorio/'+id,'Laboratorio')}${link('#confronto/'+id,'Confronto')}${kora(id)}${link(full(id,1),'Presentazione')}</div>`;
const rows=()=>lessons.flatMap(l=>db[l.id].map(x=>({...x,id:l.id})));
/* Cerca: motore comune /ricerca.js (indice dati/ricerca.json, scaricato alla prima ricerca).
   Artisti, opere, movimenti, periodi, civiltà, luoghi, tecniche, testi delle slide, laboratori e schede dell'Atlante. */
function search(id){
 main.innerHTML=`<h1>Cerca</h1>
 <p>Artisti, opere, movimenti, periodi, civiltà, luoghi, tecniche, testi delle slide, laboratori e schede dell’Atlante. ${mode.value==='studente'?'Apri una lettura con domande e salva il punto raggiunto.':'Apri una slide da proiettare senza spostare il segnalibro della classe.'}</p>
 <div class="actions"><input id="query" type="search" aria-label="Cerca" placeholder="Prova “prospettiva”, “Giotto”, “romanico”" autocomplete="off"><select aria-label="Lezione" id="filter"><option value="">Tutte le lezioni</option>${opts(id)}</select></div>
 <p role="status" aria-live="polite"></p><div id="results"></div>`;
 const q=$('#query'),f=$('#filter'),R=window.Ricerca;let t=0;
 if(!id)f.value='';
 q.value=new URLSearchParams(location.hash.split('?')[1]).get('q')||'';
 function update(){
  history.replaceState(null,'','#cerca/'+f.value+'?q='+encodeURIComponent(q.value));
  const st=$('[role=status]'),box=$('#results');
  if(!q.value.trim()){st.textContent='';box.replaceChildren();return}
  if(!R){st.textContent='Ricerca non disponibile.';return}
  if(!R.pronto()){st.textContent='Carico l’indice della ricerca…';R.carica().then(update,()=>{st.innerHTML='Impossibile caricare la ricerca. <a href="">Riprova</a>'});return}
  const r=R.cerca(q.value,{lezione:f.value});
  if(r.vuota){st.textContent='Scrivi almeno due lettere.';box.replaceChildren();return}
  st.textContent=r.totale?r.totale+' risultati':'Nessun risultato. Prova con meno parole o con un sinonimo.';
  box.replaceChildren(R.html(r,{slide:jump,lezione:f.value}));
 }
 q.oninput=()=>{clearTimeout(t);t=setTimeout(update,140)};f.onchange=update;update();
}
function lesson(id,n){
 const a=db[id],x=a[n-1]||a[0]; n=x.n;
 save(K('studio-'+id),n);save(K('studio-ultimo'),id);
 const note=notes[id]||{steps:[],terms:[]};   // lezioni senza tappe in percorsi.json (es. Gotico)
 const step=note.steps.indexOf(n);
 const guide=step<0?'':`<aside><b>Tappa ${step+1} di 5 · ${esc(note.terms[step][0])}</b>
 <p>${esc(note.terms[step][1])}</p>${step<4?link('#leggi/'+id+'/'+note.steps[step+1],'Tappa successiva →'):link('#ripasso/'+id,'Rivedi la scheda')}</aside>`;
 main.innerHTML=`<div class="actions">${picker(id,'leggi')}<select id="slide" aria-label="Indice delle slide">${a.map(y=>`<option value="${y.n}" ${y.n===n?'selected':''}>${y.n} · ${esc(y.h)}</option>`).join('')}</select></div>
 <p>${esc(x.ch)} · ${n} di ${a.length} <progress value="${n}" max="${a.length}"></progress></p>
 <h1>${esc(x.h)}</h1><div class="reader"><div class="photos">${x.pics.map((p,i)=>`<figure>${link(picture(id,p),image(id,p,x.h))}<figcaption>${esc(p[1])}</figcaption>${link('#confronto/'+id+'/'+n+'/'+i,'Confronta')}</figure>`).join('')||link(full(id,n),'Apri i contenuti interattivi')}</div>
 <section>${guide}<p>${esc(x.p)}</p><details open><summary>Metti alla prova la memoria</summary>${x.q.map(q=>`<p>${esc(q)}</p>`).join('')}<textarea aria-label="Risposta" placeholder="Scrivi qui la tua risposta"></textarea><small>Appunti temporanei, cancellati al cambio di slide.</small></details>
 <details><summary>Glossario</summary>${concepts(note)}</details></section></div>
 <div class="actions">${n>1?link('#leggi/'+id+'/'+(n-1),'← Indietro'):''}${kora(id)}${link(full(id,n),'Proietta questa slide')}${n<a.length?link('#leggi/'+id+'/'+(n+1),'Avanti →'):''}${link('#ripasso/'+id,'Ripasso')}${link('#laboratorio/'+id,'Laboratorio')}${share(byId[id].titolo+' · slide '+n,[
  {etichetta:'Lettura guidata dalla slide '+n,percorso:'/studio/',hash:'#leggi/'+id+'/'+n},
  {etichetta:'Presentazione dalla slide '+n,percorso:'/'+byId[id].cartella,hash:full(id,n).replace(/^[^#]*/,'')}])}</div>`;
 // Risolvi i rimandi allo stesso catalogo anche quando si arriva da Studio.
 const current=$('#slide');
 import('/dati/catalogo.js?v=3').then(m=>catalogPromise??=m.carica()).then(({dati})=>{
  if(!current.isConnected)return;
  for(const x of dati.filter(x=>x.lezione===id&&x.slide===n)){
   main.querySelector('.actions:last-child').insertAdjacentHTML('beforeend',link('/atlante/#'+x.id,'Atlante · '+esc(x.titolo)));
  }
 }).catch(()=>{}); // La lettura resta disponibile anche senza il catalogo.
 $('#slide').onchange=e=>location.hash='leggi/'+id+'/'+e.target.value;
}
function concepts(o){return o.terms.map(([a,b])=>`<p><b>${esc(a)}</b> · ${esc(b)}</p>`).join('')}
function review(id){
 const o=notes[id],l=byId[id];
 const a=o.steps.map(n=>db[id][n-1]);
 main.innerHTML=`${picker(id,'ripasso')}<h1>${title(id)}</h1><p>${esc(o.time)} · Ripasso in cinque tappe</p>
 <div class="strip">${[a[0],a[2],a[4]].map(x=>`<figure>${image(id,x.pics[0],x.h)}<figcaption>${esc(x.h)}</figcaption></figure>`).join('')}</div>
 ${o.terms.map(([k,v],i)=>`<article>${link(jump(id,a[i].n),(i+1)+' · '+esc(k))} <small>Slide ${a[i].n}</small><p>${esc(v)}</p></article>`).join('')}
 ${id==='egitto'?`<details class="brevi"><summary>Percorsi brevi sull’Egitto</summary>${[
 ['Il Nilo e il territorio', [1,2,43,162]],['La scoperta di Tutankhamon',[12,18,24,30,32]],['Le piramidi',[155,156,158,168]],['Abu Simbel e Karnak',[90,96,110,120,126]],['La pittura di Nefertari',[138,140,145,148,199]]
 ].map(([label,seq])=>`<p><b>${label}</b> · ${seq.map(n=>link(jump(id,n),n)).join(' → ')}</p>`).join('')}</details>`:''}
 <h2>Ragiona sulle immagini</h2><p>${esc(l.domanda)} Scegli un dettaglio e cerca un confronto nella lezione ${link('#ripasso/'+o.other,title(o.other))}.</p>
 <div class="actions"><button id="print">Stampa A4 / PDF</button>${link('#leggi/'+id+'/'+o.steps[0],'Leggi la prima tappa')}${link('#laboratorio/'+id,'Vai al laboratorio')}${share('Ripasso · '+byId[id].titolo,[{etichetta:'Ripasso in cinque tappe',percorso:'/studio/',hash:'#ripasso/'+id}])}</div>`;
 $('#print').onclick=()=>window.print();
}
/* consegne dei laboratori: catalogo unico /laboratori/laboratori.js (id "studio-<lezione>") */
function lab(id){
 const L=(window.LABORATORI||[]).find(l=>l.id==='studio-'+id);
 if(!L){main.innerHTML=`${picker(id,'laboratorio')}<h1>Laboratorio</h1><p>Per questa lezione non c’è ancora un laboratorio.</p>${tabs(id)}`;return}
 const x=db[id][(L.slide||notes[id].steps[2])-1],altri=(window.LABORATORI||[]).filter(l=>l.lezione===id&&l.id!==L.id).length;
 main.innerHTML=`${picker(id,'laboratorio')}<h1>${esc(L.titolo)}</h1><div class="reader"><figure>${image(id,x.pics[0],x.h)}<figcaption>${link(jump(id,x.n),title(id)+' · '+esc(x.h))}</figcaption></figure>
 <section><b>Una lezione di circa ${L.tempo||50} minuti</b><p>Materiali · ${esc((L.materiali||[]).join(', '))}</p><h2>Prova tu</h2><ol>${String(L.consegna||'').split('. ').map(x=>'<li>'+esc(x)+'</li>').join('')}</ol><h2>Verifica il risultato</h2><p>${esc(L.verifica)}</p>
 ${id==='novecento'?link('/laboratori/kiki-bouba/','Prova anche Kiki e Bouba'):''} ${altri?link('/laboratori/?lezione='+id,'Altri laboratori di questa lezione ('+altri+')'):''}</section></div>
 ${tabs(id)}<div class="actions"><button id="print">Stampa la consegna</button>${share('Laboratorio · '+byId[id].titolo,[{etichetta:'Laboratorio: '+L.titolo,percorso:'/studio/',hash:'#laboratorio/'+id}])}</div>`;
 $('#print').onclick=()=>window.print();
}
function compare(id,n,i){
 main.innerHTML=`<div class="actions"><h1>Confronta due opere</h1><button id="hide">Nascondi didascalie</button><button id="lim">Schermo intero</button></div>
 <div class="pair"><section></section><section></section></div>
 <p>Segui le linee del corpo o dell’architettura. Dove cade la luce? Quale particolare suggerisce movimento?</p>`;
 const pair=$('.pair');
 function panel(el,k,num,index){
  const list=db[k].flatMap(x=>x.pics.map((p,j)=>({x,p,j})));
  const selected=list.find(y=>y.x.n===num&&y.j===index)||list[0];
  el.innerHTML=`<div class="selectors"><select aria-label="Lezione">${opts(k)}</select><select aria-label="Immagine">${list.map((y,j)=>`<option value="${j}" ${y===selected?'selected':''}>${y.x.n}.${y.j+1} · ${esc(y.p[1]||y.x.h)}</option>`).join('')}</select></div>
  <div class="zoom"><img alt=""></div><label>Zoom <input type="range" min="1" max="4" step=".1" value="1"></label><div class="caption"></div>`;
  const [lesson,pic]=el.querySelectorAll('select'),img=el.querySelector('img'),slider=el.querySelector('input');
  lesson.onchange=()=>panel(el,lesson.value);
  slider.oninput=()=>{img.style.width=img.style.height=(slider.value*100)+'%'};
  pic.onchange=()=>{
   const {x,p}=list[pic.value];
   img.src='/lezioni/'+k+'/'+p[0];img.alt=p[1]||x.h;
   slider.value=1;slider.oninput();
   el.querySelector('.caption').innerHTML=link(jump(k,x.n),esc(x.h))+' '+esc(p[1]);
  };pic.onchange();
 }
 panel(pair.firstChild,id,n||notes[id].steps[0],i||0);
 const other=notes[id].other;
 panel(pair.lastChild,other,id==='arte-greca'?72:notes[other].steps[1],0);
 $('#hide').onclick=e=>e.target.textContent=pair.classList.toggle('blind')?'Mostra didascalie':'Nascondi didascalie';
 $('#lim').onclick=()=>document.fullscreenElement?document.exitFullscreen():main.requestFullscreen();
 $('#lim').hidden=!main.requestFullscreen;
}
function render(){
 const [page,raw,num,idx]=location.hash.slice(1).split('?')[0].split('/');
 const id=Object.prototype.hasOwnProperty.call(byId,raw)?raw:null;
 // la ricerca usa il proprio indice compatto: i testi completi delle lezioni si scaricano solo per le altre pagine
 if(page==='cerca'){search(id);main.focus({preventScroll:true});scrollTo(0,0);if(!$('#query').value)$('#query').focus();return}
 if(!db||!notes){datiStudio();return}
 if(id&&!notes[id]&&(page==='ripasso'||page==='confronto'))main.innerHTML=`${picker(id,page)}<h1>${title(id)}</h1><p>Per questa lezione ${page==='ripasso'?'il ripasso':'il confronto'} non è ancora pronto.</p>${tabs(id)}`;
 else if(page==='confronto')compare(id||'arte-greca',id?+num:85,+idx);
 else if(id&&page==='leggi')lesson(id,+num||Number(read(K('studio-'+id)))||1);
 else if(id&&page==='ripasso')review(id);
 else if(id&&page==='laboratorio')lab(id);
 else {
  const last=read(K('studio-ultimo')), g=A?A.gruppoVisita():'';
  main.innerHTML=`<h1>${mode.value==='studente'?'Studia al tuo ritmo':'Prepara la lezione'}</h1>
   ${g?`<p><strong>${g.length===2?'Sezione '+esc(g):esc(A.etichetta(g))}</strong> · i tuoi progressi restano in questo browser, separati per sezione.</p>`:''}
   ${byId[last]?link('#leggi/'+last,'Riprendi la lettura · '+title(last)+' · slide '+read(K('studio-'+last))):''}
   <p>${mode.value==='studente'?'Scegli una lettura, rispondi alle domande e rivedi i concetti chiave.':'Cerca una slide da proiettare, confronta le opere o stampa le schede. Per registrare il punto della classe entra dalla sua pagina.'}</p>
   ${(window.CLASSI||[]).map(c=>`<h2 class="classe-studio" id="classe-${c.id}">${esc(c.nome)} · ${esc(c.periodo)}</h2>
   <div class="grid">${lessons.filter(l=>l.classe===c.id).map(l=>`<article>${image(l.id,[l.copertina.slice(l.cartella.length)],l.titolo)}<h2>${title(l.id)}</h2>${tabs(l.id)}</article>`).join('')}</div>`).join('')}`;
 }
 const topic=$('#topic');
 if(topic)topic.onchange=()=>location.hash=topic.dataset.page+'/'+topic.value;
 main.focus({preventScroll:true});scrollTo(0,0);
 if(page==='cerca' && !$('#query').value)$('#query').focus();
}
addEventListener('hashchange',render);
let caricamento=null;
function datiStudio(){
 if(caricamento)return caricamento;
 main.textContent='Caricamento delle lezioni…';
 return caricamento=Promise.all(['indice','percorsi'].map(async name=>{
  const r=await fetch('/dati/'+name+'.json?v=1');
  if(!r.ok)throw Error(name);
  return r.json()
 })).then(data=>{[db,notes]=data;render()}).catch(e=>{console.error(e);main.innerHTML='<p>Impossibile aprire i materiali. <a href="">Riprova</a></p>'});
}
render();
