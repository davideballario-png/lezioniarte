/* Ziqqurat in 3D dai modelli Blender: geometria compatta (modelli/<nome>.json e .bin), quattro viste, spaccato.
   Si disegna solo quando qualcosa cambia, per non affaticare il pannello. */
import * as THREE from 'three';
import {OrbitControls} from '/lezioni/preistoria/vendor/jsm/controls/OrbitControls.js?v=79091732';

const M = window.MODELLO, $ = id => document.getElementById(id), R = window.Riquadro;
let canvas = $('c');
const piano = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0.01);
let renderer, scene, camera, controlli, sole, pezzi = [], sporco = true, vista = -1;
/* M.tempi: viste affiancate da sinistra a destra (com'era, ritrovata, oggi). tagli: dove cadono le linee verticali, da 0 a 1.
   La prima fascia può mostrare anche l'altra ipotesi. */
let tagli = M.tempi.slice(1).map(() => 1), prima = M.tempi[0], maniglie = [], etichette = [];
const attendi = ms => new Promise(r => setTimeout(r, ms));
// un file che non arriva si richiede altre tre volte, prima di arrendersi
async function insisti(fn) {
  for (const ms of [600, 1500, 3000]) { try { return await fn(); } catch (e) { await attendi(ms); } }
  return fn();
}
const file = (n, tipo) => insisti(() => fetch('modelli/' + n).then(r => r.ok ? r[tipo]() : Promise.reject(new Error(n + ' ' + r.status))));
// scheda grafica occupata: si riprova con una tela nuova e impostazioni più leggere
async function disegnatore() {
  for (const [ms, opz] of [[0, {antialias: true, powerPreference: 'low-power'}], [500, {antialias: true}], [1500, {antialias: false}], [2500, {antialias: false}]]) {
    if (ms) { await attendi(ms); const n = canvas.cloneNode(false); canvas.replaceWith(n); canvas = n; }
    try { return new THREE.WebGLRenderer({canvas, alpha: true, ...opz}); } catch (e) { /* si riprova */ }
  }
  throw new Error('la scheda grafica non risponde');
}

