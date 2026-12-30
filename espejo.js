/* Imperio del Té · Universo espejo (cargar la última, tras progresion.js)
   Solo si existe s.esp. Los tés (menos el recolector) no pagan: llenan una reserva que caduca. */
(()=>{
const E=()=>{const e=s.esp;e.r=e.r||0;e.j=e.j||0;e.fer=e.fer||0;e.up=e.up||{};e.t=e.t||Date.now();return e};
const lv=k=>E().up[k]||0;
const aut=()=>lv('auto')&&!E().pausa;
const H=()=>600*(1+.5*lv('frio'));              // segundos en perder la mitad
const teaw=()=>s.n.slice(NT).reduce((a,b)=>a+b,0);
const cap=()=>(cache.te||0)*Math.min(1800,60+4*teaw());
const capJ=()=>cap()*(lv('tarro')?.5:.25);
// id, nombre, efecto, coste en pu-erh, máximo
const UP2=[['auto','Venta automática','Vende la reserva sola, también offline',()=>30,1],
['tarro','Tarro mayor','El tarro guarda el doble',()=>20,1],
['frio','Bodega fría','El té tarda un 50 % más en caducar',l=>25*(l+1),3]];

const c0=calc;calc=function(){c0();if(!s.esp){cache.te=0;return}
 let te=0;G.forEach((g,i)=>{if(!g.k&&i)te+=g.tot});cache.te=te;cache.cps-=te};

// avanza la reserva dt segundos con una entrada de R por segundo
function paso(dt,R){const e=E(),T=cache.te;if(dt<=0||!(T>0))return;
 if(aut()){const v=e.r+R*dt*.96;e.r=0;if(v>0)earn(v);return}
 const l=Math.LN2/H(),k=Math.exp(-l*dt),n=Math.min(cap(),e.r*k+R*(1-k)/l);
 e.fer+=Math.max(0,e.r+R*dt-n)/T/60;e.r=n}       // 1 pu-erh por minuto de producción perdida
function tick(){if(!s.esp){box.hidden=true;return}const e=E(),now=Date.now(),dt=(now-e.t)/1e3;e.t=now;
 // tras 2 h el té del tarro ha madurado: no caduca y vale un 50 % más
 if(e.j&&now>=e.fin){if(aut()){earn(e.j*1.5);e.j=0;toast('Té maduro vendido: +50 %')}else if(e.av!==e.fin){e.av=e.fin;toast('El té del tarro ha madurado')}}
 if(e.off!==undefined){const h=Math.max(1,Math.min(dt,(12+12*(s.h.off||0)+ssum('o'))*3600));paso(h,e.off/h);delete e.off}
 else paso(dt,(cache.te||0)*fm());
 pinta()}

const box=document.createElement('div');box.id='esw';box.hidden=true;
box.style.cssText='margin-top:10px;padding:10px;border:1px solid #8b4dff;border-radius:10px';
box.innerHTML='<h2>Té fresco <small></small></h2><div class="cb"><i></i></div><p class="hint"></p><div class="ft"><button data-a="vender"></button><button data-a="tarro"></button></div><p class="hint">Los tés llenan la reserva y caducan. El teaware la amplía. Lo perdido fermenta en pu-erh.</p><div></div>';
$('#clk').after(box);
const [h2,bar,info,btns,,shop]=box.children;
UP2.forEach(u=>{shop.insertAdjacentHTML('beforeend','<div class="row"><span class="e">🟤</span><div class="m"><b>'+u[1]+'</b><small>'+u[2]+'</small></div><button class="bt" data-u="'+u[0]+'"></button></div>')});
const set=(el,t)=>{if(el.textContent!==t)el.textContent=t};
function pinta(){const e=E(),c=cap();box.hidden=false;
 set(h2.firstElementChild,'+'+f(cache.te||0)+'/s · 🟤 '+f(Math.floor(e.fer))+' pu-erh');
 bar.firstChild.style.width=(c?Math.min(100,e.r/c*100):0)+'%';
 set(info,!(cache.te>0||e.r>0||e.j>0)?'🌌 Estás en el universo espejo. Compra tu primer té para empezar a llenar la reserva.':f(e.r)+' / '+f(c)+(e.j?' · tarro: '+f(e.j)+(Date.now()>=e.fin?' (maduro)':' ('+Math.ceil((e.fin-Date.now())/6e4)+' min)'):''));
 set(btns.children[0],'Vender '+f(e.r));
 set(btns.children[1],!e.j?'Sellar tarro 2 h':Date.now()>=e.fin?'Vender tarro maduro '+f(e.j*1.5):'Abrir y vender tarro (sin bonus)');
 UP2.forEach((u,i)=>{const b=shop.children[i].lastChild,l=lv(u[0]),mx=l>=u[4],p=u[3](l);
  const sw=u[0]==='auto'&&mx;set(b,sw?(e.pausa?'Pausada':'Activada'):mx?'Máximo':p+' pu-erh');b.classList.toggle('no',sw?!!e.pausa:mx||e.fer<p)})}
box.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;const e=E(),{a,u}=b.dataset;
 if(a==='vender'&&e.r>0){earn(e.r);e.r=0}
 if(a==='tarro'){if(e.j){earn(e.j*(Date.now()>=e.fin?1.5:1));e.j=0}else{const v=Math.min(e.r,capJ());if(v>0){e.r-=v;e.j=v;e.fin=Date.now()+72e5}}}
 if(u==='auto'&&lv(u))e.pausa=e.pausa?0:1;
 else if(u){const x=UP2.find(q=>q[0]===u),l=lv(u),p=x[3](l);if(l<x[4]&&e.fer>=p){e.fer-=p;e.up[u]=l+1}}
 save();pinta()};
calc();draw();tick();
setInterval(tick,500);
})();