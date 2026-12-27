/* Imperio del Té · Casa de té celestial (cargar tras ajustes.js). Se abre con la 1.ª estrella */
(()=>{
const RT=[ // icono, nombre, horas, esencia base, prob. de té, volatilidad
['🌙','Ruta lunar',.25,1,.03,.05],['🌌','Ruta de la nebulosa',.5,2,.06,.08],['⏳','Confín del tiempo',2,10,.2,.11],
['☄️','Travesía del cometa',8,35,.4,.14],['🪐','Odisea galáctica',24,100,.7,.18]];
const N=120,MIN=30; // puntos de la curva; desde MIN (25 %) se puede vender
const EV=[['Tormenta solar',-1],['Piratas en el cinturón',-1],['Plaga en la bodega',-1],['Fiebre del té en Orión',1],['Atajo por un agujero de gusano',1],['Subasta imperial',1]];
const UPC=[['ar','Aroma estelar','Ingresos +25 % por nivel',10,10],['co','Cosecha lunar','Cosecha +100 % por nivel',6,5],['ve','Velas solares','Envíos un 10 % más rápidos por nivel',15,4],['mu','Muelle orbital','+1 cargamento a la vez',60,2],
['br','Brújula del catador','+20 % de opción de té celestial por nivel',100,3,'🧭'],
['rc','Reciclador orbital','Las cajas sobrantes dan esencia: 1 ✨ por cada 30 / 20 / 10',150,3,'♻️'],
['sg','Seguro de carga','Vendes como mínimo a ×0,6 / 0,7 / 0,8',200,3,'🛡️'],
['an','Antena de rumores','Todos los eventos se anuncian, y mucho antes',400,1,'🔭']];
// los 6 últimos tés solo llegan en las rutas de 24 h y 72 h
const TE=['Rocío de Selene','Niebla de Orión','Hoja de cometa','Flor de púlsar','Cosecha del eclipse','Primera infusión',
'Brote de Andrómeda','Escarcha de Plutón','Ámbar de supernova','Néctar de cuásar','Humo del horizonte','Té del último sol'];
// monumentos celestiales: id, icono, nombre, descripción, coste en esencia
const MC=[
['obs','🔭','Observatorio','Vende al llegar y reenvía con las mismas órdenes',300],
['fue','⛲','Fuente estelar','Recoge cada hoja dorada al instante, con premio entero',500],
['far','🗼','Faro de cometas','Envíos un 25 % más rápidos',800],
['rel','🕰️','Reloj dinástico','Funda dinastías solo, con tu último linaje',1500]];
const AU=[0,5,15,30,60];
const cel=()=>{const c=s.cel||(s.cel={});c.es=c.es||0;c.up=c.up||{};c.sh=c.sh||[];c.col=c.col||{};c.mo=c.mo||{};c.au=c.au||0;c.arb=c.arb||0;return c};
const lv=k=>cel().up[k]||0,ncol=()=>Object.keys(cel().col).length;
const cost=u=>Math.round(u[3]*(lv(u[0])+1)**1.6);
const arbC=()=>Math.ceil(10000*1.5**cel().arb);
const dur=r=>RT[r][2]*36e5*(1-.1*lv('ve'))*(cel().mo.far?.75:1);

const c0=calc;calc=function(){c0();if(!s.as)return;
 const m=(1+.25*lv('ar'))*(1+.1*ncol())*(1+.02*cel().arb);G.forEach(g=>{g.u*=m;g.tot*=m});cache.cps*=m;cache.click*=m*(1+lv('co'))};

const st=document.createElement('style');st.textContent=`
#cel{background:radial-gradient(1px 1px at 20% 15%,#fff,transparent 2px),radial-gradient(1px 1px at 75% 40%,#fff,transparent 2px),radial-gradient(1px 1px at 45% 70%,#fff,transparent 2px),linear-gradient(#14123a,#2b1f52);color:#eee9ff;border-color:#c9a0ff;grid-column:1/-1}
#cel h3{font:600 14px var(--sf);margin:18px 0 6px;color:#f0d9a0}
#cel .row{border-color:#ffffff26}#cel .m small{color:#bdb4e0}
#cel .bt{background:#c9a0ff;border-color:#c9a0ff;color:#14123a}#cel .bt.no{background:none;color:#bdb4e0;border-color:#ffffff40}
#cel .fly{border:1px solid #c9a0ff80;background:#ffffff12;border-radius:10px;padding:8px;margin-bottom:6px}
#cel .fly.ok{border-color:#f0d9a0;box-shadow:0 0 10px -2px #f0d9a0}
#cel .fly>div:first-child{display:flex;justify-content:space-between;align-items:center;gap:8px}
#cel .bar{position:relative;height:8px;margin:14px 12px 4px 0;background:#ffffff1f;border-radius:4px}
#cel .bar i{display:block;height:100%;width:0;border-radius:4px;background:linear-gradient(90deg,#7c5cd6,#f0d9a0)}
#cel .bar span{position:absolute;top:-7px;left:0;font-size:15px}
#cel .fly small{color:#bdb4e0;font-variant-numeric:tabular-nums}
#cel .fly svg{display:block;width:100%;height:64px;margin-top:6px}#cel .fly p{font-size:12px;color:#f0d9a0;min-height:16px}
#cel .fly strong{font-size:18px;font-variant-numeric:tabular-nums}#cel .ord{display:flex;gap:6px;margin:6px 0}#cel .ord select{flex:1;min-width:0}#cel .fly>.bt{width:100%;max-width:none;text-align:center}
#cel select{font:inherit;font-size:16px;width:100%;padding:8px;border-radius:8px;background:#14123a;color:#eee9ff;border:1px solid #c9a0ff}`;
document.head.appendChild(st);
const sec=document.createElement('section');sec.className='p';sec.id='cel';sec.hidden=true;$('main').appendChild(sec);
const nb=document.createElement('button');nb.dataset.t='cel';nb.textContent='Cielo';nb.hidden=true;$('#nv').appendChild(nb);

const row=(e,t,d,id,label,off)=>'<div class="row"><span class="e">'+e+'</span><div class="m"><b>'+t+'</b><small>'+d+'</small></div><button class="bt'+(off?' no':'')+'" data-x="'+id+'">'+label+'</button></div>';
const left=ms=>{const m=Math.ceil(ms/6e4);return Math.floor(m/60)+' h '+m%60+' min'};
let html='';
// la curva sale de una semilla: avanza igual con el juego cerrado
const PC={};
function path(q){const key=q.seed+'-'+q.r;if(PC[key])return PC[key];
 const rn=mb(q.seed),vol=RT[q.r][5],ev={},v=[1],note=[];
 for(let n=0;n<3;n++){const k=20+Math.floor(rn()*95),e=EV[Math.floor(rn()*EV.length)];ev[k]=e;
  if(rn()<.6)for(let j=k-8;j<k;j++)note[j]='Se rumorea: '+e[0].toLowerCase();
  for(let j=k;j<k+10;j++)note[j]=e[0]+(e[1]>0?' ▲':' ▼')}
 let x=0;for(let i=1;i<=N;i++){x+=(rn()-.5)*2*vol-.02*x+(ev[i]?ev[i][1]*(vol*3+.15):0);x=Math.max(Math.log(.3),Math.min(Math.log(4),x));v.push(Math.exp(x))}
 return PC[key]={v,note}}
function fix(q){if(!q.seed){q.seed=1+Math.floor(Math.random()*2e9);q.d=q.d||dur(q.r);q.k=0}return q}
const idx=q=>Math.max(0,Math.min(N,Math.floor((1-(q.end-Date.now())/q.d)*N)));
const xm=v=>'×'+v.toFixed(2).replace('.',',');
const sel=(k,i,cur,opts,label)=>'<select data-o="'+k+i+'" aria-label="'+label+'"><option value="0">'+label+': no</option>'+opts.map(o=>'<option value="'+o+'"'+(cur===o?' selected':'')+'>'+label+' '+xm(o)+'</option>').join('')+'</select>';
function cdraw(){
 const on=s.as>0;nb.hidden=sec.hidden=!on;if(!on)return;
 const c=cel(),now=Date.now(),slots=1+lv('mu');c.sh.forEach(fix);
 let h='<h2>Casa de té celestial <small>✨ '+f(c.es)+' esencia</small></h2><h3>En camino · '+c.sh.length+' de '+slots+'</h3>';
 c.sh.forEach((q,i)=>{const r=RT[q.r];
  h+='<div class="fly" data-s="'+q.seed+'"><div><b>'+r[0]+' '+r[1]+'</b><strong></strong></div><svg viewBox="0 0 120 50" preserveAspectRatio="none" aria-hidden="true"></svg><p></p><div class="bar"><i></i><span>🚀</span></div><small></small><div class="ord">'+sel('u',i,q.up,[1.25,1.5,2,2.5,3],'Vender a')+sel('d',i,q.dn,[.5,.8,1],'Frenar en')+'</div><button class="bt" data-x="g'+i+'"></button></div>'});
 if(!c.sh.length)h+='<p class="hint">No hay cargamentos en camino.</p>';
 if(c.sh.length<slots){h+='<h3>Enviar un cargamento</h3>';RT.forEach((r,i)=>{h+=row(r[0],r[1],left(dur(i))+' · '+r[3]+' esencia base · '+['estable','movida','inquieta','brava','salvaje'][i],'s'+i,'Enviar')})}
 h+='<h3>Mejoras celestiales</h3>'+UPC.map(u=>{const mx=lv(u[0])>=u[4];return row(u[5]||'✨',u[1]+' · nv. '+lv(u[0]),u[2],'u'+u[0],mx?'Máximo':'Coste '+cost(u),mx||c.es<cost(u))}).join('');
 h+='<h3>Monumentos celestiales</h3>'+MC.map(m=>row(m[1],m[2],m[3],'m'+m[0],c.mo[m[0]]?'Levantado':m[4]+' ✨',c.mo[m[0]]||c.es<m[4])).join('');
 h+=row('🌳','Árbol del mundo · nv. '+c.arb,'Ingresos +2 % por nivel, sin límite','a',f(arbC())+' ◆',s.lg-s.sp<arbC());
 if(c.mo.rel)h+='<p class="hint">Fundar dinastía automáticamente</p><select id="cau" aria-label="Fundar dinastía automáticamente">'+AU.map(m=>'<option value="'+m+'"'+(c.au===m?' selected':'')+'>'+(m?'Cada '+m+' min':'Desactivado')+'</option>').join('')+'</select>';
 h+='<h3>Tés celestiales '+ncol()+'/'+TE.length+' · +'+ncol()*10+' % ingresos</h3><p>'+TE.map((t,i)=>c.col[i]?'🍵 '+t:'❔ ???').join(' · ')+'</p>';
 const a=document.activeElement;
 if(h!==html&&!(a&&a.tagName==='SELECT'&&sec.contains(a))){html=h;sec.innerHTML=h}
 sec.querySelectorAll('.fly').forEach(el=>{const q=c.sh.find(z=>z.seed==el.dataset.s);if(!q)return;
  const P=path(q),k=idx(q),v=P.v[k],p=Math.max(0,Math.min(1,1-(q.end-now)/q.d))*100,q$=t=>el.querySelector(t);
  q$('.bar i').style.width=p+'%';q$('.bar span').style.left='calc('+p+'% - 9px)';
  const set=(t,x)=>{const e=q$(t);if(e.textContent!==x)e.textContent=x};
  set('strong',xm(v));q$('strong').style.color=v>=1?'#8ff0c8':'#ff9d9d';
  set('small',k>=N?'Ha llegado':left(q.end-now)+' para llegar');set('p',k<N&&P.note[k]||'');
  set('button',k<MIN?'Venta disponible al 25 % del viaje':'Vender · '+pay(q,v)+' ✨');q$('button').classList.toggle('no',k<MIN);
  const g=k+'-'+q.up+'-'+q.dn,svg=q$('svg');if(svg.dataset.g!==g){svg.dataset.g=g;
   const y=m=>(48-Math.log(m/.3)/Math.log(4/.3)*46).toFixed(1),ln=(m,col)=>'<path d="M0 '+y(m)+'H120" stroke="'+col+'" stroke-dasharray="3 3" fill="none" vector-effect="non-scaling-stroke"/>';
   svg.innerHTML=ln(1,'#ffffff40')+(q.up?ln(q.up,'#8ff0c8'):'')+(q.dn?ln(q.dn,'#ff9d9d'):'')+'<polyline fill="none" stroke="#f0d9a0" stroke-width="2" vector-effect="non-scaling-stroke" points="'+P.v.slice(0,k+1).map((m,i)=>i+','+y(m)).join(' ')+'"/>'}});
 nb.classList.toggle('rdy',c.sh.some(q=>now>=q.end));
}
const pay=(q,v)=>Math.max(1,Math.round(RT[q.r][3]*v));
function send(r,up,dn){const c=cel();if(c.sh.length>=1+lv('mu'))return;const d=dur(r);
 c.sh.push({r,d,end:Date.now()+d,seed:1+Math.floor(Math.random()*2e9),k:0,up:up||0,dn:dn||0})}
function sell(q,k){const c=cel(),i=c.sh.indexOf(q);if(i<0||k<MIN)return;const r=RT[q.r],v=path(q).v[k],es=pay(q,v);c.sh.splice(i,1);c.es+=es;
 // los tés raros exigen vender a ×2 o más
 const miss=TE.map((_,n)=>n).filter(n=>!c.col[n]&&(n<6||(q.r>1&&v>=2)));let msg=r[1]+' vendida a '+xm(v)+': +'+es+' esencia';
 if(miss.length&&Math.random()<r[4]*k/N){const n=miss[Math.floor(Math.random()*miss.length)];c.col[n]=1;msg+=' · nuevo té: '+TE[n]}
 toast(msg)}
// órdenes automáticas: revisa los puntos recorridos desde la última vez
function orders(q){const P=path(q),now=idx(q);
 for(let k=Math.max(MIN,q.k||0);k<=now;k++){const v=P.v[k];if((q.up&&v>=q.up)||(q.dn&&v<=q.dn)){sell(q,k);return true}}
 q.k=now;return false}
sec.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const c=cel(),k=b.dataset.x[0],v=b.dataset.x.slice(1);
 if(k=='s')send(+v);
 if(k=='g'){const q=c.sh[v];if(!q||idx(q)<MIN)return;sell(q,idx(q))}
 if(k=='u'){const u=UPC.find(x=>x[0]==v);if(lv(v)>=u[4]||c.es<cost(u))return;c.es-=cost(u);c.up[v]=lv(v)+1}
 if(k=='m'){const m=MC.find(x=>x[0]==v);if(c.mo[v]||c.es<m[4])return;c.es-=m[4];c.mo[v]=1;toast(m[1]+' '+m[2]+' levantado')}
 if(k=='a'){const p=arbC();if(s.lg-s.sp<p)return;s.sp+=p;c.arb++}
 calc();save();draw()};
sec.onchange=e=>{const o=e.target.dataset.o;if(o){const q=cel().sh[o.slice(1)];if(q){q[o[0]=='u'?'up':'dn']=+e.target.value;q.k=idx(q);e.target.blur();save();draw()}return}if(e.target.id=='cau'){cel().au=+e.target.value;save()}};

// ---------- automatizaciones ----------
function found(){const c=cel(),X=s.x;
 if(!c.mo.rel||!c.au||!X||!X.dst||Date.now()-X.dst<c.au*6e4||pgain()<1)return;
 // no interrumpe desafíos, la Gran Obra ni un selector abierto
 if(s.ch||s.chn||s.up.fin||!$('#xm').hidden||!$('#wb').hidden)return;
 const lin=X.lin||'m',dec=X.dec;
 $('#pb').onclick();
 const l=$('#xl [data-l="'+lin+'"]');if(l)l.click();
 const offered=[...document.querySelectorAll('#xd [data-d]')].map(b=>b.dataset.d);
 const d=[dec,'eq','ma','te','tw','im'].find(x=>offered.includes(x))||offered[0];
 const db=$('#xd [data-d="'+d+'"]');if(db)db.click();
 $('#xok').click();
 $('#xm').hidden=true}
setInterval(()=>{if(!s.as)return;const c=cel();
 let sold=0;c.sh.slice().forEach(q=>{fix(q);let done=orders(q);if(!done&&c.mo.obs&&Date.now()>=q.end){sell(q,N);done=true}
  if(done){sold=1;if(c.mo.obs)send(q.r,q.up,q.dn)}});if(sold){calc();save();draw()}
 if(c.mo.fue&&!$('#gd').hidden)$('#gd').onclick();
 found()},1000);

// ---------- tira en la cabecera (sustituye a Cosecha / Legado / Total) ----------
const tira=document.createElement('button');tira.type='button';tira.hidden=true;
tira.style.cssText='display:flex;gap:14px;width:100%;margin-top:5px;padding:4px 8px;border:0;border-radius:6px;background:#1b1746;color:#eee9ff;font-size:13px;white-space:nowrap;overflow-x:auto;font-variant-numeric:tabular-nums';
$('.rk').after(tira);tira.onclick=()=>{nb.click();if(innerWidth>=900)sec.scrollIntoView({block:'start'})};
st.textContent+='header .st{display:none!important}';
let th='';
function tdraw(){const list=s.as?cel().sh.map(fix):[];tira.hidden=!s.as;
 const h=list.map(q=>{const P=path(q),k=idx(q),v=P.v[k],up=v>=1;
  return'<span>'+RT[q.r][0]+' <b style="color:'+(up?'#8ff0c8':'#ff9d9d')+'">'+xm(v)+' '+(up?'▲':'▼')+'</b>'+(k>=N?' ✓':P.note[k]?' ⚠':'')+'</span>'}).join('');
 const t=h||'<span>🚀 Enviar cargamento</span>';if(t!==th){th=t;tira.innerHTML=t}}
setInterval(tdraw,1000);

// ---------- menú de 4 pestañas: Cosecha, Compras, Mejoras, Progreso ----------
st.textContent+='nav [data-t=cel],#qm{display:none!important}#h>#mxw{margin:10px 0 0;max-width:none}';
$('#qm').after($('#mxw'));                       // el taller de mezclas pasa a Cosecha
$('#nv [data-t=c]').remove();                    // las ceremonias pasan a Progreso
$('#nv [data-t="e a chp"]').dataset.t='e a chp c';
GUIDE.find(g=>g[0]=='mix')[5]='h';
const hb=$('#nv [data-t=h]');
function menu(){if(s.ch=='nw')$('#mxw').hidden=true;
 hb.classList.toggle('rdy',!!(s.fl.mix&&s.ch!='nw'&&!ax()&&Date.now()>=s.mcd&&s.n[s.mp[0]]>0&&s.n[NT+s.mp[1]]>0))}

const d0=draw;draw=function(){d0();cdraw();menu()};
calc();draw();tdraw();menu();
})();