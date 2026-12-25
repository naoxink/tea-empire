/* Imperio del Té · Linajes, Decretos, Metas y Sellos (se carga tras el script principal) */
(()=>{
const LN=[['r','🧺','Recolectores','Cosecha ×(1+0,5·nv) · Tés ×(1+0,15·nv)'],['a','🏺','Alfareros','Teaware ×(1+0,2·nv)'],['m','💰','Mercaderes','Ingresos ×(1+0,06·nv)'],['y','🔮','Místicos','Sellos +10 % por nv · Ingresos ×(1+0,03·nv)']];
const el=()=>(Date.now()-s.x.dst)/6e4;
const DC=[
{id:'te',n:'Auge del té',d:'Tés ×3 · Teaware ×0,4',sm:1.2,m:()=>({t:3,w:.4})},
{id:'tw',n:'Gremio alfarero',d:'Teaware ×3 · Tés ×0,4',sm:1.2,m:()=>({w:3,t:.4})},
{id:'ma',n:'Manos laboriosas',d:'Cosecha ×8 · Ingresos ×0,8',sm:1.3,m:()=>({c:8,all:.8})},
{id:'im',n:'Impulso imperial',d:'Ingresos ×3 los primeros 15 min, ×0,6 después',sm:1.5,m:()=>({all:el()<15?3:.6})},
{id:'eq',n:'Equilibrio',d:'Ingresos ×1,25',sm:1,m:()=>({all:1.25})},
{id:'au',n:'Austeridad',d:'Ingresos ×0,5',sm:2,m:()=>({all:.5})}];
const hw=()=>s.n.slice(NT).some(x=>x>0);
const MP=[
{id:'cap',n:'Completa los 3 capítulos en 20 min',r:4,tl:20,ok:()=>s.chr>=3,p:()=>s.chr+'/3'},
{id:'ped',n:'Entrega 12 pedidos',r:3,ok:b=>s.od-b.od>=12,p:b=>Math.min(12,s.od-b.od)+'/12'},
{id:'oro',n:'Recoge 6 hojas doradas',r:3,ok:b=>s.gc-b.gc>=6,p:b=>Math.min(6,s.gc-b.gc)+'/6'},
{id:'clk',n:'Haz 400 clics',r:2,ok:b=>s.cl-b.cl>=400,p:b=>Math.min(400,s.cl-b.cl)+'/400'},
{id:'sin',n:'Llega a 1 T sin comprar teaware',r:5,fail:hw,ok:()=>s.life>=1e12,p:()=>f(s.life)+' / 1 T'},
{id:'vel',n:'Acumula 1 Qa en 10 min',r:5,tl:10,ok:()=>s.life>=1e15,p:()=>f(s.life)+' / 1 Qa'}];
const TR=[['ing','Comercio global','Ingresos +8 % por nivel',3,1.5],['te','Plantaciones','Tés +12 % por nivel',3,1.5],['tw','Talleres','Teaware +12 % por nivel',3,1.5],['co','Manos expertas','Cosecha +20 % por nivel',2,1.5],['lg','Prestigio','+4 % de legado al fundar, por nivel',5,1.7],['se','Reputación','+10 % de sellos por meta, por nivel',5,1.7],['mt','Libro de metas','+1 meta por dinastía',25,4,2],
['af','Fondos del administrador','Administrador: gasta hasta +10 % más de tus monedas por nivel (base 25 %)',4,1.6,5],
['ac','Cuadrilla de gestores','Administrador: +2 compras por ciclo por nivel (base 3)',4,1.6,5],
['ar','Ritmo del administrador','Administrador: ciclo −0,2 s por nivel (base 1,5 s)',5,1.6,5],
['am','Contable','Administrador: también compra mejoras',15,4,1]];
const trc=(t,nv)=>Math.ceil(t[3]*t[4]**nv);
const AD=['af','ac','ar','am'];
const xdef=()=>({se:0,nv:{ing:0,te:0,tw:0,co:0,lg:0,se:0,mt:0,af:0,ac:0,ar:0,am:0},lin:'',li:{r:0,a:0,m:0,y:0},dec:'',dst:0,mt:[],mb:{od:0,gc:0,cl:0},of:null});
function xe(){const x=s.x&&typeof s.x==='object'?s.x:{},d=xdef();s.x=Object.assign(d,x);s.x.nv=Object.assign(xdef().nv,x.nv||{});s.x.li=Object.assign(xdef().li,x.li||{});if(!Array.isArray(s.x.mt))s.x.mt=[]}
function xm(){const X=s.x,nv=X.nv,l=X.li,L=X.lin;let all=1+.08*nv.ing,t=1+.12*nv.te,w=1+.12*nv.tw,c=1+.2*nv.co;
 if(L=='r'){t*=1+.15*l.r;c*=1+.5*l.r}if(L=='a')w*=1+.2*l.a;if(L=='m')all*=1+.06*l.m;if(L=='y')all*=1+.03*l.y;
 const d=DC.find(x=>x.id==X.dec);if(d&&X.dst){const m=d.m();all*=m.all||1;t*=m.t||1;w*=m.w||1;c*=m.c||1}
 return{all,t,w,c}}
const rw=m=>{const X=s.x,d=DC.find(x=>x.id==X.dec);return Math.max(1,Math.round(m.r*(d?d.sm:1)*(1+.1*X.nv.se)*(X.lin=='y'?1+.1*X.li.y:1)))};
function newMetas(){const X=s.x,n=3+X.nv.mt;X.mt=MP.slice().sort(()=>Math.random()-.5).slice(0,n).map(m=>({id:m.id,st:0}));X.mb={od:s.od,gc:s.gc,cl:s.cl};X.dst=Date.now()}
// multiplicadores sobre el cálculo original
const c0=calc;calc=function(){c0();xe();const X=xm();let t=0;G.forEach(g=>{const k=X.all*(g.k?X.w:X.t);g.u*=k;g.tot*=k;t+=g.tot});cache.cps=t;cache.click*=X.all*X.c};
const d0=draw;draw=function(){d0();xdraw()};
window.metaGoal=()=>{if(!(s.lg||s.dy))return'';xe();const b=s.x.mb;
 const F={cap:()=>s.chr/3,ped:()=>(s.od-b.od)/12,oro:()=>(s.gc-b.gc)/6,clk:()=>(s.cl-b.cl)/400,sin:()=>s.life/1e12,vel:()=>s.life/1e15};
 let best,bp=-1;
 s.x.mt.forEach(t=>{const m=MP.find(q=>q.id==t.id);if(!m||t.st)return;const p=Math.min(1,F[t.id]());if(p>bp){bp=p;best=m}});
 return best?'Meta más cercana: '+best.n+' ('+best.p(b)+') · +'+rw(best)+' sellos.':''};
// interfaz
const st=document.createElement('style');st.textContent='.xg{margin-top:12px;padding-top:10px;border-top:1px solid var(--bd)}.xi{font-size:13px;margin-bottom:6px}.xi small{display:block;color:var(--mu);font-size:12px}.xb{border:1px solid var(--am);background:none;color:var(--am);border-radius:8px;padding:8px 12px;font-weight:600;margin:4px 0}#xm{position:fixed;inset:0;z-index:21;background:#0008;display:flex;align-items:center;justify-content:center;padding:12px}#xm[hidden]{display:none}.xc{background:var(--cd);border:1px solid var(--bd);border-radius:12px;padding:12px;width:min(380px,100%);max-height:92vh;overflow:auto}.xc h2{font:600 17px var(--sf);margin-bottom:6px}.xc h3{font:600 13px system-ui;margin:8px 0 4px;color:var(--mu)}.xo{display:block;width:100%;text-align:left;border:1px solid var(--bd);background:var(--cd);border-radius:8px;padding:8px;margin-bottom:6px}.xo.on{border-color:var(--jd);box-shadow:0 0 0 1px var(--jd)}.xo b{display:block;font-size:14px}.xo small{color:var(--mu);font-size:12px}#xok{width:100%;border:1px solid var(--jd);background:var(--jd);color:#fff;border-radius:8px;padding:10px;font-weight:600;margin-top:6px}#xok:disabled{opacity:.5}#xno{width:100%;border:1px solid var(--bd);background:none;border-radius:8px;padding:8px;margin-top:6px;color:var(--mu)}@media(prefers-color-scheme:dark){#xok{color:#0e1614}}';document.head.appendChild(st);
document.body.insertAdjacentHTML('beforeend','<div id="xm" hidden role="dialog" aria-modal="true"><div class="xc"><h2>Linaje y decreto</h2><p class="hint" id="xt"></p><h3>Linaje (sube de nivel cada vez que lo eliges)</h3><div id="xl"></div><h3>Decreto de esta dinastía</h3><div id="xd"></div><button id="xok">Fundar dinastía</button><button id="xno">Cancelar</button></div></div>');
const box=document.createElement('div');box.id='xw';box.className='xg';box.hidden=true;$('#u').appendChild(box);
let md='',sL='',sD='',lph=0,lsig='';
function openPick(m){xe();const X=s.x;if(!X.of)X.of=DC.map(d=>d.id).sort(()=>Math.random()-.5).slice(0,3);md=m;sL=X.lin;sD='';pickDraw();$('#xm').hidden=false}
function pickDraw(){const X=s.x;
 $('#xl').innerHTML=LN.map(l=>'<button class="xo'+(sL==l[0]?' on':'')+'" data-l="'+l[0]+'"><b>'+l[1]+' '+l[2]+' · nv. '+X.li[l[0]]+' → '+(X.li[l[0]]+1)+'</b><small>'+l[3]+'</small></button>').join('');
 $('#xd').innerHTML=X.of.map(id=>{const d=DC.find(x=>x.id==id);return'<button class="xo'+(sD==id?' on':'')+'" data-d="'+id+'"><b>'+d.n+'</b><small>'+d.d+' · sellos ×'+String(d.sm).replace('.',',')+'</small></button>'}).join('');
 $('#xt').textContent=md=='found'?'Reinicias monedas, edificios y mejoras, y ganas +'+f(pgain())+' de legado.':'Se aplica a la dinastía en curso y reinicia sus metas.';
 const b=$('#xok');b.disabled=!(sL&&sD);b.textContent=md=='found'?'Fundar dinastía':'Aplicar'}
$('#xm').onclick=e=>{if(e.target.id=='xm'){$('#xm').hidden=true;return}const o=e.target.closest('[data-l],[data-d]');if(!o)return;if(o.dataset.l)sL=o.dataset.l;else sD=o.dataset.d;pickDraw()};
$('#xno').onclick=()=>{$('#xm').hidden=true};
function apply(){const X=s.x;X.li[sL]++;X.lin=sL;X.dec=sD;X.of=null;newMetas()}
$('#xok').onclick=()=>{if(!(sL&&sD))return;$('#xm').hidden=true;
 if(md=='found'){const g=pgain(),dy0=s.dy,ce=window.confirm;window.confirm=()=>true;try{pbOld()}finally{window.confirm=ce}
  if(s.dy>dy0){xe();const ex=Math.floor(g*.04*s.x.nv.lg);if(ex)s.lg+=ex;apply();calc();draw();save();toast('Linaje '+LN.find(l=>l[0]==sL)[2]+' · decreto «'+DC.find(d=>d.id==sD).n+'»'+(ex?' · +'+ex+' legado extra':''))}}
 else{apply();calc();draw();save();toast('Decreto «'+DC.find(d=>d.id==sD).n+'» activo')}};
const pbOld=$('#pb').onclick;$('#pb').onclick=()=>{if(pgain()<1)return;openPick('found')};
function xdraw(){const on=!!(s.lg||s.dy);box.hidden=!on;if(!on)return;xe();const X=s.x;
 const prog=X.mt.map(t=>{const m=MP.find(q=>q.id==t.id);return m&&!t.st?m.p(X.mb):''}).join(','),sig=[X.se,JSON.stringify(X.nv),X.lin,X.dec,JSON.stringify(X.mt),prog,!!s.h.aut,Math.floor(el()),s.c>=0?Object.values(X.nv).map((v,i)=>s.x.se>=trc(TR[i],v)?1:0).join(''):''].join('|');
 if(sig===lsig)return;lsig=sig;
 const ln=LN.find(l=>l[0]==X.lin),d=DC.find(x=>x.id==X.dec),mins=Math.floor(el());
 let h='<h2>Linaje y metas <small>📜 '+f(X.se)+' sellos</small></h2><div class="xi">'+(ln?ln[1]+' <b>'+ln[2]+'</b> nv. '+X.li[ln[0]]+' · '+ln[3]:'Sin linaje')+'<small>'+(d?'Decreto <b>'+d.n+'</b>: '+d.d:'Sin decreto')+'</small></div>'+(X.lin?'':'<button class="xb" data-a="now">Elegir linaje y decreto ahora</button>')+'<p class="hint">Metas de esta dinastía · '+mins+' min</p>';
 h+=X.mt.length?X.mt.map(t=>{const m=MP.find(q=>q.id==t.id);if(!m)return'';const tl=m.tl&&!t.st?' · límite '+m.tl+' min':'';return'<div class="od"><div class="oh"><span>'+m.n+'</span><span>'+(t.st==1?'✓':t.st==2?'✗':m.p(X.mb))+'</span></div><small>'+(t.st==1?'Cumplida':t.st==2?'Fallida':'Recompensa: '+rw(m)+' sellos'+tl)+'</small></div>'}).join(''):'<p class="empty">Las metas empiezan con la próxima dinastía.</p>';
 h+='<p class="hint" style="margin-top:10px">Árbol de sellos (permanente)</p>'+TR.map(t=>{if(AD.includes(t[0])&&!s.h.aut)return'';const nv=X.nv[t[0]],mx=t[5]&&nv>=t[5],c=trc(t,nv),ok=!mx&&X.se>=c;return'<div class="row"><span class="e">📜</span><div class="m"><b>'+t[1]+(nv?'<em>nv. '+nv+'</em>':'')+'</b><small>'+t[2]+'</small></div><button class="bt'+(ok?'':' no')+'" data-t="'+t[0]+'">'+(mx?'Máximo':'Mejorar<small>Coste '+c+' sellos</small>')+'</button></div>'}).join('');
 box.innerHTML=h}
box.onclick=e=>{const b=e.target.closest('button');if(!b)return;xe();const X=s.x;
 if(b.dataset.a=='now'){openPick('now');return}
 const t=TR.find(q=>q[0]==b.dataset.t);if(!t||(AD.includes(t[0])&&!s.h.aut))return;const nv=X.nv[t[0]],c=trc(t,nv);if((t[5]&&nv>=t[5])||X.se<c)return;X.se-=c;X.nv[t[0]]++;lsig='';calc();draw();save()};
function xtick(){if(!(s.lg||s.dy))return;xe();const X=s.x;if(!X.dst)newMetas();const m0=el();let ch=0;
 X.mt.forEach(t=>{if(t.st)return;const m=MP.find(q=>q.id==t.id);if(!m)return;const late=m.tl&&m0>m.tl,fl=m.fail&&m.fail();
  if(!late&&!fl&&m.ok(X.mb)){t.st=1;const r=rw(m);X.se+=r;ch=1;toast('Meta cumplida: '+m.n+' · +'+r+' sellos')}
  else if(late||fl){t.st=2;ch=1;toast('Meta fallida: '+m.n)}});
 const ph=m0<15?0:1;if(ph!==lph){lph=ph;calc()}if(ch){lsig='';save()}}
setInterval(xtick,1000);
xe();calc();draw();
})();