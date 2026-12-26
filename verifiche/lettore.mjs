// Eseguire con node verifiche/lettore.mjs
import assert from 'node:assert/strict';
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const root = new URL('../lezioni/', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const lessons = readdirSync(root).filter(name => existsSync(new URL(name+'/index.html', root)));
assert.ok(lessons.length);
for (const name of lessons) {
  const page = read(name+'/index.html');
  assert.match(page, /comune\/lettore\.js\?v=[a-f0-9]{8}/, name);
  assert.ok(page.indexOf('comune/lettore.js') < page.indexOf('</head>'), name);
}
const handlers = {}, frames = [], timers = [], window = {}, classes = new Set();
const on = (name, fn) => { handlers[name] = fn; };
const ambiente = {
  innerWidth:1366, innerHeight:768, clearTimeout(){},
  window, addEventListener:on, setTimeout:fn=>timers.push(fn), console:{error(){}},
  location:{href:'https://lezioniarte.netlify.app/lezioni/x/', origin:'https://lezioniarte.netlify.app'},
  navigator:{onLine:true}, URL,
  document:{addEventListener:on, documentElement:{classList:{add:c=>classes.add(c)}}, fonts:{addEventListener:on}},
  matchMedia:()=>({matches:true}), requestAnimationFrame:fn=>frames.push(fn)
};
runInNewContext(read('comune/lettore.js'), ambiente);
assert.ok(classes.has('lim'), 'la vista LIM vale dal primo disegno');
const surface = {addEventListener:on, contains:()=>true};
let current = 0, layouts = 0;
const reader = window.Lettore.create({
  surface, count:5, current:()=>current, show:n=>{current=n;}, resize:()=>layouts++
});
reader.prev();
assert.equal(current,0);
reader.next(); reader.next(); reader.prev();
assert.equal(current,1);
reader.go(99);
assert.equal(current,4);
reader.go(1);
function point(type, x, y=100, primary=true, control=false) {
  handlers['pointer'+type]({pointerId:primary?1:2, isPrimary:primary, button:0,
    clientX:x, clientY:y, target:{closest:()=>control}});
}
point('down',200); point('up',195);
point('down',200); point('up',100,200);
point('down',200); point('cancel',130); point('up',100);
point('down',200); point('down',230,100,false); point('up',100);
point('down',200,100,true,true); point('up',100);
assert.equal(current,1);
point('down',200); point('up',100);
assert.equal(current,2);
let blocked = false;
const click = () => handlers.click({detail:1,preventDefault(){},stopImmediatePropagation(){blocked=true;}});
click();
assert.ok(blocked);
blocked = false;
point('down',140); point('up',140); click();
assert.ok(!blocked);
point('down',200); point('up',200,190);
assert.equal(current,1);
handlers.resize(); handlers.resize(); handlers.fullscreenchange();
assert.equal(frames.length,1);
frames.shift()();
assert.equal(layouts,1);
handlers.loadingdone();
assert.equal(frames.length,1,'nuova composizione quando arrivano i caratteri');
frames.shift()();

// Un riquadro (iframe) a schermo intero non fa ridisegnare la slide: verrebbe tolto dalla pagina e si richiuderebbe.
const prima = layouts, inAttesa = timers.length, scatta = () => { const ultimo = timers.pop(); timers.length = inAttesa; ultimo(); };
const intero = (w, h) => { ambiente.document.fullscreenElement = {tagName:'IFRAME', closest:()=>null, classList:{contains:()=>false}}; ambiente.innerWidth = w; ambiente.innerHeight = h; handlers.fullscreenchange(); handlers.resize(); };
const esci = (w, h) => { ambiente.document.fullscreenElement = null; handlers.fullscreenchange(); ambiente.innerWidth = w; ambiente.innerHeight = h; handlers.resize(); scatta(); };
intero(1920, 1080);
assert.equal(frames.length,0,'nessuna composizione con il riquadro a schermo intero');
esci(1366, 768);
assert.equal(frames.length,0,'finestra uguale a prima: il riquadro resta com’era');
intero(1920, 1080); esci(1000, 700);
assert.equal(frames.length,1,'finestra cambiata: nuova composizione');
frames.shift()();
assert.equal(layouts, prima + 1);

// Un errore in una slide non blocca la navigazione.
let k = 0;
const fragile = window.Lettore.create({surface, count:5, current:()=>k, show:n=>{k=n; if(n===2) throw new Error('prova');}, resize(){}});
fragile.next(); fragile.next(); fragile.next();
assert.equal(k,3,'si va avanti anche dopo una slide con errore');

// Immagini: vicine caricate (la corrente con priorità alta), lontane rilasciate.
function img(src) {
  const attrs = {}, im = {dataset:{src}, fetchPriority:'',
    getAttribute:a=>attrs[a] ?? null, removeAttribute:a=>{ delete attrs[a]; }};
  Object.defineProperty(im, 'src', {get:()=>attrs.src, set:v=>{ attrs.src=v; }});
  return im;
}
const secs = Array.from({length:40}, (_, j) => { const im = img('img/'+j+'.webp');
  return {im, querySelectorAll:sel => sel.includes('[data-src]') ? (im.dataset.src ? [im] : []) : [im]}; });
const scalda = window.Lettore.immagini(secs, 10);
scalda(5);
assert.deepEqual([4,5,6,7].map(j=>secs[j].im.getAttribute('src')), ['img/4.webp','img/5.webp','img/6.webp','img/7.webp']);
assert.equal(secs[5].im.fetchPriority,'high'); assert.equal(secs[6].im.fetchPriority,'low');
assert.equal(secs[9].im.getAttribute('src'), null, 'le slide non vicine non si scaricano');
scalda(30);
assert.equal(secs[5].im.getAttribute('src'), null, 'immagine lontana rilasciata');
assert.equal(secs[5].im.dataset.src, 'img/5.webp', 'e pronta per essere ricaricata');
scalda(5);
assert.equal(secs[5].im.getAttribute('src'), 'img/5.webp');

// Iframe: parte solo se la slide è rimasta visibile.
const fr = {isConnected:true, offsetParent:{}, parentNode:{querySelector:()=>null, append(){}}};
window.Lettore.iframe(fr, 'https://www.youtube-nocookie.com/embed/x');
assert.equal(fr.src, undefined);
timers.shift()();
assert.equal(fr.src, 'https://www.youtube-nocookie.com/embed/x');
const via = {isConnected:false, offsetParent:null, parentNode:null};
window.Lettore.iframe(via, 'app.html'); timers.shift()();
assert.equal(via.src, undefined, 'slide già lasciata: nessun caricamento');

console.log(lessons.length+' lezioni collegate. Navigazione, gesti, ridimensionamento, errori, immagini e iframe verificati.');
