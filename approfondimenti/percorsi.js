import {carica,periodo} from '/dati/catalogo.js?v=5662a71e';
const main=document.querySelector('main'), dialog=document.querySelector('dialog');
const e=v=>String(v??'').replace(/[<>"&]/g,c=>({'<':'&lt;','>':'&gt;','"':'&quot;','&':'&amp;'}[c]));
const button=(id,label,style='')=>`<button data-go="${id}" class="${style}">${label}</button>`;
const link=(url,label)=>`<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(label)} ↗</a>`;
const info=(label,body)=>`<div class="voce"><h3>${e(label)}</h3><p>${e(body)}</p></div>`;
const heading=(label,h)=>`<p class="tag">${e(label)}</p><h1>${e(h)}</h1>`;
const actions=(...a)=>'<div class="azioni">'+a.join('')+'</div>';
const print=button('print','Stampa / PDF');
const rubrics={prima:'Prima di noi',domanda:'Le grandi domande',prova:'È davvero così?',connessioni:'Connessioni',mondo:'Nel frattempo, nel mondo',futuro:'Un giorno saremo il passato'};
const labels=Object.fromEntries(window.LEZIONI.map(l=>[l.id,l.titolo]));
const get=async url=>{const res=await fetch(url);if(!res.ok)throw Error(url);return res.json()};
let units,ids,key,u,work,view,phase,returnTo;
const notes=new Map();
// Modalità da /dati/sezioni.js (anche dai collegamenti condivisi). Cambia solo ciò che si vede: non protegge i contenuti.
const student=()=>{if(window.ARTE)return window.ARTE.studente();try{return localStorage.getItem('arte-modo')==='studente'}catch{return false}};
const duration=unit=>unit.tempi.reduce((a,t)=>a+t[1],0);
const sources=()=>`<div class="fonti">${[...u.fonti,[u.mondo[4],u.mondo[5]]].map(([t,url])=>link(url,t)).join('')}</div>`;
const note=(name,label)=>`<label>${label}<textarea data-note="${name}" autocomplete="off">${e(notes.get(key+name))}</textarea></label>`;
const local=([lesson,n,i,alt])=>{
 const pic=units[key].immagini[lesson+'/'+n+'/'+i];
 return ['/lezioni/'+lesson+'/'+pic,alt];
};
function figure([url,alt],caption=''){
 return `<figure><button data-zoom aria-label="Ingrandisci immagine"><img src="${e(url)}" alt="${e(alt)}"></button>${caption?'<figcaption>'+e(caption)+'</figcaption>':''}</figure>`;
}
const visual=()=>u.apertura?local(u.apertura):[work.link.foto,u.alt];
function entry(){
 return `<div class="intro">${heading('Classe prima · Percorsi guidati','Approfondimenti')}
 <p>Da dove vuoi cominciare? Scegli una lezione, poi parti da un’immagine o da una consegna.</p>
 <div class="elenco">${Object.entries(units).map(([id,x])=>`<a class="fotonome" href="#${id}"><img loading="lazy" src="${window.VOLTO(id)}" alt=""><span><b>${e(labels[id])}</b><small>${duration(x)} minuti · 6 rubriche</small></span></a>`).join('')}</div></div>`;
}
function intro(){
 return `<div class="intro">${heading('Classe prima · '+duration(u)+' minuti',labels[key])}
 <p>Puoi cominciare dal lavoro con le mani o dall’osservazione. La domanda si può aprire anche alla fine.</p>
 ${actions(button('fare','Parti dal fare','primario'),button('opera','Parti dall’opera'),button('domanda','Apri la domanda'))}
 ${actions(button('rubriche','Esplora le rubriche'),student()?'':button('docente','Prepara la lezione'))}</div>`;
}
function teacher(){
 return `<div class="box">${heading('Scheda docente · '+duration(u)+' minuti',u.titolo)}
 <p>«${e(u.consegna)}»</p><p>${e(u.materiali)}</p>
 ${u.tempi.map(([step,m,t])=>info(step+' · '+m+' min',t)).join('')}
 ${info('Decisione da osservare',u.docente)}${info('Domanda proposta',u.domanda)}
 <p class="nota">Metodo Kora 6 · Davide Ballario, edizione di lavoro 2026–27, p. ${u.pagina}. Percorso da sperimentare in classe.</p>
 <details><summary>Fonti e materiali</summary>${sources()}</details>
 ${actions(button('inizio','Torna alla schermata neutra','primario'),button('foglio','Matrice da stampare'),print)}</div>`;
}
function task(){
 return `<div class="intro">${heading('Fare · '+u.tempi.find(t=>t[0]==='Fare')[1]+' minuti',u.consegna)}
 <p>${e(u.materiali)}</p><p>${e(u.tecnica)}</p>
 ${actions(button('foglio','Matrice da stampare'),button('raccolta','Abbiamo finito →','primario'),print)}</div>`;
}
function observe(){
 return `<div class="due storia apertura">${figure(visual())}<div>
 ${heading('Osserva','Che cosa vedi?')}<p>${e(u.guarda)}</p>
 ${actions(button('ipotesi','Raccogli un’ipotesi'),button('fare','Passa al fare'),button('lettura','Rivela il contesto','primario'))}</div></div>`;
}
function reading(){
 return `<div class="due storia">${figure(visual(),u.apertura?u.apertura[3]:work.titolo+' · '+periodo(work))}
 <div><h2>${e(u.titolo)}</h2><p>${e(u.guarda)}</p>
 ${info('Dalla fonte',u.fonte)}${link(u.fonti[0][1],u.fonti[0][0])}
 ${actions(button('confronto','Confronta'),button('prova','Esamina una prova'),button('domanda','Mostra la domanda'))}
 </div></div>`;
}
function compare(){
 const ref=u.confronto;
 return `<h2>${key==='arte-greca'?'Tracce e integrazioni':'Due contesti a confronto'}</h2><p>${e(ref[4])}</p>
 <div class="due">${key==='arte-greca'?figure(local(u.dettaglio),u.dettaglio[3]):figure(visual(),work.titolo+' · '+periodo(work))}
 ${figure(local(ref),ref[3])}</div>
 <p>${e(ref[5])}</p><div class="fonti">${u.fonti.slice(1).map(([a,b])=>link(b,a)).join('')}</div>
 ${actions(button('domanda','Domanda finale'),button('ritorno','Guardiamo di nuovo'))}`;
}
function evidence(){
 const before=phase<2;
 const img=key==='arte-greca'&&!before?local(u.dettaglio):visual();
 return `<div class="due storia"><div>${figure(img,phase>=2&&u.ricostruzione?u.dettaglio[3]:'')}
 ${!before&&u.ricostruzione?figure(local(u.ricostruzione),u.ricostruzione[3]):''}</div><div>
 <p class="tag">È davvero così? · ${phase+1} / 4</p>
 ${phase===0?`<h2>Qual è la vostra ipotesi?</h2><p>Che cosa vedi che ti fa dire questo?</p>${note('idea','All’inizio pensavamo…')}<small>Facoltativo. Nessun nome. Il testo resta in questa pagina fino alla chiusura o al ricaricamento.</small>`:''}
 ${phase>=1?`<h2>«${e(u.idea)}»</h2><p>È una convinzione da esaminare. Se la classe ha proposto un’idea diversa, mettete alla prova quella.</p>`:''}
 ${phase>=2?info('Osservazione',u.prova)+info('Documento',u.fonte)+link(u.fonti[0][1],u.fonti[0][0]):''}
 ${phase===3?info('Una possibile lettura',u.lettura)+info('Fin dove arriva la prova',u.limite)+info('Per concludere',u.fine):''}
 ${actions(phase?button('indietro','← Indietro'):'',phase<3?button('avanti',['Idea da esaminare','Mostra la prova','Spiegazione e limiti'][phase],'primario'):button('ritorno','Completa il cartellino','primario'))}
 </div></div>`;
}
function rubric(){
 switch(view){
 case 'prima':{
  const image=u.dettaglio?local(u.dettaglio):visual();
  return `<div class="due storia">${figure(image,u.dettaglio?.[3]||'')}<div>${heading('Prima di noi',u.prima[0])}
  <p>${e(u.prima[1])}</p><details><summary>Rivela l’indizio</summary><p>${e(u.prima[2])}</p>
  ${key==='preistoria'?link('/lezioni/preistoria/#slide-62','Il pannello dei punti'):link(u.fonti[0][1],u.fonti[0][0])}</details></div></div>`;
 }
 case 'domanda':return `<div class="intro">${heading(rubrics.domanda,u.domanda)}
 <details><summary>Per continuare la discussione</summary><p>${e(u.invito)}</p></details>
 ${actions(button('opera','Osserva'),button('fare','Passa al fare'),button('ritorno','Ritorna alla domanda'))}</div>`;
 case 'prova':return evidence();
 case 'connessioni':return `<div class="due storia">${figure(visual())}<div><h2>Connessioni</h2>${u.connessioni.map(([d,p])=>info(d,p)).join('')}</div></div>`;
 case 'mondo':{
  const [place,date,fact,q,url,name,other]=u.mondo;
  return `<div class="due">${figure(visual(),u.apertura?u.apertura[3]:work.titolo)}
  <div>${heading(date,place)}<p>${e(fact)}</p><p>${e(q)}</p>
  ${link(url,name)}${actions(link('/atlante/#'+work.id,'Vai all’epoca nell’Atlante'),other?link('/atlante/#'+other,'Vedi l’Uomo leone'):'')}</div></div>`;
 }
 case 'futuro':return `<div class="intro">${heading('Un giorno saremo il passato','Che cosa resterà di noi?')}<p>${e(u.futuro)}</p>
 ${actions(button('ritorno','Guardiamo di nuovo'),print)}</div>`;
 }
}
function record(){
 return `<div class="box">${heading('Conclusione · '+labels[key],'Guardiamo di nuovo')}
 <p>Puoi rispondere a voce, indicando un dettaglio o scrivendo. Non inserire nomi.</p>
 ${note('idea','All’inizio pensavamo…')}${note('visto','Poi abbiamo notato…')}${note('ora','Adesso possiamo dire…')}${note('limite','Ci manca ancora…')}
 ${student()?'':`<details><summary>Domanda preparata dal docente</summary><p>${e(u.domanda)}</p></details>`}${note('classe','La domanda della classe')}
 <p class="nota">Appunti temporanei. Stampa la scheda prima di lasciare la pagina.</p>
 ${actions(print,button('clear','Svuota il cartellino'),button('inizio','Concludi'))}</div>`;
}

function sheet(){
 // Matrici geometriche originali. Nessun esempio compilato.
 const head='<path d="M25 121L17 89Q10 51 35 40Q22 9 44 14Q57 16 60 33L80 34Q99 35 112 57L145 68L137 86L115 92L93 106L94 121Z" fill="none" stroke="#111" stroke-width="2"/>';
 const silhouettes=Array.from({length:5},(_,i)=>`<g transform="translate(${i%2*222+20} ${165*Math.floor(i/2)+10})">${head}</g>`).join('');
 const robe='<path d="M183 115A53 62 0 1 1 277 115L260 132L260 160L332 184L389 394L329 410L309 310L333 648H127L151 310L131 410L71 394L128 184L200 160L200 132Z" stroke="#333" stroke-width="1.5" fill="none"/><path d="M151 220l14 3" stroke="#b74025" stroke-width="9"/><path d="M265 360l-3 15" stroke="#285b93" stroke-width="8"/><path d="M168 568l12 6" stroke="#34715c" stroke-width="9"/>';
 const objects='<g fill="none" stroke="#111" stroke-width="4"><circle cx="230" cy="106" r="85"/><path d="M230 44V106L278 125M225 244V229M70 340Q97 230 225 244Q353 230 380 340Q325 310 283 340Q227 310 171 340Q119 310 70 340ZM225 326V411Q224 460 185 430"/><rect x="76" y="506" width="300" height="140" rx="14"/><circle cx="153" cy="576" r="46"/><circle cx="306" cy="597" r="16"/><path d="M225 545H344M319 506L161 431"/></g>';
 const content=key==='preistoria'?silhouettes:key==='egitto'?objects:robe;
 const text=key==='preistoria'?'Ritaglia i cinque profili.':key==='egitto'?'Scegli un oggetto fuori uso e ritaglialo.':'Simulazione inventata. Tre tracce di colore, nessun reperto archeologico. Stampa a colori.';
 return `<div class="stampa"><h2>${e(u.consegna)}</h2><p>${e(text)}</p><svg viewBox="0 0 460 680" role="img" aria-label="${e(text)}">${content}</svg>${actions(print,button(returnTo||'fare','Torna'))}</div>`;
}
const screens={
 inizio:intro,docente:teacher,fare:task,opera:observe,lettura:reading,confronto:compare,ritorno:record,foglio:sheet,
 raccolta:()=>`<div class="intro">${heading('Prima di aprire le immagini','Guardiamo i lavori in silenzio.')}<p>${e(u.raccolta)}</p>
 ${actions(button('opera','Mostra l’immagine','primario'),button('fare','Torna alla consegna'))}</div>`,
 rubriche:()=>`<div class="intro">${heading('Sei rubriche facoltative',labels[key])}<p>Scegli una rubrica. Puoi cambiare ordine o tornare alla consegna in qualsiasi momento.</p></div>`,
 conferma:()=>`<div class="intro">${heading('Preparazione docente','Hai interrotto la proiezione?')}<p>La scheda contiene indicazioni riservate alla preparazione. Aprila prima della lezione o lontano dalla LIM.</p>${actions(button('inizio','Torna alla classe'),button('docente','Apri scheda docente'))}</div>`
};
function render(next='inizio'){
 view=next;
 const nav=!!rubrics[view]||['rubriche','lettura','confronto'].includes(view);
 const bar=key?`<div class="barra">${button('inizio','← '+labels[key])}
 ${view==='inizio'?'<a class="azione" href="#">Altri percorsi</a>':''}
 ${view==='opera'||view==='fare'?button('domanda','Domanda'):''}
 ${view!=='docente'&&document.fullscreenEnabled?button('full',document.fullscreenElement?'Esci da schermo intero':'Schermo intero'):''}</div>`:'';
 const tabs=nav?`<nav class="riga" aria-label="Rubriche">${Object.entries(rubrics).map(([v,name])=>button(v,name,v===view?'attivo':'')).join('')}</nav>`:'';
 main.innerHTML=bar+tabs+(!key?entry():screens[view]?screens[view]():rubric())+
 (nav&&view!=='rubriche'?`<section>${actions(view==='lettura'?'':button('lettura','Lettura'),view==='confronto'||view==='lettura'?'':button('confronto','Confronto'),button('ritorno','Cartellino finale'),link('/atlante/#'+work.id,'Atlante'))}
 <details><summary>Fonti e documenti</summary>${sources()}</details></section>`:'');
 main.querySelector('.attivo')?.setAttribute('aria-current','step');
 main.focus({preventScroll:true});main.scrollTop=0;window.scrollTo(0,0);
}
function start(){
 key=location.hash.slice(1);
 if(!Object.hasOwn(units,key))key='';
 u=units[key];work=u?ids.get(u.opera):null;phase=0;
 document.title=key?labels[key]+' · Approfondimenti · Lezioni di arte':'Approfondimenti · Lezioni di arte';
 render();
}
main.addEventListener('input',ev=>{
 if(ev.target.dataset.note)notes.set(key+ev.target.dataset.note,ev.target.value);
});
main.addEventListener('click',async ev=>{
 const b=ev.target.closest('button');
 if(!b)return;
 if(b.hasAttribute('data-zoom')){
  const img=b.querySelector('img'),large=dialog.querySelector('img');
  large.src=img.src;large.alt=img.alt;dialog.showModal();return;
 }
 let id=b.dataset.go;
 if(id==='print'){window.print();return}
 if(id==='full'){
  try{if(document.fullscreenElement)await document.exitFullscreen();else await main.requestFullscreen()}
  catch{b.textContent='Schermo intero non disponibile'}
  return;
 }
 if(id==='clear'){
  if(!confirm('Svuotare gli appunti di questa unità?'))return;
  for(const name of notes.keys())if(name.startsWith(key))notes.delete(name);
  id='ritorno';
 }
 if((id==='docente'||id==='conferma')&&student())id='inizio';
 else if(id==='docente'&&view!=='conferma')id='conferma';
 if(id==='foglio')returnTo=view;
 if(id==='ipotesi')id='prova';
 if(id==='prova')phase=0;
 if(id==='indietro'||id==='avanti'){phase+=id==='avanti'?1:-1;id='prova'}
 if(id)render(id);
});
dialog.querySelector('button').onclick=()=>dialog.close();
document.onfullscreenchange=()=>{
 const b=main.querySelector('[data-go=full]');
 if(b)b.textContent=document.fullscreenElement?'Esci da schermo intero':'Schermo intero';
};
try{
 const [content,catalog]=await Promise.all([get('/dati/unita.json?v=2'),carica()]);
 units=content;ids=catalog.ids;
 addEventListener('hashchange',start);start();
}catch(err){console.error(err);main.innerHTML='<p>Materiali non disponibili. <a href="">Ricarica la pagina</a></p>'}
