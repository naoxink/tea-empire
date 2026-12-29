/* Imperio del Té · Galaxia, fase 1 (cargar la última, tras escritorio.js). Se abre con la 1.ª estrella */
(()=>{
const CAJA=4e3,CAP=480,AMP=240,MAXA=10; // una caja cada 4 s (antes del multiplicador de la Tierra)
// icono, planeta, minutos, cajas, té favorito, teaware favorito, multiplicador de pago
// Para añadir un planeta, copia un bloque y ponlo AL FINAL (la partida guarda la posición).
// icono, nombre, minutos, cajas (máx. 480), té favorito, teaware favorito, pago, y en {}:
// vol: cuánto oscila · prob: opción de té · abre: ventas para descubrirlo · tes: tés celestiales (0-11) · min: duración mínima
const PL=[
['🌕','Puerto Selene',1,30,1,0,1,{vol:.05,prob:.05,abre:0,color:'#b9c4d6',tes:[0]}],
['🔴','Bazar de Marte',3,60,5,1,1,{vol:.07,prob:.07,abre:0,color:'#d9603b',tes:[1]}],
['🪐','Anillos de Saturno',5,90,3,6,1.1,{vol:.08,prob:.1,abre:2,color:'#d9b25f',tes:[2]}],
['🌌','Mercado de Orión',60,240,7,2,1.3,{vol:.11,prob:.25,abre:5,color:'#5f8fe0',tes:[5]}],
['✨','Corte de Andrómeda',480,480,8,7,1.6,{vol:.14,prob:.45,abre:10,color:'#a98bff',tes:[9]}],
['🌠','Confín del tiempo',1440,480,11,10,2.5,{vol:.18,prob:.7,abre:15,color:'#4fc7b0',tes:[11]}],
['☄️','Cinturón de cometas',15,150,4,3,1.2,{vol:.09,prob:.15,abre:4,color:'#ff8a5c',tes:[3,4]}],
['🌑','Abismo de Nix',120,300,9,11,1.45,{vol:.12,prob:.3,abre:7,color:'#7a6cff',tes:[7,8]}],
['🌋','Forjas de Vulcano',720,480,6,4,1.9,{vol:.15,prob:.55,abre:12,color:'#e0483a',tes:[10],min:600}],
['🧊','Glaciar de Eris',960,480,2,5,2.1,{vol:.16,prob:.6,abre:18,color:'#8fd3e8',tes:[6],min:600}]];

const ORDEN=PL.map((_,i)=>i).sort((a,b)=>PL[a][2]-PL[b][2]);
// cada té celestial solo se consigue en su planeta
const TEC=['Rocío de Selene','Niebla de Orión','Hoja de cometa','Flor de púlsar','Cosecha del eclipse','Primera infusión','Brote de Andrómeda','Escarcha de Plutón','Ámbar de supernova','Néctar de cuásar','Humo del horizonte','Té del último sol'];
const DE=PL.map(p=>p[7].tes||[]);
const tengo=n=>!!(s.cel&&s.cel.col&&s.cel.col[n]);
const N=120,MIN=30,VOL=PL.map(p=>p[7].vol),PROB=PL.map(p=>p[7].prob);
const EV=[['Tormenta solar',-1],['Piratas en el cinturón',-1],['Plaga en la bodega',-1],['Fiebre del té en Orión',1],['Atajo por un agujero de gusano',1],['Subasta imperial',1]];
const MODO=[[0,'Vendo yo'],[1,'Vender al llegar'],[1.25,'Esperar a ×1,25'],[1.5,'Esperar a ×1,5']];

const G0=()=>{const g=s.gal||(s.gal={b:120,t:Date.now(),sh:[],rep:{},te:1,wa:0,modo:1});return g};
const nAmp=()=>G0().alm||0,cap=()=>CAP+AMP*nAmp(),precioAmp=()=>Math.round(40*(nAmp()+1)**1.6);
// monumentos galácticos: id, icono, nombre, efecto, coste
const MG=[['dq','🛰️','Dique orbital','+1 nave',3000],['cn','🌀','Condensador estelar','Las cajas llegan un 50 % más rápido',6000],['ex','📜','Licencia exprés','Vende desde el 10 % del viaje',10000],['cg','🏛️','Consorcio galáctico','Todos los planetas pagan +50 %',20000]];
const tieneM=k=>!!(G0().mn||{})[k],minimo=()=>tieneM('ex')?12:MIN;
const huecos=()=>(tieneM('dq')?1:0)+((s.am&&s.am.up.nave)?1:0)+2+((s.cel&&s.cel.up&&s.cel.up.mu)||0);
const precio=(p,t)=>1+.45*Math.sin(t/24e4+p*2.1)+.25*Math.sin(t/9e4+p*5);
const xp=v=>'×'+v.toFixed(2).replace('.',',');
const nivel=p=>Math.min(10,Math.floor(Math.sqrt((G0().rep[p]||0)/3)));
const tiempo=ms=>{const x=Math.max(0,Math.ceil(ms/1e3)),h=Math.floor(x/3600),m=Math.floor(x%3600/60);return h?h+' h '+m+' min':mmss(x)};
// solo puedes cargar lo que tienes en la Tierra (el primer té y el bambú, siempre)
const tes=()=>TEA.map((_,i)=>i).filter(i=>i===1||(i>1&&s.n[i]>0));
const wares=()=>WARE.map((_,j)=>j).filter(j=>j===0||s.n[NT+j]>0);
const puesto=p=>(G0().po||{})[p]||0,precioPo=p=>Math.round(50*PL[p][6]*1.5**puesto(p));
function bonus(p,te,wa){return PL[p][6]*(tieneM('cg')?1.5:1)*(1+Math.sqrt(PL[p][2])/8)*(1+.1*puesto(p))*(te===PL[p][4]?1.5:1)*(wa===PL[p][5]?1.5:1)*(1+.03*(te-1+wa))*(1+.05*nivel(p))}
const paga=(q,v)=>Math.max(1,Math.round(q.n/40*v*bonus(q.p,q.te,q.wa)));

const mc=()=>s.cel||{};
const mej=k=>(mc().up||{})[k]||0;
const seguro=v=>Math.max([0,.6,.7,.8][mej('sg')],v);
const aviso=(C,k)=>(mej('an')?C.ant:C.nota)[k];
const viaje=p=>Math.max((PL[p][7].min||0)*6e4,PL[p][2]*6e4*(1-.1*((mc().up||{}).ve||0))*((mc().mo||{}).far?.75:1));
const ritmo=()=>{const r=Math.min(1,Math.log10((cache.cps||0)+1)/Math.max(1,Math.log10((s.pk||0)+1)));return (.7+.6*r**3)*(tieneM('cn')?1.5:1)};
function carga(p){let m;tes().forEach(te=>wares().forEach(wa=>{const v=bonus(p,te,wa);if(!m||v>m.v)m={te,wa,v}}));return m}
function bodega(){const g=G0(),now=Date.now(),t=g.b+Math.max(0,now-g.t)/CAJA*ritmo(),r=[0,30,20,10][mej('rc')];
 if(r&&t>cap()){g.sob=(g.sob||0)+Math.min(cap(),t-cap());const es=Math.floor(g.sob/r);
  if(es){g.sob-=es*r;s.cel.es=(s.cel.es||0)+es}}
 g.b=Math.min(cap(),t);g.t=now}
function enviar(p){const g=G0(),P=PL[p];bodega();
 if(g.sh.length>=huecos()||g.b<P[3])return;
 const{te,wa}=carga(p);
 g.b-=P[3];g.sh.push({id:Date.now()+Math.random(),p,te,wa,n:P[3],ini:Date.now(),fin:Date.now()+viaje(p),modo:g.modo,k:0});fix(g.sh[g.sh.length-1]);
 save();pinta()}
const PC={};
function fix(q){if(!q.seed){q.seed=1+Math.floor(Math.random()*2e9);q.base=precio(q.p,q.ini);q.auto=q.modo===1;q.up=q.modo>1?q.modo:0;q.dn=0;q.k=0}return q}
// sale de una semilla: avanza igual con el juego cerrado
function curva(q){if(PC[q.seed])return PC[q.seed];
  const rn=mb(q.seed),vol=VOL[q.p],ev={},v=[q.base],nota=[],ant=[];
 for(let n=0;n<3;n++){const k=20+Math.floor(rn()*95),e=EV[Math.floor(rn()*EV.length)];ev[k]=e;
  const r='Se rumorea: '+e[0].toLowerCase(),oye=rn()<.6;
  for(let j=k-20;j<k;j++){ant[j]=ant[j]||r;if(oye&&j>=k-8)nota[j]=r}
  for(let j=k;j<k+10;j++)nota[j]=ant[j]=e[0]+(e[1]>0?' ▲':' ▼')}
 let x=0;for(let i=1;i<=N;i++){x+=(rn()-.5)*2*vol-.02*x+(ev[i]?ev[i][1]*(vol*3+.15):0);x=Math.max(Math.log(.3),Math.min(Math.log(4),x));v.push(q.base*Math.exp(x))}
 return PC[q.seed]={v,nota,ant}}
const idx=q=>Math.max(0,Math.min(N,Math.floor((Date.now()-q.ini)/(q.fin-q.ini)*N)));
function vender(q,k){const g=G0(),i=g.sh.indexOf(q);if(i<0||k<minimo())return;
 const v=seguro(curva(q).v[k]),es=paga(q,v),c=s.cel||(s.cel={});
 g.sh.splice(i,1);c.es=(c.es||0)+es;c.col=c.col||{};
 g.rep[q.p]=(g.rep[q.p]||0)+(PL[q.p][2]<=5?2:1);
 let m=PL[q.p][1]+': vendido a '+xp(v)+', +'+es+' esencia';
 const faltan=DE[q.p].filter(n=>!c.col[n]);
 if(faltan.length&&Math.random()<PROB[q.p]*(1+.2*mej('br'))*k/N*Math.min(1.5,v)){c.col[faltan[0]]=1;m+=' y un té nuevo: '+TEC[faltan[0]]}
 toast(m);calc();save()}
function repetir(q){const g=G0(),P=PL[q.p];bodega();
 if(!(mc().mo||{}).obs||g.obs===0||g.b<P[3]||g.sh.length>=huecos())return;
 g.b-=P[3];g.sh.push({p:q.p,te:q.te,wa:q.wa,n:q.n,modo:q.modo,id:Date.now()+Math.random(),ini:Date.now(),fin:Date.now()+viaje(q.p),seed:1+Math.floor(Math.random()*2e9),base:precio(q.p,Date.now()),auto:q.auto,up:q.up,dn:q.dn,k:0});save()}
// órdenes automáticas: revisa lo recorrido desde la última vez, también con el juego cerrado
function ordenes(){G0().sh.slice().forEach(q=>{fix(q);const C=curva(q),ya=idx(q);
 for(let k=Math.max(minimo(),q.k||0);k<=ya;k++){const v=C.v[k];if((q.up&&v>=q.up)||(q.dn&&v<=q.dn)||(k===N&&q.auto)){vender(q,k);repetir(q);return}}
 q.k=ya})}

const css=document.createElement('style');css.textContent=`
#cel .row:has([data-x^="s"]),#cel h3:has(+.row>[data-x^="s"]),#cel h3:first-of-type,#cel h3:first-of-type+.hint{display:none}
#gx .fly{background:radial-gradient(1px 1px at 20% 15%,#fff,transparent 2px),radial-gradient(1px 1px at 75% 60%,#fff,transparent 2px),linear-gradient(#14123a,#2b1f52);color:#eee9ff;border:1px solid #c9a0ff80;border-radius:10px;padding:8px;margin-bottom:6px}
#gx .fly.ok{border-color:#f0d9a0;box-shadow:0 0 10px -2px #f0d9a0}#gx .fh{display:flex;white-space:nowrap;font-variant-numeric:tabular-nums;justify-content:space-between;gap:8px}#gx .fh .gsube{color:#8ff0c8}#gx .fh .gbaja{color:#ff9d9d}
#gx svg{display:block;width:100%;height:40px;margin:2px 0}#gx .fly .bar{height:4px;margin:2px 0;background:#ffffff1f}#gx .fly .bar i{background:linear-gradient(90deg,#7c5cd6,#f0d9a0)}
#gx .fly small{display:block;font-size:12px;color:#bdb4e0}#gx .fly .av{color:#f0d9a0}
#gx .ord{display:flex;gap:6px;margin-top:6px}#gx .ord select{flex:1;min-width:0;padding:5px;background:#14123a;color:#eee9ff;border-color:#c9a0ff80}#gx .ord button{min-height:34px;flex:none;border:0;border-radius:8px;padding:0 10px;background:#c9a0ff;color:#14123a;font-weight:700;font-size:13px}#gx .ord button:disabled{background:#ffffff1f;color:#bdb4e0}
#cau,#cel .hint:has(+#cau){display:none}
#gx .pls{display:grid;gap:6px;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));align-items:start}
#gx .pl{background:linear-gradient(110deg,color-mix(in srgb,var(--c,#666) 35%,#14123a),#14123a 70%);color:#eee9ff;border:1px solid color-mix(in srgb,var(--c,#666) 60%,transparent);border-radius:10px;padding:6px 8px}
#gx .pl.ab{box-shadow:0 0 12px -3px var(--c)}#gx .pl.off{border-style:dashed}#gx .pl.off .orb{filter:grayscale(1);opacity:.6}
#gx .pl .cab{display:flex;align-items:center;gap:8px;color:#eee9ff}
#gx .orb{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-size:19px;background:radial-gradient(circle at 35% 30%,color-mix(in srgb,var(--c,#666) 75%,#fff),#14123a 80%)}
#gx .pm{flex:1;min-width:0}#gx .pm b{display:block;font-size:14px}#gx .pm em{font-style:normal;color:#f0d9a0;font-size:12px}
#gx .pl small{display:block;font-size:12px;color:#bdb4e0}
#gx .pr{flex:none;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}#gx .pr.gsube{color:#8ff0c8}#gx .pr.gbaja{color:#ff9d9d}
#gx .falta{display:flex;align-items:center;gap:8px;margin-top:4px}#gx .falta .bar{flex:1;height:4px;margin:0;background:#ffffff1f}#gx .falta .bar i{background:#f0d9a0}
#gx .env{margin-top:6px}
#gx{grid-column:1/-1}
#gx h3{font:600 15px var(--sf);margin:18px 0 6px}
#gx .paso{background:var(--no);border-left:3px solid var(--am);border-radius:8px;padding:10px;font-weight:600}
#gx .c{border:1px solid var(--bd);border-radius:10px;padding:10px;margin-bottom:8px}
#gx .c.ok,#gx .c.ab{border-color:var(--jd);box-shadow:0 0 0 1px var(--jd)}
#gx .c small{display:block;color:var(--mu);font-size:13px}
#gx .cab{display:flex;gap:10px;align-items:center;width:100%;border:0;background:none;padding:0;text-align:left}
#gx label{display:block;margin-top:10px;font-size:13px;font-weight:600}
#gx select{font:inherit;font-size:16px;color:var(--ink);background:var(--cd);border:1px solid var(--bd);border-radius:8px;padding:8px;width:100%}
#gx .go{width:100%;margin-top:10px;padding:12px;border:1px solid var(--jd);background:var(--jd);color:var(--cd);border-radius:8px;font-weight:700}
#gx .go:disabled{background:none;color:var(--mu);border-color:var(--bd)}
#gx .lk{width:100%;margin-top:10px;border:1px solid var(--bd);background:none;border-radius:8px;padding:10px;text-align:left}
#gx details{margin-top:12px;font-size:13px}#gx summary{font-weight:600;cursor:pointer}
#gx .bar{height:8px;background:var(--no);border-radius:4px;overflow:hidden;margin:6px 0}#gx .bar i{display:block;height:100%;background:var(--jd)}
#gx .c.off{border-style:dashed}#gx .c.off .e{filter:grayscale(1);opacity:.6}#gx .c.off .bar i{background:var(--am)}#gx .cab:disabled{cursor:default;color:var(--ink)}
#gx .pz{display:inline-block;margin-top:4px;padding:2px 8px;border-radius:999px;color:#fff;font-size:13px;font-weight:700;background:#c23b3b}#gx .pz.gsube{background:#1c7f49}
#nv.gm [data-t=h],#nv.gm [data-t="t w"],#nv.gm [data-t=u],#nv:not(.gm) [data-t=gx],#nv:not(.gm) [data-t=cel]{display:none!important}
#nv.gm [data-t=cel]{display:block!important}
body.gm :is(#gl,#guide,#by,#mix-status){display:none!important}
#gx .pl .cab,#gx .pl .cab b{color:#eee9ff!important}
#gx .fly.ok{border:2px solid #f0d9a0;animation:lista 1.4s ease-in-out infinite alternate}
#gx .fly .lista{color:#f0d9a0;font-size:13px}
#gx .fly.ok .ord button{flex:1;min-height:44px;background:#f0d9a0}
@keyframes lista{from{box-shadow:0 0 4px #f0d9a0}to{box-shadow:0 0 16px #f0d9a0}}
@media(prefers-reduced-motion:reduce){#gx .fly.ok{animation:none}}
@media(min-width:900px){body.gm main>#h{display:none!important}body.gm main>:is(#gx,#cel,#e,#a,#c,#chp){grid-column:1/-1!important}main>#gx{grid-column:2/-1}}`;
document.head.appendChild(css);
const sec=document.createElement('section');sec.className='p';sec.id='gx';sec.hidden=true;
sec.innerHTML='<h2>Galaxia <small id="gxE"></small></h2><div id="gxB"></div><details><summary>Cómo funciona</summary><p>Tu bodega se llena sola de cajas. Envías cajas a un planeta, la nave carga sola tu mejor té y teaware, viaja y al vender ganas esencia ✨.</p><p>Ganas más si tienes en la Tierra lo que le gusta al planeta y si vendes con el precio alto. Cada venta mejora tu reputación allí y abre planetas nuevos.</p></details><button type="button" class="lk" id="gxC">✨ Gastar esencia en mejoras</button>';
$('main').prepend(sec);
const cuerpo=sec.querySelector('#gxB');
const COLOR=PL.map(p=>p[7].color);
const ABRE=PL.map(p=>p[7].abre); // ventas necesarias para abrir cada planeta
const ventas=()=>Object.entries(G0().rep).reduce((a,[p,r])=>a+Math.ceil(r/(PL[p][2]<=5?2:1)),0);
let html='',abierto=-1,verPo=false;
const opts=(a,sel)=>a.map(o=>'<option value="'+o[0]+'"'+(o[0]===sel?' selected':'')+'>'+o[1]+'</option>').join('');
const dur=m=>{const x=Math.round(m*60),h=Math.floor(x/3600),mi=Math.floor(x%3600/60),se=x%60;
 return h?h+' h'+(mi?' '+mi+' min':''):mi?mi+' min'+(se?' '+se+' s':''):se+' s'};
const nivelP=(v,sube)=>'<span class="pz'+(sube?' gsube':'')+'">'+(sube?'▲ Sube':'▼ Baja')+' · '+xp(v)+(v>=1.25?' alto':v<=.75?' bajo':'')+'</span>';
const barra=r=>'<div class="bar"><i style="width:'+Math.floor(Math.max(0,Math.min(1,r))*100)+'%"></i></div>';

const sel=(k,i,cur,o,label)=>'<select data-o="'+k+'" data-i="'+i+'" aria-label="'+label+'"><option value="0">'+label+': no</option>'+o.map(x=>'<option value="'+x+'"'+(cur===x?' selected':'')+'>'+label+' '+xp(x)+'</option>').join('')+'</select>';
function grafica(q,k){const C=curva(q),y=m=>(48-Math.log(Math.max(.1,m)/.1)/Math.log(80)*46).toFixed(1),ln=(m,c)=>'<path d="M0 '+y(m)+'H120" stroke="'+c+'" stroke-dasharray="3 3" fill="none" vector-effect="non-scaling-stroke"/>';
 return'<svg viewBox="0 0 120 50" preserveAspectRatio="none" aria-hidden="true">'+ln(1,'#8886')+(q.up?ln(q.up,'#1c7f49'):'')+(q.dn?ln(q.dn,'#c23b3b'):'')+'<polyline fill="none" stroke="#f0d9a0" stroke-width="2" vector-effect="non-scaling-stroke" points="'+C.v.slice(0,k+1).map((m,i)=>i+','+y(m)).join(' ')+'"/></svg>'}
function nave(q,i,now){const P=PL[q.p],C=curva(q),k=idx(q),v=C.v[k],ya=k>=N,sube=k>0&&v>=C.v[k-1],vis=C.v.slice(0,k+1),p=Math.min(100,(now-q.ini)/(q.fin-q.ini)*100);
 return'<div class="fly'+(ya?' ok':'')+'"><div class="fh"><b>'+P[0]+' '+P[1]+'</b><strong class="'+(v>=1?'gsube':'gbaja')+'">'+xp(v)+' '+(sube?'▲':'▼')+'</strong></div>'+grafica(q,k)+'<div class="bar"><i style="width:'+p+'%"></i></div><small>'+(ya?'<b class="lista">✓ Lista para vender</b>':tiempo(q.fin-now))+' · máx. '+xp(Math.max(...vis))+' · mín. '+xp(Math.min(...vis))+(q.auto?' · auto':'')+'</small>'+(!ya&&aviso(C,k)?'<small class="av">⚠ '+aviso(C,k)+'</small>':'')+'<div class="ord">'+(ya?'':sel('up',i,q.up,[1.25,1.5,2,2.5,3],'Máx.')+sel('dn',i,q.dn,[.5,.8,1],'Mín.'))+'<button data-v="'+i+'"'+(k<minimo()?' disabled':'')+'>'+(k<minimo()?'🔒 '+(minimo()/N*100)+' %':'Vender '+paga(q,seguro(v))+' ✨')+'</button></div></div>'}
function pinta(){if(!s.as)return;const g=G0(),now=Date.now();bodega();
 $('#gxE').textContent='✨ '+f((s.cel&&s.cel.es)||0)+' esencia';
 if(sec.contains(document.activeElement)&&document.activeElement.tagName==='SELECT')return;
 const libre=g.sh.length<huecos(),listas=g.sh.filter(q=>idx(q)>=N).length,n=ventas();
 let h='<div class="paso">'+(listas?'Tienes una venta lista: pulsa «Vender».':!libre?'Todas tus naves están viajando. Vuelve cuando lleguen.':abierto<0?'Toca un planeta para enviarle una nave.':'Elige la carga y pulsa «Enviar».')+'</div>';
 h+='<h3>Tus naves ('+g.sh.length+' de '+huecos()+' ocupadas)</h3>';
 g.sh.forEach((q,i)=>{h+=nave(fix(q),i,now)});
 if(!g.sh.length)h+='<small>Ninguna en viaje.</small>';
 h+='<h3>Almacén: '+Math.floor(g.b)+' / '+cap()+' cajas</h3>'+barra(g.b/cap())+'<p class="hint">'+(g.b>=cap()?'Lleno: envía cajas para que sigan llegando.':'Se llena en '+tiempo((cap()-g.b)*CAJA/ritmo()))+' · Tierra '+xp(ritmo())+'</p><h3>Planetas</h3>';
 const es=(s.cel&&s.cel.es)||0;
 h=h.replace(/<h3>Planetas<\/h3>$/,'')+(nAmp()<MAXA?'<button class="lk" data-amp="1"'+(es<precioAmp()?' disabled style="opacity:.55"':'')+'>📦 Ampliar almacén +'+AMP+' cajas · '+precioAmp()+' ✨</button>':'<p class="hint">📦 Almacén al máximo.</p>')+'<h3>Planetas</h3>';
 h+='<div class="pls">';
 const prox=Math.min(...ABRE.filter(a=>a>n));
 ORDEN.forEach(p=>{const P=PL[p];if(n<ABRE[p]){if(ABRE[p]===prox)h+='<div class="pl off"><div class="cab"><span class="orb">❔</span><span class="pm"><b>Planeta por descubrir</b><small>Te faltan '+(ABRE[p]-n)+' ventas</small></span></div></div>';return}
  const v=precio(p,now),sube=precio(p,now+3e4)>v,falta=Math.ceil(P[3]-g.b),off=falta>0||!libre,ab=abierto===p&&!off;
  h+='<div class="pl'+(off?' off':'')+(ab?' ab':'')+'" style="--c:'+COLOR[p]+'"><button class="cab" data-p="'+p+'" aria-expanded="'+ab+'"'+(off?' disabled':'')+'><span class="orb">'+P[0]+'</span><span class="pm"><b>'+P[1]+(nivel(p)?' <em>★'+nivel(p)+'</em>':'')+'</b><small>⏱ '+dur(viaje(p)/6e4)+' · 📦 '+P[3]+' · '+TEA[P[4]][0]+WARE[P[5]][0]+' · 🍵 '+DE[p].filter(tengo).length+'/'+DE[p].length+'</small></span><span class="pr '+(v>=1?'gsube':'gbaja')+'">'+xp(v)+' '+(sube?'▲':'▼')+'</span></button>';
  if(off)h+=falta>0?'<div class="falta">'+barra(g.b/P[3])+'<small>🔒 '+tiempo((P[3]-g.b)*CAJA/ritmo())+'</small></div>':'<div class="falta"><small>🔒 Sin naves libres</small></div>';
  if(ab){const q={p,...carga(p),n:P[3]};
   h+='<div class="env"><small>Le gusta: '+TEA[P[4]][1]+' y '+WARE[P[5]][1]+' (+50 % cada uno)</small><small>Tés de aquí: '+DE[p].map(x=>tengo(x)?TEC[x]:'❔').join(', ')+'</small><small>Carga: '+TEA[q.te][1]+(q.te===P[4]?' ✓':'')+' y '+WARE[q.wa][1]+(q.wa===P[5]?' ✓':'')+'</small><div class="ord"><select data-s="modo" aria-label="Al llegar">'+opts([[1,'Vender al llegar'],[1.25,'Esperar a ×1,25'],[1.5,'Esperar a ×1,5'],[2,'Esperar a ×2'],[0,'Decido yo']],g.modo)+'</select><button data-e="'+p+'">Enviar ≈ '+paga(q,v)+' ✨</button></div></div>'}
  h+='</div>'});
 h+='</div>';
 h+='<button class="lk" data-vpo="1" aria-expanded="'+verPo+'">🏪 Puestos comerciales '+(verPo?'▾':'▸')+'</button>';
 if(verPo)ORDEN.forEach(p=>{if(n<ABRE[p])return;const c=precioPo(p),no=((s.cel&&s.cel.es)||0)<c;
  h+='<div class="row"><span class="e">'+PL[p][0]+'</span><div class="m"><b>'+PL[p][1]+(puesto(p)?'<em>nv. '+puesto(p)+'</em>':'')+'</b><small>Paga +'+puesto(p)*10+' % · siguiente +'+(puesto(p)+1)*10+' %</small></div><button class="bt'+(no?' no':'')+'" data-po="'+p+'">Mejorar<small>'+f(c)+' ✨</small></button></div>'});
 if(h!==html){html=h;cuerpo.innerHTML=h}}
cuerpo.onclick=e=>{const b=e.target.closest('button');if(!b)return;const g=G0(),d=b.dataset;
 if(d.amp){const c=s.cel||(s.cel={}),p=precioAmp();if(nAmp()<MAXA&&(c.es||0)>=p){bodega();c.es-=p;g.alm=nAmp()+1;save();pinta()}return}
 if(d.vpo){verPo=!verPo;pinta();return}
 if(d.po){const p=+d.po,c=s.cel||(s.cel={}),v=precioPo(p);if((c.es||0)>=v){c.es-=v;g.po=g.po||{};g.po[p]=puesto(p)+1;save();pinta()}return}
 if(d.p){const p=+d.p;abierto=abierto===p?-1:p;
  pinta()}
 if(d.e){const antes=g.sh.length;enviar(+d.e);if(g.sh.length>antes){abierto=-1;pinta()}}
 if(d.v){const q=g.sh[d.v];if(q&&idx(q)>=minimo()){vender(q,idx(q));pinta()}}};
cuerpo.onchange=e=>{const d=e.target.dataset;if(d.o){const q=G0().sh[d.i];if(q){q[d.o]=+e.target.value;q.k=idx(q)}e.target.blur();save();pinta();return}const k=e.target.dataset.s;if(!k)return;G0()[k]=+e.target.value;e.target.blur();save();pinta()};
sec.querySelector('#gxC').onclick=()=>$('#nv [data-t=cel]').click();

const visitados=()=>Object.keys((s.gal&&s.gal.rep)||{}).length,nte=()=>Object.keys((s.cel&&s.cel.col)||{}).length;
const primero=A.length;
A.push(['gx1','Primer despegue','Vende un cargamento en la galaxia',()=>visitados()>=1],
['gx2','Ruta comercial','Vende en 4 planetas distintos',()=>visitados()>=4],
['gx3','Cartógrafo estelar','Vende en todos los planetas',()=>visitados()>=PL.length],
['gx4','Cliente de confianza','Llega a reputación 5 en un planeta',()=>Object.keys((s.gal&&s.gal.rep)||{}).some(p=>nivel(+p)>=5)],
['gx5','Sabor de otro mundo','Consigue un té celestial',()=>nte()>=1],
['gx6','Media despensa celestial','Consigue 6 tés celestiales',()=>nte()>=6],
['gx7','Catador del cosmos','Consigue los 12 tés celestiales',()=>nte()>=12]);
const da=drawA;drawA=function(){da();const l=$('#alist'),ref=l.children[primero];if(!ref)return;
 const t=document.createElement('h3');t.textContent='🌌 Galaxia';t.style.cssText='grid-column:1/-1;font:600 15px var(--sf);margin-top:12px';l.insertBefore(t,ref)};
lastA=-1;
const mgx=document.createElement('div');let mh='';
function ponM(){const a=document.querySelector('#cel [data-x="a"]');if(a&&!mgx.isConnected)a.closest('.row').before(mgx)}
const celda=(e,t,d,attr,label,no)=>'<div class="row"><span class="e">'+e+'</span><div class="m"><b>'+t+'</b><small>'+d+'</small></div><button class="bt'+(no?' no':'')+'" '+attr+'>'+label+'</button></div>';
function pintaM(){const g=G0(),mo=mc().mo||{};
 let h=MG.map(m=>{const ya=tieneM(m[0]);return celda(m[1],m[2],m[3],'data-mg="'+m[0]+'"',ya?'Levantado':f(m[4])+' ✨',ya||(mc().es||0)<m[4])}).join('');
 if(mo.obs)h+=celda('🔭','Reenvío del Observatorio','Repite cada envío vendido solo','data-obs="1"',g.obs===0?'Desactivado':'Activado',g.obs===0);
 if(mo.rel)h+='<p class="hint">🕰️ Cuándo funda el Reloj dinástico</p><select id="rlj" aria-label="Reloj dinástico">'+opts([[0,'Desactivado'],[1,'Solo con las metas resueltas'],[30,'Metas resueltas o 30 min'],[60,'Metas resueltas o 60 min']],g.reloj||0)+'</select>';
 if(h!==mh&&document.activeElement.id!=='rlj'){mh=h;mgx.innerHTML=h}
 ponM()}
const celS=$('#cel');
if(celS){new MutationObserver(ponM).observe(celS,{childList:true});
 celS.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const g=G0(),d=b.dataset;
  if(d.mg){const m=MG.find(x=>x[0]===d.mg),c=s.cel||(s.cel={});if(m&&!tieneM(m[0])&&(c.es||0)>=m[4]){bodega();c.es-=m[4];g.mn=g.mn||{};g.mn[m[0]]=1;toast(m[1]+' '+m[2]+' levantado');save();draw()}}
  else if(d.obs){g.obs=g.obs===0?1:0;save()}else return;
  pintaM()});
 celS.addEventListener('change',e=>{if(e.target.id==='rlj'){G0().reloj=+e.target.value;e.target.blur();save()}})}
