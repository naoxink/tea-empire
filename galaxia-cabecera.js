/* Imperio del Té · Cabecera de Galaxia (cargar la última, tras cava.js)
   En modo Galaxia la cabecera solo muestra datos de la galaxia y
   los avisos de la Tierra se guardan en «Avisos» sin salir en pantalla. */
(()=>{
const enGalaxia=()=>document.body.classList.contains('gm');

// ---------- avisos que sí salen en Galaxia ----------
const DE_GALAXIA=/: vendido a |levantado$|^Los envíos de Cielo|^No se pudo|^Hoja dorada|^El Jardín recogió|^🏆 Logro: (Primer despegue|Ruta comercial|Cartógrafo estelar|Cliente de confianza|Sabor de otro mundo|Media despensa celestial|Catador del cosmos|Colapso)/;
const t0=toast;
toast=function(t){
 if(!enGalaxia()||DE_GALAXIA.test(t))return t0(t);
 TL.unshift([Date.now(),t]);if(TL.length>30)TL.pop();drawHist()};

// ---------- cabecera ----------
const st=document.createElement('style');st.textContent=`
#gxh{display:none}
body.gm header :is(.top,.rk,#mix-status,#by){display:none!important}
body.gm #gxE{display:none}
body.gm #gxh{display:block;font-variant-numeric:tabular-nums}
#gxh .a{display:flex;justify-content:space-between;align-items:baseline;gap:10px;white-space:nowrap}
#gxh .a b{font:700 26px var(--sf);color:#8a5cf6;overflow:hidden;text-overflow:ellipsis}
#gxh .a span{font-weight:600;color:var(--am)}
#gxh .c{display:flex;justify-content:space-between;gap:10px;margin-top:2px;font-size:13px}
#gxh .pb{margin-top:4px;flex:none}
#gxh .pb i{display:block;height:100%;background:#8a5cf6}`;
document.head.appendChild(st);

const box=document.createElement('div');box.id='gxh';
box.innerHTML='<div class="a"><b></b><span></span></div><div class="c"><span></span><span></span></div><div class="pb"><i></i></div>';
document.querySelector('header').prepend(box);
const [esencia,naves]=box.querySelector('.a').children,[almacen,llegada]=box.querySelector('.c').children,barra=box.querySelector('.pb i');
const set=(el,t)=>{if(el.textContent!==t)el.textContent=t};

function pinta(){
 const g=s.gal;if(!enGalaxia()||!g)return;
 const now=Date.now(),cel=s.cel||{};
 // mismas fórmulas que galaxia.js
 const huecos=2+((g.mn||{}).dq?1:0)+((s.am&&s.am.up.nave)?1:0)+((cel.up||{}).mu||0),cap=480+240*(g.alm||0);
 const listas=g.sh.filter(q=>q.fin<=now).length,viaje=g.sh.filter(q=>q.fin>now).map(q=>q.fin-now);
 set(esencia,'✨ '+f(cel.es||0)+' esencia');
 set(naves,'🚀 '+g.sh.length+'/'+huecos+' naves');
 set(almacen,'📦 '+Math.floor(g.b)+' / '+cap+' cajas');
 let t='Sin naves en viaje';
 if(listas)t='✓ '+listas+(listas>1?' listas':' lista')+' para vender';
 else if(viaje.length){const x=Math.ceil(Math.min(...viaje)/1e3),h=Math.floor(x/3600);t='Próxima en '+(h?h+' h '+Math.floor(x%3600/60)+' min':mmss(x))}
 set(llegada,t);
 barra.style.width=Math.min(100,g.b/cap*100)+'%';
}

// al entrar en Galaxia se descartan los avisos de la Tierra pendientes o visibles
let antes=false;
function modo(){
 const gm=enGalaxia();
 if(gm&&!antes){
  for(let i=TQ.length-1;i>=0;i--)if(!DE_GALAXIA.test(TQ[i]))TQ.splice(i,1);
  const e=$('#ts');if(!DE_GALAXIA.test(e.textContent))e.classList.remove('on')}
 antes=gm;pinta()}
new MutationObserver(modo).observe(document.body,{attributes:true,attributeFilter:['class']});
setInterval(pinta,500);
modo();
})();