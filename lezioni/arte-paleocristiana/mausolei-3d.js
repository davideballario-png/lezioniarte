/* Modelli 3D dei due mausolei (Santa Costanza e Galla Placidia): parte comune.
   Le pagine santa-costanza-3d.html e galla-placidia-3d.html costruiscono l’edificio con «Cantiere» e lo mostrano con «mausoleo».
   Misure in metri; y in alto, ingresso verso +z. I muri sono descritti una volta sola: superfici, spaccato e pianta nascono dagli stessi dati. */
'use strict';
const T3 = THREE, PI = Math.PI, ridotto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tr = x => { try { return window.parent !== window && parent.Lingue ? parent.Lingue.t(x) || x : x; } catch (e) { return x; } };

class Cantiere {
  constructor() { this.gr = {}; this.mat = {}; this.muri = []; this.tagliX = []; this.tagliY = []; this.hPianta = 2; this.colonne = []; }
  materiale(n, m) { this.mat[n] = m; this.gr[n] = {p: [], n: [], u: []}; }
  /* quadrilatero (o triangolo) con normale calcolata; uv facoltative */
  faccia(mat, a, b, c, d, ua, ub, uc, ud) {
    const g = this.gr[mat], t = (p, q, r, up, uq, ur) => {
      const x1 = q[0] - p[0], y1 = q[1] - p[1], z1 = q[2] - p[2], x2 = r[0] - p[0], y2 = r[1] - p[1], z2 = r[2] - p[2];
      let nx = y1 * z2 - z1 * y2, ny = z1 * x2 - x1 * z2, nz = x1 * y2 - y1 * x2; const l = Math.hypot(nx, ny, nz); if (l < 1e-9) return; nx /= l; ny /= l; nz /= l;
      g.p.push(...p, ...q, ...r); g.n.push(nx, ny, nz, nx, ny, nz, nx, ny, nz); g.u.push(...(up || [0, 0]), ...(uq || [0, 0]), ...(ur || [0, 0])); };
    t(a, b, c, ua, ub, uc); if (d) t(a, c, d, ua, uc, ud);
  }
  /* superficie da una funzione (u,v) in [0,1] → punto; uv → coordinate della foto */
  pelle(mat, nu, nv, f, uv = (u, v) => [u, v]) {
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const a = [i / nu, j / nv], b = [(i + 1) / nu, j / nv], c = [(i + 1) / nu, (j + 1) / nv], d = [i / nu, (j + 1) / nv];
      this.faccia(mat, f(...a), f(...b), f(...c), f(...d), uv(...a), uv(...b), uv(...c), uv(...d)); }
  }
  scatola(mat, x0, x1, y0, y1, z0, z1, k = .5, M = p => p) {
    const q = (a, b, c, d, w, h) => this.faccia(mat, M(a), M(b), M(c), M(d), [0, 0], [w * k, 0], [w * k, h * k], [0, h * k]), X = x1 - x0, Y = y1 - y0, Z = z1 - z0;
    q([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], X, Y); q([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], X, Y);
    q([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], Z, Y); q([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], Z, Y);
    q([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], X, Z); q([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], X, Z);
  }
  /* solido di rotazione attorno a un asse verticale: profilo [[raggio, altezza]…] */
  tornio(mat, cx, cz, prof, n = 20, k = 1) {
    for (let i = 0; i < n; i++) for (let j = 0; j < prof.length - 1; j++) { const a0 = i / n * 2 * PI, a1 = (i + 1) / n * 2 * PI, P = (a, q) => [cx + q[0] * Math.sin(a), q[1], cz + q[0] * Math.cos(a)];
      const [q, r] = [prof[j], prof[j + 1]], R = Math.max(q[0], r[0]); this.faccia(mat, P(a0, q), P(a1, q), P(a1, r), P(a0, r), [a0 * R * k, q[1] * k], [a1 * R * k, q[1] * k], [a1 * R * k, r[1] * k], [a0 * R * k, r[1] * k]); }
  }
  /* muro con porte, finestre e archi. P(s, t) → [x, z]: s lungo il muro (metri), t = 0 dentro, 1 fuori.
     ap = [{s, w, y0, y1, arco}] : centro, mezza larghezza, base, imposta (con arco il colmo è y1 + w·kArco) */
  muro({P, s0, s1, y0, y1, ap = [], dentro, fuori, taglio = dentro, passo = 1, cima, k = .5, kf = k, testate = true, sezione = true}) {
    const top = cima || (() => y1), br = new Set([s0, s1]);
    for (const a of ap) { for (let i = 0; i <= 14; i++) br.add(a.s - a.w * Math.cos(i / 14 * PI)); }
    if (cima) br.add((s0 + s1) / 2);
    let S = [...br].filter(s => s >= s0 - 1e-6 && s <= s1 + 1e-6).sort((a, b) => a - b).filter((s, i, v) => !i || s - v[i - 1] > 1e-5);
    S = S.flatMap((s, i) => { if (i === S.length - 1) return [s]; const n = Math.max(1, Math.ceil((S[i + 1] - s) / passo)); return Array.from({length: n}, (_, j) => s + (S[i + 1] - s) * j / n); });
    const alto = (a, s) => a.arco === false ? a.y1 : a.y1 + (a.h || a.w) * Math.sqrt(Math.max(0, 1 - ((s - a.s) / a.w) ** 2));
    const V = (s, t, y) => { const q = P(s, t); return [q[0], y, q[1]]; };
    const intervalli = s => { const o = ap.filter(a => s > a.s - a.w + 1e-6 && s < a.s + a.w - 1e-6).sort((a, b) => a.y0 - b.y0), out = []; let y = y0;
      for (const a of o) { if (a.y0 > y + 1e-6) out.push([y, a.y0]); y = alto(a, s); } if (top(s) > y + 1e-6) out.push([y, top(s)]); return out; };
    for (let i = 0; i < S.length - 1; i++) {
      const a = S[i], b = S[i + 1], m = (a + b) / 2, o = ap.filter(q => m > q.s - q.w && m < q.s + q.w).sort((x, y) => x.y0 - y.y0); let ya = y0, yb = y0;
      const tratto = (ya, yb, za, zb) => { if (za - ya < 1e-6 && zb - yb < 1e-6) return; const u = (s, y) => [s * k, y * k], w = (s, y) => [s * kf, y * kf];
        if (dentro) this.faccia(dentro, V(b, 0, yb), V(a, 0, ya), V(a, 0, za), V(b, 0, zb), u(b, yb), u(a, ya), u(a, za), u(b, zb));
        if (fuori) this.faccia(fuori, V(a, 1, ya), V(b, 1, yb), V(b, 1, zb), V(a, 1, za), w(a, ya), w(b, yb), w(b, zb), w(a, za)); };
      const piano = (ya, yb, su) => { const q = [V(a, 0, ya), V(b, 0, yb), V(b, 1, yb), V(a, 1, ya)]; if (!su) q.reverse(); this.faccia(taglio, ...q, [a * k, 0], [b * k, 0], [b * k, k], [a * k, k]); };
      for (const q of o) { if (q.y0 > ya + 1e-6) { tratto(ya, yb, q.y0, q.y0); piano(q.y0, q.y0, true); } ya = alto(q, a); yb = alto(q, b); piano(ya, yb, false); }
      tratto(ya, yb, top(a), top(b)); piano(top(a), top(b), true);
    }
    const stipite = (s, ya, yb) => this.faccia(taglio, V(s, 0, ya), V(s, 1, ya), V(s, 1, yb), V(s, 0, yb), [0, ya * k], [k, ya * k], [k, yb * k], [0, yb * k]);
    for (const a of ap) for (const s of [a.s - a.w, a.s + a.w]) stipite(s, a.y0, alto(a, s));
    if (testate) for (const s of [s0, s1]) stipite(s, y0, top(s));
    if (!sezione) return;
    /* spaccato lungo x = 0 */
    for (let i = 0; i < S.length - 1; i++) { const xa = P(S[i], 0)[0], xb = P(S[i + 1], 0)[0]; if ((xa <= 0) === (xb <= 0)) continue;
      let lo = S[i], hi = S[i + 1]; for (let n = 0; n < 30; n++) { const m = (lo + hi) / 2; if ((P(m, 0)[0] <= 0) === (xa <= 0)) lo = m; else hi = m; }
      const z0 = P(lo, 0)[1], z1 = P(lo, 1)[1]; for (const [ya, yb] of intervalli(lo)) this.tagliX.push([[z0, ya], [z1, ya], [z1, yb], [z0, yb]]); }
    /* pianta */
    const h = this.hPianta; for (let i = 0; i < S.length - 1; i++) if (intervalli((S[i] + S[i + 1]) / 2).some(([a, b]) => h > a && h < b)) this.tagliY.push([P(S[i], 0), P(S[i + 1], 0), P(S[i + 1], 1), P(S[i], 1)]);
  }
  colonna(x, z, y0, y1, r, mat, matBase) {
    const hc = r * 2.3; this.tornio(mat, x, z, [[r * 1.02, y0 + .3], [r, y0 + .4], [r * .88, y1 - hc]], 18);
    this.scatola(matBase, x - r * 1.45, x + r * 1.45, y0, y0 + .12, z - r * 1.45, z + r * 1.45);
    this.tornio(matBase, x, z, [[r * 1.4, y0 + .12], [r * 1.42, y0 + .2], [r * 1.12, y0 + .24], [r * 1.2, y0 + .3], [r * 1.02, y0 + .32]], 18);
    this.tornio(matBase, x, z, [[r * .95, y1 - hc], [r * 1.02, y1 - hc * .96], [r * .92, y1 - hc * .9], [r * 1.18, y1 - hc * .5], [r * 1.1, y1 - hc * .46], [r * 1.5, y1 - .1]], 12);
    this.scatola(matBase, x - r * 1.5, x + r * 1.5, y1 - .1, y1, z - r * 1.5, z + r * 1.5); this.colonne.push([x, z, r]);
  }
  arcoX(cz, cy, r0, r1, a0 = 0, a1 = PI, n = 28) { /* sezione di una volta tagliata lungo x = 0 */
    for (let i = 0; i < n; i++) { const p = (r, i) => { const a = a0 + (a1 - a0) * i / n; return [cz + r * Math.cos(a), cy + r * Math.sin(a)]; }; this.tagliX.push([p(r0, i), p(r1, i), p(r1, i + 1), p(r0, i + 1)]); }
  }
  monta(scena, piani) {
    for (const n in this.gr) { const g = this.gr[n]; if (!g.p.length) continue; const b = new T3.BufferGeometry();
      b.setAttribute('position', new T3.Float32BufferAttribute(g.p, 3)); b.setAttribute('normal', new T3.Float32BufferAttribute(g.n, 3)); b.setAttribute('uv', new T3.Float32BufferAttribute(g.u, 2));
      const m = this.mat[n]; m.side = T3.DoubleSide; if (!m.userData.intero) m.clippingPlanes = piani; scena.add(new T3.Mesh(b, m)); }
    const cap = (Q, f, n) => { const p = [], N = []; for (const q of Q) for (const t of [[0, 1, 2], [0, 2, 3]]) for (const i of t) if (q[i]) { p.push(...f(q[i])); N.push(...n); }
      const b = new T3.BufferGeometry(); b.setAttribute('position', new T3.Float32BufferAttribute(p, 3)); b.setAttribute('normal', new T3.Float32BufferAttribute(N, 3));
      const m = new T3.Mesh(b, new T3.MeshBasicMaterial({color: 0xb5583a, side: T3.DoubleSide})); m.visible = false; scena.add(m); return m; };
    const h = this.hPianta, X = cap(this.tagliX, q => [.004, q[1], q[0]], [1, 0, 0]);
    const cerchi = this.colonne.flatMap(([x, z, r]) => Array.from({length: 14}, (_, i) => { const p = j => [x + r * Math.cos(j / 14 * 2 * PI), z + r * Math.sin(j / 14 * 2 * PI)]; return [[x, z], p(i), p(i + 1), p(i + 1)]; }));
    return {X, Y: cap([...this.tagliY, ...cerchi], q => [q[0], h + .004, q[1]], [0, 1, 0])};
  }
}

