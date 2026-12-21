// Eseguire dalla radice con node verifiche/unita.mjs
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
const read=p=>JSON.parse(readFileSync('dati/'+p+'.json','utf8'));
const units=read('unita'),catalog=read('catalogo'),idx=read('indice');
for(const [id,minutes] of Object.entries({preistoria:90,egitto:120,'arte-greca':90})){
 const u=units[id],x=catalog.find(x=>x.id===u.opera);
 assert.equal(x.unita,id);
 assert.equal(u.tempi.reduce((a,t)=>a+t[1],0),minutes);
 for(const k of ['domanda','prima','idea','prova','fonte','lettura','limite','fine','connessioni','mondo','futuro','consegna','materiali','docente','raccolta'])assert.ok(u[k]?.length,id+' '+k);
 for(const [name,url] of u.fonti)assert.ok(name&&url.startsWith('https://'));
 assert.equal(u.fonti[0][1],x.fonte);
 if(u.mondo[6])assert.ok(catalog.some(x=>x.id===u.mondo[6]));
 for(const [l,n,i] of [u.confronto,u.dettaglio,u.apertura,u.ricostruzione].filter(Boolean)){
  const file=u.immagini[l+'/'+n+'/'+i];
  assert.equal(idx[l][n-1].pics[i][0],file);
  assert.ok(existsSync('lezioni/'+l+'/'+file));
 }
 if(x.riproduzione)assert.ok(existsSync(x.riproduzione.slice(1))&&existsSync(x.thumb.slice(1)));
 console.log(id,minutes,'minuti');
}
assert.equal(createHash('sha1').update(readFileSync('approfondimenti/nebamun.jpg')).digest('hex'),'91aa58b3e0e2addcb5da59fe8d15391890dffa5f');
