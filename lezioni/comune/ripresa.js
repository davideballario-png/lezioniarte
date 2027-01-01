// Il contesto è nell'indirizzo, così due schede aperte restano indipendenti.
// Sezioni e modalità vengono da /dati/sezioni.js (window.ARTE), caricato prima di questo file.
(() => {
  const unita = document.currentScript?.dataset.unita;
  const match = location.pathname.match(/\/lezioni\/([a-z-]+)\/(?:index\.html)?$/);
  if (!match) return;
  const ARTE = window.ARTE;
  const studente = !!ARTE && ARTE.inVisita();
  // Docente: ?gruppo=2B (dalla pagina della classe) o ?sezione=2B. Studente: la sezione del collegamento ricevuto.
  const gruppo = !ARTE ? '' : studente ? ARTE.gruppoVisita() : ARTE.daIndirizzo().gruppo;
  const slide = () => Number(location.hash.replace(/^#(?:slide-)?/,''))||1;
  // I due motori generano l’indice in momenti diversi.
  function collegaIndice() {
    const box=document.querySelector('.ind-pan') || document.querySelector('#uidxin, #idxin');
    if(!box || box.querySelector('.strumenti-arte'))return;
    const nav=document.createElement('nav');
    nav.className='strumenti-arte';
    nav.setAttribute('aria-label','Materiali della lezione');
    if(!box.classList.contains('ind-pan')) nav.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin:12px 0;grid-column:1/-1';
    const n=slide();
    const stile=box.classList.contains('ind-pan') ? '' : 'font:500 16px Archivo,system-ui;color:#fff;background:#873d26;border:0;border-radius:6px;padding:9px 13px;text-decoration:none;cursor:pointer;min-height:40px';
    for(const [label,path] of [['Lettura','leggi/'+match[1]+'/'+n],['Ripasso','ripasso/'+match[1]],['Laboratorio','laboratorio/'+match[1]],['Confronta','confronto/'+match[1]+'/'+n+'/0'],['Cerca','cerca']]){
      const a=document.createElement('a');
      a.textContent=label;a.href='/studio/#'+path;
      a.style.cssText=stile;
      nav.append(a);
    }
    if(unita===match[1] && !studente){
      const a=nav.firstElementChild.cloneNode(false);
      a.textContent='Approfondimento';
      a.href='/approfondimenti/#'+unita;
      nav.append(a);
    }
    if(ARTE && !ARTE.studente()){
      const b=document.createElement('button');
      b.type='button';b.textContent='Condividi con la classe';b.style.cssText=stile;
      b.onclick=()=>condividi(n);
      nav.append(b);
      const r=document.createElement('button');
      r.type='button';r.textContent='Regia';r.title='Note, domande e slide seguente in un’altra finestra';r.style.cssText=stile;
      r.onclick=()=>window.open('/regia/','arte-regia','popup,width=1200,height=800');
      nav.append(r);
    }
    // Laboratori collegati alla lezione (catalogo /laboratori/laboratori.js, tramite provatu.js)
    const P=window.ProvaTu, labs=P?P.labs():[];
    if(labs.length){
      const a=document.createElement('a');
      a.textContent='Prova tu · '+(labs.length===1?'1 laboratorio':labs.length+' laboratori');
      a.href=P.indirizzo(labs,n);a.style.cssText=stile;
      nav.append(a);
    }
    box.prepend(nav);
  }
  function condividi(n){
    const mostra=window.numSlide?window.numSlide(match[1],n):n;
    const percorso='/lezioni/'+match[1]+'/';
    const hash=/^#\d/.test(location.hash)?'#':'#slide-';
    const titolo=(document.title.split(' · ')[0]||match[1]).trim();
    const apri=()=>window.Condividi.apri({titolo, gruppo, scelte:[
      {etichetta:'Presentazione dalla slide '+mostra, percorso, hash:hash+n},
      {etichetta:'Presentazione dall’inizio', percorso, hash:''},
      {etichetta:'Lettura guidata dalla slide '+mostra, percorso:'/studio/', hash:'#leggi/'+match[1]+'/'+n}]});
    if(window.Condividi)return apri();
    const s=document.createElement('script');s.src='/condividi.js?v=9f36c714';s.onload=apri;document.head.append(s);
  }
  // Tasto «Prova tu» nelle slide collegate a un laboratorio
  { const s=document.createElement('script');s.src='/lezioni/comune/provatu.js?v=50cbe553';s.defer=true;document.head.append(s); }
  // Tasto dei richiami: riporta alla slide di un'opera già vista
  { const s=document.createElement('script');s.src='/lezioni/comune/richiami.js?v=beb07e89';s.defer=true;document.head.append(s); }
  document.addEventListener('click',e=>{
    if(e.target.closest?.('#idxb')){
      document.querySelector('.strumenti-arte')?.remove();
      requestAnimationFrame(collegaIndice);
    }
  },true);
  if (!gruppo) return;
  // Segnalibri: quelli del docente (arte-pos-2B) non si toccano mai da un collegamento per gli studenti,
  // che salva il proprio punto a parte, sezione per sezione (arte-studente-2B).
  const chiave = studente ? 'arte-studente-' + gruppo : 'arte-pos-' + gruppo;
  // Slide viste davvero (almeno quattro secondi): il registro delle lezioni le propone, il docente conferma.
  let vista = 0;
  function guardata(hash) {
    clearTimeout(vista);
    if (studente || gruppo.length !== 2) return;
    vista = setTimeout(() => {
      const n = +hash.replace(/^#(?:slide-)?/, ''), k = 'arte-viste-' + gruppo;
      if (location.hash !== hash || document.hidden || !n) return;
      try { const v = JSON.parse(localStorage.getItem(k)) || {}, l = v[match[1]] = v[match[1]] || []; if (!l.includes(n)) { l.push(n); localStorage.setItem(k, JSON.stringify(v)); } } catch {}
    }, 4000);
  }
  let ultimo = '';
  function registra() {
    // Le tre presentazioni storiche usano #12, le altre #slide-12.
    const hash = location.hash;
    if (hash === ultimo || !/^#(?:slide-)?[1-9]\d*$/.test(hash)) return;
    try {
      localStorage.setItem(chiave, JSON.stringify({id: match[1], hash, r: window.VERSIONE_SLIDE || 1}));
      if (!studente) localStorage.setItem('arte-ultima', gruppo);
      ultimo = hash; guardata(hash);
    } catch {}
  }
  registra();
  // replaceState non genera hashchange.
  if (window.navigation) window.navigation.addEventListener('currententrychange', registra);
  else {
    const counter = document.getElementById('cnt');
    if (counter) new MutationObserver(registra).observe(counter, {childList:true});
    else document.addEventListener('DOMContentLoaded', registra, {once:true});
  }
  addEventListener('hashchange', registra);
  addEventListener('pagehide', registra);
  document.addEventListener('visibilitychange', registra);
})();
