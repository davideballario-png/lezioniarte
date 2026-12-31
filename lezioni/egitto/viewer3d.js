
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

function mount(host, url, opt = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  // sui dispositivi con poca memoria (pannelli Android) si disegna a 1,5x: nitido anche in 4K, molto più leggero
  renderer.setPixelRatio(Math.min(devicePixelRatio, navigator.deviceMemory && navigator.deviceMemory <= 4 ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.prepend(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.01, 100);
  camera.position.set(0, 0.2, 4.2);
  scene.add(camera);
  /* luce: normale, oppure "museo" (luce calda radente dall'alto a sinistra, poca luce ambiente, come nelle foto) */
  const L = opt.museum ? { h: 0.1, k: 4.6, kp: [-4.4, 2.8, -2.0], kc: 0xffd6a0, hs: 0xffe6c4, hg: 0x1a120c } : { h: 1.1, k: 1.8, kp: [1.6, 2, 3], kc: 0xffffff, hs: 0xfff1dc, hg: 0x3a2a20 };
  const hemi = new THREE.HemisphereLight(L.hs, L.hg, L.h);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(L.kc, L.k);
  key.position.set(...L.kp); camera.add(key); camera.add(key.target); key.target.position.set(0, 0, -4);
  if (opt.museum) { const rim = new THREE.DirectionalLight(0xffb36b, 0.45); rim.position.set(3.2, 1.6, -7.5); camera.add(rim); camera.add(rim.target); rim.target.position.set(0, 0, -4); }
  const controls = new OrbitControls(camera, renderer.domElement);
  const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches; // niente rotazione automatica
  controls.enableDamping = true; controls.enablePan = false; controls.autoRotate = !fermo; controls.autoRotateSpeed = 1.4;
  controls.minDistance = 1.6; controls.maxDistance = 8;
  controls.addEventListener('start', () => { controls.autoRotate = false; });
  let running = false, torch = false, raf = 0, cx = .5, cy = .5, rw = 1, rh = 1, dist = 4.2;
  let released = false;
  function release(root) {
    const resources = new Set();
    root.traverse(node => {
      if (node.geometry) resources.add(node.geometry);
      for (const material of [].concat(node.material || [])) {
        resources.add(material);
        for (const v of Object.values(material)) if (v?.isTexture) resources.add(v);
      }
    });
    resources.forEach(v => v.dispose());
  }
  const onLoad = g => {
    if (released) { release(g.scene); return; }
    const o = g.scene, box = new THREE.Box3().setFromObject(o), size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
    const s = 2 / Math.max(size.x, size.y, size.z);
    o.scale.setScalar(s); o.position.copy(c).multiplyScalar(-s);
    o.traverse(m => {
      if (!m.isMesh) return;
      if (opt.pebble) m.material = new THREE.MeshStandardMaterial({ color: 0x9a5236, roughness: 0.78, metalness: 0 });
      /* materiali "senza luce" (KHR_materials_unlit, es. modelli da Sketchfab): diventano materiali che
         reagiscono alla luce, altrimenti la torcia non fa nulla */
      else if (m.material && m.material.isMeshBasicMaterial) m.material = new THREE.MeshStandardMaterial({ map: m.material.map, color: m.material.color, transparent: m.material.transparent, alphaTest: m.material.alphaTest, side: m.material.side, roughness: 0.85, metalness: 0 });
      else if (m.material) { m.material.roughness = 0.85; m.material.metalness = 0; }
    });
    scene.add(o);
    opt.onProgress && opt.onProgress(1);
  };
  new GLTFLoader().load(url, onLoad, x => { if (!released && x.total && opt.onProgress) opt.onProgress(Math.min(.99, x.loaded / x.total)); }, () => { if (released) return; const l = host.querySelector('.mload'); if (l) l.textContent = 'Non riesco a caricare il modello 3D.'; });
  function resize() {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    if (cx !== .5 || cy !== .5) camera.setViewOffset(w, h, w * (.5 - cx), h * (.5 - cy), w, h); else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    const Hv = Math.max(2 / (.96 * rh), 2 / (.96 * rw * camera.aspect)); const nd = Hv / (2 * Math.tan(16 * Math.PI / 180));
    if (Math.abs(nd - dist) > .01) { camera.position.setLength(nd); dist = nd; controls.maxDistance = nd * 2; controls.update(); }
  }
  function frame() { raf = requestAnimationFrame(frame); controls.update(); renderer.render(scene, camera); }
  function setLight(e) {
    const r = renderer.domElement.getBoundingClientRect();
    const u = (e.clientX - r.left) / r.width - .5, v = .5 - (e.clientY - r.top) / r.height;
    key.position.set(u * 7, v * 7, 0.9);
  }
  renderer.domElement.addEventListener('pointerdown', e => { if (torch) setLight(e); });
  renderer.domElement.addEventListener('pointermove', e => { if (torch && (e.buttons || e.pointerType === 'mouse')) setLight(e); });
  const observer = window.ResizeObserver && new ResizeObserver(resize);
  observer?.observe(host);
  return {
    dispose() {
      if (released) return;
      released = true;
      this.stop();
      observer?.disconnect();
      controls.dispose();
      release(scene);
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
    start() { if (released || running) return; running = true; resize(); frame(); },
    stop() { running = false; cancelAnimationFrame(raf); },
    resize,
    center(x, y, w, h) { cx = x; cy = y; rw = w || 1; rh = h || 1; resize(); },
    torch(on) {
      torch = on; controls.enabled = !on; controls.autoRotate = false;
      hemi.intensity = on ? 0.04 : L.h; key.intensity = on ? 4.2 : L.k;
      if (on) key.position.set(-3, 1.5, 0.9); else key.position.set(...L.kp);
    },
    /* tasti + e −, tastiera */
    vista(dx,dy,k){const p=camera.position,R=p.length(),t=Math.atan2(p.x,p.z)-dx,f=Math.min(3.05,Math.max(.08,Math.acos(p.y/R)-dy)),q=Math.min(controls.maxDistance,Math.max(controls.minDistance,R/k));controls.autoRotate=!1;p.set(q*Math.sin(f)*Math.sin(t),q*Math.cos(f),q*Math.sin(f)*Math.cos(t));controls.update()},
    reset() { controls.reset(); camera.position.set(0, 0.2, 4.2).setLength(dist); controls.autoRotate = !torch && !fermo; }
  };
}
window.V3D = { mount };
dispatchEvent(new Event('v3d-ready'));

