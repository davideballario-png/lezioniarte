// Apre le slide 3D, esce e conta i contesti WebGL ancora vivi. Uso: node verifiche/prestazioni/modelli3d.cjs . <lezione> [nonet]
// Modi: stallo (il modello non risponde mai; usare ATTESA=26000), nonet (niente visore né modelli), noglb (niente modelli), nowebgl (dispositivo senza 3D). FOTO=<prefisso> salva le schermate.
// Stessi requisiti di giro.cjs.
// Apre le slide 3D di una lezione, poi esce e controlla che i contesti WebGL vengano rilasciati.
// uso: node prova3d.js <radice> <lezione> [nonet]   (nonet = simula il fallimento dei modelli .glb)
const {chromium} = require('playwright-core');
const fs = require('fs'), path = require('path');
const [ROOT, LEZ, MODO] = process.argv.slice(2);
const EXE = path.join(process.env.LOCALAPPDATA, 'ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-win64/chrome-headless-shell.exe');
const MIME = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.glb':'model/gltf-binary','.woff2':'font/woff2'};
const pausa = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const browser = await chromium.launch({executablePath: EXE, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']});
  const ctx = await browser.newContext({viewport: {width: 1366, height: 768}, hasTouch: true});
  const page = await ctx.newPage();
  let glbMB = 0;
  await page.route('**/*', async r => {
    const u = new URL(r.request().url());
    if (u.hostname !== 'arte.test') return r.abort();
    if (MODO === 'nonet' && /\.glb$|three|viewer3d/.test(u.pathname)) return r.abort();
    if (MODO === 'noglb' && /\.glb$/.test(u.pathname)) return r.abort();
    if (MODO === 'stallo' && /\.glb$/.test(u.pathname)) return;   // la richiesta non riceve mai risposta
    let f = path.join(ROOT, decodeURIComponent(u.pathname));
    if (u.pathname.endsWith('/')) f = path.join(f, 'index.html');
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({status: 404, body: ''});
    const body = fs.readFileSync(f);
    if (f.endsWith('.glb')) glbMB += body.length / 1048576;
    r.fulfill({status: 200, body, contentType: MIME[path.extname(f)] || 'application/octet-stream'});
  });
  const errori = []; page.on('pageerror', e => errori.push(String(e).slice(0, 140)));
  if (MODO === 'nowebgl') await page.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; });
  await page.addInitScript(() => {
    window.__vivi = new Set();
    const g = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (t, ...a) {
      const c = g.call(this, t, ...a);
      if (c && /webgl/.test(t) && !this.__c) { this.__c = 1; __vivi.add(this); this.addEventListener('webglcontextlost', () => __vivi.delete(this)); }
      return c;
    };
  });
  const cdp = await ctx.newCDPSession(page); await cdp.send('Performance.enable');
  const heap = async () => Math.round((await cdp.send('Performance.getMetrics')).metrics.find(m => m.name === 'JSHeapUsedSize').value / 1048576);
  await page.goto(`https://arte.test/lezioni/${LEZ}/`, {waitUntil: 'load'});
  await pausa(1500);
  // trova le slide con un visore 3D: scorre tutto e annota dove compare .m3 o un canvas WebGL
  const slide3d = await page.evaluate(() => S.map((s, i) => JSON.stringify(s).includes('"model"') ? '#slide-' + (i + 1) : '').filter(Boolean));
  const r = {lezione: LEZ, modo: MODO || 'normale', slide3d, passi: []};
  for (const h of slide3d) {
    await page.evaluate(h => location.hash = h, h); await pausa(+process.env.ATTESA || 9000);
    const vista = await page.evaluate(() => { const r = document.querySelector('.on .lt-ripiego'), im = r && r.querySelector('img');
      return {vivi: __vivi.size, ripiego: r ? r.querySelector('p').textContent : '', foto: im ? im.getAttribute('src') : '', fotoOk: !!(im && im.complete && im.naturalWidth), testo: (document.querySelector('.on .mload') || {}).textContent || ''}; });
    r.passi.push({slide: h, ...vista, heapMB: await heap(), glbMB: +glbMB.toFixed(1)});
    if (process.env.FOTO) await page.screenshot({path: process.env.FOTO + '-' + LEZ + '-' + (MODO || 'normale') + '-' + h.slice(7) + '.png'});
  }
  await page.keyboard.press('Home'); await pausa(500);
  await page.evaluate(() => location.hash = '#slide-2'); await pausa(11000);
  r.dopoUscita = {vivi: await page.evaluate(() => __vivi.size), heapMB: await heap()};
  r.errori = errori.slice(0, 4);
  console.log(JSON.stringify(r));
  await browser.close();
})();
