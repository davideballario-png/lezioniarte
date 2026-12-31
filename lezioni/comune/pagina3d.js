/* Modelli 3D a tutta finestra dentro una lezione: la pagina <nome>-3d.html (visore arte-paleocristiana/edificio-3d.js) in un riquadro.
   Usato da Preistoria, Egitto, Arte greca, Etruschi e Romani. Il titolo e i tasti delle versioni stanno a destra, lontano dal testo della lezione. */
window.pagina3D = (file, titolo, alto = 120) => f => {
  f.dataset.modello = file.replace('.html', '');
  f.style.cssText += ';background:none;border:0;box-shadow:none';
  const css = `h1{left:auto!important;right:56px!important;top:${alto}px!important;text-align:right}#vers{right:56px!important;top:64px!important;flex-wrap:wrap;justify-content:flex-end;max-width:calc(100% - 72px)}@media(max-width:600px){#vers button{padding:0 9px}body:has(#vers button:nth-child(3)) h1{top:${alto + 40}px!important}}#load{left:auto!important;right:56px!important;top:${alto + 70}px!important}#note{right:56px!important;top:64px!important}.corto h1{display:none!important}`;
  let fr = null, oss = null;
  /* telefono con il testo aperto in basso: il modello e i suoi tasti si fermano sopra il testo */
  const misura = () => {
    if (!fr) return;
    const tp = document.getElementById('tp'), b = tp && tp.offsetWidth ? tp.getBoundingClientRect() : null;
    const h = innerWidth < 740 && b && !document.fullscreenElement && !f.matches('.fs-host,.fs-alternativa') ? b.top - 6 : 0;
    // il riquadro è fisso a tutta finestra (lim.css): qui si accorcia soltanto
    if (h > 240) { fr.style.setProperty('height', h + 'px', 'important'); fr.style.setProperty('bottom', 'auto', 'important'); }
    else { fr.style.height = '100%'; fr.style.removeProperty('bottom'); }
    try { fr.contentDocument.documentElement.classList.toggle('corto', h > 240); } catch (e) {}
  };
  return {
    enter() {
      if (fr) return;
      fr = document.createElement('iframe');
      fr.title = titolo; fr.dataset.chiaro = ''; fr.allow = 'fullscreen'; fr.allowFullscreen = true;
      fr.style.cssText = 'display:block;width:100%;height:100%;border:0';
      fr.onload = () => { try { const d = fr.contentDocument, st = d.createElement('style'); st.textContent = css; d.head.append(st); } catch (e) {} misura(); };
      fr.src = file; f.append(fr); misura();
      const tp = document.getElementById('tp');
      if (tp && window.ResizeObserver) { oss = new ResizeObserver(() => requestAnimationFrame(misura)); oss.observe(tp); oss.observe(f); }
    },
    leave() { oss?.disconnect(); oss = null; fr?.remove(); fr = null; document.body.classList.remove('dentro3d', 'fondo3d', 'prato3d'); },
    resize() {}
  };
};
{ const c = document.createElement('style'); c.textContent = 'html:root body:is(.dentro3d,.fondo3d) #tp#tp#tp{--velo:light-dark(rgba(248,243,234,.96),rgba(36,29,24,.96));background:var(--velo)!important;box-shadow:0 0 0 12px var(--velo)!important;border-radius:2px}.lim body.prato3d #limViews button{color:#fff!important;filter:drop-shadow(0 1px 2px #0009)}html:root body:has(:is(.slide.on,.slide:only-child) [data-modello$="-3d"]) #fontiTasto{bottom:62px}'; document.head.append(c); }
