/* Imperio del Té · Escritorio (cargar la última, tras evolucion.js)
   Desde 900 px: Cosecha fija a la izquierda y el resto en pestañas arriba.
   Por debajo de 900 px no cambia nada. */
(()=>{
const mq=matchMedia('(min-width:900px)');
const st=document.createElement('style');st.textContent=`
@media(min-width:900px){
 body{padding-bottom:16px}
 header{padding-left:max(16px,calc((100% - 1328px)/2));padding-right:max(16px,calc((100% - 1328px)/2))}
 header nav{display:flex;position:static;gap:4px;margin-top:8px;padding:0;border:0;background:none}
 header nav button{flex:none;padding:8px 18px;font-size:14px;border-radius:8px}
 header nav button:hover{background:var(--no)}
 header nav button.on{box-shadow:inset 0 -2px var(--jd);background:var(--no)}
 header nav button[data-t=h]{display:none}

 main{max-width:1360px;padding:14px 16px;gap:14px;align-items:start;
  grid-template-columns:minmax(320px,380px) minmax(0,1fr) minmax(0,1fr);
  grid-template-rows:repeat(4,auto) 1fr;grid-template-areas:none}
 main>:is(#gl,#guide,#chp,#h,#t,#w,#u,#c,#e,#a){grid-area:auto}
 main>.p:not(.on){display:none}
 main>#h{display:block;grid-column:1;grid-row:1/-1;position:sticky;
  top:calc(var(--hh,170px) + 12px);max-height:calc(100vh - var(--hh,170px) - 24px);
  overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}
 main>#gl,main>#guide,main>#chp,main>#u,main>#c,main>#cel{grid-column:2/-1}
 main>#t,main>#e{grid-column:2}
 main>#w,main>#a{grid-column:3}
 main:has(>#w[hidden])>#t{grid-column:2/-1}
 main>.p{scroll-margin-top:calc(var(--hh,170px) + 12px)}

 /* Mejoras: dos columnas */
 #u.on{columns:2 340px;column-gap:20px}
 #u>*{break-inside:avoid;margin-top:0;margin-bottom:12px}
 #ups{grid-template-columns:repeat(auto-fill,minmax(200px,1fr))}
 #chapters{grid-template-columns:repeat(3,minmax(0,1fr))}

 /* ratón */
 .row:not(.lk):hover{background:color-mix(in srgb,var(--jd) 7%,transparent)}
 .up:not(.no):hover{border-color:var(--jd)}
}
@media(min-width:900px) and (max-width:1149px){
 main>#t,main>#w,main>#e,main>#a{grid-column:2/-1}
}`;
document.head.appendChild(st);

const header=document.querySelector('header'),nav=$('#nv'),mark=document.createComment('nav');
nav.before(mark);
let last='t w';
// activa una pestaña sin simular un clic (no marca guías como vistas)
function show(t){
 const b=[...nav.children].find(x=>x.dataset.t===t&&!x.hidden)||nav.querySelector('[data-t="t w"]');
 nav.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
 document.querySelectorAll('.p').forEach(p=>p.classList.toggle('on',b.dataset.t.split(' ').includes(p.id)));
}
// «Cosecha» siempre está visible en escritorio: si algo la activa, se mantiene la pestaña anterior
nav.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.t!=='h')last=b.dataset.t;else if(mq.matches)show(last)});
function place(){
 if(mq.matches){header.appendChild(nav);const on=nav.querySelector('.on');show(!on||on.dataset.t==='h'?last:on.dataset.t)}
 else mark.after(nav);
}
mq.addEventListener('change',place);
new ResizeObserver(()=>document.documentElement.style.setProperty('--hh',header.offsetHeight+'px')).observe(header);
place();
})();