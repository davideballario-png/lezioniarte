// Misura di riferimento delle prestazioni (tappa 1 della revisione tecnica, 22/12/2026).
// Richiede playwright-core (npm i playwright-core in una cartella a parte, poi NODE_PATH=<cartella>/node_modules)
// e il Chromium dei test in %LOCALAPPDATA%/ms-playwright. Uso: node verifiche/prestazioni/giro.cjs . > risultati.json
// Misura il peso di apertura delle lezioni servendo i file locali come https://arte.test/
// uso: node misura.js <radice> [lezioni...] > risultati.json
const {chromium} = require('playwright-core');
const fs = require('fs'), path = require('path');
const ROOT = process.argv[2];
const EXE = path.join(process.env.LOCALAPPDATA, 'ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-win64/chrome-headless-shell.exe');
const LEZ = process.argv.slice(3).length ? process.argv.slice(3) :
  ['preistoria','sumeri','egitto','arte-greca','etruschi','etruschi-e-romani','arte-paleocristiana','gotico','quattrocento','cinquecento','barocco','ottocento','novecento'];
const MIME = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.glb':'model/gltf-binary','.woff2':'font/woff2','.mp4':'video/mp4','.wasm':'application/wasm'};

(async () => {
  const exe = fs.existsSync(EXE) ? EXE : fs.readdirSync(path.dirname(path.dirname(EXE))).map(d => path.join(path.dirname(path.dirname(EXE)), d, 'chrome-headless-shell.exe')).find(fs.existsSync);
  const browser = await chromium.launch({executablePath: exe});
  const out = {};
  for (const lez of LEZ) {
    const ctx = await browser.newContext({viewport: {width: 1366, height: 768}, hasTouch: true});
    const page = await ctx.newPage();
    const st = {webgl: 0, req: 0, byte: 0, tipi: {}, esterni: 0, errori: []};
    await page.route('**/*', async r => {
      const u = new URL(r.request().url());
      if (u.hostname !== 'arte.test') { st.esterni++; return r.abort(); }   // niente rete esterna: misura solo il sito
      let f = path.join(ROOT, decodeURIComponent(u.pathname));
      if (f.endsWith(path.sep) || u.pathname.endsWith('/')) f = path.join(f, 'index.html');
      if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({status: 404, body: ''});
      const body = fs.readFileSync(f), ext = path.extname(f).toLowerCase();
      st.req++; st.byte += body.length;
      const t = ext.slice(1) || 'altro'; st.tipi[t] = (st.tipi[t] || 0) + body.length;
      r.fulfill({status: 200, body, contentType: MIME[ext] || 'application/octet-stream'});
    });
    page.on('pageerror', e => st.errori.push(String(e).slice(0, 120)));
    await page.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { const c = g.call(this, t, ...a); if (c && /webgl/.test(t) && !this.__c) { this.__c = 1; window.__webgl = (window.__webgl || 0) + 1; } return c; }; });
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Performance.enable');
    const t0 = Date.now();
    await page.goto(`https://arte.test/lezioni/${lez}/`, {waitUntil: 'load', timeout: 60000}).catch(e => st.errori.push('goto ' + e.message.slice(0, 80)));
    st.loadMs = Date.now() - t0;
    await page.waitForTimeout(2500);
    const giro = await page.evaluate(async () => { const pausa = ms => new Promise(r => setTimeout(r, ms)); let uguali = 0, prima = location.hash, passi = 0; for (let i = 0; i < 400 && uguali < 4; i++) { document.dispatchEvent(new KeyboardEvent("keydown", {key: "ArrowRight", bubbles: true})); await pausa(220); passi++; if (location.hash === prima) uguali++; else { uguali = 0; prima = location.hash; } } return {passi, fine: location.hash}; });
    await page.waitForTimeout(2000);
    st.giro = giro;
    const m = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value]));
    const dom = await page.evaluate(() => {
      const imgs = [...document.images];
      return {
        img: imgs.length,
        imgCaricate: imgs.filter(i => i.complete && i.naturalWidth).length,
        imgLazy: imgs.filter(i => i.loading === 'lazy').length,
        imgSenzaAlt: imgs.filter(i => !i.hasAttribute('alt')).length,
        pixelDecodificati: Math.round(imgs.filter(i => i.complete).reduce((s, i) => s + i.naturalWidth * i.naturalHeight, 0) / 1e6),
        nodi: document.getElementsByTagName('*').length,
        canvas: document.querySelectorAll('canvas').length,
        iframe: document.querySelectorAll('iframe').length,
        video: document.querySelectorAll('video').length,
      };
    });
    out[lez] = {
      richieste: st.req, MB: +(st.byte / 1048576).toFixed(1),
      MBimmagini: +(((st.tipi.webp || 0) + (st.tipi.jpg || 0) + (st.tipi.png || 0)) / 1048576).toFixed(1),
      MBscript: +(((st.tipi.js || 0) + (st.tipi.html || 0)) / 1048576).toFixed(1),
      MBmodelli: +((st.tipi.glb || 0) / 1048576).toFixed(1),
      heapMB: +(m.JSHeapUsedSize / 1048576).toFixed(0),
      loadMs: st.loadMs, giro: st.giro, webglCreati: await page.evaluate(() => window.__webgl || 0), ...dom, esterniBloccati: st.esterni, errori: st.errori.slice(0, 3),
    };
    process.stderr.write(lez + ' ' + JSON.stringify(out[lez]) + '\n');
    await ctx.close();
  }
  await browser.close();
  console.log(JSON.stringify(out, null, 1));
})();
