/* «Condividi con la classe»: collegamento per gli studenti, QR da inquadrare sulla LIM e «Copia link».
   Nessun servizio esterno: il QR è calcolato qui (codice QR modello 2, byte, correzione M).
   Uso: Condividi.apri({titolo, gruppo:"2B", scelte:[{etichetta, percorso:"/lezioni/egitto/", hash:"#slide-4"}]})
   Le sezioni vengono da /dati/sezioni.js. Il collegamento contiene solo sezione, pagina e slide. */
(function () {
  /* ---------- QR ---------- */
  var ECC_M = [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28];
  var BLK_M = [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49];
  function rawModules(v) {
    var r = (16 * v + 128) * v + 64;
    if (v >= 2) { var n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; }
    return r;
  }
  function dataCodewords(v) { return Math.floor(rawModules(v) / 8) - ECC_M[v] * BLK_M[v]; }
  function mul(x, y) { var z = 0; for (var i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z & 255; }
  function divisor(d) {
    var r = []; for (var i = 0; i < d - 1; i++) r.push(0); r.push(1);
    var root = 1;
    for (i = 0; i < d; i++) {
      for (var j = 0; j < d; j++) { r[j] = mul(r[j], root); if (j + 1 < d) r[j] ^= r[j + 1]; }
      root = mul(root, 2);
    }
    return r;
  }
  function remainder(data, div) {
    var r = div.map(function () { return 0; });
    data.forEach(function (b) {
      var f = b ^ r.shift(); r.push(0);
      for (var i = 0; i < r.length; i++) r[i] ^= mul(div[i], f);
    });
    return r;
  }
  function alignPos(v) {
    if (v === 1) return [];
    var n = Math.floor(v / 7) + 2, step = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2, res = [6];
    for (var p = v * 4 + 10; res.length < n; p -= step) res.splice(1, 0, p);
    return res;
  }
  function qr(text) {
    var bytes = Array.from(new TextEncoder().encode(text)), v;
    for (v = 1; v <= 40; v++) if (4 + (v < 10 ? 8 : 16) + bytes.length * 8 <= dataCodewords(v) * 8) break;
    if (v > 40) throw Error('Testo troppo lungo per il QR');
    var bits = [], push = function (val, len) { for (var i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    push(4, 4); push(bytes.length, v < 10 ? 8 : 16); bytes.forEach(function (b) { push(b, 8); });
    var cap = dataCodewords(v) * 8;
    push(0, Math.min(4, cap - bits.length)); push(0, (8 - bits.length % 8) % 8);
    for (var pad = 0xEC; bits.length < cap; pad ^= 0xEC ^ 0x11) push(pad, 8);
    var data = []; for (var i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2));
    // correzione degli errori e intreccio dei blocchi
    var nb = BLK_M[v], ec = ECC_M[v], raw = Math.floor(rawModules(v) / 8), nShort = nb - raw % nb, shortLen = Math.floor(raw / nb);
    var div = divisor(ec), blocks = [], k = 0;
    for (i = 0; i < nb; i++) {
      var dat = data.slice(k, k + shortLen - ec + (i < nShort ? 0 : 1)); k += dat.length;
      var e = remainder(dat, div); if (i < nShort) dat.push(0);
      blocks.push(dat.concat(e));
    }
    var all = [];
    for (i = 0; i < blocks[0].length; i++) for (var j = 0; j < nb; j++) if (i !== shortLen - ec || j >= nShort) all.push(blocks[j][i]);
    // matrice
    var size = v * 4 + 17, M = [], F = [];
    for (i = 0; i < size; i++) { M.push(new Array(size).fill(false)); F.push(new Array(size).fill(false)); }
    var set = function (x, y, d) { M[y][x] = d; F[y][x] = true; };
    for (i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    [[3, 3], [size - 4, 3], [3, size - 4]].forEach(function (c) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var d = Math.max(Math.abs(dx), Math.abs(dy)), xx = c[0] + dx, yy = c[1] + dy;
        if (xx >= 0 && xx < size && yy >= 0 && yy < size) set(xx, yy, d !== 2 && d !== 4);
      }
    });
    var ap = alignPos(v), na = ap.length;
    for (i = 0; i < na; i++) for (j = 0; j < na; j++) {
      if ((i === 0 && j === 0) || (i === 0 && j === na - 1) || (i === na - 1 && j === 0)) continue;
      for (var dy2 = -2; dy2 <= 2; dy2++) for (var dx2 = -2; dx2 <= 2; dx2++) set(ap[i] + dx2, ap[j] + dy2, Math.max(Math.abs(dx2), Math.abs(dy2)) !== 1);
    }
    var format = function (mask) {
      var d = (0 << 3) | mask, r = d; // M = 00
      for (var t = 0; t < 10; t++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      var b = ((d << 10) | r) ^ 0x5412, g = function (n) { return ((b >>> n) & 1) === 1; };
      for (var t2 = 0; t2 <= 5; t2++) set(8, t2, g(t2));
      set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8));
      for (t2 = 9; t2 < 15; t2++) set(14 - t2, 8, g(t2));
      for (t2 = 0; t2 < 8; t2++) set(size - 1 - t2, 8, g(t2));
      for (t2 = 8; t2 < 15; t2++) set(8, size - 15 + t2, g(t2));
      set(8, size - 8, true);
    };
    format(0);
    if (v >= 7) {
      var r = v; for (i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25);
      var vb = (v << 12) | r;
      for (i = 0; i < 18; i++) { var bit = ((vb >>> i) & 1) === 1, a = size - 11 + i % 3, b2 = Math.floor(i / 3); set(a, b2, bit); set(b2, a, bit); }
    }
    // dati a zig-zag
    var n = 0;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) for (j = 0; j < 2; j++) {
        var x = right - j, up = ((right + 1) & 2) === 0, y = up ? size - 1 - vert : vert;
        if (!F[y][x] && n < all.length * 8) { M[y][x] = ((all[n >>> 3] >>> (7 - (n & 7))) & 1) === 1; n++; }
      }
    }
    var maskFn = [
      function (x, y) { return (x + y) % 2 === 0; }, function (x, y) { return y % 2 === 0; },
      function (x) { return x % 3 === 0; }, function (x, y) { return (x + y) % 3 === 0; },
      function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; },
      function (x, y) { return x * y % 2 + x * y % 3 === 0; },
      function (x, y) { return (x * y % 2 + x * y % 3) % 2 === 0; },
      function (x, y) { return ((x + y) % 2 + x * y % 3) % 2 === 0; }];
    var applica = function (m) { for (var y = 0; y < size; y++) for (var x = 0; x < size; x++) if (!F[y][x] && maskFn[m](x, y)) M[y][x] = !M[y][x]; };
    var penalita = function () {
      var p = 0, dark = 0, x, y;
      for (y = 0; y < size; y++) for (var rx = 0, cx = 0, py = null, px = null, x2 = 0; x2 < size; x2++) {
        if (M[y][x2] === py) { rx++; if (rx === 5) p += 3; else if (rx > 5) p++; } else { py = M[y][x2]; rx = 1; }
        if (M[x2][y] === px) { cx++; if (cx === 5) p += 3; else if (cx > 5) p++; } else { px = M[x2][y]; cx = 1; }
      }
      for (y = 0; y < size - 1; y++) for (x = 0; x < size - 1; x++) { var c = M[y][x]; if (c === M[y][x + 1] && c === M[y + 1][x] && c === M[y + 1][x + 1]) p += 3; }
      // motivi simili ai quadrati di posizione (1:1:3:1:1 con quattro moduli chiari accanto)
      var conta = function (s) { var c = 0; ['10111010000', '00001011101'].forEach(function (pat) { for (var i = s.indexOf(pat); i >= 0; i = s.indexOf(pat, i + 1)) c++; }); return c; };
      for (y = 0; y < size; y++) {
        var riga = '', col = '';
        for (x = 0; x < size; x++) { riga += M[y][x] ? 1 : 0; col += M[x][y] ? 1 : 0; }
        p += 40 * (conta('0000' + riga + '0000') + conta('0000' + col + '0000'));
      }
      for (y = 0; y < size; y++) for (x = 0; x < size; x++) if (M[y][x]) dark++;
      return p + Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
    };
    var best = 0, min = Infinity;
    for (var m = 0; m < 8; m++) { applica(m); format(m); var pp = penalita(); if (pp < min) { min = pp; best = m; } applica(m); }
    applica(best); format(best);
    return M;
  }
  function svg(text) {
    var M = qr(text), s = M.length, q = 4, d = '';
    for (var y = 0; y < s; y++) for (var x = 0; x < s; x++) if (M[y][x]) d += 'M' + (x + q) + ' ' + (y + q) + 'h1v1h-1z';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (s + 2 * q) + ' ' + (s + 2 * q) + '" shape-rendering="crispEdges" role="img" aria-label="Codice QR del collegamento"><rect width="100%" height="100%" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>';
  }

  /* ---------- finestra ---------- */
  var css = '#condividi{border:0;border-radius:14px;padding:0;max-width:min(96vw,980px);width:100%;background:#fffdf9;color:#221a14;box-shadow:0 18px 60px #0008;font:16px/1.4 Archivo,system-ui,sans-serif}' +
    '#condividi::backdrop{background:#100c09b8}#condividi .cv{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:20px 28px;padding:22px 24px;align-items:start}' +
    '#condividi h2{margin:0 0 4px;font:500 26px/1.15 "Instrument Serif",Georgia,serif}#condividi p{margin:0 0 12px;color:#6c5d4f}' +
    '#condividi label{display:block;margin:10px 0 4px;font-weight:600}#condividi select,#condividi input{width:100%;box-sizing:border-box;min-height:44px;font:inherit;padding:8px 10px;border:1px solid #d3c6b2;border-radius:8px;background:#fff;color:#221a14}' +
    '#condividi .bt{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}#condividi button{min-height:44px;padding:0 18px;border-radius:8px;border:1px solid #b23f1c;background:#fff;color:#b23f1c;font:600 16px Archivo,system-ui,sans-serif;cursor:pointer}' +
    '#condividi button.pr{background:#b23f1c;color:#fff}#condividi button:focus-visible,#condividi select:focus-visible,#condividi input:focus-visible{outline:3px solid #ea7a4b;outline-offset:2px}' +
    '#condividi .qr{width:min(42vh,380px);aspect-ratio:1;background:#fff}#condividi .qr svg{width:100%;height:100%;display:block}' +
    '#condividi small{display:block;margin-top:14px;color:#6c5d4f;font-size:13px}#condividi [role=status]{min-height:1.4em;color:#25675e;font-weight:600;margin-top:8px}' +
    '@media(max-width:700px){#condividi .cv{grid-template-columns:1fr}#condividi .qr{width:min(80vw,320px);justify-self:center}}';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function apri(o) {
    var A = window.ARTE;
    if (!A) return;
    if (!document.getElementById('condividi-css')) { var st = document.createElement('style'); st.id = 'condividi-css'; st.textContent = css; document.head.append(st); }
    var old = document.getElementById('condividi'); if (old) old.remove();
    var g = A.gruppo(o.gruppo), anni = [1, 2, 3];
    var opt = '';
    anni.forEach(function (a) {
      var c = A.anni[a], nome = A.etichetta(String(a));
      opt += '<optgroup label="' + esc(nome) + '"><option value="' + a + '">Tutta la ' + esc(nome.toLowerCase()) + ' (senza sezione)</option>' +
        A.sezioniDi(c).map(function (s) { return '<option value="' + s + '">' + s + '</option>'; }).join('') + '</optgroup>';
    });
    var d = document.createElement('dialog');
    d.id = 'condividi';
    d.setAttribute('aria-labelledby', 'cv-t');
    d.innerHTML = '<div class="cv"><div><h2 id="cv-t">Condividi con la classe</h2><p>' + esc(o.titolo) + '</p>' +
      '<label for="cv-s">Sezione</label><select id="cv-s">' + opt + '</select>' +
      (o.scelte.length > 1 ? '<label for="cv-c">Che cosa</label><select id="cv-c">' + o.scelte.map(function (x, i) { return '<option value="' + i + '">' + esc(x.etichetta) + '</option>'; }).join('') + '</select>' : '') +
      '<label for="cv-l">Collegamento in modalità Studente</label><input id="cv-l" readonly>' +
      '<div class="bt"><button type="button" class="pr" id="cv-copia">Copia link</button><button type="button" id="cv-chiudi">Chiudi</button></div><div role="status" aria-live="polite"></div>' +
      '<small>Il collegamento apre la pagina in modalità Studente: senza segnalibri, schede o indicazioni del docente, e salva i progressi a parte per ogni sezione. ' +
      'Non è una protezione: Docente e Studente cambiano solo ciò che si vede.</small></div><div class="qr" aria-live="polite"></div></div>';
    document.body.append(d);
    var sel = d.querySelector('#cv-s'), cosa = d.querySelector('#cv-c'), campo = d.querySelector('#cv-l'), stato = d.querySelector('[role=status]');
    sel.value = g && sel.querySelector('option[value="' + g + '"]') ? g : (g ? g[0] : '1');
    function aggiorna() {
      var x = o.scelte[cosa ? +cosa.value : 0];
      campo.value = A.linkStudente(x.percorso, sel.value, x.hash);
      try { d.querySelector('.qr').innerHTML = svg(campo.value); } catch (e) { d.querySelector('.qr').textContent = ''; }
      stato.textContent = '';
    }
    sel.onchange = aggiorna; if (cosa) cosa.onchange = aggiorna; aggiorna();
    d.querySelector('#cv-copia').onclick = function () {
      var fatto = function () { stato.textContent = 'Collegamento copiato.'; };
      var vecchio = function () { campo.select(); try { document.execCommand('copy'); fatto(); } catch (e) { stato.textContent = 'Seleziona il collegamento e copialo.'; } };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(campo.value).then(fatto, vecchio); else vecchio();
    };
    campo.onfocus = function () { campo.select(); };
    d.querySelector('#cv-chiudi').onclick = function () { d.close(); };
    d.addEventListener('close', function () { d.remove(); });
    // i comandi delle lezioni non devono ricevere tasti e tocchi della finestra
    ['keydown', 'pointerdown', 'touchstart', 'wheel'].forEach(function (t) { d.addEventListener(t, function (e) { if (e.key !== 'Escape') e.stopPropagation(); }); });
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
    sel.focus();
  }
  window.Condividi = { apri: apri, qr: qr, svg: svg };
})();
