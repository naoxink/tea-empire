/* Imperio del Té · Ajustes (cargar la última, tras interfaz.js) */
(()=>{
const OBRA=1e34,   // coste de la Gran Obra (antes 1e38)
      RANGO=1e34;  // último rango (antes 1e35)

// ---------- metas finales ----------
UP.find(u=>u[0]=='fin')[3]=OBRA;
RK[RK.length-1][0]=RANGO;
TI.find(t=>t.id=='r'+(RK.length-1)).rq='Acumula '+f(RANGO);
const g0=goal;goal=function(){return g0().replace(f(1e38),f(OBRA))};

// ---------- pedidos ----------
const o0=orders;
orders=function(dt){
 o0(dt);
 const now=Date.now(),cap2=s.chr===1&&s.cod<10;
 // siguiente pedido: 6 s en el capítulo 2, 25 s como mucho el resto
 nextOr=Math.min(nextOr,now+(cap2?6e3:25e3));
 if(!cap2)return;
 // capítulo 2: cada pedido pide unos 35 s de producción y da 90 s de margen
 s.or.forEach(o=>{if(o.fx)return;o.fx=1;
  o.tg=Math.min(o.tg,o.pg+G[o.i].tot*35);
  o.end=Math.max(o.end,now+9e4);
  if(o.rw)o.rw=Math.min(o.rw,cache.cps*35)});
};
// ---------- Ascensión: no se pierde nada y cada estrella desbloquea algo ----------
const PERK=['mezclas sin reposo','hojas doradas mucho más frecuentes','ingresos ×3'];
const fin=UP.find(u=>u[0]=='fin');

// la Gran Obra cuesta ×10 por cada estrella; la 3.ª estrella triplica ingresos
const c0=calc;calc=function(){
 fin[3]=OBRA*10**s.as;
 c0();
 if(s.as>=3){G.forEach(g=>{g.u*=3;g.tot*=3});cache.cps*=3}
};
goal=function(){return g0().replace(f(1e38),f(fin[3]))};

setInterval(()=>{
 if(s.as>=1&&s.mx)s.mcd=Math.min(s.mcd,s.mx.end);
 if(s.as>=2)gdAt=Math.min(gdAt,Date.now()+45e3);
},500);

const asc=$('#asb').onclick;
$('#asb').onclick=()=>{
 if(!s.up.fin)return;
 const next=PERK[s.as]?' y desbloqueas: '+PERK[s.as]:'';
 if(!confirm('¿Ascender? Reinicias monedas, edificios y mejoras. Conservas legado y Herencia. Ganas estrellas (+50 % de ingresos cada una)'+next+'.'))return;
 const keep={lg:s.lg,sp:s.sp,h:{...s.h},au:s.au},ask=window.confirm;
 window.confirm=()=>true;
 try{asc()}finally{window.confirm=ask}
 Object.assign(s,keep);calc();draw();save();
};

const x0=drawX;drawX=function(){
 x0();
 if(!(s.up.fin||s.as))return;
 $('#asd').textContent='Reinicia monedas, edificios y mejoras; conservas legado y Herencia. Cada estrella da +50 % de ingresos. '
  +PERK.map((p,i)=>(s.as>i?'✓ ':'★'+(i+1)+': ')+p).join(' · ')
  +'. Requiere la Gran Obra ('+f(fin[3])+').';
};

calc();draw();
})();