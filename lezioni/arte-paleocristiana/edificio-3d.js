/* Visore dei modelli 3D costruiti in Blender (Santa Costanza, Galla Placidia, Cappella Palatina, Pantheon, Cheope, Stonehenge, Torre Eiffel, Cretto, Pompidou, Savoye, Colosseo, cupola di Firenze, cattedrale gotica, Rotonda), lo stesso di Santa Sofia: esterno, spaccato pieno, interno, pianta.
   I solidi e la luce sono calcolati in Blender (modelli/<nome>.bin); ogni pagina descrive il suo edificio in window.EDIFICIO (vedi santa-costanza-3d.js). */
{
const E3=window.EDIFICIO,MD=E3.modi||['est','spa','int','pia'],E_={spa:MD.includes('spa')},NOMI={est:'Esterno',spa:'Spaccato',int:'Interno',pia:'Pianta',...E3.nomi},T=THREE,$=i=>document.getElementById(i),{PI,sin,cos,sqrt,min,max,abs,hypot,atan2}=Math,D=PI/180,V3=(x,y,z)=>new T.Vector3(x,y,z);
/* ---------- struttura della pagina ---------- */
document.body.innerHTML=`<div id="app"><div id="v"><h1><span id="h1t"></span><small id="sub"></small></h1><div id="load"><span id="lt" data-it="Carico il modello 3D…">Carico il modello 3D…</span><i><b id="lb"></b></i></div><div class="seg" id="vers"></div><div id="labs"></div><div id="frecce" hidden><button id="fw" aria-label="Avanza">↑</button><button id="lf" aria-label="Gira a sinistra">←</button><button id="rt" aria-label="Gira a destra">→</button><button id="bw" aria-label="Indietreggia">↓</button></div></div>
<div id="bar"><div class="seg" id="modi">${MD.map(m=>`<button data-m="${m}" data-it="${NOMI[m]}">${NOMI[m]}</button>`).join('')}</div>
<div class="ctx" data-c="est"${E3.singoli?' id="parti"':''}${E3.giorni?' style="display:none"':''}><span id="girare" data-it="Trascina per ruotare, rotella o due dita per avvicinarti.">Trascina per ruotare, rotella o due dita per avvicinarti.</span><label id="smonta" for="apri" hidden><span data-it="Smonta">Smonta</span><input id="apri" type="range" min="0" max="1" step="0.01" value="0"></label>${E3.singoli?`<div class="seg" id="soli">${E3.singoli.map((n,i)=>`<button data-s="${i}" data-it="${n}">${n}</button>`).join('')}</div>`:''}</div>
<div class="ctx" data-c="spa" hidden><div class="seg" id="assi">${[['z','Longitudinale'],['x','Trasversale'],['y','Orizzontale']].map(([m,n])=>`<button data-a="${m}" data-it="${n}">${n}</button>`).join('')}</div><label for="pos"><span data-it="Taglio">Taglio</span><input id="pos" type="range" min="-34" max="34" step="0.1" value="0"><output id="po">0 m</output></label></div>
<div class="ctx" data-c="int" hidden><select id="punto"></select></div>
${E3.giorni?`<div class="ctx" id="sole"><div class="seg" id="giorni">${E3.giorni.map((g,i)=>`<button data-g="${i}" data-it="${g.n}">${g.n}</button>`).join('')}</div><label for="ora"><span data-it="Ora del giorno">Ora del giorno</span><input id="ora" type="range" min="0" max="1" step="0.004" value="0"></label></div>`:''}
<div class="ctx" data-c="pia" hidden><div class="seg" id="piani"></div></div>
<div class="end"><button class="b" id="png" hidden data-it="Salva immagine">Salva immagine</button><button class="b" id="et" aria-pressed="false" data-it="Etichette">Etichette</button><button class="b" id="inf" data-it="Misure e note">Misure e note</button></div></div></div>
<aside id="note" hidden><button class="b" id="chi" data-it="Chiudi le note">Chiudi le note</button></aside>`;
const box=$('v'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const R=new T.WebGLRenderer({antialias:true,stencil:true,alpha:true,powerPreference:'high-performance'});
R.toneMapping=T.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.setClearColor(0,0);R.shadowMap.type=T.PCFShadowMap;R.shadowMap.autoUpdate=false;
box.prepend(R.domElement);
const sc=new T.Scene,cam=new T.PerspectiveCamera(38,1,.15,900),ort=new T.OrthographicCamera(-60,60,50,-50,1,300);
const SUN=V3(...(E3.sole||[.35,.6,.72])).normalize(),sun=new T.DirectionalLight(0xffedcc,5.5);
sun.position.copy(SUN).multiplyScalar(150);sun.castShadow=true;sun.shadow.mapSize.setScalar(matchMedia('(pointer:coarse)').matches?2048:4096);Object.assign(sun.shadow.camera,{left:-E3.ombra,right:E3.ombra,top:E3.ombra,bottom:-E3.ombra,near:150-E3.ombra*1.6,far:150+E3.ombra*1.6});sun.shadow.bias=-.0004;sun.shadow.normalBias=E3.scarto??.05;sun.target.position.set(...(E3.mira||[-4,12,0]));sun.position.add(sun.target.position);sc.add(sun,sun.target);
/* testi nella lingua scelta nella lezione */
const tr=x=>{try{return parent!==window&&parent.Lingue?parent.Lingue.t(x)||x:x}catch(e){return x}};
const nodo=(q,t)=>{const e=typeof q=='string'?$(q):q;e.dataset.it=t;e.textContent=tr(t)};
/* cornice della pagina: titolo, comandi, note */
nodo('h1t',E3.titolo);$('vers').hidden=!(E3.versioni?.length>1);
if(E3.versioni)$('vers').innerHTML=E3.versioni.map((v,i)=>`<button data-v="${i+1}" data-it="${v.n}">${v.n}</button>`).join('');
$('piani').innerHTML=E3.piani.map(p=>`<button data-p="${p.y}" data-it="${p.n}">${p.n}</button>`).join('');$('piani').hidden=E3.piani.length<2;
$('note').insertAdjacentHTML('beforeend',`<h2 data-it="Misure e note">Misure e note</h2><dl>${E3.misure.map(([a,b])=>`<dt data-it="${a}">${a}</dt><dd data-it="${b}">${b}</dd>`).join('')}</dl>${E3.note.map(t=>`<p data-it="${t}">${t}</p>`).join('')}<p><a href="img/3d/crediti.txt" target="_blank" rel="noopener" data-it="Fonti">Fonti</a></p>`);
document.title=E3.titolo+' · modello 3D';for(const[i,t]of[['punto','Punto di vista'],['fw','Avanza'],['bw','Indietreggia'],['lf','Gira a sinistra'],['rt','Gira a destra']])$(i).dataset.aria=t;
const plane=new T.Plane(V3(0,0,-1),0);
/* rumore precalcolato in una texture 3D: una lettura al posto di decine di operazioni per pixel */
const NT=(()=>{const n=64,q=n-1,d=new Uint8Array(n*n*n*2);let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;const F=c=>{const g=new Float32Array(c*c*c).map(rnd),k=n/c,o=new Float32Array(n*n*n),I=[],J=[],W=[];for(let i=0;i<n;i++){const f=i/k,a=Math.floor(f),t=f-a;I.push(a%c);J.push((a+1)%c);W.push(t*t*(3-2*t))}
 let p=0;for(let z=0;z<n;z++)for(let y=0;y<n;y++){const a=(I[z]*c+I[y])*c,b=(I[z]*c+J[y])*c,e=(J[z]*c+I[y])*c,h=(J[z]*c+J[y])*c,u=W[y],w=W[z];for(let x=0;x<n;x++){const i=I[x],j=J[x],v=W[x],m=(1-v),A=g[a+i]*m+g[a+j]*v,B=g[b+i]*m+g[b+j]*v,C=g[e+i]*m+g[e+j]*v,D=g[h+i]*m+g[h+j]*v;const s=A+(B-A)*u;o[p++]=s+(C+(D-C)*u-s)*w}}return o};
 const a=F(8),b=F(16),c=F(32);for(let i=0;i<a.length;i++){d[i*2]=255*(a[i]*.55+b[i]*.28+c[i]*.17);d[i*2+1]=255*b[i]}
 const t=new T.Data3DTexture(d,n,n,n);t.format=T.RGFormat;t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t})();
const LP=[...Array(7)].map((_,i)=>new T.Vector4(...(E3.lampade[i]||[0,-99,0,0])));
const U={uP:{value:1},uG:{value:1},uFlat:{value:0},uCh:{value:1},uK:{value:1},uEnv:{value:0},uN:{value:NT},uL:{value:LP},uS:{value:SUN},uC:{value:new T.Vector4(0,0,0,1)},uW:{value:new T.Vector4(...(E3.finestre||[0,0,0,0]))},uGr:{value:new T.Vector4(...(E3.grana||[1,1,0,0]))}};

/* ---------- materiali procedurali: i numeri sono quelli di Blender ---------- */
const GL=`
varying vec3 vW,vWN,vB;varying float vM;uniform float uP,uG,uFlat;uniform vec4 uC;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
uniform float uCh,uEnv,uK;uniform mediump sampler3D uN;uniform vec4 uL[7],uW,uGr;uniform vec3 uS;
float ns(vec3 p){return texture(uN,p/16.).g;}float fb(vec3 p){return texture(uN,p/8.).r;}
/* riflessi: finestre del tamburo (uW: quota bassa, quota alta, raggio, numero) e lampade */
vec3 envI(vec3 p,vec3 d,float bl){vec3 o=vec3(0.);float sg=.62+3.8*pow(max(dot(d,uS),0.),10.);vec3 sk=mix(vec3(.80,.92,1.1),vec3(1.25,1.02,.70),clamp(sg-.62,0.,1.))*sg;
 if(uW.w>.5){float a=dot(d.xz,d.xz)+1e-5,b=dot(p.xz,d.xz),c=dot(p.xz,p.xz)-uW.z*uW.z,D=b*b-a*c;if(D>0.){vec3 h=p+d*((sqrt(D)-b)/a);float k=abs(fract(atan(h.z,h.x)*uW.w/6.2831853+.5)-.5);o+=sk*smoothstep(uW.x-bl*9.,uW.x+bl*9.,h.y)*(1.-smoothstep(uW.y-bl*9.,uW.y+bl*9.,h.y))*(1.-smoothstep(.13-bl,.17+bl*2.,k));}}
 for(int i=0;i<7;i++){vec3 l=uL[i].xyz-p;float t=dot(l,d);if(t>0.){vec3 z=p+d*t-uL[i].xyz;float k=length(z.xz)-uL[i].w,s=.10+t*t*bl*bl*.6;o+=vec3(3.4,1.9,.75)*.10/s*exp(-(k*k+z.y*z.y)/s);}}
 return o;}
float ln(float x,float w){float d=abs(fract(x-.5)-.5),a=fwidth(x);return 1.-smoothstep(w,w+a*1.2,d)*1.;}
float lf(float x,float w){float a=fwidth(x);return ln(x,w)*clamp(w*3./max(a,1e-5),0.,1.);}
float TC(vec3 p){float w=max(length(fwidth(p)),1e-5);return exp2(floor(log2(clamp(.85/w,1.5,64.))));}
vec3 corsi(vec2 q,float hh,float ll,vec3 a,vec3 b,vec3 m,float f,float g,float w){float r=floor(q.y/hh);vec2 c=vec2(q.x/ll+r*.5,q.y/hh);float id=h3(vec3(floor(c.x),r,2.));vec3 k=mix(a,b,id*.7+f*.45)*(.84+.3*g);float px=max(fwidth(q.x),fwidth(q.y));float ed=max(lf(c.y,w),lf(c.x,w*hh/ll));return mix(k,m*(.85+.3*g),ed*(1.-smoothstep(hh*.35,hh*1.2,px)*.6));}
vec3 marmo(vec2 q,float bw,float bh,vec3 a,vec3 b,vec3 v0,float g,float H){vec2 c=vec2(q.x/bw,q.y/bh),i=floor(c),k=fract(c);float mi=mod(i.x,2.)<.5?k.x:1.-k.x;float id=h3(vec3(floor(i.x/2.),i.y,3.));
 vec3 s=vec3(mi*bw,k.y*bh*.85,id*30.);float wv=fb(s*vec3(1.1,.5,1.))*2.6+s.x*.9+s.y*.25;float v=sin(wv*9.)*.5+.5,ve=smoothstep(.35,.95,v)*.6+.4*fb(s*vec3(5.,1.6,1.));vec3 o=mix(a,b,ve);o=mix(o,v0,smoothstep(.93,1.,v)*.5);o*=.9+.2*g;float ed=max(lf(c.x,.02/bw),lf(c.y,.02/bh))*(1.-H);return mix(o,vec3(.72,.69,.62),ed*.8);}
vec3 alb(int m,vec3 p,vec3 n,out float ro,out float me){ro=.85;me=0.;
 vec2 t=normalize(vec2(-n.z,n.x)+1e-5);float u=dot(p.xz,t),y=p.y;bool H=abs(n.y)>.7;float r=length(p.xz);
 if(!H&&r>1.&&abs(dot(normalize(p.xz),normalize(n.xz+1e-6)))>.9985&&uGr.w>.5)u=atan(p.z,p.x)*r;
 vec2 q=H?p.xz:vec2(u,y);float f=fb(p*.55),g=fb(p*3.1);
 if(m==0){vec3 a=uGr.z>.5?vec3(.60,.34,.22):vec3(.50,.235,.14),b=uGr.z>.5?vec3(.74,.50,.33):vec3(.70,.40,.25);vec3 c=corsi(q,uGr.x,uGr.y,a,b,vec3(.60,.50,.39),f,g,.075);float st=fb(vec3(p.x*1.3,p.y*.12,p.z*1.3));return c*mix(1.,.76,smoothstep(.52,.8,st));}
 if(m==1){vec2 k=abs(n.x)>abs(n.z)?vec2(p.z,p.x):vec2(p.x,p.z);if(uGr.w>.5&&abs(dot(normalize(p.xz+1e-5),normalize(n.xz+1e-6)))>.99)k=vec2(atan(p.z,p.x)*floor(r/2.+1.)*2.,r);float a=abs(fract(k.x/.36)-.5),e=fract(k.y/.42);vec3 c=mix(vec3(.50,.22,.13),vec3(.70,.38,.24),h3(vec3(floor(k.x/.36),floor(k.y/.42),1.))*.6+f*.5);float px=fwidth(k.x)/.36;float w=1.-smoothstep(.25,.9,px);c*=1.-w*.42*smoothstep(.2,.02,a)-w*.22*smoothstep(.16,.0,e);return c*(.86+.28*g);}
 if(m==2){vec3 c=corsi(q,.46,.95,vec3(.40,.36,.30),vec3(.60,.55,.46),vec3(.62,.58,.50),f,g,.05);return mix(c,c*vec3(.72,.70,.66),smoothstep(.45,.8,ns(p*vec3(.9,.25,.9))));}
 if(m==3){ro=.55;me=.25;vec3 c=mix(vec3(.24,.27,.30),vec3(.42,.46,.48),f*.7+g*.4);float s=lf(atan(p.z,p.x)*64./6.2831853,.05);return c*(1.-.35*s*step(1.2,r));}
 if(m==4){ro=.3;if(H)return mix(vec3(.55,.54,.52),vec3(.74,.73,.70),g);return marmo(vec2(q.x,y),.95,2.5,vec3(.42,.47,.51),vec3(.72,.73,.72),vec3(.86,.86,.84),g,0.);}
 if(m==5){ro=.34;me=.8;float te=h3(floor(p*TC(p))+.5);vec3 c=mix(vec3(.58,.38,.12),vec3(.80,.59,.23),f*.8+.25*te);if(!H){vec2 z=q/1.3,k=abs(fract(z)-.5);float an=atan(k.y,k.x),rr=length(k);float w=smoothstep(.05,.02,abs(rr-.30-.06*sin(an*8.)));c=mix(c,vec3(.13,.22,.30),w*.42);c=mix(c,vec3(.16,.30,.20),smoothstep(.12,.08,rr)*.35);}return c*(.72+.5*te);}
 if(m==6){ro=.28;if(H)return mix(vec3(.60,.46,.27),vec3(.80,.68,.47),g);return marmo(vec2(q.x,y+.05),.92,2.95,vec3(.44,.25,.10),vec3(.68,.47,.22),vec3(.80,.66,.44),g,0.)*.92;}
 if(m==7){ro=.22;vec3 c=mix(vec3(.20,.055,.065),vec3(.34,.12,.12),g);return mix(c,vec3(.62,.46,.43),smoothstep(.72,.85,ns(p*32.))*.6);}
 if(m==8){ro=.45;float a=fb(p*vec3(1.6,2.4,1.6));return mix(vec3(.58,.555,.50),vec3(.80,.77,.71),a*1.2);}
 if(m==9){ro=.3;float sz=uGr.x>.2?1.2:.8;vec2 z=p.xz/sz,i=floor(z),k=fract(z)-.5;float id=h3(vec3(i,5.));vec3 a=mix(vec3(.50,.47,.42),vec3(.70,.67,.60),g*.7+id*.35),b=mix(vec3(.30,.20,.18),vec3(.42,.32,.28),g);float c=abs(k.x)+abs(k.y),w=fwidth(z.x)+.004;vec3 o=mix(a,b,smoothstep(.93-w,.93+w,c)*.75);return o*(1.-.4*max(lf(z.x+.5,.01),lf(z.y+.5,.01)));}
 if(m==10){vec3 c=mix(vec3(.62,.58,.51),vec3(.76,.73,.66),fb(p*.35)*.6+g*.2);return mix(c,c*vec3(.90,.86,.80),smoothstep(.5,.85,fb(p*vec3(.5,.3,.5)))*.6);}
 if(m==11){ro=.45;me=.6;return vec3(.17,.12,.07)*(.7+.6*g);}
 if(m==12){ro=.28;me=.9;return vec3(.86,.60,.22);}
 if(m==13)return vec3(.95,.85,.65);
 if(m==14){ro=.35;vec3 c=mix(vec3(.27,.26,.25),vec3(.56,.52,.48),g);return mix(c,vec3(.12,.11,.11),smoothstep(.66,.8,ns(p*38.))*.6);}
 if(m==15){float a=fb(p*2.4+fb(p*3.)*1.6);return mix(vec3(.80,.38,.08),vec3(1.,.78,.36),a);}
 if(m==16){ro=.4;me=.3;float te=h3(floor(p*TC(p))+.5);vec3 c=mix(vec3(.030,.075,.20),vec3(.07,.15,.34),f+.3*te);vec2 z=q/.62,i=floor(z),k=fract(z)-.5;float an=atan(k.y,k.x),rr=length(k);c=mix(c,vec3(.80,.62,.22),smoothstep(.02,-.02,rr-.13-.08*cos(an*8.)));return c*(.7+.55*te);}
 if(m==17){ro=.28;float a=fb(p*4.+fb(p*3.)*2.);return mix(vec3(.045,.075,.065),vec3(.17,.23,.19),smoothstep(.3,.75,a));}
 if(m==18){ro=.55;float te=h3(floor(p*TC(p))+.5);return mix(vec3(.60,.55,.45),vec3(.80,.75,.64),f)*(.8+.35*te);}
 if(m==19){ro=.12;return vec3(.42,.54,.60)*(1.-.7*max(lf(q.x/.42,.07),lf(q.y/.42,.07)));}
 if(m==20){ro=.6;return vec3(.34,.22,.13)*(.75+.5*fb(p*vec3(6.,.8,6.)));}
 if(m==21){ro=.95;float a=ns(p*vec3(9.,3.,9.)),b=fb(p*vec3(.11,.5,.11));vec3 c=mix(vec3(.20,.26,.09),vec3(.37,.42,.17),b*.8+g*.35);return c*(.72+.45*a);}
 if(m==22){ro=.9;float a=fb(p*vec3(1.5,.7,1.5)),l=ns(p*5.3);vec3 c=mix(vec3(.33,.31,.27),vec3(.60,.57,.50),a*.9+g*.3);c=mix(c,vec3(.66,.66,.55),smoothstep(.60,.74,l)*.55);c=mix(c,vec3(.50,.47,.20),smoothstep(.70,.80,ns(p*3.1+7.))*.5);return c*mix(.62,1.,smoothstep(.22,.45,ns(p*vec3(3.4,1.1,3.4)+3.)));}
 if(m==23){ro=.85;float a=fb(p*2.6);vec3 c=mix(vec3(.21,.25,.30),vec3(.40,.44,.48),a*.8+g*.4);return mix(c,vec3(.58,.60,.55),smoothstep(.66,.78,ns(p*7.))*.45);}
 if(m==24){ro=.95;return mix(vec3(.70,.67,.58),vec3(.86,.84,.76),g)*(.8+.3*ns(p*7.));}
 if(m==25){ro=.9;vec3 c=corsi(q,uGr.x,uGr.y,vec3(.50,.39,.25),vec3(.72,.59,.40),vec3(.30,.22,.13),f,g,.045);return c*mix(.80,1.,smoothstep(.3,.6,fb(p*vec3(.10,.05,.10))));}
 if(m==26){ro=.5;vec3 c=corsi(q,1.45,2.6,vec3(.78,.73,.62),vec3(.90,.86,.76),vec3(.66,.60,.48),f,g,.012);return c;}
 if(m==27){ro=.95;return mix(vec3(.62,.48,.29),vec3(.80,.66,.44),fb(p*vec3(.06,.3,.06))*.8+g*.3)*(.9+.15*ns(p*2.));}
 if(m==28){ro=.5;vec3 c=mix(vec3(.36,.22,.17),vec3(.56,.38,.31),g);c=mix(c,vec3(.16,.12,.11),smoothstep(.62,.78,ns(p*21.))*.7);return c*(1.-.45*max(lf(q.x/1.6,.008),lf(q.y/1.16,.012)));}
 if(m==29){ro=.38;me=.7;vec3 c=mix(vec3(.55,.36,.12),vec3(.78,.56,.22),f*.6+g*.4);float s=lf(atan(p.z,p.x)*72./6.2831853,.06);return c*(1.-.4*s)*(1.-.22*lf(p.y/.9,.05));}
 if(m==30){ro=.95;vec3 c=mix(vec3(.30,.22,.14),vec3(.46,.35,.23),g*.6+f*.6);return c*(.85+.3*ns(p*vec3(.9,2.6,.9)));}
 if(m==31){ro=.24;vec2 z=p.xz/3.1+.5,i=floor(z),k=fract(z)-.5;bool cr=mod(i.x+i.y,2.)<.5;float d=cr?length(k):max(abs(k.x),abs(k.y)),w=fwidth(z.x)+.003,id=h3(vec3(i,9.));vec3 gi=mix(vec3(.60,.42,.20),vec3(.78,.60,.34),g),pa=mix(vec3(.62,.56,.52),vec3(.80,.76,.72),fb(p*1.7)),in_=cr?(id<.5?mix(vec3(.24,.08,.09),vec3(.36,.15,.15),g):mix(vec3(.36,.35,.34),vec3(.54,.52,.49),g)):(id<.5?mix(vec3(.36,.35,.34),vec3(.54,.52,.49),g):gi*.92);
  vec3 c=mix(in_,cr?gi:pa,smoothstep(.335-w,.335+w,d));c=mix(c,pa*.9,smoothstep(.455-w,.455+w,max(abs(k.x),abs(k.y))));return c;}
 if(m==32||m==43){ro=.8;vec3 c=mix(vec3(.10,.21,.42),vec3(.17,.31,.54),g);if(m==43)c=mix(mix(vec3(.62,.59,.53),vec3(.80,.77,.70),f),c,uK);return c;}
 if(m==33||m==42){ro=.8;vec3 c=mix(vec3(.46,.13,.085),vec3(.62,.20,.13),g);if(m==42)c=mix(mix(vec3(.62,.59,.53),vec3(.80,.77,.70),f),c,uK);return c;}
 if(m==34){ro=.6;vec2 k=abs(n.x)>abs(n.z)?vec2(p.z,p.x):vec2(p.x,p.z);float px=fwidth(k.x)/.72,w=1.-smoothstep(.25,.9,px);vec3 c=mix(vec3(.66,.62,.54),vec3(.82,.78,.70),h3(vec3(floor(k.x/.72),floor(k.y/.95),4.))*.5+f*.5);c*=1.-w*.30*smoothstep(.16,.02,abs(fract(k.x/.72)-.5))-w*.22*smoothstep(.10,.0,fract(k.y/.95));return c*(.92+.14*g);}
 if(m==35){ro=.42;return mix(vec3(.80,.71,.56),vec3(.92,.85,.72),g);}
 if(m==36){vec3 c=corsi(q,.52,1.15,vec3(.36,.29,.21),vec3(.54,.45,.33),vec3(.26,.21,.15),f,g,.05);return c*mix(.75,1.,smoothstep(.25,.6,ns(p*2.7)));}
 if(m==37){ro=.06;return mix(vec3(.05,.10,.11),vec3(.09,.16,.17),f);}
 if(m==38){ro=.6;vec3 c=corsi(q,.62,1.55,vec3(.68,.62,.51),vec3(.82,.77,.67),vec3(.48,.42,.33),f,g,.018);return c*mix(vec3(1.),vec3(.88,.80,.68),smoothstep(.45,.75,fb(p*vec3(.7,.25,.7)))*.7);}
 if(m==39){ro=.7;vec2 z=vec2(q.x/.62,fract(q.y/.72+.02));float x=abs(fract(z.x)-.5),aw=fwidth(z.x)*1.5+.01,w=1.-smoothstep(.1,.5,aw);vec3 cr=vec3(.76,.66,.48),ro_=vec3(.48,.14,.09),ne=vec3(.10,.075,.065);float pe=smoothstep(aw,-aw,abs(length(vec2(x,(z.y-.34)*.9))-.26)-.035),fo=smoothstep(aw,-aw,x-.13*sin(clamp((z.y-.22)/.5,0.,1.)*3.1416));vec3 c=mix(cr,ne,pe*w);c=mix(c,ro_,fo*w);c=mix(c,ro_,step(.84,z.y));c=mix(c,ne,step(.955,z.y)+step(z.y,.045));return mix(c,vec3(.52,.33,.23),(1.-w)*.5)*(.86+.24*g);}
 if(m==40){vec3 c=mix(vec3(.50,.23,.13),vec3(.66,.35,.21),f*.6+g*.4);return c;}
 if(m==41){ro=.8;return mix(vec3(.46,.42,.35),vec3(.60,.56,.48),f*.7+g*.3);}
 if(m==44){ro=.62;vec3 c=mix(mix(vec3(.30,.215,.14),vec3(.40,.295,.19),f*.7+g*.3),mix(vec3(.34,.115,.07),vec3(.45,.17,.10),f*.7+g*.3),uK);return c;}
 if(m>=45&&m<=48){ro=.42;vec3 c=m==45?vec3(.045,.20,.55):m==46?vec3(.05,.38,.17):m==47?vec3(.86,.58,.05):vec3(.66,.06,.045);return c*(.90+.2*f);}
 if(m==49){ro=.6;return mix(vec3(.80,.80,.78),vec3(.90,.89,.86),f)*(.96+.08*g);}
 if(m==50){ro=.10;return mix(vec3(.16,.22,.26),vec3(.30,.38,.42),fb(p*vec3(.12,.22,.12)));}
 if(m==51){ro=.92;vec3 c=mix(vec3(.66,.645,.60),vec3(.84,.825,.78),fb(p*.33)*.7+g*.3);c=mix(c,vec3(.44,.43,.39),smoothstep(.56,.80,fb(vec3(p.x*.9,p.y*.16,p.z*.9)))*(H?.35:.7));return c*(.9+.16*ns(p*4.));}
 if(m==52){ro=.9;vec3 c=corsi(p.xz,.5,.5,vec3(.36,.35,.33),vec3(.50,.48,.45),vec3(.30,.29,.27),f,g,.03);return c;}
 if(m==53){ro=.3;vec2 z=q/.42;vec2 i=floor(z),k=fract(z);float d=9.,e=9.,id=0.;for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){vec2 o=vec2(float(a),float(b));float h=h3(vec3(i+o,2.)),w=h3(vec3(i+o,7.));vec2 v=o+vec2(h,w)*.8+.1-k;float l=dot(v,v);if(l<d){e=d;d=l;id=h3(vec3(i+o,4.));}else e=min(e,l);}
  vec3 c=id<.36?vec3(.05,.14,.62):id<.64?vec3(.68,.05,.06):id<.78?vec3(.85,.56,.08):id<.9?vec3(.06,.36,.20):vec3(.72,.70,.62);float px=fwidth(z.x)+fwidth(z.y),w=1.-smoothstep(.25,1.4,px);return mix(vec3(.24,.13,.33),c*mix(.12,1.,smoothstep(.02,.10,sqrt(e)-sqrt(d))),w);}
 return vec3(.5);}`;
function mat(map){const o={side:map?T.DoubleSide:T.FrontSide};if(map)Object.assign(o,{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 const m=new T.MeshStandardMaterial(o);if(map)m.defines={...m.defines,DEC:1};
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{uT:{value:map||null}});m.userData.t=map;
 s.vertexShader='attribute float mt;attribute vec3 bk;varying vec3 vW,vWN,vB;varying float vM;\n#ifdef DEC\nattribute vec2 tuv;varying vec2 vT;\n#endif\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;vWN=normal;vM=mt;vB=bk;\n#ifdef DEC\nvT=tuv;\n#endif');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n#ifdef DEC\nvarying vec2 vT;uniform sampler2D uT;\n#endif\n'+GL)
 .replace('#include <map_fragment>',`if(dot(vW,uC.xyz)+uC.w<0.)discard;float RO,ME;
#ifdef DEC
vec4 tx=texture2D(uT,vT);float tq=TC(vW),tw=h3(floor(vW*tq)+.5);diffuseColor=vec4(tx.rgb*mix(1.,.86+.3*tw,smoothstep(20.,40.,tq)),tx.a);RO=.5;ME=.0;
#else
diffuseColor.rgb=alb(int(vM+.5),vW,normalize(vWN),RO,ME);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.76,.68),uFlat);ME*=1.-uFlat;
#endif`)
 .replace('#include <roughnessmap_fragment>','float roughnessFactor=RO;').replace('#include <metalnessmap_fragment>','float metalnessFactor=ME*.5;').replace('#include <normal_fragment_maps>',`#ifndef DEC
vec3 gN=normalize(vWN);bool GD=int(vM+.5)==5||int(vM+.5)==16;if(GD){vec3 c=floor(vW*TC(vW))+.5;vec3 j=vec3(h3(c),h3(c+17.),h3(c+31.))-.5;gN=normalize(gN+j*.30);normal=normalize((viewMatrix*vec4(gN,0.)).xyz);}
#endif`)
 .replace('#include <lights_fragment_begin>',`#include <lights_fragment_begin>
vec3 bE=vB*vB*vB*8.;float bl=dot(bE,vec3(.3,.6,.1))+1e-4;bE*=uG*pow(bl,uP-1.);bE=mix(bE,vec3(dot(bE,vec3(.3,.6,.1))),min(1.,uFlat*2.));irradiance+=bE;

{vec3 vd=normalize(vViewPosition);float fr=pow(1.-saturate(dot(normal,vd)),5.);
#ifndef DEC
int mi=int(vM+.5);vec3 ev=vec3(0.);
if(uEnv>0.&&(GD||mi==9||mi==4||mi==12||mi==16||mi==6||mi==7||mi==14)&&true){vec3 vv=normalize(vW-cameraPosition),rd=reflect(vv,gN);ev=envI(vW+gN*.05,rd,GD?.03:.05)*uEnv;ev*=smoothstep(.0,.10,bl)*.75+.25;}
if(GD||mi==12||mi==16)reflectedLight.indirectSpecular+=(ev*.95+bE*.16)*mix(diffuseColor.rgb*1.35,vec3(1.),fr);
else reflectedLight.indirectSpecular+=(ev*(.05+.6*fr)+bE*.10*fr)*(1.-RO);
#else
reflectedLight.indirectSpecular+=bE*.03*tw*tw;
#endif
}`)
 .replace('#include <emissivemap_fragment>','\n#ifndef DEC\n{int k=int(vM+.5);if(k==13)totalEmissiveRadiance=vec3(2.6,1.6,.7)*(uG>1.5?.6:1.);if(k==15)totalEmissiveRadiance=diffuseColor.rgb*uCh;if(k==19)totalEmissiveRadiance=vec3(.55,.72,.85)*diffuseColor.rgb*2.*uCh;if(k==53)totalEmissiveRadiance=diffuseColor.rgb*1.5*uCh;}\n#endif\n');};
 m.customProgramCacheKey=()=>map?'d':'m';return m;}
const M0=mat();
/* materiale minimo, che rispetta il taglio: serve per la profondità e per il riempimento della sezione */
const liscio=o=>new T.ShaderMaterial({uniforms:{uC:U.uC},colorWrite:false,vertexShader:'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec4 uC;varying vec3 w;void main(){if(dot(w,uC.xyz)+uC.w<0.)discard;gl_FragColor=vec4(1.);}',...o});

const capU={c:{value:new T.Color(0x7c3427)},k:{value:1}};
const capM=new T.ShaderMaterial({uniforms:capU,side:T.DoubleSide,stencilWrite:true,stencilRef:0,stencilFunc:T.NotEqualStencilFunc,vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
 fragmentShader:'uniform vec3 c;uniform float k;varying vec3 w;void main(){float s=(w.x+w.y+w.z)*2.2;float a=fwidth(s);float l=1.-smoothstep(.06,.06+a,abs(fract(s)-.5));vec3 o=mix(c,c*1.5+.02,l*k*clamp(.4/a,0.,1.)*.5);gl_FragColor=vec4(o,1.);\n#include <colorspace_fragment>\n}'});
const cap=new T.Mesh(new T.PlaneGeometry(400,400),capM);cap.renderOrder=2;cap.visible=false;sc.add(cap);
const stM=(side,op)=>liscio({side,depthWrite:false,depthTest:false,stencilWrite:true,stencilFunc:T.AlwaysStencilFunc,stencilFail:op,stencilZFail:op,stencilZPass:op});

/* ---------- cielo e terreno ---------- */
const sky=new T.Mesh(new T.SphereGeometry(700,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 w;void main(){float t=max(normalize(w).y,0.);gl_FragColor=vec4(mix(vec3(.93,.96,.98),vec3(.42,.60,.80),pow(t,.6)),1.);}`}));
sky.renderOrder=-1;sc.add(sky);
const ground=new T.Mesh(new T.PlaneGeometry(500,500).rotateX(-PI/2),new T.ShadowMaterial({opacity:.3}));ground.position.y=E3.suolo??-.3;ground.receiveShadow=true;sc.add(ground);const chunks=[];const shafts=new T.Group,deco=new T.Group,lines=new T.Group;sc.add(shafts,deco,lines);

/* ---------- caricamento ---------- */
async function load(){const r=await Scheda3D.scarica('modelli/'+E3.file+'.bin?v='+E3.v,q=>{$('lb').style.width=5+q*55+'%'});
 return new Uint8Array(await new Response(r.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())}
let dati=[];
/* E3.singoli = ['Tutti', a sinistra, al centro, a destra]: ogni pezzo sa a quale gruppo appartiene (c.s); i pezzi larghi del gruppo E3.dividi si tagliano in tre, gli altri (c.s = -1) spariscono quando si guarda un pezzo solo */
const lato=x=>x<-1.3?1:x>1.3?3:2,mio=c=>!(VE().via&&VE().via.includes(c.i))&&(!solo||!c.s||c.s==solo);let solo=0;
function separa(ix,pos,A){for(const c of[...chunks]){const b=c.b;if(b.max.x-b.min.x<4){c.s=lato((b.min.x+b.max.x)/2);continue}if(c.g!=E3.dividi){c.s=-1;continue}const o=c.me.geometry.index.array,P=[,[],[],[]];for(let i=0;i<o.length;i+=3)P[lato(pos[o[i]*3])].push(o[i],o[i+1],o[i+2]);
 for(const s of[1,2,3]){const g=new T.BufferGeometry;for(const k in A)g.setAttribute(k,A[k]);g.setIndex(new T.BufferAttribute(new Uint32Array(P[s]),1));const B=new T.Box3,v=V3();for(const i of P[s])B.expandByPoint(v.fromArray(pos,i*3));g.boundingBox=B;g.boundingSphere=B.getBoundingSphere(new T.Sphere);
  const n=s==1?c:{g:c.g,me:c.me.clone(),x:c.x.clone(),y:c.y.clone()};for(const q of[n.me,n.x,n.y]){q.geometry=g;if(s>1)sc.add(q)}n.b=B;n.s=s;if(s>1)chunks.push(n)}}}
function build(b){const nb=new DataView(b.buffer,b.byteOffset).getUint32(0,true);b=b.slice(4);const[nv,m,nc]=new Uint32Array(b.buffer.slice(0,12)),H=new Float32Array(b.buffer.slice(12,12+nc*32));let o=12+nc*32;const pos=new Float32Array(nv*3),nor=new Int8Array(nv*4),mt=new Uint8Array(nv*4),bk=new Uint8Array(nv*4);
 for(let c=0;c<3;c++){let p=0;for(let i=0;i<nv;i++){p=(p+(b[o+i]|b[o+nv+i]<<8))<<16>>16;pos[i*3+c]=p/(E3.q||400)}o+=nv*2}
 const d8=(a,c)=>{let p=0;for(let i=0;i<nv;i++){p=p+b[o+i]&255;a[i*4+c]=p}o+=nv};
 for(let c=0;c<3;c++)d8(nor,c);d8(mt,0);for(let c=0;c<3;c++)d8(bk,c);
 const ix=new Uint32Array(m);let hw=0;for(let i=0;i<m;i++){const d=b[o+i]|b[o+m+i]<<8|b[o+2*m+i]<<16;ix[i]=hw-d;if(!d)hw++}
 const at=(a,n)=>new T.InterleavedBufferAttribute(new T.InterleavedBuffer(a,4),n,0,false),nrm=at(nor,3),bka=at(bk,3);nrm.normalized=bka.normalized=true;const A={position:new T.BufferAttribute(pos,3),normal:nrm,mt:at(mt,1),bk:bka};
 const sa=stM(T.BackSide,T.IncrementWrapStencilOp),sb=stM(T.FrontSide,T.DecrementWrapStencilOp);let p=0;
 for(let c=0;c<nc;c++){const h=H.subarray(c*8,c*8+8),n=h[1],g=new T.BufferGeometry;for(const k in A)g.setAttribute(k,A[k]);g.setIndex(new T.BufferAttribute(ix.subarray(p,p+n),1));p+=n;g.boundingBox=new T.Box3(V3(h[2],h[3],h[4]),V3(h[5],h[6],h[7]));g.boundingSphere=g.boundingBox.getBoundingSphere(new T.Sphere);
  const me=new T.Mesh(g,M0),x=new T.Mesh(g,sa),y=new T.Mesh(g,sb);me.castShadow=me.receiveShadow=true;me.renderOrder=3;x.renderOrder=y.renderOrder=1;x.visible=y.visible=false;for(const q of[me,x,y]){q.matrixAutoUpdate=false;sc.add(q)}chunks.push({i:c,g:h[0],me,x,y,b:g.boundingBox})}if(E3.singoli)separa(ix,pos,A);const n0=o+m*3;dati=JSON.parse(new TextDecoder().decode(b.subarray(n0)));
 return{pos,nor,mt,bk,nv}}
/* ---------- mosaici: fotografie vere sulle superfici, con la luce già calcolata ---------- */
const TL=new T.TextureLoader;
function decor(){const attesa=[];const tex={};for(const d of dati){const u=d.t.includes('/')?d.t:'img/3d/'+d.t;const t=tex[u]??=(()=>{let ok;attesa.push(new Promise(r=>ok=r));const t=TL.load(u+'.webp',ok,undefined,ok);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;return t})();
  const g=new T.BufferGeometry,I=[],n=d.p.length/3,V=(a,b,c)=>V3(d.p[a*3],d.p[a*3+1],d.p[a*3+2]);let giro=false;{const a=((d.nv>>1)*(d.nu+1)+(d.nu>>1)),A=V(a),B=V(a+1).sub(A),C=V(a+d.nu+1).sub(A);giro=B.cross(C).dot(V3(d.n[a*3],d.n[a*3+1],d.n[a*3+2]))<0}
  for(let j=0;j<d.nv;j++)for(let i=0;i<d.nu;i++){const a=j*(d.nu+1)+i,b=a+1,c=a+d.nu+2,e=a+d.nu+1;I.push(...(giro?[a,c,b,a,e,c]:[a,b,c,a,c,e]))}
  for(const[k,a,s]of[['position',d.p,3],['normal',d.n,3],['tuv',d.uv,2],['bk',d.b.map(x=>x/255),3]])g.setAttribute(k,new T.Float32BufferAttribute(a,s));g.setAttribute('mt',new T.Float32BufferAttribute(new Array(n).fill(0),1));g.setIndex(I);
  const m=new T.Mesh(g,mat(t));m.material.side=T.FrontSide;m.receiveShadow=true;m.renderOrder=4;m.userData.g=d.g;deco.add(m)}
 return Promise.race([Promise.all(attesa),new Promise(r=>setTimeout(r,8000))])}
/* ---------- fasci di luce ---------- */
function mkShafts(){const P=[],F=[];const pr=(c,w,h,n)=>{const f=SUN.x*n[0]+SUN.z*n[1];if(f<.25)return;const r=[-n[1],n[0]];const q=[[-w,0],[w,0],[w,h],[-w,h]].map(([a,b])=>V3(c[0]+r[0]*a,c[1]+b,c[2]+r[1]*a));const end=p=>{let t=p.y/SUN.y;for(const[v,s,l]of[[p.z,SUN.z,-(E3.muro||15)],[p.x,SUN.x,-(E3.muro||15)]]){const k=(v-l)/s;if(k>0)t=min(t,k)}return p.clone().addScaledVector(SUN,-t)};const e=q.map(end),L=q[0].distanceTo(e[0]);for(let i=0;i<4;i++){const j=(i+1)%4;for(const[p,t]of[[q[i],0],[q[j],0],[e[j],1],[q[i],0],[e[j],1],[e[i],1]]){P.push(p.x,p.y,p.z);F.push(t)}}};
 for(const w of E3.raggi||[])pr(...w);
 if(E3.oculo){const[x,y,z,ra,rm,h]=E3.oculo,fin=p=>{let t=p.y/SUN.y;const a=SUN.x**2+SUN.z**2,b=-(p.x*SUN.x+p.z*SUN.z),c=p.x**2+p.z**2-rm*rm,k=(-b+sqrt(max(0,b*b-a*c)))/a;if(p.y-SUN.y*k>0)t=min(t,k);return p.clone().addScaledVector(SUN,-t)},Q=[...Array(41)].map((_,i)=>V3(x+ra*cos(i*PI/20),y,z+ra*sin(i*PI/20)));for(let i=0;i<40;i++){const a=Q[i],b=Q[i+1],c=fin(a),d=fin(b);for(const[p,t]of[[a,0],[b,0],[d,.6],[a,0],[d,.6],[c,.6]]){P.push(p.x,p.y,p.z);F.push(t)}}}if(!P.length)return;
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('f',new T.Float32BufferAttribute(F,1));
 const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.BackSide,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,blending:T.CustomBlending||T.AdditiveBlending,uniforms:{uC:U.uC},vertexShader:'attribute float f;varying float v;varying vec3 w;void main(){v=f;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec4 uC;varying float v;varying vec3 w;void main(){if(dot(w,uC.xyz)+uC.w<0.)discard;gl_FragColor=vec4(vec3(1.,.86,.62)*.07*(1.-v)*(1.-v*.5),0.);}'}));m.renderOrder=6;m.frustumCulled=false;shafts.add(m);shafts.m=m.material}
/* ---------- linee della pianta ---------- */
{const lm=new T.LineDashedMaterial({color:0x8c2433,dashSize:E3.pianta/60,gapSize:E3.pianta/90,depthTest:false,toneMapped:false}),so=new T.LineBasicMaterial({color:0x7a1f2b,depthTest:false,toneMapped:false});
const L=(p,m)=>{const l=new T.Line(new T.BufferGeometry().setFromPoints(p.map(a=>V3(a[0],0,a[1]))),m);l.computeLineDistances();l.renderOrder=9;lines.add(l)};
const arc=(x,z,r,a,b)=>[...Array(61)].map((_,i)=>{const t=(a+(b-a)*i/60)*D;return[x+r*cos(t),z+r*sin(t)]});
const dim=(a,b,h)=>{L([a,b],so);const k=E3.pianta/60;for(const p of[a,b])L(h?[[p[0],p[1]-k],[p[0],p[1]+k]]:[[p[0]-k,p[1]],[p[0]+k,p[1]]],so)};
E3.linee?.({L:p=>L(p,lm),arc,dim});lines.visible=false}
/* ---------- etichette ---------- */
const LAB=E3.etichette,PV=E3.punti;
$('punto').innerHTML=Object.keys(PV).map(k=>`<option value="${k}" data-it="${k}">${k}</option>`).join('');
/* ---------- stato e camera ---------- */
const VE=()=>E3.versioni?.[ver-1]||{},geo=()=>VE().g||ver,apro={k:0},CH=E3.montato?0:1;let aprT=0,aprV=null;
let ver=E3.versione||1,mode='est',ax=E3.asse||'z',piano=E3.piani[0].y,showL=false,lk={est:!!E3.nomiSubito,spa:true,int:false,pia:true},cut={z:.013,x:.013,y:E3.piani[0].y+.013,...E3.taglio},dirty=3,ready=false;
const O=Object.fromEntries(Object.entries(E3.viste).map(([k,v])=>[k,{t:V3(...v.t),y:v.y*PI,p:v.p,d:v.d}]));
const eye={p:V3(),yaw:0,pit:0,fov:68},pv={x:E3.centro[0],z:E3.centro[1],s:1};let an=null;
let testo=null;try{testo=parent!==window?parent.document.getElementById('tp'):null}catch(e){}
/* modelli da smontare: E3.pezzi = {numero del pezzo: alzata in metri} (E3.montato: il file ha i pezzi già al loro posto); ogni versione può avere gruppo (g), vista, colori, apertura iniziale e pezzi nascosti (via) */
const piede=()=>{ground.position.y=(solo?VE().appoggio:null)??E3.suolo??-.3};
function inquadra(){const v=VE(),w=v.vista;if(!w)return;const o=O.est,s=solo&&v.soli?.[solo-1];o.t.set(...(s?[s[0],s[1],0]:w.t));o.y=w.y*PI;o.p=w.p;o.d=s?s[2]:w.d;dirty=3}
function scegli(n){solo=n;inquadra();piede();R.shadowMap.needsUpdate=true}
function scelta(){const v=VE();inquadra();piede();if(E3.pezzi){const c=v.apri!=null;$('smonta').hidden=!c;$('girare').hidden=c;aprT=v.apri||0;$('apri').value=aprT;U.uK.value=v.colori?1:0}posa();dirty=3}
function muovi(){if(!E3.pezzi||apro.k==aprV)return;aprV=apro.k;for(const i in E3.pezzi){const c=chunks[i],m=c.me;m.position.y=E3.pezzi[i]*(apro.k-CH);m.updateMatrix();m.updateMatrixWorld(true)}R.shadowMap.needsUpdate=true}
const key=()=>mode=='est'?'est':mode=='spa'?ax:null;
/* gli occhi alla quota giusta anche quando cambia la versione */
function posa(){if(E3.aperto&&E3.cammina){const h=E3.cammina(eye.p.x,eye.p.z,eye.p.y,ver);if(h!=null)eye.p.y=h}}
function goP(k){salto=true;const a=PV[k];eye.p.set(a[0],a[1],a[2]);eye.yaw=atan2(a[4],a[3]);eye.pit=a[5];eye.fov=a[6]||68;posa();dirty=3}
const asp=()=>box.clientWidth/max(1,box.clientHeight);
function setCam(){const a=asp();if(mode=='pia'){const h=max(E3.pianta*.62,E3.pianta*.72/a)/pv.s;ort.left=-h*a;ort.right=h*a;ort.top=h;ort.bottom=-h;ort.position.set(pv.x,150,pv.z);ort.up.set(0,0,-1);ort.lookAt(pv.x,0,pv.z);const W=box.clientWidth,H=box.clientHeight;if(W>900&&testo?.offsetWidth)ort.setViewOffset(W,H,-W*.08,0,W,H);else ort.clearViewOffset();ort.updateProjectionMatrix();return ort}
 cam.aspect=a;if(mode=='int'){cam.fov=a<1?min(88,oc.fov*50+14):oc.fov*50;cam.near=.08;cam.position.copy(oc.p);const c=cos(oc.pit);cam.up.set(0,1,0);cam.lookAt(oc.p.x+c*cos(oc.yaw),oc.p.y+sin(oc.pit),oc.p.z+c*sin(oc.yaw))}
 else{const o=vo.k==key()?vo:O[key()],d=o.d*max(1,1.45/a);cam.fov=38;cam.near=E3.vicino||1;const c=cos(o.p);cam.position.set(o.t.x+d*c*cos(o.y),max(E3.terra??.6,o.t.y+d*sin(o.p)),o.t.z+d*c*sin(o.y));cam.lookAt(o.t)}
 /* nella lezione, con il testo aperto a sinistra, il modello si sposta un po’ a destra */
 const W=box.clientWidth,H=box.clientHeight,k=mode!='int'&&W>900&&testo?.offsetWidth?W*.07:0;if(k)cam.setViewOffset(W,H,-k,-H*.015,W,H);else cam.clearViewOffset();cam.updateProjectionMatrix();return cam}
function apply(){const s=mode=='spa',p=mode=='pia',i=mode=='int';if(testo){const B=parent.document.body.classList;B.toggle('dentro3d',i&&ready);B.toggle('fondo3d',!!E3.pieno&&!i&&ready);B.toggle('prato3d',!!E3.pieno&&mode=='est'&&ready)}box.classList.toggle('pieno',!!E3.pieno);box.classList.toggle('dark',i);$('frecce').hidden=!i;
 for(const e of document.querySelectorAll('[data-c]'))e.hidden=e.dataset.c!=mode;const pr=(q,f)=>document.querySelectorAll(q).forEach(b=>b.setAttribute('aria-pressed',f(b)));
 pr('#vers button',b=>+b.dataset.v==ver);nodo('sub',E3.versioni?E3.versioni[ver-1].s:E3.sotto);
 pr('#soli button',b=>+b.dataset.s==solo);pr('#modi button',b=>b.dataset.m==mode);pr('#assi button',b=>b.dataset.a==ax);pr('#piani button',b=>+b.dataset.p==piano);showL=lk[mode];$('et').setAttribute('aria-pressed',showL);
 const on=s||p,c=p?piano+.013:cut[ax];if(on){const k=p?'y':ax;if(k=='z'){const g=E3.girato?1:-1;plane.normal.set(0,0,g);plane.constant=-g*c}else if(k=='x'){plane.normal.set(1,0,0);plane.constant=-c}else{plane.normal.set(0,-1,0);plane.constant=c}
  cap.position.set(0,0,0);cap.position[k]=c;cap.lookAt(cap.position.clone().sub(plane.normal))}
 if(s){const r=$('pos');const[lo,hi]=E3.corsa[ax];r.min=lo;r.max=hi;r.value=c;$('po').textContent=c.toFixed(1).replace('.',',').replace('-0,0','0,0')+' m'}
 const bg=getComputedStyle($('sub')).color.match(/\d+/)[0]>128;if(on)U.uC.value.set(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant);else U.uC.value.set(0,0,0,1);
 for(const c of chunks){const v=(!c.g||c.g==geo())&&mio(c),hit=on&&v&&plane.intersectsBox(c.b);let q=v;if(on&&v&&!hit)q=plane.distanceToPoint(c.b.min)>=0;c.me.visible=q;c.x.visible=c.y.visible=hit}
 U.uCh.value=i?1:s?1.6:p?1:.35;U.uEnv.value=p||mode=='est'?0:s?.75:1;cap.visible=on;sky.visible=false;ground.visible=mode=='est';deco.visible=!p;for(const m of deco.children)m.visible=!m.userData.g||m.userData.g==geo();shafts.visible=i||s&&ax!='y';lines.visible=p;lines.position.y=p?piano+.3:0;
 capU.c.value.set(p?(bg?0xd9b7a6:0x2b1017):0x7c3427);capU.k.value=p?0:1;
 const l=E3.luce[mode];U.uP.value=l[0];U.uG.value=l[1];R.toneMappingExposure=l[2];sun.intensity=l[3];
 U.uFlat.value=p?.35:0;E3.alSole?.(mode,ver);mkLab();dirty=3}
let labs=[],largo=200;function mkLab(){largo=max(200,$('vers').offsetWidth+64);const l=!showL||!ready?[]:LAB[mode=='spa'?ax:mode=='pia'?'p'+E3.piani.findIndex(p=>p.y==piano):mode].filter(a=>(!a[4]||[].concat(a[4]).includes(ver))&&(!solo||lato(a[1])==solo));$('labs').innerHTML='';labs=l.map(a=>{const e=document.createElement('div'),q=a[1]=='q';e.className='lb'+(q?' q':'');nodo(e,a[0]);$('labs').append(e);return{e,a:a[5],w:e.offsetWidth,h:e.offsetHeight,p:q?V3(a[2],piano,a[3]):V3(a[1],mode=='pia'?piano:mode=='spa'&&ax=='y'?cut.y:a[2],a[3])}})}
const tv=V3();function putLab(c){const W=box.clientWidth,H=box.clientHeight,used=[[0,0,260,mode=='pia'?84:100],[W-largo,0,W,72]];for(const l of labs){tv.copy(l.p);if(l.a)tv.y+=l.a*(apro.k-CH);let ok=!(mode=='spa'&&ax!='y'&&plane.distanceToPoint(tv)<0);tv.project(c);const x=(tv.x+1)/2*W-l.w/2,y=(1-tv.y)/2*H-l.h/2;ok=ok&&tv.z<1&&x>2&&y>2&&x+l.w<W-2&&y+l.h<H-2&&!used.some(u=>x<u[2]+3&&x+l.w>u[0]-3&&y<u[3]+2&&y+l.h>u[1]-2);l.e.style.visibility=ok?'visible':'hidden';if(ok){used.push([x,y,x+l.w,y+l.h]);l.e.style.transform=`translate(${x|0}px,${y|0}px)`}}}
if(E3.giorni)E3.avviaSole={T,sc,sun,SUN,R,box,cam,nodo,U,$,V3,vedi:()=>mode,ridisegna:(o)=>{if(o)R.shadowMap.needsUpdate=true;dirty=max(dirty,3)},chunks,versione:()=>ver,mete:v=>goP(v),modo:m=>{mode=m;apply()},pronto:()=>ready};
const PR=min(devicePixelRatio||1,1.75);let q=1,qm=1,now=1,ema=16,cnt=0,idle=0;function size(k=1){now=k;R.setPixelRatio(PR*k);R.setSize(box.clientWidth,box.clientHeight);dirty=max(dirty,1)}
const ro=new ResizeObserver(()=>{size();if(ready)draw()});ro.observe(box);
/* movimento morbido: la vista mostrata insegue quella voluta */
const oc={p:V3(),yaw:0,pit:0,fov:1.4},vo={k:0,t:V3(),y:0,p:0,d:1};let salto=true;
function insegui(dt){const f=calm||salto?1:1-Math.exp(-dt*16);let r=0;const v=(a,k,b)=>{const e=b-a[k];a[k]+=e*f;r+=abs(e)};
 if(mode=='int'){v(oc.p,'x',eye.p.x);v(oc.p,'y',eye.p.y);v(oc.p,'z',eye.p.z);v(oc,'yaw',eye.yaw);v(oc,'pit',eye.pit);v(oc,'fov',eye.fov/50);}
 else if(mode!='pia'){const k=key(),o=O[k];if(vo.k!=k){vo.k=k;vo.t.copy(o.t);vo.y=o.y;vo.p=o.p;vo.d=o.d}v(vo.t,'x',o.t.x);v(vo.t,'y',o.t.y);v(vo.t,'z',o.t.z);v(vo,'y',o.y);v(vo,'p',o.p);v(vo,'d',o.d)}
 if(E3.pezzi){if(abs(aprT-apro.k)<.002)apro.k=aprT;else v(apro,'k',aprT)}salto=false;return r>.004}
/* prima i blocchi vicini: quelli nascosti dietro non si colorano */
/* camminando all’aperto la luce si abbassa, come fa l’occhio: E3.aperto(x,z,versione) va da 0 (stanza chiusa) a 1 */
function draw(){muovi();const c=setCam();if(mode=='int'&&E3.aperto){const a=min(1,max(0,E3.aperto(oc.p.x,oc.p.z,ver)));R.toneMappingExposure=E3.luce.int[2]*(1-a)+(E3.luce.fuori||.6)*a}for(const k of chunks)k.me.renderOrder=3+min(.9,k.b.distanceToPoint(c.position)/400);if(R.shadowMap.needsUpdate)for(const k of chunks)k.v=k.me.visible,k.me.visible=(!k.g||k.g==geo())&&mio(k);if(R.shadowMap.needsUpdate){R.render(sc,c);for(const k of chunks)k.me.visible=k.v}R.render(sc,c);putLab(c)}
/* tutto ciò che costa tempo si fa durante il caricamento: programmi, immagini, ombre, una prova di ogni vista */
async function prepara(){const m0=mode,l0={...lk},att=()=>new Promise(r=>setTimeout(r,0));R.domElement.style.visibility='hidden';
 await R.compileAsync(sc,cam);for(const t of deco.children){const u=t.material.userData.t;if(u?.image){R.initTexture(u);await att()}}
 R.shadowMap.needsUpdate=true;size(.3);for(const m of['int','spa','pia','est']){if(m=='spa'&&!E_.spa)continue;mode=m;apply();insegui(1);for(const c of chunks)c.me.frustumCulled=false;draw();await att()}
 for(const c of chunks)c.me.frustumCulled=true;
 /* quanto costa un'immagine piena: si legge un punto per aspettare davvero la scheda grafica */
 const G=R.getContext(),p=new Uint8Array(4),fine=()=>G.readPixels(0,0,1,1,G.RGBA,G.UNSIGNED_BYTE,p);mode='int';apply();size(1);draw();fine();const t0=performance.now();for(let i=0;i<2;i++){draw();fine()}const t=(performance.now()-t0)/2;
 qm=min(1,max(.4,sqrt(15/t)));q=qm;window.__costo=[t,q];mode=m0;lk=l0;salto=true;apply();insegui(1);R.domElement.style.visibility=''}
const keys=new Set;let last=0;
function walk(f,s){if(E3.cammina){const c=cos(eye.yaw),n=sin(eye.yaw),t=(x,z)=>{const y=E3.cammina(x,z,eye.p.y,ver);if(y==null)return 0;eye.p.set(x,y,z);return 1},x=eye.p.x+c*f-n*s,z=eye.p.z+n*f+c*s;t(x,z)||t(x,eye.p.z)||t(eye.p.x,z);dirty=2;return}const c=cos(eye.yaw),n=sin(eye.yaw),x=eye.p.x+c*f-n*s,z=eye.p.z+n*f+c*s;if(E3.dentro(x,z,eye.p.y,ver)){eye.p.x=x;eye.p.z=z}else if(E3.dentro(x,eye.p.z,eye.p.y,ver))eye.p.x=x;else if(E3.dentro(eye.p.x,z,eye.p.y,ver))eye.p.z=z;dirty=2}
function loop(t){requestAnimationFrame(loop);if(!ready||window.__stop)return;const el=t-last,dt=min(.05,el/1e3);last=t;if((dirty||keys.size)&&insegui(dt))dirty=max(dirty,2);const mv=dirty>1||keys.size;
 if(mv){idle=0;if(cnt++>2&&el<400){ema+=(el-ema)*.12;if(cnt%14==0){if(ema>21&&q>.4)q=max(.4,q*.86);else if(ema<17.2&&q<qm)q=min(qm,q*1.05)}}if(now-q>.03||q-now>.12)size(q)}else{if(++idle>14)cnt=0;if(now<1&&idle==14){size(1);dirty=1}}
 if(mode=='int'&&keys.size){const v=(E3.passo||4)*dt,h=k=>keys.has(k);walk(((h('w')||h('arrowup'))-(h('s')||h('arrowdown')))*v,(h('d')-h('a'))*v);eye.yaw+=(h('arrowright')-h('arrowleft'))*1.3*dt}
 if(dirty>0){dirty--;draw()}}
/* ---------- input ---------- */
const pt=new Map;let pd=0,tocco=null;box.addEventListener('pointerdown',e=>{if(e.target.closest('#note,#vers,#frecce')||E3.presa?.(e))return;box.setPointerCapture(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY,e.button]);pd=0;tocco=pt.size==1?[e.clientX,e.clientY,e.timeStamp]:null});
/* un tocco breve su un pezzo lo mostra da solo */
box.addEventListener('pointerup',e=>{const q=tocco;tocco=null;if(!E3.singoli||solo||!q||hypot(e.clientX-q[0],e.clientY-q[1])>8||e.timeStamp-q[2]>450)return;const r=box.getBoundingClientRect(),y=new T.Raycaster;y.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),setCam());
 let m=1e9,s=0;const p=V3();for(const c of chunks){if(!(c.s>0)||!c.me.visible)continue;const b=c.b.clone().translate(c.me.position);if(y.ray.intersectBox(b,p)){const d=p.distanceTo(y.ray.origin);if(d<m){m=d;s=c.s}}}if(s){scegli(s);apply()}});
for(const n of['pointerup','pointercancel'])box.addEventListener(n,e=>{pt.delete(e.pointerId);pd=0});
box.addEventListener('contextmenu',e=>e.preventDefault());
const zoom=f=>{if(mode=='int')eye.fov=min(90,max(25,eye.fov*f));else if(mode=='pia')pv.s=min(8,max(.7,pv.s/f));else{const o=O[key()];o.d=min(E3.viste.est.d*2.4,max(E3.viste.est.d*.1,o.d*f))}dirty=3};
const pan=(dx,dy)=>{if(mode=='int')return;const k=mode=='pia'?(ort.top-ort.bottom)/box.clientHeight:O[key()].d*.69/box.clientHeight;if(mode=='pia'){pv.x-=dx*k;pv.z-=dy*k}else{const o=O[key()],e=cam.matrixWorld.elements;o.t.x-=(e[0]*dx-e[4]*dy)*k;o.t.y-=(e[1]*dx-e[5]*dy)*k;o.t.z-=(e[2]*dx-e[6]*dy)*k;o.t.y=min(E3.alto,max(0,o.t.y))}dirty=3};
box.addEventListener('pointermove',e=>{const p=pt.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;
 if(pt.size==2){const[a,b]=[...pt.values()],d=hypot(a[0]-b[0],a[1]-b[1]);if(pd)zoom(pd/d);pd=d;pan(dx/2,dy/2);return}
 if(mode=='pia'||p[2]==2||e.shiftKey)return pan(dx,dy);
 if(mode=='int'){const k=eye.fov*D/box.clientHeight;eye.yaw-=dx*k*1.2;eye.pit=min(1.55,max(-1.4,eye.pit+dy*k*1.2))}else{const o=O[key()];o.y+=dx*.005;o.p=min(1.5,max(E3.basso??-.12,o.p+dy*.005))}dirty=3});
box.addEventListener('wheel',e=>{if(e.target.closest('#note'))return;e.preventDefault();zoom(Math.exp(max(-80,min(80,e.deltaY))*.0014))},{passive:false});
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k=='escape')$('note').hidden=true;if(/INPUT|SELECT/.test(e.target.tagName))return;if(mode=='int'&&/^(w|a|s|d|arrow\w+)$/.test(k)){keys.add(k);dirty=2;e.preventDefault()}});
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));addEventListener('blur',()=>keys.clear());
for(const[i,k]of[['fw','w'],['bw','s'],['lf','arrowleft'],['rt','arrowright']]){const b=$(i);b.onpointerdown=()=>keys.add(k);for(const n of['pointerup','pointerleave','pointercancel'])b.addEventListener(n,()=>keys.delete(k));b.oncontextmenu=e=>e.preventDefault();b.onclick=e=>{if(!e.detail){if(k.length>1)eye.yaw+=k=='arrowright'?.3:-.3;else walk(k=='w'?1:-1,0);dirty=3}}}
const on=(id,f)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(b){f(b.dataset);apply()}});
on('modi',d=>{mode=d.m;if(mode=='int'&&E3.montato&&E3.pezzi){aprT=VE().apri||0;$('apri').value=aprT}});on('vers',d=>{ver=+d.v;scelta();R.shadowMap.needsUpdate=true});$('apri').oninput=e=>{aprT=+e.target.value;dirty=3};if(E3.singoli)on('soli',d=>scegli(+d.s));on('assi',d=>ax=d.a);on('piani',d=>piano=+d.p);$('pos').oninput=e=>{cut[ax]=+e.target.value+.013;apply()};
$('punto').onchange=e=>goP(e.target.value);$('et').onclick=()=>{lk[mode]=!lk[mode];apply()};$('inf').onclick=()=>$('note').hidden=!$('note').hidden;if(self==top){$('png').hidden=false;$('png').onclick=()=>{size(1);draw();R.domElement.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=E3.file+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)})}}
$('chi').onclick=()=>$('note').hidden=true;
const CASA={o:Object.fromEntries(Object.entries(O).map(([k,o])=>[k,{t:o.t.clone(),y:o.y,p:o.p,d:o.d}])),pv:{...pv}};
/* comandi comuni (scheda3d.js): +, −, «Rimetti a posto» e tastiera */
Scheda3D.comandi(document.querySelector('#bar .end'),{zoom:k=>zoom(1/k),
 ruota(x,y){if(mode=='int')return false;if(mode=='pia')pan(-x*400,-y*400);else{const o=O[key()];o.y+=x;o.p=min(1.5,max(E3.basso??-.12,o.p+y))}dirty=3},
 casa(){if(mode=='int')goP($('punto').value||Object.keys(PV)[0]);else if(mode=='pia')Object.assign(pv,CASA.pv);else{const k=key(),c=CASA.o[k],o=O[k];o.t.copy(c.t);o.y=c.y;o.p=c.p;o.d=c.d;if(k=='est')inquadra()}dirty=3}});

/* ---------- lezione: tema, lingua, tasti ---------- */
const lingua=()=>{for(const e of document.querySelectorAll('[data-it]'))e.textContent=tr(e.dataset.it);for(const e of document.querySelectorAll('[data-aria]'))e.setAttribute('aria-label',tr(e.dataset.aria));let l='it',L;try{L=parent!==window&&parent.Lingue;l=L&&L.lingua||'it'}catch(e){}document.documentElement.lang=l;$('note').dir=L&&L.RTL&&L.RTL[l]?'rtl':'ltr';if(ready){mkLab();draw()}};
const tema=()=>{let h='';try{h=parent!==window?parent.document.documentElement.dataset.theme||'':''}catch(e){}if(h)document.documentElement.dataset.theme=h;else delete document.documentElement.dataset.theme;if(ready){apply();draw()}};
try{if(parent!==window){new MutationObserver(tema).observe(parent.document.documentElement,{attributes:true,attributeFilter:['data-theme']});const d=parent.document;d.addEventListener('lingue',lingua);let ot=null;if(testo){ot=new parent.ResizeObserver(()=>{dirty=max(dirty,2)});ot.observe(testo)}addEventListener('pagehide',()=>{ot&&ot.disconnect();d.removeEventListener('lingue',lingua)});
 addEventListener('keydown',e=>{if(/INPUT|SELECT/.test(e.target.tagName)||!(['PageDown','PageUp','t','T'].includes(e.key)||mode!='int'&&['ArrowRight','ArrowLeft'].includes(e.key)))return;e.preventDefault();d.dispatchEvent(new parent.KeyboardEvent('keydown',{key:e.key,bubbles:true}))})}}catch(e){}
/* ---------- avvio ---------- */
if(MD.length<2)$('modi').hidden=true;scelta();tema();lingua();goP(Object.keys(PV)[0]);apply();
(async()=>{let b;try{b=await load();build(b)}catch(e){nodo('lt','Il modello non si è caricato. Controlla la connessione.');const rb=document.createElement('button');rb.type='button';rb.className='b';rb.style.marginTop='12px';nodo(rb,'Riprova');rb.onclick=()=>location.reload();$('load').append(rb);console.error(e);try{parent.postMessage({lezioniArte:'modello-errore'},location.origin)}catch(x){}return}
 mkShafts();$('lb').style.width='75%';if(E3.versioni?.length&&E3.versione)apply();await decor();R.shadowMap.needsUpdate=true;$('lb').style.width='90%';E3.sole3d?.(E3.avviaSole);await prepara();ready=true;apply();draw();$('load').remove();
 window.__go=(m,o={})=>{mode=m;if(o.a)ax=o.a;if(o.p!=null)piano=o.p;if(o.t!=null)cut[ax]=o.t+.013;if(o.v){goP(o.v);$('punto').value=o.v}if(o.solo!=null)scegli(o.solo);if(o.apri!=null)aprT=o.apri;if(o.ver){ver=o.ver;scelta();if(o.apri!=null)aprT=o.apri;R.shadowMap.needsUpdate=true}salto=true;insegui(1);apply();draw()};window.__t=()=>{const G=R.getContext(),p=new Uint8Array(4),f=()=>{draw();G.readPixels(0,0,1,1,G.RGBA,G.UNSIGNED_BYTE,p)};f();const t=performance.now();for(let i=0;i<4;i++)f();const i=R.info.render;return[((performance.now()-t)/4).toFixed(1),'disegni',i.calls,'triangoli',i.triangles,'q',q.toFixed(2)].join(' ')};window.__rdy=1;
 requestAnimationFrame(loop)})();
}
