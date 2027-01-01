/* REGISTRO DELLE LEZIONI · memoria condivisa tra /registro/, /verifica/ e /regia/ (solo su questo dispositivo).
   localStorage «arte-registro»: {v:1, sezioni:{'1A':{preistoria:{s:{'12':['f','titolo']}, riparti:13, nota:'', lab:{id:1}, quando:'2026-12-31'}}}}
   stato di una slide: 'f' fatta, 's' saltata; chi manca è ancora da fare. Il titolo serve a ritrovare la slide se la lezione viene rinumerata.
   «arte-viste-<sezione>» lo scrive lezioni/comune/ripresa.js: le slide rimaste sullo schermo almeno quattro secondi. È solo una proposta: decide il docente. */
(() => {
  const K = 'arte-registro';
  const leggi = (k, altro) => { try { return JSON.parse(localStorage.getItem(k)) || altro; } catch (e) { return altro; } };
  const pulisci = o => {
    const r = {v: 1, sezioni: {}};
    for (const [sez, lez] of Object.entries((o && o.sezioni) || {})) {
      if (!/^[123][A-Z]$/.test(sez) || !lez || typeof lez !== 'object') continue;
      r.sezioni[sez] = {};
      for (const [id, v] of Object.entries(lez)) {
        if (!/^[a-z-]{2,40}$/.test(id) || !v || typeof v !== 'object') continue;
        const s = {}, lab = {};
        for (const [n, x] of Object.entries(v.s || {})) if (/^\d{1,3}$/.test(n) && Array.isArray(x) && (x[0] === 'f' || x[0] === 's')) s[n] = [x[0], String(x[1] || '').slice(0, 300)];
        for (const k of Object.keys(v.lab || {})) if (k.length < 160) lab[k] = 1;
        r.sezioni[sez][id] = {s, riparti: +v.riparti > 0 ? Math.floor(+v.riparti) : 0, nota: String(v.nota || '').slice(0, 2000), lab, quando: String(v.quando || '').slice(0, 10)};
      }
    }
    return r;
  };
  let DB = pulisci(leggi(K, null));
  const R = window.REGISTRO = {
    get dati() { return DB; },
    ricarica() { DB = pulisci(leggi(K, null)); },
    voce(sez, id) { return (DB.sezioni[sez] || {})[id] || null; },
    /* crea la voce se manca, applica fn, salva. Restituisce false se la memoria del dispositivo rifiuta. */
    cambia(sez, id, fn) {
      const S = DB.sezioni[sez] = DB.sezioni[sez] || {}, v = S[id] = S[id] || {s: {}, riparti: 0, nota: '', lab: {}, quando: ''};
      fn(v); v.quando = new Date().toLocaleDateString('sv-SE');
      return R.salva();
    },
    salva() { try { localStorage.setItem(K, JSON.stringify(DB)); return true; } catch (e) { return false; } },
    fatte(sez, id) { const v = R.voce(sez, id); return v ? Object.keys(v.s).filter(n => v.s[n][0] === 'f').map(Number).sort((a, b) => a - b) : []; },
    /* punto lasciato aprendo la lezione con la sezione, e slide viste davvero */
    segnalibro(sez) { const p = leggi('arte-pos-' + sez, null), m = p && /(\d+)$/.exec(p.hash || ''); return m ? {id: p.id, n: +m[1]} : null; },
    viste(sez, id) { const v = leggi('arte-viste-' + sez, {})[id]; return Array.isArray(v) ? v.filter(n => Number.isInteger(n)) : []; },
    /* se una lezione è stata rinumerata, ogni slide segnata si ritrova dal titolo */
    riallinea(IND) {
      let mosse = 0;
      for (const S of Object.values(DB.sezioni)) for (const [id, v] of Object.entries(S)) {
        const E = IND[id]; if (!E) continue;
        const usati = new Set(), s = {};
        for (const [n, x] of Object.entries(v.s)) {
          let k = +n;
          if (!E[k - 1] || (x[1] && E[k - 1].h !== x[1])) {
            const j = E.findIndex((y, i) => y.h === x[1] && !usati.has(i + 1));
            mosse++; if (j < 0) continue; k = j + 1;
          }
          usati.add(k); s[k] = x;
        }
        v.s = s;
      }
      if (mosse) R.salva();
    },
    esporta() { return {tipo: 'lezioniarte-registro', v: 1, esportato: new Date().toISOString(), sezioni: DB.sezioni}; },
    /* le voci del file si aggiungono; una lezione già presente viene sostituita solo se quella del file è più recente */
    importa(o) {
      if (!o || o.tipo !== 'lezioniarte-registro') return -1;
      const N = pulisci(o); let q = 0;
      for (const [sez, S] of Object.entries(N.sezioni)) for (const [id, v] of Object.entries(S)) {
        const mia = R.voce(sez, id);
        if (!mia || v.quando > mia.quando) { (DB.sezioni[sez] = DB.sezioni[sez] || {})[id] = v; q++; }
      }
      R.salva(); return q;
    }
  };
})();
