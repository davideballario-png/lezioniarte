// Eseguire dalla radice con node verifiche/catalogo.mjs
import {readFileSync,existsSync} from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const load=p=>readFileSync(p,'utf8');
const read=p=>JSON.parse(load(p));
const db=read('dati/catalogo.json'),indice=read('dati/indice.json');
const context={window:{}};
vm.runInNewContext(load('dati/lezioni.js'),context);
const lezioni=context.window.LEZIONI;
const ids=new Set();
for(const x of db){
 const check=(cond,msg)=>assert(cond,x.id+' · '+msg);
 check(/^[a-z0-9-]+$/.test(x.id)&&!ids.has(x.id),'identificativo');
 ids.add(x.id);
 check(x.titolo && ['opera','artista','evento','periodo'].includes(x.tipo),'tipo o titolo');
 check(Number.isInteger(x.area)&&x.area>=0&&x.area<7,'area');
 check([x.inizio,x.fine].every(t=>Number.isInteger(t)&&t!==0)&&x.inizio<=x.fine,'datazione');
 if(x.coordinate)check(x.coordinate.length===2&&Math.abs(x.coordinate[0])<=180&&Math.abs(x.coordinate[1])<=90,'coordinate');
 if(x.fonte)check(x.fonte.startsWith('https://'),'protocollo');
 if(x.tipo==='opera')for(const campo of ['autoreCultura','tecnica','materiali','dimensioni','conservazione','provenienza','fonteMuseale','bibliografia','creditiFoto','licenzaImmagine'])check(campo in x,campo);
 if(!x.lezione){check(x.fonte,'fonte assente');continue}
 const lesson=lezioni.find(l=>l.id===x.lezione);
 check(lesson&&existsSync(lesson.cartella+'index.html'),'lezione');
 const slide=indice[x.lezione][x.slide-1];
 check(slide?.n===x.slide,'slide');
 if(x.slideFonte)check(indice[x.lezione][x.slideFonte-1]?.n===x.slideFonte,'slide fonte');
 if(x.file){
  check(slide.pics[x.immagine]?.[0]===x.file,'immagine o ordine delle slide cambiato');
  check(existsSync(lesson.cartella+x.file)&&existsSync(x.thumb.slice(1)),'file o miniatura');
 }
}
assert.equal(new Set(db.map(x=>x.area)).size,7);
assert.equal(new Set(db.map(x=>x.lezione).filter(Boolean)).size,lezioni.length);
const codice=load('dati/catalogo.js');
const {asse,storico,data}=await import('data:text/javascript;base64,'+Buffer.from(codice).toString('base64'));
assert.equal(asse(1)-asse(-1),1);
assert.equal(data(0),'1 a.C.');
assert.equal(data(1),'1 d.C.');
for(let n=-40000;n<=2026;n++)if(n!==0)assert.equal(storico(asse(n)),n);
console.log(db.length+' schede, '+lezioni.length+' lezioni. Riferimenti e date verificati.');