let abierta=false;
function abrir(){if(abierta||!s.as)return;abierta=true;sec.hidden=false;
 const nav=$('#nv'),btn=t=>nav.querySelector('[data-t="'+t+'"]'),gxb=document.createElement('button'),sw=document.createElement('button');
 gxb.dataset.t='gx';gxb.textContent='Galaxia';sw.dataset.t='sw';
 nav.prepend(gxb);const cel=btn('cel');if(cel)gxb.after(cel);nav.append(sw);
 const modo=gm=>{nav.classList.toggle('gm',gm);document.body.classList.toggle('gm',gm);sw.textContent=gm?'🌍 Ir a Tierra':'🚀 Ir a Galaxia'};
 nav.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.t;
  if(t==='gx'||t==='cel')modo(true);else if(t==='h'||t==='t w'||t==='u')modo(false)});
 sw.onclick=e=>{e.stopPropagation();const gm=nav.classList.contains('gm');
  btn(gm?(matchMedia('(min-width:900px)').matches?'t w':'h'):'gx').click()};
 gxb.click()}
function liquidar(){const c=s.cel;if(!c||!c.sh||!c.sh.length)return;
 const es=c.sh.reduce((a,q)=>a+([1,2,10,35,100][q.r]||1),0);c.sh.length=0;c.es=(c.es||0)+es;
 toast('Los envíos de Cielo ahora salen desde Galaxia: +'+es+' esencia por los que estaban en ruta');save()}
