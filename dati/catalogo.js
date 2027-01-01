// Anni storici con segno nei dati. Nella scala continua il valore 0 indica 1 a.C.
export const asse = anno => anno < 0 ? anno + 1 : anno;
export const storico = valore => valore <= 0 ? valore - 1 : valore;
export const data = valore => Math.abs(storico(Math.round(valore))) + (Math.round(valore)<=0?' a.C.':' d.C.');
export const periodo = x => (x.circa?'circa ':'')+data(x.a)+(x.a!==x.b?' – '+data(x.b):'');
export const normalizza = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export const aree = ['Europa','Africa','Asia occidentale','Asia centrale e meridionale','Asia orientale','Americhe','Oceania'];
export const tipi = {opera:'Opere e siti',artista:'Vite',periodo:'Periodi',evento:'Eventi'};
export const campi = ['titolo','autoreCultura','inizio','fine','tecnica','materiali','dimensioni','conservazione','provenienza','fonteMuseale','bibliografia','creditiFoto','licenzaImmagine'];
export const mancano = x => campi.filter(k=>!x[k]);
export function collega(x){
 const l=window.LEZIONI.find(l=>l.id===x.lezione);
 if(!l)return x.riproduzione ? {foto:x.riproduzione} : {};
 const base='/'+l.cartella;
 const slide=window.INDIRIZZO_SLIDE?window.INDIRIZZO_SLIDE(l,x.slide):base+(l.indirizzo||'#slide-')+x.slide;
 return {lezione:base,slide,lettura:'/studio/#leggi/'+l.id+'/'+x.slide,
 confronto:x.file?'/studio/#confronto/'+l.id+'/'+x.slide+'/'+x.immagine:null,
 foto:x.file?base+x.file:null,nome:l.titolo};
}
export async function carica(){
 const risposta=await fetch('/dati/catalogo.json?v=95f40390');
 if(!risposta.ok)throw Error('Catalogo non disponibile');
 const raw=await risposta.json();
 const dati=raw.map(x=>{
  const link=collega(x);
  const a=asse(x.inizio),b=asse(x.fine);
  const cerca=normalizza([x.titolo,x.autoreCultura,x.luogo,x.conservazione,x.materiali,x.nota,aree[x.area],link.nome].join(' '));
  return {...x,a,b,link,cerca};
 });
 const ids=new Map(dati.map(x=>[x.id,x]));
 if(ids.size!==dati.length||dati.some(x=>!x.inizio||!x.fine||x.b<x.a||!aree[x.area]||!tipi[x.tipo]))throw Error('Dati da verificare');
 return {dati,ids};
}