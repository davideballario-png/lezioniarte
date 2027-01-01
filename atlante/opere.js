import {carica,periodo} from '/dati/catalogo.js?v=5662a71e';
const $=id=>document.getElementById(id);
const board=$('mappa'), lines=board.querySelector('svg'), dialog=document.querySelector('dialog');
const groups=[
 ['Corpo e gesto','Quale gesto o postura ti fa intuire il carattere della figura?', 'hohle-fels willendorf discobolo david demoiselles stracci'],
 ['Il potere','Come si riconosce chi comanda? Osserva dimensioni, materiali e simboli.', 'ur cheope abu-simbel ishtar arco-costantino costantino-ricostruito'],
 ['Animali e miti','Quali dettagli appartengono al mondo reale e quali alla fantasia?', 'uomo-leone chauvet chauvet-leoni altamira lascaux chimera apollo-dafne'],
 ['Spazi e riti','Dove si dirige lo sguardo di chi entra in questo spazio?', 'leopardi partenone colosseo pantheon san-vitale cupola'],
 ['La natura','Come cambia il tuo modo di guardare la natura attraverso luce e colore?', 'nebamun-palude hokusai stonehenge-constable impressione weather riverbed'],
 ['Voci e società','Quale emozione o messaggio arriva a chi guarda? Da quali indizi?', 'galette urlo guernica marilyn tuttomondo daddy']
].map(([name,question,list],i)=>({name,question,ids:list.split(' '),color:['#ad4624','#28599b','#257360','#8b4e79','#1f6170','#995b18'][i]}));
let all=[],visible=[],filter=null,cloud=false,time=false,index=0;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const fmt=x=>(x.circa?'≈ ':'')+Math.abs(x.inizio)+(x.inizio<0?' a.C.':'');
function choose(group){
 filter=group;
 if(dialog.open)dialog.close();
 $('tutte').hidden=!filter;
 draw(true);
 (filter?$('tutte'):$(cloud?'nuvola':time?'tempo':'temi')).focus({preventScroll:true});
 window.scrollTo(0,0);
}
function connect(x,y,u,v,color){
 const path=document.createElementNS(lines.namespaceURI,'line');
 for(const [k,val] of Object.entries({x1:x,y1:y,x2:u,y2:v,stroke:color,opacity:.48}))path.setAttribute(k,val);
 lines.append(path);
}
function draw(animate=false){
 if(!all.length)return;
 const w=board.clientWidth;
 const active=filter?[filter]:groups;
 visible=all.filter(x=>!filter||x.group===filter);
 if(time)visible.sort((a,b)=>a.inizio-b.inizio);
 if(cloud)visible.sort((a,b)=>a.tone-b.tone);
 const cols=(time||cloud)?Math.min(visible.length,Math.max(2,Math.ceil(w/137))):Math.min(active.length,w>=960?3:w>=630?2:1);
 const rows=Math.ceil(((time||cloud)?visible.length:active.length)/cols);
 board.style.setProperty('--min',rows*((time||cloud)?110:260)+'px');
 const cw=w/cols,ch=board.clientHeight/rows;
 $('stato').textContent=filter?filter.name+' · '+filter.question:
  visible.length+' opere · '+(cloud?'Tonalità simili da sinistra a destra · Tocca un’opera':time?'Dalla più antica alla più recente, per data iniziale':'Scegli un tema per isolarlo o tocca un’opera per osservarla');
 lines.replaceChildren();
 $('nomi').replaceChildren();
 const before=new Map();
 for(const x of all){
  if(!x.el.hidden && animate)before.set(x,x.el.getBoundingClientRect());
  x.el.hidden=!visible.includes(x);
 }
 function place(x,cx,cy,width,height,label){
  const el=x.el;
  Object.assign(el.style,{left:cx+'px',top:cy+'px',width:width+'px',height:height+'px'});
  el.lastChild.textContent=label;
  el.setAttribute('aria-label',x.titolo+', '+periodo(x));
  $('foto').append(el);
 }
 if(cloud){
  // Colonne sfalsate, con meno opere ai margini e più spazio per ogni immagine.
  const count=Math.max(1,Math.ceil(visible.length/rows));
  const dx=w/count;
  let first=0;
  for(let col=0;col<count;col++){
   const last=Math.round((col+1)*visible.length/count);
   const length=last-first;
   const step=board.clientHeight/(length+.35);
   for(let j=0;j<length;j++){
    const i=first+j,size=.69+.25*(.5+.5*Math.sin(13*i+2));
    const offset=.18*Math.sin(col*4+1);
    place(visible[i],(col+.5+.03*Math.sin(i*7))*dx,(j+.675+offset)*step,dx*size,step*size,'');
   }
   first=last;
  }
 }else if(time){
  visible.forEach((x,i)=>{
   const col=i%cols,cy=(Math.floor(i/cols)+.5)*ch;
   if(col)connect((col-.5)*cw,cy-12,(col+.5)*cw,cy-12,'var(--mut)');
   place(x,(col+.5)*cw,cy,cw*.86,Math.min(ch*.84,cw*1.35),fmt(x));
  });
 }else active.forEach((g,i)=>{
  const cx=(i%cols+.5)*cw,cy=(Math.floor(i/cols)+.5)*ch;
  const name=document.createElement('button');
  name.className='nome';name.textContent=g.name;
  name.title=filter?'Torna a tutti i temi':g.question;
  name.style.cssText='left:'+cx+'px;top:'+cy+'px;--accent:light-dark('+g.color+',color-mix(in srgb,'+g.color+' 42%,white))';
  name.style.maxWidth=cw*.38+'px';
  name.onclick=()=>choose(filter?null:g);
  $('nomi').append(name);
  const items=visible.filter(x=>x.group===g);
  items.forEach((x,j)=>{
   const a=j*2*Math.PI/items.length-Math.PI/2;
   const px=cx+Math.cos(a)*cw*.335,py=cy+Math.sin(a)*ch*.32;
   connect(cx,cy,px,py,name.style.getPropertyValue('--accent'));
   place(x,px,py,cw*.245,ch*.285,filter?fmt(x):'');
  });
 });
 if(animate&&!reduce.matches){
  lines.animate([{opacity:0},{opacity:1}],{duration:420});
  for(const x of visible){
   const r=x.el.getBoundingClientRect(),p=before.get(x);
   x.el.animate([p?{translate:(p.left+p.width/2-r.left-r.width/2)+'px '+(p.top+p.height/2-r.top-r.height/2)+'px',scale:p.width/r.width}:{opacity:0},{translate:'0px 0px',scale:1,opacity:1}],{duration:580,easing:'cubic-bezier(.22,.7,.25,1)'});
  }
 }
}

