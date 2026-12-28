/* Le viste richiamano il comando T di ciascun lettore. Restano attivi
   i percorsi originali di navigazione, traduzione e ingrandimento. */
(() => {
  const d = document, html = d.documentElement, id = key => d.getElementById(key);
  // Misuriamo prima e dopo il comando T. Anche il lettore che ricrea
  // le immagini può ritrovarle tramite l'indice o la chiave dell'opera.
  function animateLayout(toggle, panel, legacy, counter) {
    if (!Element.prototype.animate || !CSS.supports('scale','1')) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const host = id(legacy ? 'stage' : 'deck');
    const active = new Set();
    function stop() {
      active.forEach(a => a.cancel());
      active.clear();
      host.classList.remove('lim-motion');
    }
    function measure() {
      const slide = host.querySelector(legacy ? '.slide' : '.slide.on');
      const boxes = new Map();
      if (!slide) return boxes;
      const nodes = slide.querySelectorAll('.m.zo, .leaf .pic .m, .cover>img, :scope>.bgi, :scope>.lim-art');
      nodes.forEach((node,i) => {
        const img = node.tagName === 'IMG' ? node : node.querySelector('img');
        if (!img) return;
        const rect = node.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        let width = rect.width;
        // Nelle copertine il riquadro può essere molto più largo dell'opera.
        if (img.naturalWidth && getComputedStyle(img).objectFit==='contain') {
          const css = getComputedStyle(img);
          const sx = rect.width/node.offsetWidth, sy = rect.height/node.offsetHeight;
          width = Math.min(width-2*sx*parseFloat(css.paddingLeft),
            (rect.height-2*sy*parseFloat(css.paddingTop))*img.naturalWidth/img.naturalHeight);
        }
        const key = (node.dataset.k ?? img.getAttribute('src')) + ':' + i;
        boxes.set(key,{node,width,x:rect.left+rect.width/2,y:rect.top+rect.height/2});
      });
      return boxes;
    }
    let before;
    toggle.addEventListener('click', () => {
      before = reduced.matches ? null : measure();
      stop();
    }, true);
    toggle.addEventListener('click', () => {
      if (!before?.size || reduced.matches) return;
      const after = measure();
      const k = d.body.getBoundingClientRect().width / d.body.clientWidth || 1;
      const duration = 240;
      for (const [key, box] of after) {
        const old = before.get(key);
        if (!old || old.width<=0 || box.width<=0) continue;
        const dx = (old.x-box.x)/k, dy = (old.y-box.y)/k;
        if (Math.hypot(dx,dy)<1 && Math.abs(old.width-box.width)<1) continue;
        active.add(box.node.animate([
          {translate:dx+'px '+dy+'px',scale:String(old.width/box.width)},
          {translate:'0px 0px',scale:'1'}
        ],{duration,easing:'cubic-bezier(.22,.65,.3,1)'}));
      }
      before = null;
      if (!active.size) return;
      host.classList.add('lim-motion');
      if (panel.offsetHeight) {
        const labels = host.querySelectorAll('.slide.on .fc,.slide.on .caps,.leaf>.cap,.mcaps');
        for (const el of [panel,...labels]) {
          active.add(el.animate([{opacity:0},{opacity:1}],{delay:105,duration:135,fill:'backwards'}));
        }
      }
      for (const a of active) {
        a.onfinish = a.oncancel = () => {
          active.delete(a);
          if (!active.size) host.classList.remove('lim-motion');
        };
      }
    });
    new MutationObserver(stop).observe(counter,{childList:true});
    addEventListener('resize',stop);
    reduced.addEventListener?.('change',stop);
  }
  function mount() {
    const legacy = !!id('stage');
    const toggle = id('tb') || id('tbtn'), panel = id('tp');
    const counter = id(legacy ? 'ucnt' : 'cnt');
    if (!toggle || !panel || !counter || id('limViews')) return;
    const withText = () => legacy ? toggle.classList.contains('on') : !panel.hidden;
    const views = d.createElement('div');
    views.id = 'limViews';
    views.setAttribute('role','group');
    views.setAttribute('aria-label','Comandi della lezione');
    const prev = id(legacy ? 'uprev' : 'prev'), next = id(legacy ? 'unext' : 'next');
    const questions = id('qb'), full = id('fsb');
    if (!prev || !next) return;
    const commands = {};
    function add(key, name, path, action) {
      const button = d.createElement('button');
      button.type = 'button';
      button.dataset.command = key;
      button.title = name;
      button.setAttribute('aria-label', name);
      button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + path + '"/></svg>';
      button.addEventListener('click',action);
      commands[key] = button;
      views.append(button);
    }
    const selected = (button,on) => button?.setAttribute('aria-pressed',String(on));
    const scheme = matchMedia('(prefers-color-scheme: dark)');
    function sync() {
      const dark = html.dataset.theme ? html.dataset.theme === 'dark' : scheme.matches;
      const asking = questions?.getAttribute('aria-pressed') === 'true';
      const label = dark ? 'Passa al tema chiaro' : 'Passa al tema scuro';
      commands.theme.title = label;
      commands.theme.setAttribute('aria-label', label);
      commands.theme.querySelector('path').setAttribute('d',dark ? sun : moon);
      commands.text.title = !asking && withText() ? 'Nascondi testo (T)' : 'Mostra testo (T)';
      commands.text.setAttribute('aria-label',commands.text.title);
      selected(commands.text,!asking && withText());
      selected(commands.ask,asking);
      if (commands.ask) commands.ask.hidden = questions.hidden || questions.style.display === 'none';
      commands.prev.disabled = prev.disabled;
      commands.next.disabled = next.disabled;
      if (commands.full) {
        const on = !!(d.fullscreenElement || d.webkitFullscreenElement);
        selected(commands.full,on);
        commands.full.hidden = full.hidden;
        commands.full.title = on ? 'Esci dallo schermo intero' : 'Schermo intero';
        commands.full.setAttribute('aria-label', commands.full.title);
      }
    }
    let pending;
    function mode(text) {
      clearTimeout(pending);
      function change() {
        if (d.querySelector('#tp.q-in,#tp.q-out,#qp.q-in,#qp.q-out')) {
          pending = setTimeout(change, 60);
        } else if (questions?.getAttribute('aria-pressed') === 'true') {
          questions.click();
          if (questions.getAttribute('aria-pressed') === 'true') pending = setTimeout(change, 220);
          else if (text !== withText()) toggle.click();
        } else if (text !== withText()) toggle.click();
      }
      change();
    }
    function theme(value) {
      html.dataset.theme = value;
      try {
        localStorage.setItem('lez-theme',value);
        localStorage.setItem('prei-theme',value);
      } catch {}
      d.querySelectorAll('#themes [data-t]').forEach(b => selected(b,b.dataset.t===value));
    }
    add('prev','Indietro','M15 5l-7 7 7 7',() => { prev.click(); sync(); });
    add('next','Avanti','M9 5l7 7-7 7',() => { next.click(); sync(); });
    add('text','Immagini con testo (T)','M4 7V4h16v3M12 4v16M8 20h8',() => mode(questions?.getAttribute('aria-pressed') === 'true' || !withText()));
    if (questions) add('ask','Domande','M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M9 9a3 3 0 1 1 4.5 2.6Q12 12.3 12 14M12 17v.1',() => questions.click());
    const sun = 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2M12 21v2M1 12h2M21 12h2M4 4l1.5 1.5M18.5 18.5 20 20M20 4l-1.5 1.5M5.5 18.5 4 20', moon = 'M21 14A9 9 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z';
    add('theme','Cambia tema',moon,() => {
      const dark = html.dataset.theme ? html.dataset.theme === 'dark' : scheme.matches;
      theme(dark ? 'light' : 'dark');
      sync();
    });
    if (full) add('full','Schermo intero','M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',() => full.click());
    const currentModel = () => d.querySelector('#deck .slide.on .lt-modello,#stage .lt-modello');
    add('model','Modello 3D a schermo intero','M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10',() => {
      const host = currentModel();
      if (host) window.apriMedia(host);
    });
    commands.model.hidden = !currentModel();
    const state = new MutationObserver(sync);
    for (const el of [html, toggle, prev, next, questions, full].filter(Boolean))
      state.observe(el,{attributes:true,attributeFilter:['disabled','aria-pressed','hidden','data-theme','class']});
    scheme.addEventListener?.('change',sync);
    d.addEventListener('fullscreenchange',sync);
    d.addEventListener('webkitfullscreenchange',sync);
    for (const type of ['click','pointerdown','pointerup','touchstart','touchend','mousedown','mouseup'])
      views.addEventListener(type, e => e.stopPropagation());
    views.addEventListener('keydown', e => {
      if (e.key === ' ' || e.key === 'Enter') e.stopPropagation();
    });
    // Illustrazioni per le pagine di passaggio, tratte dalla stessa lezione.
    const extras = {
      "egitto": {
        "68": [
          "img/s069_1.webp",
          "«Gli antichi Egizi erano bianchi?»: statue e pitture."
        ],
        "79": [
          "img/s090_1.webp",
          "La facciata del grande tempio con i quattro colossi di Ramses II."
        ],
        "113": [
          "img/s115_1.webp",
          "Il complesso di Karnak visto dall’alto."
        ],
        "114": [
          "img/s126_1.webp",
          "Le grandi colonne della sala ipostila."
        ],
        "127": [
          "img/s145_1.webp",
          "Nefertari e la dea Iside."
        ],
        "152": [
          "img/s155_1.webp",
          "Le piramidi di Giza nel deserto."
        ],
        "189": [
          "img/s001_1.webp",
          "Maschera d’oro di Tutankhamon, particolare del volto."
        ],
        "191": [
          "img/s193_1.webp",
          "Ritratto di faraone di profilo, acquerello."
        ],
        "193": [
          "img/s153_1.webp",
          "La Sfinge e la piramide di Chefren."
        ],
        "194": [
          "img/s178_1.webp",
          "Le triadi di Micerino al momento della scoperta."
        ],
        "195": [
          "img/s190_1.webp",
          "La pesatura del cuore davanti a Osiride, papiro."
        ],
        "196": [
          "img/s171_1.webp",
          "Il busto di Nefertiti."
        ],
        "197": [
          "img/s032_1.webp",
          "La maschera d’oro di Tutankhamon di lato."
        ],
        "198": [
          "img/s145_1.webp",
          "Nefertari e la dea Iside."
        ],
        "199": [
          "img/s148_1.webp",
          "Le mani di Nefertari, particolare."
        ]
      },
      "arte-greca": {
        "11": [
          "img/s195_1.webp",
          "L’Acropoli di Atene oggi"
        ],
        "40": [
          "img/s282_1.webp",
          "I Bronzi di Riace"
        ]
      },
      "arte-paleocristiana": {
        "7": [
          "img/chirho_w.webp",
          "Il monogramma di Cristo"
        ]
      }
    };
    const unit = location.pathname.split('/')[2];
    for (const [page, [src, alt]] of Object.entries(extras[unit] || {})) {
      const section = id('s' + (page - 1));
      if (!section) continue;
      const img = new Image();
      if (section.classList.contains('on')) img.src = src;
      else img.dataset.src = src;
      img.alt = alt;
      img.className = 'lim-art';
      img.onerror = () => { section.classList.remove('lim-extra'); img.remove(); };
      // Le proporzioni si conoscono solo a immagine caricata: la composizione si ricalcola allora.
      img.onload = () => { if (section.classList.contains('on')) window.dispatchEvent(new Event('resize')); };
      section.classList.add('lim-extra');
      section.prepend(img);
    }
    d.querySelectorAll('#deck .cover .bgi').forEach(img => {
      if (img.parentNode.querySelector('[data-open]')) img.dataset.open = '0';
    });
    animateLayout(toggle, panel, legacy, counter);
    const home = d.createElement('a');
    home.id = 'limHome';
    home.href = '/';
    home.title = 'Home';
    home.setAttribute('aria-label','Home');
    home.innerHTML = '<svg aria-hidden="true" viewBox="0 0 26 26"><path d="M7 24c-1-4-2-7-1-10s0-6 2-8c1-1 3 0 3 2v5c1-4 1-8 3-9s3 1 3 3v6c1-3 2-5 4-5s2 2 1 4l-2 7c-1 3-3 5-6 5z"/></svg>';
    d.body.append(home,views);
    html.classList.add('lim');
    if (legacy) html.classList.add('lim-classic');
    sync();
    const updateViews = () => {
      home.hidden = views.hidden = (legacy ? id('zoom').classList.contains('on') : !id('zoom').hidden) || !(id(legacy ? 'uidx' : 'idx')?.hidden ?? true);
    };
    const dialogs = new MutationObserver(updateViews);
    for (const key of ['zoom','idx','uidx']) {
      if (id(key)) dialogs.observe(id(key), {attributes:true,attributeFilter:['class','hidden']});
    }
    updateViews();
    new MutationObserver(() => {
      panel.scrollTop = 0;
      if (id('tx')) id('tx').scrollTop = 0;
    }).observe(counter, {childList:true});
    window.dispatchEvent(new Event('resize'));
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', mount);
  else mount();
})();

/* Tavole fotografiche. Valutiamo file e colonne nell'ordine della lezione.
   Ogni striscia somma le proporzioni lungo un asse. L'altro asse è comune
   e si riduce solo quanto serve per contenere anche le didascalie. */
(() => {
  const sum = a => a.reduce((s, n) => s + n, 0);
  const groups = {
    2: [[2]],
    3: [[3], [1,2], [2,1]],
    4: [[4], [2,2], [1,3], [3,1]],
    5: [[3,2], [2,3], [1,2,2], [2,2,1]],
    6: [[3,3], [2,2,2]]
  };
  // Solo fotografie verificate. Gli originali e l'ingrandimento restano integri.
  const photos = new Set([
    '/lezioni/egitto/img/s009_1.webp',
    '/lezioni/ottocento/img/o118_de39b1.webp'
  ]);

  function choose(ratios, captions, width, height, gap, lead) {
    const n = ratios.length;
    const portraits = n === 3 && Math.max(...ratios) < 1 && Math.max(...ratios) / Math.min(...ratios) < 1.35;
    let best;
    for (const columns of [false, true]) {
      for (const counts of groups[n]) {
        let start = 0;
        const strips = counts.map(size => {
          const ids = Array.from({length:size}, () => start++);
          const weight = 1 / sum(ids.map(i => columns ? 1 / ratios[i] : ratios[i]));
          const caps = ids.map(i => captions[i]);
          const fixed = (size - 1) * gap + (columns ? sum(caps) : 0);
          return {ids, weight, fixed, foot:columns ? 0 : Math.max(...caps)};
        });
        // Larghezza comune alle file o altezza comune alle colonne.
        const space = (columns ? width : height) - gap * (strips.length - 1);
        const limit = (space + sum(strips.map(s => s.fixed * s.weight - s.foot))) /
                      sum(strips.map(s => s.weight));
        const span = Math.min(columns ? height : width, limit);
        const sizes = [];
        for (const s of strips) {
          const side = (span - s.fixed) * s.weight;
          for (const i of s.ids) {
            sizes.push(columns ? [side, side / ratios[i]] : [side * ratios[i], side]);
          }
        }
        if (sizes.some(([w,h]) => w < 48 || h < 48)) continue;
        const areas = sizes.map(([w,h]) => w*h);
        // Preferenza per confronti leggibili e per il soggetto principale scelto dall'autore.
        let score = sum(areas) * Math.pow(Math.min(...areas) / Math.max(...areas), .12);
        if (portraits && width >= 1.25 * height && !columns && counts.length === 1) score *= 2;
        if (columns && counts[0] === 1 && counts.length === 2 && !portraits) score *= lead ? 1.36 : 1.05;
        if (!best || score > best.score) best = {strips, sizes, columns, score};
      }
    }
    return best;
  }

  window.impaginaTavola = function(media, cells, figures, ratios, slide) {
    const clear = () => {
      if (media.classList.contains('tavola')) {
        media.classList.remove('tavola');
        delete media.dataset.key;
        figures.forEach(f => f.classList.remove('foto-verificata'));
      }
      return false;
    };
    if (!document.documentElement.classList.contains('lim') || innerWidth < 600 ||
        !groups[cells.length] || slide.rows || slide.lay || slide.cols || slide.mid || slide.bleed ||
        slide.m.some(m => m.w || m.x || m.bg || m.fill || m.sc) ||
        figures.some(f => !f.classList.contains('zo'))) return clear();

    if (document.getElementById('tp').dataset.slot === 'grid' && cells.length === 3) {
      media.classList.add('tavola');
      if (media.dataset.key !== 'quattro') {
        const grid = document.createElement('div');
        grid.className = 'tavola-griglia quattro';
        grid.append(...cells);
        figures.forEach(f => f.classList.remove('foto-verificata'));
        media.replaceChildren(grid);
        media.dataset.key = 'quattro';
      }
      return true;
    }
    const W = media.clientWidth, H = media.clientHeight;
    if (W < 340 || H < 210) return clear();
    const gap = Math.max(8, Math.min(18, Math.round(W * .013)));
    const reading = document.body.classList.contains('tpo');
    const labels = cells.map(c => c.querySelector('.fc'));
    const caps = labels.map(l => reading && l.textContent.trim() ? 25 : 0);
    const crop = figures.map((f,i) => {
      const img = f.querySelector('img');
      return i === 0 && cells.length === 3 && !slide.m[i].nocrop &&
        photos.has(new URL(img.dataset.src || img.src, location.href).pathname);
    });
    const rs = figures.map((f,i) => {
      const img = f.querySelector('img');
      const ratio = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : ratios[i];
      // Ridurre appena i bordi della foto principale se la tavola è stretta.
      return crop[i] ? Math.max(ratio * .9, Math.min(ratio, W / H - .7)) : ratio;
    });
    if (rs.some(r => !Number.isFinite(r) || r <= 0)) return clear();

    media.classList.add('tavola');
    media.style.setProperty('--intervallo', gap + 'px');
    // La misura reale delle righe di testo dipende dalla larghezza assegnata.
    for (let pass = 0; pass < 5; pass++) {
      const plan = choose(rs, caps, W-2, H-2, gap, slide.lead);
      if (!plan) return clear();
      const key = (plan.columns ? 'col-' : 'row-') + plan.strips.map(s => s.ids.length).join('-');
      if (media.dataset.key !== key) {
        const grid = document.createElement('div');
        grid.className = 'tavola-griglia' + (plan.columns ? ' colonne' : '');
        for (const strip of plan.strips) {
          const line = document.createElement('div');
          line.className = 'tavola-fascia';
          line.append(...strip.ids.map(i => cells[i]));
          grid.append(line);
        }
        media.replaceChildren(grid);
        media.dataset.key = key;
      }
      plan.sizes.forEach(([w,h],i) => {
        figures[i].style.width = cells[i].style.width = w + 'px';
        figures[i].style.height = h + 'px';
        figures[i].classList.toggle('foto-verificata', crop[i]);
      });
      if (!reading) return true;
      const measured = labels.map(l => l.offsetHeight ? l.offsetHeight + 6 : 0);
      if (measured.every((h,i) => h <= caps[i])) return true;
      measured.forEach((v,i) => caps[i] = Math.max(v,caps[i]));
    }
    return clear();
  };
})();

/* La scheda è misurata nella lingua in uso, prima di calcolare le immagini.
   Le coordinate sono nella pagina, anche con la scala di sicurezza della LIM. */
window.componiSlide = function(ratios, canTile) {
  const root = document.documentElement;
  if (!root.classList.contains('lim')) return;
  const tp = document.getElementById('tp'), body = document.body;
  const classic = root.classList.contains('lim-classic');
  const visible = classic ? document.getElementById('tbtn').classList.contains('on') : !tp.hidden;
  const W = innerWidth, H = innerHeight;
  const top = 54, bottom = 10, space = H-top-bottom;
  const gap = Math.min(20, Math.max(10, Math.round(W*.012)));
  const mobile = W < 740 || W < H*.85;
  const px = v => Math.round(v)+'px';
  const set = (key,n) => body.style.setProperty(key,px(n));
  const attr = tp.dataset;
  delete attr.slot;
  delete attr.dense;
  set('--end',0);
  if (!visible) {
    set('--offset',0); set('--foot',0);
    return;
  }
  attr.measure = "true";
  const rs = ratios.filter(r => Number.isFinite(r) && r>0);
  const mean = rs.reduce((a,b) => a+b,0)/(rs.length || 1);
  const portraits = rs.length===3 && Math.max(...rs)<1;
  const wide = rs.length<=2 || portraits ? rs.reduce((a,b)=>a+b,0) : 1.65;
  const wideLimit = Math.min(W*.44,560);
  const ideal = Math.max(310,Math.min(wideLimit, W*.28));
  const base = Math.max(16,Math.min(22,Math.round(W*.0135)));
  const measure = (kind,width,font) => {
    attr.form = kind;
    tp.style.setProperty('--reading',px(font));
    tp.style.setProperty('--tw',px(width));
    return tp.scrollHeight+6;
  };
  const maxH = space-2*gap;
  const side = Math.min(wideLimit,Math.max(ideal,W-space*wide-3*gap));
  const outer=Math.min(42,Math.max(32,W*.038));
  let tileX, tileY;
  let width = mobile ? W-2*outer : side;
  let size = mobile ? 16 : base, kind='side';
  let height = measure(kind,width,size);
  // Tre immagini di formato simile condividono la griglia con il testo.
  if (!mobile && canTile && rs.length===3 && mean>1.08 &&
      Math.max(...rs)/Math.min(...rs)<1.55 && space>440 && W>930 &&
      Math.abs(W/space-mean)<.8) {
    // I lati esterni e i bordi interni coincidono anche con formati diversi.
    const cap = Math.ceil(Math.min(19,Math.max(14,W*.0108))*1.24)+6;
    const h1 = Math.min((maxH-gap-2*cap)/(1+rs[1]/rs[2]), (W-2*outer-gap)/(rs[0]+rs[1]));
    const w1 = Math.floor(h1*rs[0]), w2 = Math.floor(h1*rs[1]);
    const row1 = Math.floor(h1)+cap, row2 = Math.floor(w2/rs[2])+cap;
    const gw = w1+gap+w2, gh = row1+gap+row2;
    if (w1>330 && row2>=160 && measure('tile',w1,size)<=row2) {
      attr.slot = 'grid';
      width=w1; height=row2; kind='tile';
      set('--grid-w',gw); set('--grid-h',gh); set('--tw-grid',w1); set('--grid-row',row1);
      tileX=(W-gw)/2; tileY=top+(space-gh)/2+row1+gap;
    }
  }
  if (kind!=='tile') {
    // Con opere larghe o una serie di ritratti si confrontano fascia e colonna.
    const bandWidth = W-2*outer;
    if (mobile || wide>1.8 || height>maxH) {
      const row = measure('band',mobile ? width : bandWidth,size);
      const sideArea = Math.min((W-side-gap*3)/wide,space-35);
      const bandArea = Math.min((W-2*gap)/wide,space-row-gap-35);
      if (mobile || (row<space*.45 && bandArea>sideArea*1.04)) {
        kind='band'; width=mobile ? width : bandWidth; height=row;
      }
    }
    const available = mobile ? space*.52 : maxH;
    if (kind==='side' && height>available) width=wideLimit;
    height=measure(kind,width,size);
    while (height>available && size>(mobile?15:16)) height=measure(kind,width,--size);
    if (kind==='side' && height>available) {
      // Le schede più estese guadagnano spazio senza ridurre ulteriormente i caratteri.
      attr.dense='true';
      height=measure(kind,width,size);
      const maximum=Math.floor(Math.min(W*.60,910));
      while (height>available && width<maximum) {
        width=Math.min(maximum,width+64);
        height=measure(kind,width,size);
      }
    }
    height=Math.min(height,available);
  }
  const tile = kind==='tile', band = kind==='band';
  const artWidth = rs.length===1 ? Math.min(W-width-gap-2*outer,(space-40)*rs[0]) : W;
  const inset = Math.max(0, (W-width-gap-2*outer-artWidth)/2);
  const left = tile ? tileX : band ? (W-width)/2 : outer+inset;
  set('--offset',band||tile ? 0 : width+gap+inset);
  set('--end',band||tile ? 0 : inset);
  set('--foot',band ? height+gap : 0);
  set('--tx-left',left);
  set('--tx-top',tile ? tileY : band ? H-bottom-gap-height : top+(space-height)/2);
  set('--th',height);
  delete attr.measure;
  set('--tile-gap',gap);
  tp.scrollTop=0;
};

// Bordo invisibile della composizione. Si misurano le immagini e le
// didascalie già disposte, tenendo conto della scala della LIM a pieno schermo.
window.allineaSlide = function(section) {
  const panel = document.getElementById('tp');
  if (!section) return;
  requestAnimationFrame(() => window.stringiFonti(section));
  if (panel.hidden || panel.dataset.slot || !panel.dataset.form) return;
  if (!panel.offsetHeight) return;
  const body = document.body, frame = body.getBoundingClientRect();
  const scale = frame.width / body.clientWidth || 1;
  const bounds = [];
  // Le copertine hanno uno sfondo pieno: conta il riquadro intero, non la foto.
  const cover = section.matches('.cover,.dark') || section.querySelector(':scope>.lim-art[src$="chirho_w.webp"]') ? section : section.querySelector('.cover');
  for (const el of cover ? [cover] : section.querySelectorAll('.media .cell,.leaf,.wdg,.caps,.mcaps,.bgi,.lim-art')) {
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) continue;
    let x = (rect.left-frame.left)/scale, y = (rect.top-frame.top)/scale;
    let w = rect.width/scale, h = rect.height/scale;
    // Senza proporzioni il riquadro vuoto sposterebbe il testo: si aspetta l'immagine.
    if (el.matches('.lim-art') && !el.naturalWidth) return;
    if (el.tagName==='IMG' && el.naturalWidth) {
      const ratio = el.naturalWidth/el.naturalHeight;
      const style = getComputedStyle(el);
      const fit = Math.min(w-2*parseFloat(style.paddingLeft),(h-2*parseFloat(style.paddingTop))*ratio);
      x += (w-fit)/2; y += (h-fit/ratio)/2; w=fit; h=fit/ratio;
    }
    bounds.push({x,y,right:x+w,bottom:y+h});
  }
  if (!bounds.length) return;
  if (!cover) didascaliaInLinea(section);
  const x = Math.min(...bounds.map(r=>r.x)), y = Math.min(...bounds.map(r=>r.y));
  const right = Math.max(...bounds.map(r=>r.right)), bottom = Math.max(...bounds.map(r=>r.bottom));
  const W = body.clientWidth, H = innerHeight;
  const gap = parseFloat(body.style.getPropertyValue('--tile-gap'));
  const set = (key,n) => body.style.setProperty(key,Math.round(n)+'px');
  if (panel.dataset.form==='side') {
    // Allineare il primo rigo al bordo alto. Centrare il gruppo intero.
    const tw = panel.offsetWidth, start = (W-(right-x)-tw-gap)/2;
    const dx = start+tw+gap-x;
    if (start>=(cover ? 24 : 0)) {
      set('--offset',parseFloat(body.style.getPropertyValue('--offset'))+dx);
      set('--end',parseFloat(body.style.getPropertyValue('--end'))-dx);
      set('--tx-left',start);
    } else if (cover) {
      // Tra il testo e la copertina resta sempre un margine.
      set('--tx-left',20);
      if (20+tw>x-gap) {
        panel.style.setProperty('--tw',Math.round(x-gap-20)+'px');
        set('--th',Math.min(H-64,panel.scrollHeight+6));
      }
    }
    set('--tx-top',Math.max(54,Math.min(y,H-10-panel.offsetHeight)));
  } else {
    // La fascia segue la larghezza dell'ultima composizione. Se il testo
    // richiede più righe si usa lo spazio residuo sotto le didascalie.
    const original = panel.style.getPropertyValue('--tw');
    if (right-x>=Math.min(640,W*.68)) panel.style.setProperty('--tw',Math.round(right-x)+'px');
    if (panel.scrollHeight>H-8-bottom-gap && panel.scrollHeight>panel.clientHeight+1) {
      panel.style.setProperty('--tw',original);
    }
    const available = H-8-bottom-gap;
    if (available>panel.clientHeight) set('--th',Math.min(available,panel.scrollHeight+6));
    set('--tx-left',(W-panel.offsetWidth)/2);
    set('--tx-top',Math.max(54,Math.min(H-10-panel.offsetHeight,bottom+gap)));
  }
};