/* ---------- trame disegnate ---------- */
const tela = (w, h, f, ripeti = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T3.CanvasTexture(c); t.colorSpace = T3.SRGBColorSpace; if (ripeti) t.wrapS = t.wrapT = T3.RepeatWrapping; t.anisotropy = 4; return t; };
const caso = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(77);
const TRAME = {
  mattoni: (a = [176, 122, 88]) => tela(256, 256, (g, w, h) => { g.fillStyle = '#c9b399'; g.fillRect(0, 0, w, h); for (let r = 0; r < 16; r++) for (let c = -1; c < 5; c++) { const k = .86 + caso() * .26; g.fillStyle = `rgb(${a.map(v => v * k | 0)})`; g.fillRect(c * 64 + (r % 2 ? 32 : 0) + 1.5, r * 16 + 1.5, 61, 13); } }),
  tegole: () => tela(128, 128, (g, w, h) => { for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) { const k = .85 + caso() * .25, x = c * 16, G = g.createLinearGradient(x, 0, x + 16, 0), q = (v, m) => `rgb(${v.map(z => z * k * m | 0)})`, b = [186, 112, 76]; G.addColorStop(0, q(b, .6)); G.addColorStop(.45, q(b, 1.12)); G.addColorStop(1, q(b, .6)); g.fillStyle = G; g.fillRect(x, r * 32, 16, 32); g.fillStyle = '#0004'; g.fillRect(x, r * 32 + 28, 16, 4); } }),
  marmo: (base, vena) => tela(256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); g.strokeStyle = vena; for (let i = 0; i < 26; i++) { g.globalAlpha = .05 + caso() * .16; g.lineWidth = .8 + caso() * 5; g.lineCap = 'round'; g.beginPath(); let x = caso() * w, y = -10; g.moveTo(x, y); while (y < h + 10) { const a = x + (caso() - .5) * 40, b = y + 20 + caso() * 20; x += (caso() - .5) * 46; y = b + 20 + caso() * 20; g.quadraticCurveTo(a, b, x, y); } g.stroke(); } g.globalAlpha = .5; g.strokeStyle = '#0003'; g.lineWidth = 1.5; g.strokeRect(0, 0, w, h); }),
  pavimento: (a, b) => tela(128, 128, (g, w) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? a : b; g.globalAlpha = .9 + caso() * .1; g.fillRect(i * w / 4, j * w / 4, w / 4, w / 4); } })
};
const foto = (n, dopo, specchio) => { const t = new T3.TextureLoader().load('img/3d/' + n + '.webp', () => dopo()); t.colorSpace = T3.SRGBColorSpace; t.anisotropy = 4; if (specchio) t.wrapS = t.wrapT = T3.MirroredRepeatWrapping; return t; };

