
/* ---------- Stonehenge: modello 3D a tutta pagina, parte in rovina e si ricostruisce; il sole manda un raggio sottile ---------- */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
const AX = 49.9 * Math.PI / 180;                       /* asse del monumento: alba del solstizio d'estate */
const dir = a => new THREE.Vector3(Math.sin(a), 0, -Math.cos(a));   /* x = est, -z = nord */
/* rumore semplice e ripetibile */
const hash = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
const vnoise = (x, y, z) => { const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  const L = (a, b, t) => a + (b - a) * t, h = (i, j, k) => hash(xi + i, yi + j, zi + k);
  return L(L(L(h(0,0,0), h(1,0,0), u), L(h(0,1,0), h(1,1,0), u), v), L(L(h(0,0,1), h(1,0,1), u), L(h(0,1,1), h(1,1,1), u), v), w) * 2 - 1; };
const fbm = (x, y, z) => vnoise(x, y, z) * .6 + vnoise(x * 2.1, y * 2.1, z * 2.1) * .28 + vnoise(x * 4.3, y * 4.3, z * 4.3) * .12;
function canvasTex(w, h, draw, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(rep, rep); t.anisotropy = 4; return t; }
/* superficie della pietra: grigio caldo, macchie scure, licheni chiari e giallini */
const rockTex = (base, seed) => canvasTex(256, 256, (g, w, h) => {
  const img = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const n = fbm(x / 22 + seed, y / 22, seed) * .5 + fbm(x / 5, y / 5, seed + 3) * .25;
    const i = (y * w + x) * 4; img.data[i] = base[0] * (1 + n * .5); img.data[i + 1] = base[1] * (1 + n * .5); img.data[i + 2] = base[2] * (1 + n * .55); img.data[i + 3] = 255; }
  g.putImageData(img, 0, 0);
  for (let k = 0; k < 90; k++) { const x = hash(k, seed, 1) * w, y = hash(k, seed, 2) * h, r = 2 + hash(k, seed, 3) * 9, c = hash(k, seed, 4);
    g.fillStyle = c < .45 ? 'rgba(236,232,214,.55)' : c < .7 ? 'rgba(196,190,110,.45)' : 'rgba(70,66,58,.35)'; g.beginPath(); g.ellipse(x, y, r, r * (.5 + hash(k, seed, 5)), hash(k, seed, 6) * 3, 0, 7); g.fill(); }
});
function mount(host, ui = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.25;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.prepend(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, .5, 1200);
  const CAM = () => dir(AX + Math.PI + .55).multiplyScalar(70).setY(36);
  camera.position.copy(CAM());
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.enablePan = false; controls.target.set(0, 3, 0);
  controls.minDistance = 16; controls.maxDistance = 190; controls.maxPolarAngle = 1.48; controls.minPolarAngle = .12;
  const hemi = new THREE.HemisphereLight(0xdfe8ff, 0x5a5236, .7); scene.add(hemi);
  const sunL = new THREE.DirectionalLight(0xffe2b0, 3); sunL.castShadow = true;
  sunL.shadow.mapSize.set(2048, 2048); const sc = sunL.shadow.camera; sc.left = -48; sc.right = 48; sc.top = 48; sc.bottom = -48; sc.near = 10; sc.far = 400;
  sunL.shadow.bias = -.0005; sunL.shadow.normalBias = .35; scene.add(sunL); scene.add(sunL.target);
  /* prato grande fino all'orizzonte */
  const grassT = canvasTex(512, 512, (g, w, h) => { const img = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const n = fbm(x / 40, y / 40, 7) * .55 + (hash(x, y, 9) - .5) * .35, i = (y * w + x) * 4;
      img.data[i] = 112 + n * 40; img.data[i + 1] = 138 + n * 42; img.data[i + 2] = 70 + n * 26; img.data[i + 3] = 255; }
    g.putImageData(img, 0, 0); }, 6);
  const R = 48;
  const base = new THREE.Mesh(new THREE.CylinderGeometry(R, R + 1.5, 5, 120), new THREE.MeshStandardMaterial({ color: 0x5e4630, roughness: 1 }));
  base.position.y = -2.52; base.receiveShadow = true; scene.add(base);
  /* prato mosso: piccole ondulazioni, quasi piatto vicino alle pietre */
  const HT = (x, z) => { const r = Math.hypot(x, z), ax = Math.sin(AX), az = -Math.cos(AX), pr = x * ax + z * az, pe = Math.abs(-x * az + z * ax);
    let k = Math.min(1, Math.max(0, (r - 31.5) / 9)); if (pr > 0) k *= Math.min(1, Math.max(0, (pe - 6.5) / 4));
    return (fbm(x * .06, 3.1, z * .06) * .6 + .65) * k * Math.min(1, (R - r) / 3) + (fbm(x * .35, 7.7, z * .35) * .08 + .08) * (r > 31 ? 1 : .4) + .02; };
  const gg = new THREE.RingGeometry(.001, R, 180, 70), gp = gg.attributes.position;
  for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), y = gp.getY(i), r = Math.hypot(x, y); gp.setZ(i, r > R - .3 ? 0 : HT(x, -y)); }
  gg.computeVertexNormals();
  const bumpT = canvasTex(512, 512, (g, w, h) => { const img = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const n = (hash(x, y, 3) * .6 + fbm(x / 6, y / 6, 2) * .4) * 255, i = (y * w + x) * 4; img.data[i] = img.data[i + 1] = img.data[i + 2] = n; img.data[i + 3] = 255; }
    g.putImageData(img, 0, 0); }, 6); bumpT.colorSpace = THREE.NoColorSpace;
  const ground = new THREE.Mesh(gg, new THREE.MeshStandardMaterial({ map: grassT, bumpMap: bumpT, bumpScale: 2.5, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  /* ciuffi d'erba: migliaia di fili sottili */
  { const N = 16000, pos = new Float32Array(N * 9), col = new Float32Array(N * 9), c = new THREE.Color();
    for (let i = 0; i < N; i++) { const r = Math.sqrt(hash(i, 1, 2)) * (R - .8), a = hash(i, 3, 4) * Math.PI * 2, x = Math.cos(a) * r, z = Math.sin(a) * r, y = HT(x, z);
      const h = .25 + hash(i, 5, 6) * .45, w = .07, ang = hash(i, 7, 8) * Math.PI, dx = Math.cos(ang) * w, dz = Math.sin(ang) * w, lx = (hash(i, 9, 1) - .5) * .25, lz = (hash(i, 2, 9) - .5) * .25;
      pos.set([x - dx, y, z - dz, x + dx, y, z + dz, x + lx, y + h, z + lz], i * 9);
      c.setHSL(.2 + hash(i, 4, 4) * .07, .45 + hash(i, 5, 5) * .2, .25 + hash(i, 6, 6) * .18);
      for (let k = 0; k < 3; k++) col.set([c.r * (k === 2 ? 1.25 : .8), c.g * (k === 2 ? 1.25 : .8), c.b * (k === 2 ? 1.2 : .8)], i * 9 + k * 3); }
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); bg.setAttribute('color', new THREE.BufferAttribute(col, 3)); bg.computeVertexNormals();
    const blades = new THREE.Mesh(bg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide })); blades.receiveShadow = true; scene.add(blades); }
  /* fossato e terrapieno circolari, appena accennati */
  const ring = (r, w, h, col) => { const g = new THREE.Mesh(new THREE.TorusGeometry(r, w, 10, 160), new THREE.MeshStandardMaterial({ color: col, roughness: 1 }));
    g.rotation.x = -Math.PI / 2; g.scale.z = h / w; g.receiveShadow = true; scene.add(g); return g; };
  ring(27, 1.5, .25, 0x657a40); ring(29.6, 1.3, .7, 0x8ea25e);
  /* il viale verso nord-est */
  const d0 = dir(AX), pp = new THREE.Vector3(-d0.z, 0, d0.x);
  [-5.5, 5.5].forEach(s => { const b = new THREE.Mesh(new THREE.BoxGeometry(1.8, .55, 17), new THREE.MeshStandardMaterial({ color: 0x8ea25e, roughness: 1 }));
    b.position.copy(d0.clone().multiplyScalar(39)).add(pp.clone().multiplyScalar(s)); b.position.y = .12; b.rotation.y = -AX; b.receiveShadow = true; scene.add(b); });
  const path = new THREE.Mesh(new THREE.PlaneGeometry(9, 17), new THREE.MeshStandardMaterial({ color: 0xa3ab78, roughness: 1 }));
  path.rotation.x = -Math.PI / 2; path.rotation.z = -AX; path.position.copy(d0.clone().multiplyScalar(39)); path.position.y = .03; path.receiveShadow = true; scene.add(path);
  /* materiali delle pietre */
  const SARSEN = [0, 1, 2].map(k => rockTex([190, 182, 164], k * 3.7 + 1));
  const BLUE = rockTex([128, 136, 146], 21), ALT = rockTex([120, 108, 92], 33);
  const matFor = (t, k) => new THREE.MeshStandardMaterial({ map: t === 'b' ? BLUE : t === 'a' ? ALT : SARSEN[k % 3], roughness: .95, color: 0xffffff });
  /* pietra irregolare: un blocco arrotondato, un po' rastremato in alto, con la superficie mossa */
  const stones = [], meshes = [];
  function rockGeo(w, h, d, seed, taper = .12) {
    let g = new THREE.BoxGeometry(w, h, d, 4, Math.max(3, Math.round(h * 1.6)), 3);
    g.deleteAttribute('normal'); g.deleteAttribute('uv'); g = mergeVertices(g);
    const p = g.attributes.position, uv = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const t = y / h + .5, tp = 1 - taper * t;
      const r = (Math.abs(x) / (w / 2)) ** 6 + (Math.abs(z) / (d / 2)) ** 6;            /* smussa gli spigoli */
      const sm = r > .6 ? 1 - (r - .6) * .12 : 1;
      const n = fbm(x * .9 + seed, y * .55, z * .9 + seed * 2);
      x *= tp * sm * (1 + n * .1); z *= tp * sm * (1 + n * .1); if (t > .9) y += n * .12 * h / 4;
      p.setXYZ(i, x, y, z); uv[i * 2] = (x / w + z / d) * .5 + .5; uv[i * 2 + 1] = y / h + .5; }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.computeVertexNormals(); return g;
  }
  function stone(w, h, d, t, pos, rotY, ruin, name, taper) {
    const k = stones.length, m = new THREE.Mesh(rockGeo(w, h, d, k * 1.37 + .5, taper), matFor(t, k));
    m.castShadow = true; m.receiveShadow = true; m.userData.name = name;
    const A = { p: pos.clone(), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rotY, 0)) };
    let B = A;
    if (ruin && ruin.t === 'M') B = { p: pos.clone().setY(pos.y - h - (ruin.under || 0) - 1), q: A.q.clone() };
    else if (ruin && ruin.t === 'F') { const out = ruin.dir.clone().normalize(), ax = new THREE.Vector3(0, 1, 0).cross(out).normalize();
      const q = new THREE.Quaternion().setFromAxisAngle(ax, Math.PI / 2 * (ruin.k || 1)).multiply(A.q);
      B = { p: new THREE.Vector3(pos.x, 0, pos.z).add(out.clone().multiplyScalar(h / 2 + (ruin.off || 0))).setY(Math.min(w, d) / 2), q }; }
    else if (ruin && ruin.t === 'T') { const out = ruin.dir.clone().normalize(), ax = new THREE.Vector3(0, 1, 0).cross(out).normalize();
      B = { p: pos.clone().add(out.clone().multiplyScalar(h * .08)), q: new THREE.Quaternion().setFromAxisAngle(ax, ruin.a).multiply(A.q) }; }
    else if (ruin && ruin.t === 'S') B = { p: pos.clone().setY(pos.y - h * (1 - ruin.s)), q: A.q.clone() };
    /* si parte dalle rovine di oggi */
    m.position.copy(B.p); m.quaternion.copy(B.q); m.visible = !(ruin && ruin.t === 'M');
    scene.add(m); stones.push({ m, A, B, i: k, gone: ruin && ruin.t === 'M' }); meshes.push(m);
    return m;
  }
  const P = (r, a, y = 0) => dir(a).multiplyScalar(r).setY(y);
  /* cerchio di sarsen: 30 piedritti e 30 architravi */
  const UP_S = new Set([0,1,2,3,4,5,6,7,8,9,10,13,15,20,22,26,27,28,29]), UP_F = new Set([12, 19, 24]);
  const LI_S = new Set([29, 0, 1, 2, 3, 4]), LI_F = new Set([7, 11, 21]);
  const Rs = 15.6, Hs = 4.1;
  for (let i = 0; i < 30; i++) {
    const a = AX + (i + .5) / 30 * 2 * Math.PI, o = dir(a);
    stone(2.1, Hs, 1.1, 's', P(Rs, a, Hs / 2), -a, UP_S.has(i) ? null : UP_F.has(i) ? { t: 'F', dir: o } : { t: 'M' }, 'una pietra del cerchio di sarsen');
  }
  for (let i = 0; i < 30; i++) {
    const a = AX + (i + 1) / 30 * 2 * Math.PI, o = dir(a), ok = UP_S.has(i) && UP_S.has((i + 1) % 30);
    stone(3.3, .8, 1.0, 's', P(Rs, a, Hs + .4), -a, ok && LI_S.has(i) ? null : LI_F.has(i) ? { t: 'F', dir: o, k: 0, off: 2.5 } : { t: 'M', under: Hs }, 'un architrave del cerchio', 0);
  }
  /* cerchio delle pietre blu */
  for (let i = 0; i < 40; i++) { const a = AX + (i + .5) / 40 * 2 * Math.PI, h = 2, k = i % 5;
    stone(.8, h, .5, 'b', P(12.2, a, h / 2), -a, k === 0 || k === 3 ? null : k === 1 ? { t: 'S', s: .35 } : k === 2 ? { t: 'F', dir: dir(a + 1.6) } : { t: 'M' }, 'una pietra blu', .2); }
  /* cinque triliti a ferro di cavallo, aperti verso nord-est */
  const TR = [[180, 9.3, 7.3], [125, 8.3, 6.5], [-125, 8.3, 6.5], [72, 8.3, 6], [-72, 8.3, 6]];
  TR.forEach(([t, r, h], k) => { const a = AX + t * Math.PI / 180, o = dir(a), tg = new THREE.Vector3(-o.z, 0, o.x), nm = k === 0 ? 'il Grande Trilite' : 'un trilite';
    const c = P(r, a); [-1.35, 1.35].forEach((s, j) => { const p = c.clone().add(tg.clone().multiplyScalar(s)).setY(h / 2);
      let ru = null; if (k === 0) ru = j === 0 ? { t: 'T', dir: o.clone().negate(), a: -.18 } : { t: 'F', dir: o.clone().negate() };
      if (k === 4) ru = { t: 'F', dir: j ? tg : tg.clone().negate() };
      stone(2.2, h, 1.3, 's', p, -a, ru, nm, .1); });
    stone(5, 1.1, 1.3, 's', c.clone().setY(h + .55), -a, k === 0 || k === 4 ? { t: 'F', dir: o.clone().negate(), k: 0, off: 1 } : null, nm, 0);
    /* pietre blu del ferro di cavallo interno (libero l'asse) */
    [-1, 0, 1].forEach(s => { if (k === 0 && s === 0) return; const b = AX + (t + s * 14) * Math.PI / 180;
      stone(.6, 2.4, .5, 'b', P(5.6, b, 1.2), -b, (k + s + 3) % 3 === 0 ? { t: 'M' } : null, 'una pietra blu', .25); });
  });
  /* pietra dell'altare, sdraiata al centro */
  const altar = stone(4.9, .55, 1, 'a', P(3.5, AX + Math.PI, .28), -AX - Math.PI / 2, null, 'la Pietra dell’altare', 0);
  /* pietra del tallone: poco a destra dell'asse, così il sole all'alba sorge appena alla sua sinistra */
  const heel = stone(2.6, 4.8, 2.2, 's', P(35, AX, 2.2).add(pp.clone().multiplyScalar(3.2)), -AX, null, 'la Pietra del tallone', .25); heel.rotation.z = .1; stones[stones.length - 1].A.q.copy(heel.quaternion); stones[stones.length - 1].B.q.copy(heel.quaternion);
  /* buche di Aubrey, pietre delle stazioni, pietra del macello */
  { const hm = new THREE.MeshStandardMaterial({ color: 0xe8e2cc, roughness: 1 });
    for (let i = 0; i < 56; i++) { const a = i / 56 * 2 * Math.PI, h = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, .08, 10), hm); h.position.copy(P(25, a, .04)); h.receiveShadow = true; scene.add(h); } }
  [[25, AX + .55], [25, AX + Math.PI - .55], [25, AX + Math.PI + .55], [25, AX - .55]].forEach(([r, a]) => stone(1, 2.4, .8, 's', P(r, a, 1.2), -a, null, 'una pietra delle stazioni', .2));
  stone(2.2, .5, 1, 's', P(28.5, AX + .1, .25), -AX - Math.PI / 2, null, 'la Pietra del macello', 0);
  /* il sole */
  const sun = new THREE.Mesh(new THREE.SphereGeometry(4, 32, 16), new THREE.MeshBasicMaterial({ color: 0xffd76a, fog: false, toneMapped: false }));
  const glowT = canvasTex(128, 128, (g, w) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,230,160,1)'); gr.addColorStop(.35, 'rgba(255,200,110,.45)'); gr.addColorStop(1, 'rgba(255,190,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, w); });
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, toneMapped: false })); glow.scale.set(30, 30, 1);
  sun.add(glow); scene.add(sun);
  const hit = new THREE.Mesh(new THREE.SphereGeometry(13, 8, 6), new THREE.MeshBasicMaterial({ visible: false })); sun.add(hit);
  const SD = 95, LAT = 51.18 * Math.PI / 180, DEC = [23.44 * Math.PI / 180, -23.44 * Math.PI / 180];
  const dayPt = (k, t) => { const d = DEC[k], H0 = Math.acos(-Math.tan(LAT) * Math.tan(d)), H = -H0 + 2 * H0 * t;
    const h = Math.asin(Math.sin(LAT) * Math.sin(d) + Math.cos(LAT) * Math.cos(d) * Math.cos(H));
    const A = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(LAT) - Math.tan(d) * Math.cos(LAT)) + Math.PI;
    return new THREE.Vector3(Math.sin(A) * Math.cos(h), 0, -Math.cos(A) * Math.cos(h)).multiplyScalar(SD).setY(Math.max(2, Math.sin(h) * SD)); };
  const dotTex = canvasTex(32, 32, (g) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(16, 16, 14, 0, 7); g.fill(); });
  const arcs = [0, 1].map(k => { const pts = []; for (let i = 0; i <= 140; i++) pts.push(dayPt(k, i / 140));
    const o = new THREE.Points(new THREE.BufferGeometry().setFromPoints(pts), new THREE.PointsMaterial({ color: k ? 0xcfe3ff : 0xfff0c0, size: 1.4, map: dotTex, alphaTest: .3, transparent: true, opacity: .9, fog: false })); scene.add(o); return o; });
  /* il raggio: una linea luminosa sottile, dal sole fino alla prima pietra che tocca */
  const coreM = new THREE.MeshBasicMaterial({ color: 0xfff6d8, toneMapped: false, fog: false });
  const haloM = new THREE.MeshBasicMaterial({ color: 0xffc35a, transparent: true, opacity: .35, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false });
  const core = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, 1, 8, 1, true), coreM), halo = new THREE.Mesh(new THREE.CylinderGeometry(.28, .28, 1, 12, 1, true), haloM);
  const rayG = new THREE.Group(); rayG.add(core, halo); scene.add(rayG);
  const spot = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false })); spot.scale.set(3.2, 3.2, 1); scene.add(spot);
  const TARGET = altar.position.clone().setY(.4);           /* il raggio punta al cuore del monumento */
  const caster = new THREE.Raycaster(), Y = new THREE.Vector3(0, 1, 0), tmpQ = new THREE.Quaternion();
  let lit = null, litName = '', hitP = new THREE.Vector3();
  function updateRay() {
    const o = sun.position, dv = TARGET.clone().sub(o), len = dv.length(); dv.normalize();
    caster.set(o, dv); caster.far = len + 40;
    const hs = caster.intersectObjects(meshes.filter(m => m.visible), false);
    let end, m = null;
    if (hs.length) { end = hs[0].point; m = hs[0].object; } else { end = o.clone().add(dv.multiplyScalar(len)); }
    const g = caster.intersectObject(ground, false); if (g.length && (!hs.length || g[0].distance < hs[0].distance)) { end = g[0].point; m = null; }
    const L = o.distanceTo(end); rayG.position.copy(o).lerp(end, .5); tmpQ.setFromUnitVectors(Y, end.clone().sub(o).normalize()); rayG.quaternion.copy(tmpQ); rayG.scale.set(1, L, 1);
    spot.position.copy(end); hitP.copy(end);
    if (lit !== m) { if (lit) lit.material.emissive.setHex(0x000000); lit = m; if (lit) lit.material.emissive.setHex(0x8a5a12); }
    const nm = m ? m.userData.name : 'il prato';
    if (nm !== litName) { litName = nm; ui.onHit && ui.onHit(nm); }
  }
  let day = 0, ps = .3, az = 0, el = 0;
  function placeSun() {
    sun.position.copy(dayPt(day, ps)); az = Math.atan2(sun.position.x, -sun.position.z); el = Math.asin(Math.min(1, sun.position.y / SD));
    sunL.position.copy(sun.position).setLength(120); sunL.target.position.set(0, 0, 0);
    const low = Math.min(1, el / (25 * Math.PI / 180));
    sunL.color.setHSL(.08 + .04 * low, .9 - .5 * low, .7 + .12 * low); sunL.intensity = 2 + 1.4 * low;
    hemi.intensity = 1.05 + .2 * low; sun.material.color.setHSL(.09 + .04 * low, 1, .6 + .12 * low);
    arcs.forEach((a, k) => a.material.opacity = k === day ? .95 : .3);
    updateRay();
    ui.onSun && ui.onSun(((az * 180 / Math.PI) % 360 + 360) % 360, el * 180 / Math.PI, ps, day);
  }
  /* trascinare il sole: segue solo il suo percorso del giorno */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let drag = null;
  const el_ = renderer.domElement, sp = new THREE.Vector3();
  const nearestT = (cx, cy) => { const r = el_.getBoundingClientRect(); let best = ps, bd = 1e9;
    for (let i = 0; i <= 240; i++) { const t = i / 240; sp.copy(dayPt(day, t)).project(camera); if (sp.z > 1) continue; const x = (sp.x + 1) / 2 * r.width + r.left, y = (1 - sp.y) / 2 * r.height + r.top, d = (x - cx) ** 2 + (y - cy) ** 2; if (d < bd) { bd = d; best = t; } }
    return best; };
  const onHit = e => { const r = el_.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, camera); return ray.intersectObject(hit).length > 0; };
  el_.addEventListener('pointerdown', e => { if (onHit(e)) { drag = true; sunAnim = null; controls.enabled = false; el_.setPointerCapture(e.pointerId); e.stopPropagation(); } }, true);
  el_.addEventListener('pointermove', e => { if (!drag) { el_.style.cursor = onHit(e) ? 'grab' : ''; return; }
    ps = Math.max(0, Math.min(1, nearestT(e.clientX, e.clientY))); placeSun(); el_.style.cursor = 'grabbing'; });
  const up = () => { if (drag) { drag = null; controls.enabled = true; el_.style.cursor = ''; } };
  el_.addEventListener('pointerup', up); el_.addEventListener('pointercancel', up);
  let sunAnim = null;
  function goSun(d, to) { if (d !== day) { day = d; ps = to < .5 ? Math.min(ps, .5) : Math.max(ps, .5); }
    const a = ps, t0 = performance.now();
    sunAnim = t => { const u = Math.min(1, (t - t0) / 1600), e = u < .5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2; ps = a + (to - a) * e; placeSun(); if (u >= 1) sunAnim = null; }; }
  /* rovina / ricostruzione: le pietre si rialzano una dopo l'altra, dal centro verso fuori */
  let state = 1, anim = null;
  function setState(s) { if (s === state && !anim) return; state = s; const t0 = performance.now(), order = stones.map(o => o).sort((a, b) => s ? b.A.p.length() - a.A.p.length() : a.A.p.length() - b.A.p.length());
    order.forEach((o, k) => { o.d = k * 14; o.from = { p: o.m.position.clone(), q: o.m.quaternion.clone() }; o.to = s ? o.B : o.A; if (o.gone) o.m.visible = true; });
    anim = t => { let done = true; order.forEach(o => { let u = Math.max(0, Math.min(1, (t - t0 - o.d) / 1100)); if (u < 1) done = false; u = u < .5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2;
      o.m.position.lerpVectors(o.from.p, o.to.p, u); o.m.quaternion.slerpQuaternions(o.from.q, o.to.q, u); if (s && o.gone && u >= 1) o.m.visible = false; });
      updateRay(); if (done) anim = null; }; }
  /* etichette: il nord e la pietra toccata dal raggio */
  const LB = [['N', P(32, 0, .5)]];
  const tmp = new THREE.Vector3();
  function labels() { if (!ui.labels) return; const w = host.clientWidth, h = host.clientHeight;
    LB.forEach(([n, p], k) => { const e = ui.labels[k]; if (!e) return; tmp.copy(p).project(camera); e.style.transform = `translate(${(tmp.x + 1) / 2 * w}px,${(1 - tmp.y) / 2 * h}px)`; e.style.opacity = tmp.z < 1 ? 1 : 0; });
    if (ui.hitLabel) { tmp.copy(hitP).project(camera); const e = ui.hitLabel; e.textContent = litName === 'il prato' ? '' : litName; e.style.transform = `translate(${(tmp.x + 1) / 2 * w}px,${(1 - tmp.y) / 2 * h - 26}px)`; e.style.opacity = tmp.z < 1 ? 1 : 0; } }
  let raf = 0, running = false;
  function resize() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  function frame(t) { raf = requestAnimationFrame(frame); anim && anim(t); sunAnim && sunAnim(t); controls.update(); renderer.render(scene, camera); labels(); }
  new ResizeObserver(resize).observe(host);
  placeSun();
  return {
    names: LB.map(l => l[0]),
    start() { if (running) return; running = true; resize(); raf = requestAnimationFrame(frame); },
    stop() { running = false; cancelAnimationFrame(raf); },
    resize, setState,
    setSun(d, t) { goSun(d, t); },
    setDay(d) { goSun(d, .5); },
    reset() { controls.reset(); camera.position.copy(CAM()); controls.target.set(0, 3, 0); }
  };
}
window.HENGE = { mount };
dispatchEvent(new Event('henge-ready'));