// Larghezza visibile dell'opera; prima del caricamento vale il riquadro, che ha già le sue proporzioni.
const larghezzaOpera = (img, r) => img.naturalWidth ? Math.min(r.width, r.height*img.naturalWidth/img.naturalHeight) : r.width;
// La didascalia di una o più immagini parte dal loro bordo sinistro, come nelle altre tavole.
function didascaliaInLinea(section) {
  for (const label of section.querySelectorAll('.media:not(.tavola) .cell > .fc')) {
    const img = label.parentNode.querySelector('.m.zo > img');
    label.style.removeProperty('margin-inline'); label.classList.remove('in-linea');
    if (!img || !label.offsetHeight) continue;
    const r = img.getBoundingClientRect(), cell = label.parentNode.getBoundingClientRect(), height = label.offsetHeight;
    const w = larghezzaOpera(img,r), left = r.left+(r.width-w)/2-cell.left;
    if (left < -1 || label.getBoundingClientRect().top < r.bottom-6) continue;
    label.classList.add('in-linea');
    const right = Math.max(0,cell.width-left-w);
    label.style.setProperty('margin-inline',Math.round(left)+'px '+Math.round(right)+'px','important');
    if (label.offsetHeight > height+1) label.style.setProperty('margin-inline',Math.round(left)+'px 0px','important');
    if (label.offsetHeight > height+1) { label.classList.remove('in-linea'); label.style.removeProperty('margin-inline'); }
  }
  const list = section.querySelector('.caps');
  if (!list) return;
  list.classList.remove('in-linea');
  list.style.removeProperty('padding-left'); list.style.removeProperty('padding-right');
  const area = list.getBoundingClientRect(), height = list.offsetHeight;
  if (!height) return;
  let left = Infinity, right = -Infinity, bottom = 0;
  for (const img of section.querySelectorAll('.media .m.zo > img')) {
    const r = img.getBoundingClientRect();
    if (!r.width) return;
    const w = larghezzaOpera(img,r);
    left = Math.min(left, r.left+(r.width-w)/2); right = Math.max(right, r.right-(r.width-w)/2); bottom = Math.max(bottom, r.bottom);
  }
  // Solo sotto le immagini: quelle sovrapposte a uno sfondo restano dove sono.
  if (!Number.isFinite(left) || area.top < bottom-6 || left < area.left-1) return;
  list.classList.add('in-linea');
  list.style.setProperty('padding-left',Math.round(left-area.left)+'px','important');
  list.style.setProperty('padding-right',Math.max(0,Math.round(area.right-right))+'px','important');
  if (list.offsetHeight > height+1) list.style.setProperty('padding-right','0px','important');
  if (list.offsetHeight > height+1) {
    list.classList.remove('in-linea');
    list.style.removeProperty('padding-left'); list.style.removeProperty('padding-right');
  }
}