/* ---------- pagina: comandi, viste, etichette ---------- */
function mausoleo({titolo, costruisci, bersaglio, distanza, spaccato, pianta, punti, inizio, etichette}) {
  document.title = titolo;
  document.body.innerHTML = '<div id="vista"></div><div id="eti"></div><header><h1></h1><p></p><a href="img/3d/crediti.txt" target="_blank" rel="noopener"></a></header><div id="load"></div><nav></nav>';
  const $ = s => document.querySelector(s), box = $('#vista'), eti = $('#eti');
  const VISTE = [['E', 'Esterno'], ['S', 'Spaccato'], ['I', 'Interno'], ['P', 'Pianta']];
  $('nav').innerHTML = VISTE.map(([k]) => `<button data-v="${k}"></button>`).join('') + '<button data-e aria-pressed="true"></button>';
  const scrivi = () => { $('h1').textContent = tr(titolo.split(' · ')[0]); $('header p').textContent = tr('Ricostruzione semplificata: misure approssimate, mosaici presi dalle fotografie.');
    $('header a').textContent = tr('Fonti'); $('#load').textContent = tr('Carico il modello 3D…'); VISTE.forEach(([k, n]) => $(`[data-v=${k}]`).textContent = tr(n)); $('[data-e]').textContent = tr('Etichette'); eti.querySelectorAll('button').forEach(b => b.textContent = tr(b.dataset.n)); };
  const tema = () => { let s = false; try { const h = parent.document.documentElement.dataset.theme; s = h ? h === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; } catch (e) {} document.documentElement.classList.toggle('scuro', s); };
  let R; try { R = new T3.WebGLRenderer({antialias: true, alpha: true}); } catch (e) { scrivi(); $('#load').textContent = tr('Questo browser non riesce a mostrare il modello 3D.'); return; }
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.localClippingEnabled = true; box.append(R.domElement);
  const sc = new T3.Scene(), cam = new T3.PerspectiveCamera(40, 1, .05, 400);
  sc.add(new T3.HemisphereLight(0xffffff, 0xcbb79c, 2.1)); const sole = new T3.DirectionalLight(0xfff0d8, 1.9); sole.position.set(14, 22, 18); sc.add(sole);
  const piano = new T3.Plane(new T3.Vector3(-1, 0, 0), 1e4), C = new Cantiere(); let raf = 0;
  const disegna = () => { if (!raf) raf = requestAnimationFrame(quadro); };
  costruisci(C, disegna); const {X, Y} = C.monta(sc, [piano]);
  /* dentro il modello il testo della lezione, sopra i mosaici, prende uno sfondo */
  const lezione = si => { try { if (parent !== window) parent.document.body.classList.toggle('dentro3d', si); } catch (e) {} };
  addEventListener('pagehide', () => lezione(false));
  /* vista corrente: orbita attorno a c (r, a, e) oppure sguardo da un punto (p, a, e) */
  const v = {m: 'E', c: [0, 0, 0], r: 30, a: 0, e: .3, f: 40}; let moto = null, punto = inizio, mostra = true;
  const occhio = () => { const ce = Math.cos(v.e), d = [Math.sin(v.a) * ce, Math.sin(v.e), Math.cos(v.a) * ce];
    if (v.m === 'I') { cam.position.set(...v.c); cam.up.set(0, 1, 0); cam.lookAt(v.c[0] - d[0], v.c[1] - d[1], v.c[2] - d[2]); }
    else { cam.position.set(v.c[0] + d[0] * v.r, v.c[1] + d[1] * v.r, v.c[2] + d[2] * v.r); if (v.e > 1.5) cam.up.set(-Math.sin(v.a), 0, -Math.cos(v.a)); else cam.up.set(0, 1, 0); cam.lookAt(...v.c); } };
  const largo = () => Math.max(1, 1.25 / (cam.aspect || 1));
  function vista(m, subito) {
    if (m === 'I') return vai(punto, subito);
    const z = m === 'E' ? {c: bersaglio, r: distanza[0] * largo(), a: .62, e: .33, f: 34} : m === 'S' ? {c: spaccato.c, r: spaccato.r * largo(), a: PI / 2 - .32, e: .16, f: 34} : {c: pianta.c, r: pianta.r * largo(), a: 0, e: 1.5705, f: 30};
    cambia(m, z, subito);
  }
  function vai(id, subito) { const p = punti[id]; punto = id; const d = p.g.map((x, i) => p.p[i] - x), l = Math.hypot(...d); cambia('I', {c: p.p, r: 1, a: Math.atan2(d[0], d[2]), e: Math.asin(d[1] / l), f: p.f || 68}, subito); }
  function cambia(m, z, subito) {
    const era = v.m, corto = era === m && !subito && !ridotto; v.m = m; piano.normal.set(m === 'S' ? -1 : 0, m === 'P' ? -1 : 0, 0); if (m !== 'S' && m !== 'P') piano.normal.set(-1, 0, 0); piano.constant = m === 'S' ? 0 : m === 'P' ? C.hPianta : 1e4;
    X.visible = m === 'S'; Y.visible = m === 'P'; document.body.dataset.vista = m; lezione(m === 'I'); $('nav').querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === m));
    if (corto) { let da = z.a - v.a; da = ((da + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI; moto = {t: performance.now(), d: 900, s: {...v, c: [...v.c]}, z: {...z, a: v.a + da}}; } else { moto = null; Object.assign(v, z, {c: [...z.c]}); }
    disegna();
  }
  function quadro(ora) {
    raf = 0;
    if (moto) { let q = Math.min(1, (ora - moto.t) / moto.d); if (q < 0) q = 0; const k = q * q * (3 - 2 * q), {s, z} = moto; for (const n of ['r', 'a', 'e', 'f']) v[n] = s[n] + (z[n] - s[n]) * k; v.c = s.c.map((x, i) => x + (z.c[i] - x) * k); if (q >= 1) moto = null; else raf = requestAnimationFrame(quadro); }
    cam.fov = v.m === 'I' && cam.aspect < 1 ? Math.min(92, v.f * 1.25) : v.f; cam.updateProjectionMatrix(); occhio(); cam.updateMatrixWorld(); R.render(sc, cam); segna();
  }
  /* etichette: in ogni vista solo le sue, senza sovrapporsi */
  const q = new T3.Vector3(), nomi = etichette.map(e => { const b = document.createElement('button'); b.dataset.n = e.n; if (!e.vai) b.className = 'fermo'; eti.append(b); b.onclick = () => { if (e.vai) vai(e.vai); }; return b; });
  function segna() {
    const W = box.clientWidth, H = box.clientHeight, presi = [];
    etichette.forEach((e, i) => { const b = nomi[i], p = v.m === 'I' ? (punti[punto].et || {})[e.id] : e[v.m]; let si = mostra && !!p;
      if (si) { q.set(...p).project(cam); si = q.z < 1 && Math.abs(q.x) < .98 && Math.abs(q.y) < .9; }
      if (si) { b.style.display = ''; const w = b.offsetWidth, h = b.offsetHeight, x = Math.max(w / 2 + 6, Math.min(W - w / 2 - 6, (q.x + 1) / 2 * W)); let y = (1 - q.y) / 2 * H; for (let n = 0; n < 6; n++) { const o = presi.find(o => Math.abs(o.x - x) < (o.w + w) / 2 + 4 && Math.abs(o.y - y) < (o.h + h) / 2 + 3); if (!o) break; y = o.y + (o.h + h) / 2 + 4; }
        presi.push({x, y, w, h}); b.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; } else b.style.display = 'none'; });
  }
  /* dita, mouse, rotella, tastiera */
  const dita = new Map(); let pinza = 0;
  const zoom = k => { moto = null; if (v.m === 'I') v.f = Math.max(22, Math.min(95, v.f * k)); else v.r = Math.max(distanza[1], Math.min(distanza[2] * largo(), v.r * k)); disegna(); };
  box.addEventListener('pointerdown', e => { box.setPointerCapture(e.pointerId); dita.set(e.pointerId, [e.clientX, e.clientY]); pinza = 0; });
  box.addEventListener('pointermove', e => { const p = dita.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY;
    if (dita.size > 1) { const [a, b] = [...dita.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinza) zoom(pinza / d); pinza = d; return; }
    moto = null; const k = v.m === 'I' ? v.f / 40 * .0026 : .0062, s = v.m === 'I' ? -1 : 1; v.a -= dx * k * s; if (v.m !== 'P') v.e = Math.max(v.m === 'I' ? -1.45 : -.05, Math.min(v.m === 'I' ? 1 : 1.45, v.e + dy * k * s)); disegna(); });
  const via = e => { dita.delete(e.pointerId); pinza = 0; }; box.addEventListener('pointerup', via); box.addEventListener('pointercancel', via);
  addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(e.deltaY * .001)); }, {passive: false});
  $('nav').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.v) vista(b.dataset.v); else { mostra = !mostra; b.setAttribute('aria-pressed', mostra); segna(); } });
  addEventListener('keydown', e => { if (!['PageDown', 'PageUp', 'ArrowRight', 'ArrowLeft', 't', 'T'].includes(e.key)) return; try { if (parent !== window) { e.preventDefault(); parent.document.dispatchEvent(new parent.KeyboardEvent('keydown', {key: e.key, bubbles: true})); } } catch (x) {} });
  try { if (parent !== window) { new MutationObserver(tema).observe(parent.document.documentElement, {attributes: true, attributeFilter: ['data-theme']}); const l = () => { scrivi(); disegna(); }, d = parent.document; d.addEventListener('lingue', l); addEventListener('pagehide', () => d.removeEventListener('lingue', l)); } } catch (e) {}
  /* sul telefono il testo della lezione sta in basso: i comandi del modello gli stanno sopra */
  try { if (parent !== window) { const tp = parent.document.getElementById('tp'), alza = () => { const r = tp.getBoundingClientRect(), sotto = innerWidth < 640 && r.height > 0 && r.top > innerHeight * .3; $('nav').style.bottom = sotto ? Math.round(innerHeight - r.top + 8) + 'px' : ''; };
    if (tp) { new parent.ResizeObserver(alza).observe(tp); addEventListener('resize', alza); alza(); } } } catch (e) {}
  const misura = () => { const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; R.setSize(w, h); const p = cam.aspect; cam.aspect = w / h; if (Math.abs(p - cam.aspect) > .05 && v.m !== 'I') vista(v.m, true); disegna(); };
  tema(); scrivi(); new ResizeObserver(misura).observe(box); vista('E', true); misura(); $('#load').hidden = true;
  window.MODELLO = {vista, vai, v};
}
