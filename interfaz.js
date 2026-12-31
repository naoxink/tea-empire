/* Imperio del Té · Interfaz (cargar la última, tras reliquias.js)
   Reorganiza el DOM ya existente sin tocar la lógica del juego:
   - secciones plegables con títulos destacados (el estado se recuerda en localStorage: imperioTeUI)
   - Mezclas: el taller pasa arriba del todo y hay un botón de "Mezcla rápida" en Cosecha
   - Estadísticas agrupadas, con reliquias, linaje, decretos, metas y sellos
   - puntos verdes en las pestañas cuando hay algo listo (mejora asequible, dinastía, mezcla) */
(()=>{
// ---------- estilos ----------
const st=document.createElement('style');st.textContent=`
.cz>h2:first-child{cursor:pointer;justify-content:flex-start;gap:8px;padding:8px 10px;margin-bottom:8px;background:var(--no);border-left:3px solid var(--jd);border-radius:8px;font-size:15px;-webkit-user-select:none;user-select:none}
.cz>h2:first-child small{margin-left:auto}
.cz>h2:first-child::after{content:"▾";flex:none;font:12px system-ui;color:var(--mu);transition:transform .15s}
.cz.closed>h2:first-child{margin-bottom:0}
.cz.closed>h2:first-child::after{transform:rotate(-90deg)}
.cz.closed>:not(:first-child){display:none!important}
.cz>h2:first-child:focus-visible{outline:2px solid var(--am);outline-offset:2px}
.cz{min-width:0}
.ug{grid-column:1/-1;font:700 11px system-ui;letter-spacing:.07em;text-transform:uppercase;color:var(--mu);padding:8px 2px 0}
#u .pg{margin-top:10px;padding-top:0;border:0}
#u .pg>h2{display:flex;padding:8px 10px;background:var(--no);border-left:3px solid var(--am);border-radius:8px;font-size:15px}
#u .pg>h2 small{margin-left:auto}
#xw{margin-top:10px;padding-top:0;border:0}
#rlw{margin-top:10px;padding-top:0;border:0}
#mxw{margin:0 0 10px;padding:0;border:0}
#cew{margin-top:0}
#e>.cz,#e>#sg2{margin-top:10px}
#sg2>.cz+.cz{margin-top:10px}
#qm{margin-top:10px}
#qm .qb{display:flex;gap:6px}
#qmb{flex:1;min-width:0;border:1px solid var(--jd);background:var(--jd);color:#fff;border-radius:8px;padding:10px;font-weight:600;font-size:14px;line-height:1.2;text-align:left}
#qmb:disabled{background:none;color:var(--mu);border-color:var(--bd);cursor:default}
#qmg{flex:none;border:1px solid var(--bd);background:none;border-radius:8px;padding:10px 12px;color:var(--mu)}
@media(prefers-color-scheme:dark){#qmb:not(:disabled){color:#0e1614}}
nav button.rdy::after{content:"";display:inline-block;width:7px;height:7px;margin-left:4px;border-radius:50%;background:var(--jd);vertical-align:middle}
.fb{display:flex;align-items:center;gap:8px;margin:0 0 6px}
.fb button{border:1px solid var(--bd);background:none;border-radius:999px;padding:5px 12px;color:var(--mu);font-size:13px}
.fb button.on{border-color:var(--jd);background:var(--jd);color:#fff;font-weight:600}
.fb small{color:var(--mu);font-size:12px}
@media(prefers-color-scheme:dark){.fb button.on{color:#0e1614}}
.dnw{margin-top:10px}
.dn .dd{font-size:13px;padding:5px 0;border-top:1px solid var(--bd)}
.dn .dd small{display:block;color:var(--mu);font-size:12px}
@media(max-width:899px){.fb button{padding:9px 14px;font-size:14px}}
@media(max-width:899px){nav{overflow-x:auto;scrollbar-width:none}nav::-webkit-scrollbar{display:none}}
@media(min-width:900px){#mxw{max-width:720px}}
`;document.head.appendChild(st);

// ---------- secciones plegables ----------
const UIK='imperioTeUI';let UI={};try{UI=JSON.parse(localStorage.getItem(UIK))||{}}catch(e){}
const DEF={sv:1,chw:1,xw:1,ach:1,tw:1,cdone:1,hdone:1};            // plegadas por defecto
const isC=n=>n in UI?!!UI[n]:!!DEF[n];
const arm=(el,n)=>{const h=el&&el.firstElementChild;if(h&&h.tagName==='H2'){h.tabIndex=0;h.setAttribute('role','button');h.setAttribute('aria-expanded',!isC(n))}};
const cz=(el,n)=>{if(!el)return;el.classList.add('cz');el.dataset.cz=n;el.classList.toggle('closed',isC(n));arm(el,n)};
const mk=(h2,kids,anchor)=>{const d=document.createElement('div');(anchor||h2).before(d);d.append(h2,...kids);return d};
document.addEventListener('click',e=>{const h=e.target.closest('.cz>h2:first-child');if(!h)return;const n=h.parentElement.dataset.cz;UI[n]=!isC(n);
 try{localStorage.setItem(UIK,JSON.stringify(UI))}catch(x){}
 document.querySelectorAll('[data-cz="'+n+'"]').forEach(x=>{x.classList.toggle('closed',UI[n]);arm(x,n)})});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.cz>h2:first-child')){e.preventDefault();e.target.click()}});

// ---------- Cosecha: pedidos, cava, mezcla rápida y partida ----------
cz($('#or'),'or');cz($('#pu'),'pu');
const qm=document.createElement('div');qm.id='qm';qm.hidden=true;
qm.innerHTML='<h2>Mezcla rápida <small id="qmn"></small></h2><div class="qb"><button id="qmb"></button><button id="qmg">Elegir</button></div>';
$('#or').after(qm);cz(qm,'qm');
const qb=$('#qmb');
qb.onclick=()=>$('#mxb').click();
$('#qmg').onclick=()=>{$('nav [data-t=c]').click()};
const ft=document.querySelector('.ft'),svh=document.createElement('h2');svh.textContent='Partida y avisos';
const svw=mk(svh,[ft,$('#save-state'),$('#hist')],ft);svw.id='svw';cz(svw,'sv');

// ---------- Mezclas: el taller primero, ceremonias debajo ----------
{const C=$('#c'),mxw=$('#mxw'),kids=[...C.children].filter(x=>x!==mxw),cew=document.createElement('div');
 cew.id='cew';C.insertBefore(cew,kids[0]);cew.append(...kids);C.insertBefore(mxw,cew);cz(mxw,'mxw');cz(cew,'cer')}

// ---------- Mejoras: lista agrupada y dinastía en secciones ----------
const ups=$('#ups'),CATS=[['c','Cosecha manual'],['t','Tés'],['w','Teaware'],['s','Sinergia'],['a','Todos los ingresos']],labs={};
{const U=$('#u'),uh=U.children[0];uh.innerHTML='Mejoras <small id="upn"></small>';const upw=mk(uh,[ups,$('#ue')]);cz(upw,'ups');
 CATS.forEach((c,ci)=>{const d=document.createElement('div');d.className='ug';d.textContent=c[1];d.style.order=ci*100;d.hidden=true;ups.appendChild(d);labs[c[0]]=d});
 UP.forEach((u,i)=>{const ci=CATS.findIndex(c=>c[0]==u[4]);u.b.style.order=ci*100+1+i});
 ['chw','asw','hr'].forEach(id=>cz($('#'+id),id));
 cz($('#xw'),'xw')}

// ---------- Progreso: ruta, estadísticas, logros y reliquias ----------
cz($('#chp'),'chp');$('#chp').classList.remove('on');   // la ruta vive en Progreso, no en Cosecha
{const ch=$('#ch'),h=document.createElement('h2');h.textContent='Ingresos por segundo';cz(mk(h,[ch,$('#chm')],ch),'chart')}
cz($('#tw'),'tw');
{const ah=$('#at').parentElement,aw=mk(ah,[$('#alist')]);cz(aw,'ach')}
cz($('#rlw'),'rel');

// estadísticas agrupadas (incluyen las mecánicas nuevas)
const xo=()=>s.x||{},sm=o=>Object.values(o||{}).reduce((a,b)=>a+(+b||0),0),rl=()=>(s.rl&&typeof s.rl==='object')?s.rl:{},nrl=()=>$('#rll')?$('#rll').children.length||12:12;
const LNN={r:'Recolectores',a:'Alfareros',m:'Mercaderes',y:'Místicos'},DCN={te:'Auge del té',tw:'Gremio alfarero',ma:'Manos laboriosas',im:'Impulso imperial',eq:'Equilibrio',au:'Austeridad'};
const SG=[
['Resumen',[['Tiempo jugado',()=>fmtT(s.pt)],['Monedas totales',()=>f(s.all)],['En esta dinastía',()=>f(s.life)],['Máximo de ingresos',()=>f(s.pk)+'/s'],['Clics',()=>f(s.cl)],['Edificios',()=>f(s.n.reduce((a,b)=>a+b,0))],['Mejoras compradas',()=>Object.keys(s.up).length+'/'+UP.length]]],
['Dinastías y legado',[['Dinastías fundadas',()=>s.dy],['Era',()=>eraN()],['Estrellas',()=>s.as],['Legado libre / total',()=>(s.lg-s.sp)+' / '+s.lg],['Niveles de Herencia',()=>sm(s.h)],['Capítulos de la ruta',()=>s.chr+'/'+CHAPTERS.length],['Desafíos',()=>Object.keys(s.chd).length+'/'+CH.length]]],
['Linaje, metas y sellos',[['Linaje actual',()=>{const x=xo();return x.lin?LNN[x.lin]+' nv. '+((x.li||{})[x.lin]||0):'—'}],['Niveles de linaje',()=>sm(xo().li)],['Decreto activo',()=>DCN[xo().dec]||'—'],['Metas de esta dinastía',()=>{const m=xo().mt||[];return m.filter(t=>t.st==1).length+'/'+m.length}],['Sellos disponibles',()=>f(xo().se||0)],['Niveles del árbol de sellos',()=>sm(xo().nv)]]],
['Colecciones',[['Logros',()=>Object.keys(s.ach).length+'/'+A.length],['Reliquias',()=>Object.values(rl()).filter(v=>v>0).length+'/'+nrl()],['Niveles de reliquias',()=>sm(rl())+'/'+nrl()*5],['Ceremonias',()=>SETS.reduce((a,x)=>a+sLv(x),0)+'/'+SETS.length*3],['Mezclas descubiertas',()=>Object.keys(s.mk).length+'/'+TEA.length*WARE.length],['Títulos',()=>TI.filter(t=>t.ok()).length+'/'+TI.length]]],
['Actividad',[['Pedidos entregados',()=>s.od],['Hojas doradas',()=>s.gc],['Mejor racha de hojas doradas',()=>s.gb],['Años de cava',()=>f(s.pu)]]]];
if(s.am&&s.am.n)SG.push(['Todos los universos',[
 ['Monedas totales',()=>f((s.am.all||0)+s.all)],
 ['Récord de ingresos',()=>f(Math.max(s.am.pk||0,s.pk))+'/s'],
 ['Dinastías fundadas',()=>(s.am.dy||0)+s.dy]]]);
const host=document.createElement('div');host.id='sg2';$('#sg').after(host);$('#sg').hidden=true;
const SV=[];
SG.forEach((g,gi)=>{const d=document.createElement('div'),h=document.createElement('h2'),grid=document.createElement('div');h.textContent=g[0];grid.className='sg';
 g[1].forEach(x=>{const a=document.createElement('span'),b=document.createElement('b');a.textContent=x[0];grid.append(a,b);SV.push([x[1],b])});
 d.append(h,grid);host.appendChild(d);cz(d,'st'+gi)});

// ---------- Compras: Tés + Teaware en una sola pestaña ----------
const nvT=$('nav [data-t=t]'),nvW=$('nav [data-t=w]');
cz($('#t'),'t');cz($('#w'),'w');
nvT.dataset.t='t w';nvT.innerHTML='Compras<span class="nav-badge"></span>';
nvW.remove();   // el original sigue referenciado por index.html, pero ya no se ve
nvT.addEventListener('click',()=>{if(s.fl.w)s.guideVisited.ware=1});

// ---------- Compras: filtro «solo asequibles» ----------
const saveUI=()=>{try{localStorage.setItem(UIK,JSON.stringify(UI))}catch(x){}};
const fbs=[];
[['#tl'],['#wl']].forEach(([list])=>{const bar=document.createElement('div');bar.className='fb';bar.innerHTML='<button type="button" aria-pressed="false">Solo asequibles</button><small></small>';
 $(list).before(bar);const o={btn:bar.firstChild,sm:bar.lastChild};o.btn.onclick=()=>{UI.flt=!UI.flt;saveUI();draw()};fbs.push(o)});
function filt(){const on=!!UI.flt,cnt=[0,0],tot=[0,0];
 fbs.forEach(b=>{b.btn.classList.toggle('on',on);b.btn.setAttribute('aria-pressed',on)});
 G.forEach(g=>{const r=g.r;if(!r)return;const teaser=r.classList.contains('lk');
  if(!r.hidden&&!teaser){tot[g.k]++;
   if(on){const c=cost(g,amt(g));if(c<=s.c||(cache.cps>0&&(c-s.c)/cache.cps<=30)){cnt[g.k]++}else r.hidden=true}else cnt[g.k]++}
  else if(on&&teaser)r.hidden=true});
 fbs.forEach((b,k)=>{const t=on?(tot[k]&&!cnt[k]?'Nada asequible por ahora':'Ahora o en menos de 30 s · '+cnt[k]+' de '+tot[k]):'';if(b.sm.textContent!==t)b.sm.textContent=t})}

// ---------- Completadas: ceremonias y Herencia al máximo ----------
function doneBox(host,name){const d=document.createElement('div'),h=document.createElement('h2'),l=document.createElement('div');
 h.innerHTML='Completadas <small></small>';l.className='dn';d.className='dnw';d.hidden=true;d.append(h,l);host.appendChild(d);cz(d,name);return{d,l,sm:h.querySelector('small'),sig:''}}
const cdone=doneBox($('#cew'),'cdone'),hdone=doneBox($('#hr'),'hdone');
const setDone=(b,n,tot,html)=>{b.d.hidden=!n;if(html!==b.sig){b.sig=html;b.l.innerHTML=html}const t=n+'/'+tot;if(b.sm.textContent!==t)b.sm.textContent=t};
function done(){
 {const kids=$('#clist').children;let n=0,html='';
  SETS.forEach((x,i)=>{const dn=sLv(x)>=3;if(kids[i])kids[i].hidden=dn;if(dn){n++;html+='<div class="dd"><b>'+TEA[x[1]][0]+WARE[x[2]][0]+' '+x[0]+'</b><small>'+sdesc(x)+' · nivel 3</small></div>'}});
  setDone(cdone,n,SETS.length,html)}
 {const kids=$('#hl').children;let n=0,html='';
  HR.forEach((h,i)=>{const L=s.h[h[0]]||0,mx=h[0]!='aut'&&L>=h[5];if(kids[i])kids[i].hidden=mx;if(mx){n++;html+='<div class="dd"><b>'+h[1]+'</b><small>Nivel máximo ('+L+')</small></div>'}});
  setDone(hdone,n,HR.filter(h=>h[0]!='aut').length,html)}}

// ---------- actualización en cada ciclo de dibujo ----------
const nvU=$('nav [data-t=u]'),nvC=$('nav [data-t=c]'),xw=$('#xw');let lastSt=0;
const dot=(b,on)=>{if(b)b.classList.toggle('rdy',!!on)};
function ui(){
 const now=Date.now(),B=ax(),i=s.mp[0],j=s.mp[1],has=s.n[i]>0&&s.n[NT+j]>0,cd=Math.max(0,Math.ceil((s.mcd-now)/1e3));
 // mezcla rápida
 qm.hidden=!s.fl.mix;
 if(s.fl.mix){let t,dis=true;
  if(B)t='Mezcla en curso · '+mmss(Math.ceil(Math.max(0,s.mx.end-now)/1e3));
  else if(cd>0)t='Reposo '+mmss(cd);
  else if(!has)t='Elige té y teaware en Mezclas';
  else{t='Preparar «'+(s.mk[i+'-'+j]?blend(i,j).n:'mezcla sin descubrir')+'»';dis=false}
  if(qb.textContent!==t)qb.textContent=t;qb.disabled=dis;
  const n=Object.keys(s.mk).length+'/'+TEA.length*WARE.length;if($('#qmn').textContent!==n)$('#qmn').textContent=n}
 // mejoras agrupadas
 const nu=Object.keys(s.up).length+'/'+UP.length;if($('#upn').textContent!==nu)$('#upn').textContent=nu;
 CATS.forEach(c=>{labs[c[0]].hidden=!UP.some(u=>u[4]==c[0]&&!u.b.hidden)});
 filt();done();
 // el título de «Linaje y metas» se vuelve a pintar: mantenerlo accesible
 if(xw.firstElementChild&&xw.firstElementChild.tagName==='H2'&&!xw.firstElementChild.hasAttribute('tabindex'))arm(xw,'xw');
 // aviso de «Nuevo: Teaware» en la pestaña Compras
 nvT.classList.toggle('has-badge',!!s.fl.w&&s.ch!='nw'&&!s.guideVisited.ware&&!s.guideSeen.ware);
 // puntos en las pestañas
 const pg=document.querySelector('.pg'),dyOk=pg&&!pg.hidden&&s.lg>s.sp;
 dot(nvU,(s.fl.u&&s.ch!='nu'&&UP.some(u=>!s.up[u[0]]&&s.life>=u[3]*.5&&s.c>=u[3]))||dyOk);
 dot(nvC,s.fl.mix&&!B&&cd<=0&&has);
 // estadísticas (dos veces por segundo)
 if(now-lastSt>=500){lastSt=now;SV.forEach(x=>{let v;try{v=String(x[0]())}catch(e){v='—'}if(x[1].textContent!==v)x[1].textContent=v})}}
const d0=draw;draw=function(){d0();ui()};
lastSt=0;draw();
})();