function franja(){const t=document.querySelector('header .rk+button');if(!t)return;
 const l=G0().sh.map(fix);
 const h=l.length?l.map(q=>{const C=curva(q),k=idx(q),v=C.v[k],up=k>0&&v>=C.v[k-1];const pc=Math.floor(Math.max(0,Math.min(1,(Date.now()-q.ini)/(q.fin-q.ini)))*100);return'<span style="flex:none;min-width:76px;padding-bottom:5px;background:linear-gradient(90deg,#f0d9a0 '+pc+'%,#ffffff33 '+pc+'%) bottom/100% 3px no-repeat">'+PL[q.p][0]+' <b style="color:'+(v>=1?'#8ff0c8':'#ff9d9d')+'">'+xp(v)+' '+(up?'▲':'▼')+'</b>'+(k>=N?' ✓':aviso(C,k)?' ⚠':'')+'</span>'}).join(''):'<span>✨ Cielo: mejoras y monumentos</span>';
 if(t.dataset.h!==h){t.dataset.h=h;t.innerHTML=h}
 t.onclick=()=>$('#nv [data-t='+(l.length?'gx':'cel')+']').click()}
// Reloj: solo funda si merece la pena (+10 % de legado) y sin pisar las metas
function reloj(){const c=s.cel,g=G0(),X=s.x;
 if(c&&c.au){if(g.reloj===undefined)g.reloj=1;c.au=0}
 if(!c||!c.mo||!c.mo.rel||!g.reloj||!X||!X.dst||s.ch||s.chn||s.up.fin||!$('#xm').hidden||!$('#wb').hidden)return;
 const min=(Date.now()-X.dst)/6e4,hechas=(X.mt||[]).every(t=>t.st);
 // por metas: exige +10 % de legado; por tiempo: basta con ganar algo
 const porMetas=hechas&&pgain()>=Math.max(1,Math.ceil(s.lg*.1)),porTiempo=g.reloj>1&&min>=g.reloj&&pgain()>=1;
 if(min<5||!(porMetas||porTiempo))return;
 const lin=X.lin||'m',dec=X.dec;$('#pb').onclick();
 const l=$('#xl [data-l="'+lin+'"]');if(l)l.click();
 const of=[...document.querySelectorAll('#xd [data-d]')].map(b=>b.dataset.d),d=[dec,'eq','ma','te','tw','im'].find(x=>of.includes(x))||of[0],db=$('#xd [data-d="'+d+'"]');
 if(db)db.click();$('#xok').click();$('#xm').hidden=true}
// tras fundar, el primer recolector viene puesto: no hace falta el primer clic
function arranque(){if(!s.ch&&s.dy&&!s.n[0]){s.n[0]=1;calc()}}
function tick(){abrir();arranque();reloj();if(!s.as)return;liquidar();franja();pintaM();ordenes();pinta();
 const b=document.querySelector('#nv [data-t=gx]'),g=G0();
 if(b)b.classList.toggle('rdy',g.sh.some(q=>idx(q)>=N))}
setInterval(tick,1000);tick();
})();