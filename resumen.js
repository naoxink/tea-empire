/* Imperio del Té · Resumen al volver (cargar justo tras monumentos.js)
   Toma una foto del estado antes de que carguen Cielo y Galaxia y, cuando todo
   ha arrancado, añade a la ventana lo que ha pasado mientras no estabas. */
(()=>{
if(typeof T0!=='number')return;
const TEC=['Rocío de Selene','Niebla de Orión','Hoja de cometa','Flor de púlsar','Cosecha del eclipse','Primera infusión','Brote de Andrómeda','Escarcha de Plutón','Ámbar de supernova','Néctar de cuásar','Humo del horizonte','Té del último sol'];
const foto=()=>{const g=s.gal||{},c=s.cel||{};return{
 es:c.es||0,col:Object.keys(c.col||{}),sh:(g.sh||[]).map(q=>({id:q.id,fin:q.fin})),b:g.b,
 dy:s.dy,lg:s.lg,se:(s.x&&s.x.se)||0,ach:Object.keys(s.ach).length}};
const a=foto();
// lo que se llenó el almacén desde el último guardado se calcula al arrancar Galaxia
const st=document.createElement('style');
st.textContent='.wbc{max-height:88vh;overflow-y:auto}.wbs{font:600 13px system-ui;color:var(--mu);margin:10px 0 2px}';
document.head.appendChild(st);

function resumen(){
 if($('#wb').hidden)return;
 const b=foto(),now=Date.now(),ids=new Set(b.sh.map(q=>q.id)),antes=new Set(a.sh.map(q=>q.id));
 const llegadas=a.sh.filter(q=>q.fin>T0&&q.fin<=now).length,
  vendidas=a.sh.filter(q=>!ids.has(q.id)).length,
  nuevas=b.sh.filter(q=>!antes.has(q.id)).length,
  listas=b.sh.filter(q=>q.fin<=now).length,
  viajando=b.sh.length-listas,
  tes=b.col.filter(k=>!a.col.includes(k)).map(k=>TEC[k]);
 const fila=(t,v)=>'<div class="wr"><span>'+t+'</span><b>'+v+'</b></div>';
 const bloque=(t,L)=>{const h=L.filter(x=>x[1]).map(x=>fila(x[0],x[1])).join('');return h?'<p class="wbs">'+t+'</p>'+h:''};
 const gal=s.as?bloque('🚀 Galaxia',[
  ['Naves que han llegado',llegadas],
  ['Ventas automáticas',vendidas],
  ['Naves reenviadas',nuevas],
  ['Esperando que vendas',listas],
  ['Aún en viaje',viajando],
  ['Esencia ganada',b.es>a.es?'+'+f(b.es-a.es)+' ✨':0],
  ['Tés celestiales nuevos',tes.join(', ')],
  ['Almacén',b.b===undefined?0:Math.floor(b.b)+' / '+(480+240*(s.gal.alm||0))+' cajas']]):'';
 const prog=bloque('🏛️ Progreso',[
  ['Dinastías fundadas solas',b.dy-a.dy],
  ['Legado ganado',b.lg>a.lg?'+'+f(b.lg-a.lg):0],
  ['Sellos ganados',b.se>a.se?'+'+f(b.se-a.se):0],
  ['Logros nuevos',b.ach-a.ach]]);
 $('#wbl').insertAdjacentHTML('beforeend',gal+prog);
}
// DOMContentLoaded llega cuando ya se han ejecutado galaxia.js y colapso.js
document.addEventListener('DOMContentLoaded',resumen);
})();