function materiale(m, tex, liscio, taglia) {
  const mat = new THREE.MeshStandardMaterial({color: new THREE.Color().setRGB(...m.c), roughness: Math.max(m.r, .35), flatShading: !liscio, side: THREE.DoubleSide, clippingPlanes: taglia ? [piano] : null, clipShadows: true});
  if (!m.t) return mat;
  // stessa proiezione «a scatola» di Blender: la trama segue le coordinate dell'oggetto
  mat.onBeforeCompile = s => {
    s.uniforms.tMuro = {value: tex[m.t]}; s.uniforms.uScala = {value: m.s};
    s.vertexShader = 'varying vec3 vLoc;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvLoc = position;');
    s.fragmentShader = 'uniform sampler2D tMuro; uniform float uScala; varying vec3 vLoc;\n' + s.fragmentShader.replace('#include <map_fragment>', `
      vec3 pL = vLoc * uScala, nL = abs(normalize(cross(dFdx(vLoc), dFdy(vLoc))));
      nL = pow(nL, vec3(8.)); nL /= nL.x + nL.y + nL.z;
      diffuseColor.rgb *= texture2D(tMuro, pL.yz).rgb * nL.x + texture2D(tMuro, pL.xz).rgb * nL.y + texture2D(tMuro, pL.xy).rgb * nL.z;`);
  };
  mat.customProgramCacheKey = () => 'muro';
  return mat;
}
/* M.sfuma [raggio pieno, raggio nullo, quota piena, quota nulla]: ciò che sta intorno all'edificio svanisce nella scheda, senza un bordo tagliato */
function sfuma(mat) {
  const base = mat.onBeforeCompile, [a, b, c = -1e4, d = -2e4] = M.sfuma;
  mat.transparent = true;
  mat.onBeforeCompile = s => {
    base.call(mat, s); s.uniforms.uSf = {value: new THREE.Vector4(a, b, c, d)};
    s.vertexShader = 'varying vec3 vSf;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvSf = position;');
    s.fragmentShader = 'uniform vec4 uSf; varying vec3 vSf;\n' + s.fragmentShader.replace('#include <dithering_fragment>', `#include <dithering_fragment>
      gl_FragColor.a *= (1. - smoothstep(uSf.x, uSf.y, length(vSf.xy))) * smoothstep(uSf.w, uSf.z, vSf.z); if (gl_FragColor.a < .01) discard;`);
  };
  const era = mat.customProgramCacheKey(); mat.customProgramCacheKey = () => era + 'sfuma';
  return mat;
}
function misura() {
  const w = innerWidth, h = innerHeight; if (!w || !h) return;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, w * h > 1500000 ? 1.25 : 2));
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w / h < 1.2 ? 46 : 34; /* il modello sta tra la spiegazione e i tasti */ const su = $('cap').offsetHeight * .6, k = (M.scala || 1) * Math.max(.7, Math.min(1, (h - su - $('bar').offsetHeight * .8) / h)); camera.setViewOffset(w * k, h * k, -w * (1 - k) / 2, -su, w, h); sporco = true; if (vista >= 0) segna();
}
// lontano: di quanto allontanarsi se il riquadro è più alto che largo (telefono)
function inquadra(dove, mira, lontano) {
  const [a, b, c] = mira, k = lontano && innerWidth < innerHeight ? lontano : 1, [x, y, z] = dove.map((v, i) => mira[i] + (v - mira[i]) * k); controlli.target.set(a, c, -b); camera.position.set(x, z, -y); controlli.update(); sporco = true;
}
function prepara(i) {
  const v = M.viste[i];
  for (const p of pezzi) {
    const sez = p.g.o.startsWith('Sezione');
    p.mesh.visible = (v[1].includes(p.g.c) || v[1].includes('Oggi/suolo') && p.g.o === 'Terreno attuale') && (!sez || !!v[2]);
  }
  piano.constant = v[2] ? 0.01 : 1e5;
}
// posizione della linea in pixel: agli estremi la maniglia resta afferrabile dentro il riquadro
const LARGA = 22, posto = q => LARGA + q * (innerWidth - 2 * LARGA);
const affiancate = () => { const v = M.viste[vista]; return !v[2]; };
function fasce() {
  const w = innerWidth, x = [0, ...tagli.map(q => q <= 0 ? 0 : q >= 1 ? w : posto(q)), w];
  return M.tempi.map((t, k) => [k ? t : prima, x[k], x[k + 1] - x[k]]).filter(f => f[2] > 0);
}
function segna() {
  const si = affiancate();
  maniglie.forEach((m, k) => {
    m.hidden = !si; m.style.left = posto(tagli[k]) + 'px'; m.classList.toggle('ferma', tagli[k] <= 0 || tagli[k] >= 1);
    m.setAttribute('aria-valuenow', Math.round(tagli[k] * 100));
  });
}
// dopo ogni spostamento: una sola fascia è una vista normale, altrimenti è il confronto
function dopoTagli() {
  const f = fasce();
  vista = f.length === 1 ? f[0][0] : M.confronto; R.scritta(vista); segna(); sporco = true;
  if (f.length === 1) { prepara(vista); renderer.shadowMap.needsUpdate = true; }
}
function sposta(k, q) {
  q = q < .015 ? 0 : q > .985 ? 1 : q; tagli[k] = q;
  for (let i = 0; i < tagli.length; i++) if (i < k) tagli[i] = Math.min(tagli[i], q); else if (i > k) tagli[i] = Math.max(tagli[i], q);
  dopoTagli();
}
function creaManiglie() {
  maniglie = tagli.map((_, k) => {
    const m = document.createElement('div'); m.className = 'maniglia'; m.tabIndex = 0;
    m.setAttribute('role', 'slider'); m.setAttribute('aria-label', 'Confronta'); m.setAttribute('aria-valuemin', 0); m.setAttribute('aria-valuemax', 100);
    m.style.setProperty('--y', (tagli.length > 1 ? 40 + k * 22 : 50) + '%');
    m.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/></svg>';
    let da = null;
    m.onpointerdown = e => { da = e.clientX - posto(tagli[k]); m.setPointerCapture(e.pointerId); e.preventDefault(); m.focus({preventScroll: true}); };
    m.onpointermove = e => { if (da !== null) sposta(k, Math.min(1, Math.max(0, (e.clientX - da - LARGA) / (innerWidth - 2 * LARGA)))); };
    m.onpointerup = m.onpointercancel = () => { da = null; };
    m.onkeydown = e => { const p = {ArrowLeft: -.05, ArrowRight: .05}[e.key]; if (p) { e.preventDefault(); e.stopPropagation(); sposta(k, Math.min(1, Math.max(0, tagli[k] + p))); } };
    $('stage').insertBefore(m, $('cap')); return m;
  });
}
/* scritte sulla ricostruzione: [nome, spiegazione, punto x y z, da quale lato si vede (x, y), in quali viste (facoltativo), 'sinistra'|'destra' se la scritta sta di fianco al punto (facoltativo)] */
function creaEtichette() {
  etichette = (M.etichette || []).map(e => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'etichetta' + (e[5] ? ' ' + e[5] : ''); b.textContent = e[0]; b.hidden = true;
    b.onclick = () => { $('capT').textContent = e[0]; $('capD').textContent = e[1]; };
    $('stage').insertBefore(b, $('cap')); return {b, e, v: new THREE.Vector3(e[2][0], e[2][2], -e[2][1])};
  });
}
function posaEtichette() {
  camera.updateMatrixWorld();
  const v = M.viste[vista], f = affiancate() ? fasce()[0] : null, fine = f && f[0] === prima ? f[1] + f[2] : 0;
  const poste = [];
  for (const {b, e, v: p} of etichette) {
    const s = p.clone().project(camera), x = (s.x + 1) / 2 * innerWidth, y = (1 - s.y) / 2 * innerHeight, [lx, ly] = e[3];
    const davanti = !(lx || ly) || lx * (camera.position.x - p.x) + ly * (-camera.position.z + p.z) > 0;
    b.hidden = !fine || e[4] && !e[4].includes(vista) || s.z > 1 || !davanti || x > fine - 8 || x < 0 || y < 40 || y > innerHeight;
    if (b.hidden) continue;
    b.style.left = x + 'px'; b.style.top = y + 'px';
    if (innerWidth > 520) continue; // riquadro stretto: si nasconde la scritta che ne coprirebbe un'altra (i nomi restano nei tasti)
    const q = b.getBoundingClientRect();
    if (q.left < 0 || q.right > innerWidth || poste.some(o => q.left < o.right + 3 && q.right > o.left - 3 && q.top < o.bottom + 3 && q.bottom > o.top - 3)) b.hidden = true; else poste.push(q);
  }
}
function disegna() {
  posaEtichette();
  const h = innerHeight, f = affiancate() ? fasce() : [];
  if (f.length < 2) { renderer.setScissorTest(false); renderer.render(scene, camera); return; }
  renderer.setScissorTest(true);
  for (const [i, x, largo] of f) { prepara(i); renderer.shadowMap.needsUpdate = true; renderer.setScissor(x, 0, largo, h); renderer.render(scene, camera); }
}
function mostra(i, muovi) {
  const v = M.viste[i]; if (!v) return;
  const posa = n => n < 0 ? '' : JSON.stringify(M.pose[n] || M.pose[0]), era = posa(vista); vista = i;
  if (i === M.confronto) { tagli = tagli.map((_, k) => (k + 1) / (tagli.length + 1)); }
  else if (!v[2]) {
    let k = M.tempi.indexOf(i); if (k < 0) { prima = i; k = 0; } else if (!k) prima = i;
    tagli = tagli.map((_, n) => n < k ? 0 : 1); prepara(i);
  } else prepara(i);
  controlli.maxPolarAngle = v[5] || 1.53; // quinto valore della vista: si può guardare verso l'alto (soffitti)
  R.scritta(i); segna();
  if (muovi || era !== posa(i)) inquadra(...(M.pose[i] || M.pose[0]));
  renderer.shadowMap.needsUpdate = true; sporco = true;
}
async function avvia() {
  R.icona($('rest'), 'dacapo', 'Da capo'); R.schermo($('fs'));
  renderer = await disegnatore();
  renderer.localClippingEnabled = true; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
  renderer.setClearColor(0, 0); // nessuno sfondo: si vede quello della scheda
  scene = new THREE.Scene(); const grande = M.lim[1];
  camera = new THREE.PerspectiveCamera(34, 1.6, 1, 6000);
  scene.add(new THREE.HemisphereLight(0xdfe9f7, 0x9c7f58, 1.15));
  sole = new THREE.DirectionalLight(0xfff0d8, 3.4); const q = grande * .42; sole.position.set(q * 1.05, q * .95, q * .22); sole.castShadow = true; sole.shadow.mapSize.set(2048, 2048);
  Object.assign(sole.shadow.camera, {left: -q * .8, right: q * .8, top: q * .8, bottom: -q * .8, near: 1, far: q * 4}); sole.shadow.bias = -.0004; sole.shadow.normalBias = q * .0012; scene.add(sole);
  controlli = new OrbitControls(camera, canvas); controlli.enablePan = false; controlli.minDistance = M.lim[0]; controlli.maxDistance = M.lim[1]; controlli.maxPolarAngle = 1.53; controlli.addEventListener('change', () => { sporco = true; });
  $('rest').onclick = () => mostra(vista, true);
  /* comandi comuni (scheda3d.js) */
  const giraA = (dx, dy, k) => { const t = controlli.target, s = new THREE.Spherical().setFromVector3(camera.position.clone().sub(t)); s.theta -= dx; s.phi = Math.min(controlli.maxPolarAngle, Math.max(.05, s.phi - dy)); s.radius = Math.min(controlli.maxDistance, Math.max(controlli.minDistance, s.radius * k)); camera.position.setFromSpherical(s).add(t); controlli.update(); sporco = true; };
  Scheda3D.comandi($('bar'), {zoom: k => giraA(0, 0, 1 / k), ruota: (x, y) => giraA(x, y, 1), casa: () => mostra(vista, true)}, $('rest'));

  const [dati, bin] = await Promise.all([file(M.file + '.json', 'json'), file(M.file + '.bin', 'arrayBuffer')]);
  const tex = {}, L = new THREE.TextureLoader();
  await Promise.all([...new Set(Object.values(dati.mat).map(m => m.t).filter(Boolean))].map(async n => {
    const t = await insisti(() => L.loadAsync('modelli/' + n)); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); tex[n] = t;
  }));
  const mondo = new THREE.Group(); mondo.rotation.x = -Math.PI / 2; scene.add(mondo); // Blender ha l'asse Z in alto
  const mats = {}, ombra = new THREE.ShadowMaterial({opacity: .28});
  for (const g of dati.g) {
    const q16 = new Uint16Array(bin, g.p, g.nv * 3), pos = new Float32Array(g.nv * 3);
    for (let i = 0; i < pos.length; i++) pos[i] = g.lo[i % 3] + q16[i] / 65535 * g.sz[i % 3];
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setIndex(new THREE.BufferAttribute(g.u4 ? new Uint32Array(bin, g.i, g.nt) : new Uint16Array(bin, g.i, g.nt), 1)); geo.computeVertexNormals();
    const suolo = /^(Terreno|Suolo|Piazza|Lastricato|Recinto|Tetti del recinto|Muri di recinto|Acqua)/.test(g.o), taglia = !suolo && !g.o.startsWith('Sezione');
    const svanisce = !!M.sfuma && /^(Terreno|Recinto|Tetti del recinto|Muri di recinto|Lastricato|Roccia|Fondo)/.test(g.o), k = g.m + g.smooth + taglia + svanisce;
    if (!mats[k]) { mats[k] = materiale(dati.mat[g.m], tex, g.smooth, taglia); if (svanisce) sfuma(mats[k]); }
    const mesh = new THREE.Mesh(geo, mats[k]);
    mesh.castShadow = !svanisce && !/^(Terreno|Suolo|Piazza|Lastricato|Acqua)/.test(g.o); mesh.receiveShadow = true; mondo.add(mesh); pezzi.push({g, mesh});
    if (/^(Terreno|Suolo|Sabbia|Piazza)/.test(g.o) && g.sz[2] < 5) { // il suolo piatto non si disegna: resta solo l'ombra dell'edificio
      mesh.visible = false; mondo.remove(mesh); pezzi.pop();
      if (g.o === 'Sabbia') continue;
      const p = new THREE.Mesh(new THREE.PlaneGeometry(g.sz[0], g.sz[1]), ombra); p.position.set(g.lo[0] + g.sz[0] / 2, g.lo[1] + g.sz[1] / 2, g.lo[2] + g.sz[2] - .02);
      p.receiveShadow = true; mondo.add(p); pezzi.push({g, mesh: p});
    }
  }
  misura(); addEventListener('resize', misura); R.viste(i => mostra(i));
  creaManiglie(); creaEtichette(); mostra(0, true); misura(); document.fonts?.ready.then(misura); $('avviso').hidden = true;
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); R.ripiego('scheda grafica interrotta'); });
  canvas.addEventListener('webglcontextrestored', () => location.reload());
  (function giro() { requestAnimationFrame(giro); if (sporco && R.visibile()) { sporco = false; disegna(); } })();
  window.__modello = {sposta, mostra, inquadra, pronto: true};
}
avvia().catch(e => R.ripiego(e.message));
