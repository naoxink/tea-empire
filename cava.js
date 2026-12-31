/* Imperio del Té · Cava y pu-erh del espejo (cargar la última, tras espejo.js)
   - indicador de la Reserva imperial en la cabecera
   - botones de la cava bloqueados mientras su efecto sigue activo
   - usos para el pu-erh sobrante del universo espejo */
(()=>{
// ---------- indicador de la Reserva imperial ----------
const st=document.createElement('style');st.textContent=`
#rsv{right:calc(12px + env(safe-area-inset-right,0px));background:var(--ice)}
#fz:not([hidden])~#rsv{margin-top:32px}`;
document.head.appendChild(st);
const ind=document.createElement('span');ind.id='rsv';ind.className='fz';ind.hidden=true;
$('.top').appendChild(ind);

// ---------- usos del pu-erh ----------
const SEG=15;   // segundos de producción de té que paga cada pu-erh (perderlo costó 60)
const coste=()=>Math.round(100*1.5**(s.esp.hj||0));
let box;
if($('#esw')){
 box=document.createElement('div');
 const fila=(e,t,d,botones)=>'<div class="row"><span class="e">'+e+'</span><div class="m"><b>'+t+'</b><small>'+d+'</small></div>'+botones+'</div>';
 box.innerHTML=fila('🏮','Subasta de añejos','','<button class="bt" data-x="v10" style="min-width:0"></button><button class="bt" data-x="vt" style="min-width:0"></button>')
  +fila('⚛️','Destilar antimateria','','<button class="bt" data-x="hoja"></button>');
 $('#esw').appendChild(box);
 box.onclick=ev=>{const b=ev.target.closest('button');if(!b||!s.esp)return;const e=s.esp,x=b.dataset.x,hay=Math.floor(e.fer||0);
  if(x==='hoja'){const c=coste();if(!s.am||hay<c)return;e.fer-=c;e.hj=(e.hj||0)+1;s.am.hojas++;toast('Destilada 1 hoja de antimateria 🍂')}
  else{const n=x==='v10'?10:hay;if(n<1||hay<n||!(cache.te>0))return;const g=n*SEG*cache.te;e.fer-=n;earn(g);toast('Subastados '+f(n)+' pu-erh: +'+f(g)+' monedas')}
  save();draw()};
}

const pon=(el,h)=>{if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h}};
const activar=(b,ok)=>{b.disabled=!ok;b.classList.toggle('no',!ok)};
function pinta(){
 const now=Date.now(),frenesi=bf-now,reserva=(s.bx||0)-now;
 ind.hidden=reserva<=0;
 if(reserva>0){const t='Reserva ×3 · '+mmss(Math.ceil(reserva/1e3));if(ind.textContent!==t)ind.textContent=t}
 // cava: 0 = Infusión añeja (frenesí), 2 = Reserva imperial
 [[0,frenesi],[2,reserva]].forEach(([i,ms])=>{const b=$('#pul [data-p="'+i+'"]');if(!b)return;
  b.disabled=ms>0;
  if(ms>0){b.classList.add('no');b.innerHTML='Activo<small>quedan '+mmss(Math.ceil(ms/1e3))+'</small>'}});
 if(!box||!s.esp)return;
 const hay=Math.floor(s.esp.fer||0),te=cache.te||0,[sub,des]=box.children,[v10,vt]=sub.querySelectorAll('button'),h=des.querySelector('button');
 pon(sub.querySelector('small'),'Cada pu-erh se paga como '+SEG+' s de té'+(te>0?' (+'+f(SEG*te)+')':''));
 pon(v10,'Vender 10');activar(v10,hay>=10&&te>0);
 pon(vt,'Todo');activar(vt,hay>=1&&te>0);
 pon(des.querySelector('small'),'+1 🍂 de antimateria. Cada vez cuesta un 50 % más');
 des.hidden=!s.am;
 pon(h,f(coste())+' pu-erh');activar(h,hay>=coste());
}
const d0=draw;draw=function(){d0();pinta()};
draw();
})();