// Il tasto «Fonti» diventa un cerchio nel margine quando testo, didascalie o immagini arrivano nel suo angolo.
window.stringiFonti = function(section) {
  const H = innerHeight;
  const near = [document.getElementById('tp'), ...section.querySelectorAll('.media .cell,.leaf,.wdg,.caps li')].some(el => {
    const r = el?.getBoundingClientRect();
    return r && r.width && r.height && r.left < 104 && r.bottom > H-54;
  });
  document.documentElement.classList.toggle('fonti-strette',near);
};

/* La vista 3D riusa il modello aperto. Solo il testo viene duplicato. */
(() => {
  let active;
  function showModel(host) {
    if (active?.host === host) return;
    active?.close();
    if (!host) return;
    const page = host.lezione3D || {};
    const panel = document.getElementById('tp');
    const reading = panel && panel.getBoundingClientRect().height > 0;
    const content = panel?.querySelector('#tx,.in [lang]');
    const group = window.LESSON?.groups?.[page.g];
    const fallback = group?.it || [page.h, page.p];
    const notes = document.createElement('aside');
    notes.className = 'lt-testo3d';
    notes.setAttribute('aria-label','Testo della slide');
    const item = page.m?.[Number(host.dataset.k)];
    const heading = reading && content ? content.querySelector('h2')?.textContent : fallback[0];
    const body = reading && content
      ? Array.from(content.querySelectorAll('p:not(.kick)'), p => p.textContent).join('\n')
      : fallback[1];
    if (reading && content) {
      notes.lang = content.lang || 'it';
      notes.dir = content.dir || 'auto';
    }
    function line(tag, text) {
      if (!text || typeof text !== 'string') return;
      const el = document.createElement(tag);
      el.textContent = text;
      notes.append(el);
    }
    line('h2',heading);
    line('p',body);
    if (item?.c !== heading && item?.c !== body) line('small',item?.c);
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'lt-t3d';
    toggle.textContent = 'T';
    const hasNotes = !!host.querySelector('.wnote,.m3c,.hgl');
    toggle.hidden = !notes.childElementCount && !hasNotes;
    host.append(notes,toggle);
    function setVisible(visible) {
      host.classList.toggle('lt-senza-testo',!visible);
      notes.hidden = !visible;
      toggle.title = visible ? 'Nascondi scritte (T)' : 'Mostra scritte (T)';
      toggle.setAttribute('aria-label',toggle.title);
      toggle.setAttribute('aria-pressed',String(visible));
    }
    setVisible(true);
    function toggleText() { setVisible(notes.hidden); }
    toggle.onclick = e => { e.stopPropagation(); toggleText(); };
    const key = e => {
      if (e.key.toLowerCase() === 't' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault(); e.stopImmediatePropagation();
        if (!e.repeat) toggleText();
      } else if (e.key === 'Escape') {
        e.stopImmediatePropagation();
        host.querySelector('.fs-x:last-child')?.click();
      } else if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','PageUp','PageDown',' '].includes(e.key)) {
        e.stopImmediatePropagation();
      }
    };
    window.addEventListener('keydown',key,true);
    const resize = () => { if (host.isConnected) host.ridimensiona3D?.(); };
    requestAnimationFrame(resize);
    const watcher = new MutationObserver(() => {
      if (!host.matches('.fs-host,.fs-alternativa')) close();
    });
    watcher.observe(host,{attributes:true,attributeFilter:['class']});
    function close() {
      watcher.disconnect();
      window.removeEventListener('keydown',key,true);
      notes.remove();
      toggle.remove();
      host.classList.remove('lt-senza-testo');
      active = null;
      requestAnimationFrame(resize);
    }
    active = {host,close};
  }
  document.addEventListener('modelloaperto', e => showModel(e.target));
})();


