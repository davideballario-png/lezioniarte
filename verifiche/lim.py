'''Dal progetto, eseguire python verifiche/lim.py con Playwright e Chromium installati.
Le risorse vengono lette dal disco. Nessuna richiesta viene inoltrata a Internet.
'''
import os,sys
from pathlib import Path
import json
INDICE=json.loads((Path(__file__).resolve().parents[1]/'dati/indice.json').read_text(encoding='utf-8'))
root=Path(os.environ.get("TEMP","."))/"lezioni-test-pw"
if root.exists():
 sys.path.insert(0,str(root))
 os.environ["PLAYWRIGHT_BROWSERS_PATH"]=str(root/"browser")
from playwright.sync_api import sync_playwright
os.chdir(Path(__file__).resolve().parents[1])
with sync_playwright() as pw:
 browser=pw.chromium.launch()
 t=browser.new_page(viewport=dict(width=1366,height=700),has_touch=True)
 import re as _re
 _pin=_re.search(r"IMPRONTA = '(\w{16})",Path('lezioni/comune/ingresso.js' if Path('lezioni/comune/ingresso.js').is_file() else root/'lezioni/comune/ingresso.js').read_text(encoding='utf-8')).group(1)
 t.add_init_script("try{localStorage.setItem('arte-ingresso','"+_pin+"')}catch(e){}")
 errors=[]
 t.on('pageerror',lambda e: errors.append(str(e)[:120]))
 t.set_default_timeout(5000)
 from urllib.parse import urlparse,unquote
 def route(r):
  u=urlparse(r.request.url)
  p=Path(unquote(u.path.lstrip('/')))
  if p.is_dir():p=p/'index.html'
  if u.hostname=='arte.test' and p.is_file() and p.resolve().is_relative_to(Path.cwd()):r.fulfill(path=p)
  else:r.abort()
 t.route('**/*',route)
 t.on('console',lambda msg:errors.append(msg.text[:110]) if msg.type=='error' and 'resource' not in msg.text else None)
 def go(key,n=4):
  t.goto('https://arte.test/lezioni/%s/'%key+('#' if key in ['cinquecento','sumeri','etruschi'] else '#slide-')+str(n),wait_until='domcontentloaded',timeout=20000)
  t.wait_for_selector('#limViews')
  t.wait_for_timeout(550)
 def act(k):t.evaluate("k=>document.querySelector('[data-command='+k+']').click()",k)
 bad=[]
 t.goto('https://arte.test/')
 t.evaluate('''() => {
   localStorage.setItem('arte-ultima','2D');
   localStorage.setItem('arte-pos-2D',JSON.stringify({id:'arte-paleocristiana',hash:'#slide-6'}));
 }''')
 t.reload()
 t.evaluate('Promise.all(Array.from(document.querySelectorAll(".vf img"), im => im.decode()))')
 # sul telefono (fino a 740 px) i sedici volti sono riquadri e la pagina può scorrere in verticale
 for w,h in [(1366,700),(1280,720),(911,467),(844,390),(390,844),(360,640),(320,568),(1920,1080)]:
  t.set_viewport_size(dict(width=w,height=h))
  assert t.locator('.volto:not(.fuori)').count()==16 and t.locator('.cl').count()==3
  assert t.evaluate('''()=>(innerWidth<=740 || document.documentElement.scrollHeight<=innerHeight) &&
   document.documentElement.scrollWidth<=innerWidth &&
   [...document.querySelectorAll('.volto:not(.fuori),.cl,#strumentiTasto,.ripresa a')].every(a=>{
     const r=a.getBoundingClientRect();return r.height>0 && r.top>=0 && (innerWidth<=740 || r.bottom<=innerHeight+1)
   })'''),(w,h)
 t.set_viewport_size(dict(width=1366,height=700))
 # scegliendo una classe cambiano solo le fasce: barra in alto e barra delle classi restano dove sono
 t.wait_for_timeout(450)
 barre="()=>[...document.querySelectorAll('.top .logo,.top .azioni,.cl')].map(x=>{const r=x.getBoundingClientRect();return [r.x,r.y,r.width]})"
 ferme=t.evaluate(barre)
 for c,n in [('prima',8),('seconda',6),('terza',8)]:
  t.locator('.cl[data-classe=%s]'%c).click()
  t.wait_for_timeout(1000)
  assert t.url.endswith('/%s/'%c) and t.locator('.volto:not(.fuori)').count()==n and t.evaluate(barre)==ferme,c
 t.locator('.logo').click()
 t.wait_for_timeout(1000)
 assert t.locator('.volto:not(.fuori)').count()==16
 for p in sorted(Path('lezioni').glob('*/index.html')):
  key=p.parent.name
  legacy=key in ('cinquecento','sumeri','etruschi')
  try:
   t.evaluate('()=>{try{localStorage.clear()}catch{}}')
   go(key,1)
   assert t.locator('#limHome').get_attribute('href')=='/'
   # totale delle slide: lezione = indice di ricerca = scheda in dati/lezioni.js (node verifiche/lezioni.mjs --aggiorna)
   tot=t.evaluate(r'''()=>{if(window.LESSON)return LESSON.slides.length;const m=document.body.innerText.match(/\b\d+\s*\/\s*(\d+)\b/);return m?+m[1]:S.length}''')
   assert tot==len(INDICE[key]),(key,'slide',tot,len(INDICE[key]))
   assert t.locator('[data-command=theme]').count()==1
   assert not t.locator('[data-command=dark],[data-command=light]').count()
   print(key,flush=True)
   t.locator('#idxb').click()
   assert t.locator('#uidx [data-i],#uidx [data-go],#idxin [data-go],#uidx .ig button').count()>0
   t.keyboard.press('Escape')
   for k in ['next','next','next','next','prev','theme','text']:act(k)
   t.wait_for_timeout(750)
   assert t.evaluate("()=>{const c=document.getElementById('ucnt')||document.getElementById('cnt');return parseInt(c.dataset.n||c.textContent,10)}")==4,t.url  # numero mostrato: le frecce saltano le deviazioni
   assert t.locator('#tp').is_visible()
   for w,h in [(1280,720),(1366,768),(1366,700),(1600,900),(1920,1080),(3840,2160),(1093,560),(911,467)]:
    t.set_viewport_size(dict(width=w,height=h))
    t.wait_for_timeout(88)
    issue=t.evaluate('''()=>{let r=document.getElementById('limViews').getBoundingClientRect();return [r.y<0||r.bottom>innerHeight||!r.height,document.documentElement.scrollWidth>innerWidth+1,document.documentElement.scrollHeight>innerHeight+1]}''')
    if any(issue):bad.append((key,w,issue))
   t.set_viewport_size(dict(width=1366,height=700))
   assert not t.locator('[data-command=image]').count()
   act('text');act('theme')
   t.wait_for_timeout(300)
   assert t.locator('#limViews').is_visible()
   assert not t.locator('#tp').is_visible()
   assert not t.locator('.lim-motion').count()
   t.wait_for_timeout(150)
  except Exception as e: bad.append((key,str(e)[:110]))
  if errors:bad.append((key,errors[:3])); errors.clear()
  print('Anomalie',len(bad),flush=True)
 print('TOTAL',len(bad),bad[:14])
 # Verifica il modello 3D e il ritorno alla stessa slide.
 go('egitto',97)
 def posizioni():
  return t.locator('#limViews button:visible').evaluate_all('''buttons=>Object.fromEntries(buttons.map(b=>{
   const r=b.getBoundingClientRect();return [b.dataset.command,[r.x,r.y,r.bottom]]
  }))''')
 prima=posizioni()
 assert 'model' not in prima
 go('egitto',98)
 dopo=posizioni()
 cubo=dopo.pop('model')
 assert prima==dopo and cubo[1]>=max(p[2] for p in prima.values()) and cubo[2]<=t.viewport_size['height']
 url=t.url
 t.locator('[data-command=model]').tap(timeout=30000)
 t.wait_for_selector('.lt-modello canvas',timeout=30000)
 t.wait_for_selector('.lt-t3d',timeout=30000)
 t.wait_for_function('''()=>{const c=document.fullscreenElement?.querySelector('canvas');
   return c && c.offsetWidth===innerWidth && c.offsetHeight===innerHeight}''',timeout=30000)
 t.locator('.lt-t3d').tap(timeout=30000)
 assert not t.locator('.lt-testo3d').is_visible()
 t.keyboard.press('t')
 assert t.locator('.lt-testo3d').is_visible()
 t.locator('.lt-modello>.fs-x:visible').tap(timeout=30000)
 t.wait_for_function('!document.fullscreenElement && !document.querySelector(".lt-t3d")',timeout=30000)
 assert t.url==url
 for key,n in [('sumeri',2),('etruschi-e-romani',6),('novecento',37),('quattrocento',97),('arte-paleocristiana',2)]:
  go(key,n)
  url=t.url
  t.locator('.lt-espandi:visible,.wmx:visible').first.tap()
  t.locator('.fs-x:visible,.mzx:visible').first.tap()
  t.wait_for_timeout(350)
  assert t.url==url and t.evaluate('!document.fullscreenElement'),key
 go('sumeri',2)
 t.evaluate("()=>{Element.prototype.requestFullscreen=()=>Promise.reject(Error('Prova rifiuto'))}")
 t.locator('.lt-espandi').first.tap()
 t.wait_for_selector('.fs-alternativa>.fs-x')
 print('fallback',t.locator('.fs-alternativa').first.bounding_box())
 t.locator('.fs-alternativa>.fs-x').tap()
 print('chiusura',t.locator('.fs-alternativa').count(),t.url,errors)
 assert not t.locator('.fs-alternativa').count()
 assert not errors,errors[:3]
 browser.close()
assert not bad