/* Ziqqurat in 3D dai modelli Blender: geometria compatta (modelli/<nome>.json e .bin), quattro viste, spaccato.
   Si disegna solo quando qualcosa cambia, per non affaticare il pannello. */
import * as THREE from 'three';
import {OrbitControls} from '/lezioni/preistoria/vendor/jsm/controls/OrbitControls.js';

const M = window.MODELLO, $ = id => document.getElementById(id), R = window.Riquadro;
let canvas = $('c');
const CIELO = 0xd9d3c5, piano = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0.01);
let renderer, scene, camera, controlli, sole, pezzi = [], sporco = true, vista = -1, quota = 1, antica = 1; // quota: parte della finestra che mostra la ricostruzione
const tempo = $('tempo'), linea = $('linea');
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
    try { return new THREE.WebGLRenderer({canvas, ...opz}); } catch (e) { /* si riprova */ }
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
function cielo() {
  const g = new THREE.SphereGeometry(3000, 24, 12);
  return new THREE.Mesh(g, new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {a: {value: new THREE.Color(CIELO)}, b: {value: new THREE.Color(0x7f9fc4)}},
    vertexShader: 'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'varying vec3 p; uniform vec3 a, b; void main(){ gl_FragColor = vec4(mix(a, b, smoothstep(0., .55, p.y)), 1.); \n#include <colorspace_fragment>\n }'}));
}
function misura() {
  const w = innerWidth, h = innerHeight; if (!w || !h) return;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, w * h > 1500000 ? 1.25 : 2));
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w / h < 1.2 ? 46 : 34; camera.updateProjectionMatrix(); sporco = true; if (vista >= 0) segna();
}
function inquadra(dove, mira = M.mira) {
  const [x, y, z] = dove, [a, b, c] = mira; controlli.target.set(a, c, -b); camera.position.set(x, z, -y); controlli.update(); sporco = true;
}
function prepara(i) {
  const v = M.viste[i];
  for (const p of pezzi) {
    const sez = p.g.o.startsWith('Sezione');
    p.mesh.visible = v[1].includes(p.g.c) && (!sez || !!v[2]);
  }
  piano.constant = v[2] ? 0.01 : 1e5;
}
function segna() {
  tempo.hidden = !!M.viste[vista][2]; tempo.value = Math.round(quota * 1000);
  // il cursore non arriva ai bordi: la linea passa per il suo centro
  linea.hidden = tempo.hidden || quota <= 0 || quota >= 1; linea.style.left = divisione() + 'px';
}
const divisione = () => 17 + quota * (innerWidth - 34);
// barra: a sinistra del cursore la ricostruzione, a destra i resti di oggi, dalla stessa posizione
function scorri() {
  quota = tempo.value / 1000; vista = quota <= 0 ? 0 : antica;
  if (quota <= 0 || quota >= 1) { prepara(vista); R.scritta(vista); renderer.shadowMap.needsUpdate = true; }
  else { $('capT').textContent = 'Oggi e com’era'; $('capD').textContent = 'A sinistra la ricostruzione, a destra i resti di oggi.'; [...$('viste').children].forEach(b => b.setAttribute('aria-pressed', false)); }
  segna(); sporco = true;
}
function disegna() {
  const w = innerWidth, h = innerHeight;
  if (M.viste[vista][2] || quota <= 0 || quota >= 1) { renderer.setScissorTest(false); renderer.render(scene, camera); return; }
  const x = divisione(); renderer.setScissorTest(true);
  for (const [i, da, largo] of [[antica, 0, x], [0, x, w - x]]) { prepara(i); renderer.shadowMap.needsUpdate = true; renderer.setScissor(da, 0, largo, h); renderer.render(scene, camera); }
}
function mostra(i, muovi) {
  const v = M.viste[i]; if (!v) return;
  const prima = M.viste[vista]; vista = i; if (i && !v[2]) antica = i; quota = i ? 1 : 0;
  prepara(i); R.scritta(i); segna();
  const suoOggi = M.miraOggi && (i === 0) !== (prima === M.viste[0]);
  if (muovi || (prima && (prima[2] !== v[2] || suoOggi))) inquadra(v[2] ? M.camDentro : i === 0 ? M.camOggi : M.cam, i === 0 ? M.miraOggi : undefined);
  renderer.shadowMap.needsUpdate = true; sporco = true;
}
async function avvia() {
  R.icona($('rest'), 'dacapo', 'Da capo'); R.schermo($('fs'));
  renderer = await disegnatore();
  renderer.localClippingEnabled = true; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
  scene = new THREE.Scene(); scene.add(cielo());
  const grande = M.lim[1]; scene.fog = new THREE.Fog(CIELO, grande * .55, grande * 2);
  camera = new THREE.PerspectiveCamera(34, 1.6, 1, 6000);
  scene.add(new THREE.HemisphereLight(0xdfe9f7, 0x9c7f58, 1.15));
  sole = new THREE.DirectionalLight(0xfff0d8, 3.4); const q = grande * .42; sole.position.set(q * 1.05, q * .95, q * .22); sole.castShadow = true; sole.shadow.mapSize.set(2048, 2048);
  Object.assign(sole.shadow.camera, {left: -q * .8, right: q * .8, top: q * .8, bottom: -q * .8, near: 1, far: q * 4}); sole.shadow.bias = -.0004; sole.shadow.normalBias = q * .0012; scene.add(sole);
  controlli = new OrbitControls(camera, canvas); controlli.enablePan = false; controlli.minDistance = M.lim[0]; controlli.maxDistance = M.lim[1]; controlli.maxPolarAngle = 1.53; controlli.addEventListener('change', () => { sporco = true; });
  $('rest').onclick = () => mostra(vista, true);

  const [dati, bin] = await Promise.all([file(M.file + '.json', 'json'), file(M.file + '.bin', 'arrayBuffer')]);
  const tex = {}, L = new THREE.TextureLoader();
  await Promise.all([...new Set(Object.values(dati.mat).map(m => m.t).filter(Boolean))].map(async n => {
    const t = await insisti(() => L.loadAsync('modelli/' + n)); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); tex[n] = t;
  }));
  const mondo = new THREE.Group(); mondo.rotation.x = -Math.PI / 2; scene.add(mondo); // Blender ha l'asse Z in alto
  const mats = {};
  for (const g of dati.g) {
    const q16 = new Uint16Array(bin, g.p, g.nv * 3), pos = new Float32Array(g.nv * 3);
    for (let i = 0; i < pos.length; i++) pos[i] = g.lo[i % 3] + q16[i] / 65535 * g.sz[i % 3];
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setIndex(new THREE.BufferAttribute(g.u4 ? new Uint32Array(bin, g.i, g.nt) : new Uint16Array(bin, g.i, g.nt), 1)); geo.computeVertexNormals();
    const suolo = /^(Terreno|Suolo|Piazza|Lastricato|Recinto|Tetti del recinto|Muri di recinto|Acqua)/.test(g.o), taglia = !suolo && !g.o.startsWith('Sezione');
    const k = g.m + g.smooth + taglia, mesh = new THREE.Mesh(geo, mats[k] = mats[k] || materiale(dati.mat[g.m], tex, g.smooth, taglia));
    mesh.castShadow = !/^(Terreno|Suolo|Piazza|Lastricato|Acqua)/.test(g.o); mesh.receiveShadow = true; mondo.add(mesh); pezzi.push({g, mesh});
    if (/^(Terreno|Suolo)/.test(g.o)) { // la pianura continua fino all'orizzonte
      const p = new THREE.Mesh(new THREE.CircleGeometry(2900, 48), mesh.material); p.position.z = g.o === 'Terreno attuale' ? -1 : -.4; p.receiveShadow = false; mondo.add(p); pezzi.push({g, mesh: p});
    }
  }
  misura(); addEventListener('resize', misura); R.viste(i => mostra(i));
  tempo.oninput = scorri; mostra(1, true); $('avviso').hidden = true;
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); R.ripiego('scheda grafica interrotta'); });
  canvas.addEventListener('webglcontextrestored', () => location.reload());
  (function giro() { requestAnimationFrame(giro); if (sporco && R.visibile()) { sporco = false; disegna(); } })();
  window.__modello = {mostra, inquadra, pronto: true};
}
avvia().catch(e => R.ripiego(e.message));