// Media dei campioni colorati, attenuando il contributo di grigi e ombre.
function tone(img){
 const ctx=document.createElement('canvas').getContext('2d');
 ctx.drawImage(img,0,0,20,20);
 const pixels=ctx.getImageData(0,0,20,20).data;
 let a=0,b=0;
 for(let i=0;i<pixels.length;i+=4){
  const [r,g,blue]=pixels.subarray(i,i+3);
  const weight=Math.max(r,g,blue)-Math.min(r,g,blue);
  a+=(2*r-g-blue)*weight;
  b+=Math.sqrt(3)*(g-blue)*weight;
 }
 return (Math.atan2(b,a)+2*Math.PI+.35)%(2*Math.PI);
}
function openWork(n){
 index=(n+visible.length)%visible.length;
 const x=visible[index];
 $('grande').onerror=()=>{$('grande').onerror=null;$('grande').src=x.thumb};
 $('grande').src=x.link.foto||x.thumb;
 $('grande').alt=x.titolo;
 $('titolo').textContent=x.titolo;
 $('autore').textContent=x.autoreCultura||'';
 $('data').textContent=[periodo(x),x.luogo].filter(Boolean).join(' · ');
 $('domanda').textContent=x.group.question;
 $('gruppo').textContent=x.group.name+' ↗';
 $('gruppo').onclick=()=>choose(x.group);
 $('slide').hidden=!x.link.slide;
 $('slide').href=x.link.slide||'';
 $('numero').textContent=(index+1)+' / '+visible.length;
 if(!dialog.open)dialog.showModal();
}
$('chiudi').onclick=()=>dialog.close();
$('prev').onclick=()=>openWork(index-1);
$('next').onclick=()=>openWork(index+1);
dialog.onkeydown=e=>{
 if(e.key==='ArrowRight')openWork(index+1);
 if(e.key==='ArrowLeft')openWork(index-1);
};
$('tutte').onclick=()=>choose(null);
const modes=['nuvola','temi','tempo'];
for(const id of modes)$(id).onclick=()=>{
 time=id==='tempo';cloud=id==='nuvola';
 modes.forEach(key=>$(key).setAttribute('aria-pressed',String(key===id)));
 draw(true);
};
try{
 const {dati}=await carica();
 all=dati.filter(x=>x.tipo==='opera'&&x.thumb).map(x=>{
  const group=groups.find(g=>g.ids.includes(x.id));
  if(!group)return null;
  const el=document.createElement('button'),img=new Image();
  el.className='opera';el.title=x.titolo;
  img.alt='';img.src=x.thumb;
  const work={...x,group,el,tone:0};
  el.append(img,document.createElement('span'));
  el.onclick=()=>openWork(visible.indexOf(work));
  return work;
 }).filter(Boolean);
 await Promise.all(all.map(async x=>{
  const img=x.el.firstChild;
  try{await img.decode();x.tone=tone(img)}catch{img.alt=x.titolo}
 }));
 draw();
 new ResizeObserver(()=>draw()).observe(board);
}catch(error){
 $('stato').textContent='Impossibile aprire il catalogo. Ricarica la pagina.';
 console.error(error);
}
