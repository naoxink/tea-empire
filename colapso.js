/* Imperio del Té · Colapso de la galaxia (cargar la última, tras galaxia.js)
   Estado propio en s.am = {hojas, n, up}. Sobrevive al colapso junto con los logros. */
(()=>{
const COPIA='imperioTeCopia';
const am=()=>s.am||(s.am={hojas:0,n:0,up:{}});
// id, icono, nombre, efecto, coste(nivel), máximo
const UPA=[
['adm','🤖','Administrador heredado','Empiezas con el administrador activo',()=>5,1],
['nave','🚀','Nave de antimateria','+1 nave permanente en la galaxia',()=>8,1],
['rel','🕰️','Reloj eterno','Conservas el Reloj dinástico desde el principio',()=>10,1],
['ing','⚛️','Té antimateria','Ingresos en la Tierra ×2 por nivel',l=>4*(l+1),99]];
const lv=k=>(s.am&&s.am.up[k])||0;
const col=()=>Object.keys((s.cel&&s.cel.col)||{}).length;
const mon=()=>['obs','fue','far','rel'].filter(k=>s.cel&&s.cel.mo&&s.cel.mo[k]).length+['dq','cn','ex','cg'].filter(k=>s.gal&&s.gal.mn&&s.gal.mn[k]).length;
const listo=()=>col()>=12&&mon()>=8;
const ganancia=()=>10+Math.floor(Math.sqrt(((s.cel&&s.cel.es)||0)/1000))+Math.floor(Object.values((s.gal&&s.gal.po)||{}).reduce((a,b)=>a+b,0)/5);

// lo comprado se aplica al empezar cada universo
function aplicar(){
 if(lv('adm')){s.h.aut=1;s.au=1}
 if(lv('rel')){const c=s.cel||(s.cel={});c.mo=c.mo||{};c.mo.rel=1;const g=s.gal||(s.gal={b:120,t:Date.now(),sh:[],rep:{},te:1,wa:0,modo:1});if(g.reloj===undefined)g.reloj=1}}
const c0=calc;calc=function(){c0();const m=2**lv('ing');if(m===1)return;G.forEach(g=>{g.u*=m;g.tot*=m});cache.cps*=m;cache.click*=m};

// s se sustituye antes de recargar, para que el guardado de salida escriba la partida nueva
function colapsar(espejo){
 if(!listo())return;
 const n=ganancia()*(espejo?2:1);
 if(!confirm('¿Colapsar la galaxia? Pierdes TODO menos logros y hojas de antimateria. '+(espejo?'Irás al universo espejo, donde el té caduca. ':'')+'Ganarás '+n+' hojas. Se guarda una copia de la partida actual.'))return;
 save();
 try{localStorage.setItem(COPIA,JSON.stringify(s))}catch(e){toast('No se pudo guardar la copia: colapso cancelado');return}
 const a=am();
 const hist={all:(a.all||0)+s.all,pk:Math.max(a.pk||0,s.pk),dy:(a.dy||0)+s.dy};
   s=Object.assign(fresh(),
   {pt:s.pt,cl:s.cl,gc:s.gc,gb:s.gb,od:s.od,ach:s.ach,
   am:{hojas:a.hojas+n,n:a.n+1,up:a.up,...hist}},
   espejo?{esp:{fer:0,up:{}}}:{});
 aplicar();calc();save();location.reload()}
function recuperar(){
 const raw=localStorage.getItem(COPIA);if(!raw||!confirm('¿Volver a la partida de antes del último colapso? Se descarta la actual, incluidas sus hojas.'))return;
 s=Object.assign(fresh(),JSON.parse(raw));calc();localStorage.removeItem(COPIA);save();location.reload()}

const st=document.createElement('style');st.textContent=`
#amw{margin-top:14px;padding:10px;border-radius:10px;background:linear-gradient(135deg,#0d0618,#2a0f4a);color:#efe6ff;border:1px solid #8b4dff}
#amw h2{margin-bottom:6px}#amw small{color:#c3b0e8}#amw .row{border-color:#ffffff26}#amw .m small{color:#c3b0e8}
#amw button{border:1px solid #b98cff;background:#b98cff;color:#14062a;border-radius:8px;padding:8px 10px;font-weight:700}
#amw button:disabled{background:none;color:#c3b0e8;border-color:#ffffff40}
#amw .op{display:block;width:100%;margin-top:8px;text-align:left}
html.anti header{border-bottom:3px solid #8b4dff;box-shadow:0 6px 24px -8px #8b4dff}
html.anti #co{color:#a66bff}html.anti #clk{box-shadow:0 0 22px -4px #8b4dff}`;
document.head.appendChild(st);
const box=document.createElement('div');box.id='amw';box.hidden=true;$('#e').appendChild(box);
let html='',abierto=false;
function pinta(){
 const ver=!!(s.am||s.as);box.hidden=!ver;document.documentElement.classList.toggle('anti',!!(s.am&&s.am.n));if(!ver)return;
 const h0=(s.am&&s.am.hojas)||0;
 let h='<h2>Antimateria <small>🍂 '+h0+' hojas · '+((s.am&&s.am.n)||0)+' colapsos</small></h2><small>Para colapsar: tés celestiales '+col()+'/12 · monumentos '+mon()+'/8</small>';
 h+='<button class="op" data-a="abrir"'+(listo()?'':' disabled')+'>💥 Colapsar la galaxia'+(listo()?' (+'+ganancia()+' 🍂)':'')+'</button>';
 if(abierto&&listo())h+='<button class="op" data-a="igual">🔁 Reglas de siempre · +'+ganancia()+' 🍂<br>Desde cero, sin nada nuevo</button><button class="op" data-a="espejo">🌌 Universo espejo · +'+ganancia()*2+' 🍂<br>Desde cero y el té caduca</button>';
 if(s.am&&s.am.n)UPA.forEach(u=>{const l=lv(u[0]),mx=l>=u[5],c=u[4](l),no=mx||h0<c;
  h+='<div class="row"><span class="e">'+u[1]+'</span><div class="m"><b>'+u[2]+(u[5]>1&&l?' <em>nv. '+l+'</em>':'')+'</b><small>'+u[3]+'</small></div><button data-u="'+u[0]+'"'+(no?' disabled':'')+'>'+(mx?'Tuyo':c+' 🍂')+'</button></div>'});
 if(localStorage.getItem(COPIA))h+='<button class="op" data-a="copia">↩️ Recuperar la partida anterior</button>';
 if(h!==html){html=h;box.innerHTML=h}}
box.onclick=e=>{const b=e.target.closest('button');if(!b)return;const{a,u}=b.dataset;
 if(a==='abrir')abierto=!abierto;
 if(a==='igual')colapsar(false);
 if(a==='espejo')colapsar(true);
 if(a==='copia')recuperar();
 if(u){const x=UPA.find(q=>q[0]===u),d=am(),l=lv(u),c=x[4](l);if(l<x[5]&&d.hojas>=c){d.hojas-=c;d.up[u]=l+1;aplicar();calc();save();draw()}}
 pinta()};
A.push(['am1','Colapso','Colapsa la galaxia por primera vez',()=>!!(s.am&&s.am.n>=1)]);
lastA=-1;calc();draw();pinta();
setInterval(pinta,1000);
})();