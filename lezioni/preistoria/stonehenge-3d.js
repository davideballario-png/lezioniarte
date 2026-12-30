/* Stonehenge: descrizione per il visore /lezioni/arte-paleocristiana/edificio-3d.js. Metri; x = est, z = sud, y = alto. Solidi e luce: modelli/stonehenge.bin (Blender).
   Qui sotto anche il sole: si muove lungo il percorso del 21 giugno o del 21 dicembre e manda un raggio verso il centro. */
{
const AX = 49.9 * Math.PI / 180, dir = (a, r) => [r * Math.sin(a), -r * Math.cos(a)], PI = Math.PI;
const NOMI = ['il prato', 'il cerchio di sarsen', 'il cerchio di sarsen', 'il cerchio di sarsen', 'gli architravi', 'gli architravi', 'gli architravi', 'le pietre blu', 'le pietre blu', 'le pietre blu', 'un trilite', 'un trilite', 'un trilite', 'il Grande Trilite', 'il Grande Trilite', 'il Grande Trilite', 'la Pietra dell’altare', 'la Pietra del tallone', 'la Pietra del macello', 'le pietre delle stazioni', 'le pietre delle stazioni', 'le pietre delle stazioni', 'il prato'];
const TOCCA = {'il prato': 'Il raggio arriva sul prato.', 'il cerchio di sarsen': 'Il raggio tocca il cerchio di sarsen.', 'gli architravi': 'Il raggio tocca gli architravi.', 'le pietre blu': 'Il raggio tocca le pietre blu.', 'un trilite': 'Il raggio tocca un trilite.', 'il Grande Trilite': 'Il raggio tocca il Grande Trilite.', 'la Pietra dell’altare': 'Il raggio arriva alla Pietra dell’altare.', 'la Pietra del tallone': 'Il raggio tocca la Pietra del tallone.', 'la Pietra del macello': 'Il raggio tocca la Pietra del macello.', 'le pietre delle stazioni': 'Il raggio tocca una pietra delle stazioni.'};
const VERSO = ['Il sole è a nord.', 'Il sole è a nord-est.', 'Il sole è a est.', 'Il sole è a sud-est.', 'Il sole è a sud.', 'Il sole è a sud-ovest.', 'Il sole è a ovest.', 'Il sole è a nord-ovest.'];
const TESTI = ['Alba del 21 giugno, il giorno più lungo. Il sole sorge a nord-est, appena a sinistra della Pietra del tallone, e illumina il centro.', 'Tramonto del 21 dicembre, il giorno più corto. Il sole scende a sud-ovest, sullo stesso asse, dietro il Grande Trilite.', '21 giugno: il sole sorge a nord-est, sale alto verso sud e tramonta a nord-ovest.', '21 dicembre: il sole sorge a sud-est, resta basso verso sud e tramonta a sud-ovest.'];
/* pietre che fermano chi cammina: [x, z, raggio, in piedi oggi] */
const UP = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 13, 15, 20, 22, 26, 27, 28, 29], PIETRE = [];
for (let i = 0; i < 30; i++) PIETRE.push([...dir(AX + (i + .5) / 30 * 2 * PI, 15.5), 1.25, UP.includes(i)]);
[[180, 9.1], [125, 8.4], [-125, 8.4], [72, 8.4], [-72, 8.4]].forEach(([t, r], k) => { const a = AX + t * PI / 180, c = dir(a, r); [-1.32, 1.32].forEach((s, j) => PIETRE.push([c[0] + Math.cos(a) * s, c[1] + Math.sin(a) * s, 1.3, !(j === 0 && (k === 0 || k === 4))])); });
const verso = (a, r, y, b, pit, f) => { const p = dir(AX + a, r), d = dir(AX + b, 1); return [p[0], y, p[1], d[0], d[1], pit, f]; };
const P = (a, r, y) => { const p = dir(AX + a, r); return [p[0], y, p[1]]; };
/* percorso del sole a 51,18° di latitudine; t = 0 alba, 1 tramonto */
const SD = 104, LAT = 51.18 * PI / 180, DEC = [23.44 * PI / 180, -23.44 * PI / 180];
const punto = (k, t) => { const d = DEC[k], H0 = Math.acos(-Math.tan(LAT) * Math.tan(d)), H = -H0 + 2 * H0 * t, h = Math.asin(Math.sin(LAT) * Math.sin(d) + Math.cos(LAT) * Math.cos(d) * Math.cos(H)), A = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(LAT) - Math.tan(d) * Math.cos(LAT)) + PI; return {a: A, h, x: Math.sin(A) * Math.cos(h) * SD, y: Math.max(2.2, Math.sin(h) * SD), z: -Math.cos(A) * Math.cos(h) * SD}; };
let S = null, giorno = 0, ora = 0, presa = false;
function sole3d(c) {
  S = c; const {T, sc, V3, box, $} = c, G = new T.Group; sc.add(G);
  const luce = (col, op) => new T.MeshBasicMaterial({color: col, transparent: op < 1, opacity: op, depthWrite: op === 1, toneMapped: false});
  S.disco = new T.Mesh(new T.SphereGeometry(4, 32, 16), luce(0xffc83d, 1)); S.alone = new T.Mesh(new T.SphereGeometry(6, 32, 16), luce(0xffb347, .28)); S.disco.add(S.alone);
  S.archi = [0, 1].map(k => { const g = new T.Group, m = luce(k ? 0x5b86c4 : 0xd98a1f, 1), s = new T.SphereGeometry(.62, 8, 6); for (let i = 0; i <= 44; i++) { const p = punto(k, i / 44), q = new T.Mesh(s, m); q.position.set(p.x, p.y, p.z); g.add(q); } G.add(g); return g; });
  S.raggio = new T.Mesh(new T.CylinderGeometry(.11, .11, 1, 8, 1, true), luce(0xffd45e, 1)); S.velo = new T.Mesh(new T.CylinderGeometry(.42, .42, 1, 12, 1, true), luce(0xffb02e, .28)); S.fine = new T.Mesh(new T.SphereGeometry(.42, 16, 10), luce(0xffe79a, 1));
  G.add(S.disco, S.raggio, S.velo, S.fine); S.G = G; S.rc = new T.Raycaster;
  const t = document.createElement('div'); t.id = 'solet'; t.dir = 'auto'; t.innerHTML = '<b></b> <span></span> <span></span>'; box.append(t); S.t = t;
  $('giorni').onclick = e => { const b = e.target.closest('button'); if (!b) return; giorno = +b.dataset.g; ora = giorno; $('ora').value = ora; metti(); };
  $('ora').oninput = e => { ora = +e.target.value; metti(); };
  box.addEventListener('pointermove', e => { if (!presa) return; const r = box.getBoundingClientRect(), v = V3(); let bt = ora, bd = 1e9; for (let i = 0; i <= 200; i++) { const p = punto(giorno, i / 200); v.set(p.x, p.y, p.z).project(S.cam); if (v.z > 1) continue; const d = Math.hypot((v.x + 1) / 2 * r.width + r.left - e.clientX, (1 - v.y) / 2 * r.height + r.top - e.clientY); if (d < bd) { bd = d; bt = i / 200; } } ora = bt; $('ora').value = ora; metti(); });
  for (const n of ['pointerup', 'pointercancel']) box.addEventListener(n, () => presa = false);
  metti();
}
function metti() {
  if (!S) return; const p = punto(giorno, ora), {sun, SUN, V3, nodo, $} = S, basso = Math.min(1, p.h / .42);
  S.disco.position.set(p.x, p.y, p.z); SUN.set(p.x, p.y, p.z).normalize(); sun.position.copy(SUN).multiplyScalar(150).add(sun.target.position); S.basso = basso;
  S.archi.forEach((g, k) => g.visible = k === giorno);
  const m = V3(...P(PI, 3.6, .45)), o = S.disco.position.clone(), d = m.clone().sub(o), L = d.length(); d.normalize(); S.rc.set(o, d); S.rc.far = L + 6; S.rc.near = 4;
  let h = null; S.chunks.forEach((c, i) => { if (c.g && c.g !== S.versione()) return; const r = []; c.me.raycast(S.rc, r); for (const x of r) if (!h || x.distance < h.d) h = {d: x.distance, p: x.point, n: NOMI[i]}; });
  const e = h ? h.p : m; for (const q of [S.raggio, S.velo]) { q.position.copy(o).lerp(e, .5); q.quaternion.setFromUnitVectors(V3(0, 1, 0), d); q.scale.set(1, o.distanceTo(e), 1); } S.fine.position.copy(e);
  const [a, b, c] = S.t.children, est = giorno === 0 && ora < .03, inv = giorno === 1 && ora > .97; nodo(a, TESTI[est ? 0 : inv ? 1 : giorno + 2]); nodo(b, VERSO[Math.round(p.a / (PI / 4)) % 8]); nodo(c, TOCCA[h ? h.n : 'il prato']); b.hidden = est || inv;
  document.querySelectorAll('#giorni button').forEach(x => x.setAttribute('aria-pressed', +x.dataset.g === giorno)); alSole(S.vedi()); S.ridisegna(true);
}
function alSole(modo) { if (!S || !S.G) return; const p = modo === 'pia'; S.G.visible = !p; S.t.hidden = p; document.getElementById('sole').hidden = p; S.velo.visible = S.raggio.visible = S.fine.visible = !p; const l = E.luce[modo], b = S.basso; S.sun.intensity = l[3] * (.62 + .38 * b); S.sun.color.setHSL(.075 + .035 * b, .95 - .35 * b, .66 + .16 * b); S.U.uG.value = l[1] * (.8 + .2 * b); }
let vp = 0;
const E = window.EDIFICIO = {
  file: 'stonehenge', v: 'a117a1e8', q: 300, titolo: 'Stonehenge', sotto: 'Inghilterra, circa 2500 a.C.', modi: ['est', 'int', 'pia'], nomi: {est: 'Dall’alto', int: 'Tra le pietre'},
  versioni: [{n: 'Oggi', s: 'Inghilterra, circa 2500 a.C.'}, {n: 'In origine', s: 'Com’era: ricostruzione ipotetica'}],
  viste: {est: {t: [0, 2, 0], y: .72, p: .34, d: 74}, z: {t: [0, 2, 0], y: .5, p: .3, d: 74}, x: {t: [0, 2, 0], y: .5, p: .3, d: 74}, y: {t: [0, 2, 0], y: .5, p: .3, d: 74}},
  corsa: {z: [-1, 1], x: [-1, 1], y: [0, 1]}, alto: 12, ombra: 62, mira: [0, 0, 0], suolo: -2.6, pieno: 1, centro: [0, 0], pianta: 118, piani: [{n: 'Pianta', y: 1.1}],
  linee: ({L, arc, dim}) => { L([dir(AX, 86), dir(AX + PI, 60)]); L(arc(0, 0, 43.5, 0, 360)); dim([-15.5, 62], [15.5, 62], true); },
  lampade: [], grana: [1, 1, 0, 0], passo: 5, luce: {est: [1, 1, .80, 5.2], int: [1, 1, .85, 5.2], pia: [.4, 1.6, 1.15, 1.5]},
  giorni: [{n: '21 giugno'}, {n: '21 dicembre'}], sole: [.6, .3, -.5], sole3d, alSole: (m, v) => { if (S && v !== vp) { vp = v; if (S.G) metti(); } else alSole(m); },
  presa: e => { if (!S || !S.G || !S.G.visible) return false; const r = document.getElementById('v').getBoundingClientRect(), v = S.disco.position.clone().project(S.cam); presa = v.z < 1 && Math.hypot((v.x + 1) / 2 * r.width + r.left - e.clientX, (1 - v.y) / 2 * r.height + r.top - e.clientY) < 46; return presa; },
  dentro: (x, z, y, v) => Math.hypot(x, z) < 84 && !PIETRE.some(p => (v === 2 || p[3]) && Math.hypot(x - p[0], z - p[1]) < p[2] && Math.hypot(x - p[0], z - p[1]) < 1.25),
  punti: {'Dal centro, verso l’alba': verso(PI, 7, 1.7, 0, .1, 60), 'Lungo il viale': verso(-.075, 66, 1.7, PI - .02, .05, 36), 'Davanti al Grande Trilite': verso(.2, 3, 1.7, PI + .1, .3, 66), 'Accanto alla Pietra del tallone': verso(.1, 82, 1.7, PI - .02, .05, 46)},
  etichette: {
    est: [['Cerchio di sarsen', ...P(2.2, 15.5, 5.6)], ['Grande Trilite', ...P(PI, 9.1, 9.4)], ['Pietre blu', ...P(-1.9, 11.9, 2.8)], ['Pietra dell’altare', ...P(PI, 3.6, .9)], ['Pietra del tallone', ...P(.04, 77.4, 5.8)], ['Fossato', ...P(-1.35, 52, .4)], ['Buche di Aubrey', ...P(1.35, 43.5, .5)], ['Viale', ...P(0, 66, .5)]],
    int: [['Grande Trilite', ...P(PI, 9.1, 8.6)], ['Pietra dell’altare', ...P(PI, 3.6, 1)], ['Pietra del tallone', ...P(.04, 77.4, 5.4)], ['Cerchio di sarsen', ...P(.75, 15.5, 5.2)], ['Pietre blu', ...P(-.5, 11.9, 2.6)]],
    p0: [['Cerchio di sarsen', ...P(2.2, 17.5, 0)], ['Grande Trilite', ...P(PI, 9.1, 0)], ['Pietra del tallone', ...P(.04, 77.4, 0)], ['Buche di Aubrey', ...P(1.2, 43.5, 0)], ['Fossato', ...P(-1.35, 53, 0)], ['Viale', ...P(0, 64, 0)], ['31 m', 'q', 0, 62]]
  },
  testi: [...TESTI, ...VERSO, ...Object.values(TOCCA)],
  misure: [['Diametro del cerchio di sarsen', 'circa 31 m'], ['Pietre del cerchio in origine', '30, con 30 architravi'], ['Altezza del cerchio con gli architravi', 'quasi 5 m'], ['Triliti', '5'], ['Buche di Aubrey', '56'], ['Distanza della Pietra del tallone', '77 m dal centro']],
  note: ['Le pietre del modello non sono copie esatte: posizione, forma e numero di alcune sono approssimati.', '«In origine» mostra come poteva essere il monumento completo. Gli studiosi non sono certi che sia mai stato finito.', 'Il percorso del sole è calcolato per la posizione di Stonehenge nei giorni dei due solstizi. Oggi il 21 giugno il sole sorge quasi nello stesso punto di 4500 anni fa.', 'Il raggio punta verso il centro del monumento: serve a mostrare la direzione della luce.']
};
}
