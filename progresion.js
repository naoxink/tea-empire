/* Imperio del Té · Progresión (cargar la última, tras colapso.js)
   Oculta cada sección, dato o logro hasta que su mecánica está a la vista.
   Usa una clase propia para no pelearse con los `hidden` de los demás scripts.
   No cambia la partida ni la lógica: solo lo que se ve. */
(()=>{
const st=document.createElement('style');st.textContent='.pg-off{display:none!important}';document.head.appendChild(st);
const off=(el,v)=>{if(el)el.classList.toggle('pg-off',!!v)};
const q=c=>document.querySelector(c);
const txt=(el,t)=>{if(el&&el.textContent!==t)el.textContent=t};

// ---------- condiciones ----------
// «veterano»: ya ha reiniciado alguna vez, no se le vuelve a esconder lo aprendido
const vet=()=>!!(s.dy||s.as||(s.am&&s.am.n));
const desde=x=>vet()||s.all>=x;
const edif=()=>s.n.reduce((a,b)=>a+b,0);
const rel=()=>Object.values(s.rl||{}).filter(v=>v>0).length;
const tecel=()=>Object.keys((s.cel&&s.cel.col)||{}).length;
const F={
 siempre:()=>true,
 ware:()=>vet()||!!s.fl.w,
 mejoras:()=>vet()||!!s.fl.u,
 cer:()=>vet()||!!s.fl.ceremony,
 ped:()=>vet()||!!s.fl.orders,
 mix:()=>vet()||!!s.fl.mix,
 oro:()=>vet()||!!s.fl.gold,
 reliq:()=>rel()>0||F.ped(),
 dinastia:()=>!!(s.lg||s.dy||s.as)||s.all>=1e11,
 fundada:()=>vet(),
 obra:()=>!!(s.up.fin||s.as)||s.all>=1e28,
 galaxia:()=>s.as>0,
 colapso:()=>!!(s.am&&s.am.n)||(s.as>0&&tecel()>=6)
};

// ---------- logros: qué hace falta para ver cada uno (los conseguidos se ven siempre) ----------
const LOG={w1:'ware',w2:'ware',i1:'fundada',i2:'fundada',h3:'fundada',
 u1:'mejoras',u2:'mejoras',d1:'dinastia',d2:'fundada',d3:'fundada',h4:'fundada',
 o1:'oro',o2:'oro',gd:'oro',m1:'cer',m2:'cer',m3:'cer',p1:'ped',p2:'ped',p3:'ped',pd:'ped',
 q1:'mix',q2:'mix',z1:'obra',x1:'obra',k1:'fundada',k2:'fundada',
 rl1:'reliq',rl2:'reliq',rl3:'reliq',rl4:'reliq',dy1:'fundada',dy2:'fundada',nc:'fundada',ar:'fundada',mx:'fundada',am1:'colapso'};
// los de ingresos y monedas aparecen cuando se está a 1/1000 de la meta
const META={g2:1e3,g3:1e6,g4:1e9,a2:1e6,a3:1e10,a4:1e16};
const veLogro=id=>{
 if(s.ach[id])return true;
 if(id.startsWith('gx'))return F.galaxia();
 if(META[id])return desde(META[id]);
 return F[LOG[id]||'siempre']()};

function logros(){const l=$('#alist');let n=0;
 l.querySelectorAll('.ac').forEach((d,i)=>{const a=A[i];if(!a)return;const v=veLogro(a[0]);if(v)n++;off(d,!v)});
 off(l.querySelector('h3'),!F.galaxia()); // cabecera «Galaxia»
 const k=Object.keys(s.ach).length;txt($('#at'),k+'/'+n+' · +'+k*2+' % ingresos')}

// ---------- estadísticas agrupadas ----------
const DATO={
 'En esta dinastía':'dinastia','Mejoras compradas':'mejoras',
 'Dinastías fundadas':'fundada','Era':'fundada','Estrellas':'obra','Legado libre / total':'fundada','Niveles de Herencia':'fundada','Desafíos':'fundada',
 'Linaje actual':'fundada','Niveles de linaje':'fundada','Decreto activo':'fundada','Metas de esta dinastía':'fundada','Sellos disponibles':'fundada','Niveles del árbol de sellos':'fundada',
 'Reliquias':'reliq','Niveles de reliquias':'reliq','Ceremonias':'cer','Mezclas descubiertas':'mix',
 'Pedidos entregados':'ped','Hojas doradas':'oro','Mejor racha de hojas doradas':'oro','Años de cava':'cava'};
F.cava=()=>s.n[7]>0||s.pu>0;
function estadisticas(){const h=q('#sg2');if(!h)return;
 [...h.children].forEach(g=>{const grid=g.querySelector('.sg');if(!grid)return;let n=0;
  grid.querySelectorAll('span').forEach(a=>{const v=F[DATO[a.textContent]||'siempre']();if(v)n++;off(a,!v);off(a.nextElementSibling,!v)});
  off(g,!n)})}

// ---------- ceremonias: las que ya puedes empezar y la siguiente ----------
function ceremonias(){let next=false;
 [...$('#clist').children].forEach((d,i)=>{const x=SETS[i];let v=vet()||sLv(x)>0||s.n[x[1]]>0&&s.n[NT+x[2]]>0;
  if(!v&&!next){v=true;next=true}
  off(d,!v)})}

// ---------- títulos: los conseguidos y solo el siguiente bloqueado ----------
function titulos(){let next=false;
 [...$('#tis').options].forEach(o=>{let v=!o.disabled;if(!v&&!next){v=true;next=true}
  if(!v)o.remove()})}

function progresion(){
 // Compras
 document.querySelectorAll('.fb').forEach(b=>off(b,!(vet()||edif()>=10)));
 // Progreso
 off($('#tw'),!desde(1e3));
 off($('#bd'),!desde(1e4));
 off(q('[data-cz="chart"]'),!desde(1e3));
 off($('#rlw'),!F.reliq());
 off($('#amw'),!F.colapso()&&!localStorage.getItem('imperioTeCopia'));
 // Mejoras: el monumento más barato cuesta 2.000 de legado
 off($('#mow'),!(s.lg>=1000||Object.keys(s.mo||{}).length));
 // Paisaje: primero solo el dibujo; los controles llegan con él
 off(q('#vis .vb'),!(s.vx&&s.vx.max>0));
 document.querySelectorAll('#vis .hint').forEach(p=>off(p,!desde(1e4)));
 logros();estadisticas();ceremonias();titulos();
}
const d0=draw;draw=function(){d0();progresion()};
draw();
})();