(() => {
  const unit = location.pathname.split('/')[2];
  const photo = {
    'arte-greca':['s195_1.webp','s282_1.webp'],
    'egitto':['s001_1.webp','s090_1.webp','s115_1.webp','s155_1.webp'],
    'preistoria':['cover_venere.webp','p136.webp'],
    'barocco':['s1_0.webp','s10_0.webp','s120_0.webp','s87_0.webp','s64_0.webp','s122_0.webp','s13_0.webp','s20_0.webp','s60_0.webp','s77_0.webp','s127_0.webp','s143_0.webp'],
    'etruschi-e-romani':['s059_1.webp','s015_1.webp','s049_1.webp','s084_1.webp','s094_1.webp','s105_1.webp','s122_1.webp','s129_1.webp','s154_1.webp'],
    'quattrocento':['i011.webp','i124.webp']
  };
  const full = {
    sumeri:['n01','s095_1','s029_1','s074_1','s105_1','nimrud'],
    etruschi:['copertina','e15','e29'],
    cinquecento:['s001_1']
  };
  window.copertinaLIM = (page,section) => {
    const body = document.body;
    const visible = document.getElementById('tbtn')?.classList.contains('on') ||
      (!document.getElementById('stage') && !document.getElementById('tp').hidden);
    const cover = page.cover || page.sec ? (section.matches('.cover') ? section : section.querySelector('.cover')) : null;
    const image = cover?.querySelector(':scope > img');
    body.classList.toggle('lim-titolo',!!image && !visible);
    if (!image) return;
    const item = page.m?.[0];
    const file = (item?.f || image.getAttribute('src') || image.dataset.src || '').split('/').pop();
    const crop = photo[unit]?.includes(file) || full[unit]?.includes(page.cover) ||
      /fotografia|davanti alle sue Marilyn|Jackson Pollock davanti/.test(item?.c || '');
    image.classList.toggle('lim-foto',!!crop);
    if (!crop && image.src) cover.style.setProperty('--lim-fondo','url('+JSON.stringify(image.src)+')');
  };
})();

/* Titolo grande della copertina (Sumeri, Etruschi, Cinquecento): nelle lingue
   con parole più lunghe si rimpicciolisce quanto basta per restare intero. */
(() => {
  const stage = document.getElementById('stage');
  if (!stage || typeof ResizeObserver !== 'function') return;
  const misura = title => {
    const width = title.clientWidth;
    if (!width) return;
    for (const line of title.querySelectorAll('.b,.s')) {
      line.style.removeProperty('font-size');
      const large = line.scrollWidth;
      if (large <= width + 1) continue;
      const size = parseFloat(getComputedStyle(line).fontSize);
      line.style.setProperty('font-size',Math.floor(size*width/large*.985)+'px','important');
    }
  };
  const resize = new ResizeObserver(list => list.forEach(e => misura(e.target)));
  const cerca = () => {
    resize.disconnect();
    stage.querySelectorAll('.cover .ttl').forEach(title => { misura(title); resize.observe(title); });
  };
  new MutationObserver(cerca).observe(stage,{childList:true,subtree:true,characterData:true});
  document.fonts?.ready.then(cerca);
  cerca();
})();
