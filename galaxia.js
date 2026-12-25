/* Imperio del Té · Galaxia, fase 1 (cargar la última, tras escritorio.js). Se abre con la 1.ª estrella */
(()=>{
const CAJA=1e4,CAP=480; // una caja cada 10 s; bodega máxima (80 min)
// icono, planeta, minutos, cajas, té favorito, teaware favorito, multiplicador de pago
const PL=[
['🌕','Puerto Selene',1,30,1,0,1],
['🔴','Bazar de Marte',3,60,5,1,1],
['🪐','Anillos de Saturno',5,90,3,6,1.1],
['🌌','Mercado de Orión',60,240,7,2,1.3],
['✨','Corte de Andrómeda',480,480,8,7,1.6]];
const MODO=[[0,'Vendo yo'],[1,'Vender al llegar'],[1.25,'Esperar a ×1,25'],[1.5,'Esperar a ×1,5']];

const G0=()=>{const g=s.gal||(s.gal={b:120,t:Date.now(),sh:[],rep:{},te:1,wa:0,modo:1});return g};
const huecos=()=>2+((s.cel&&s.cel.up&&s.cel.up.mu)||0);
const precio=(p,t)=>1+.45*Math.sin(t/24e4+p*2.1)+.25*Math.sin(t/9e4+p*5);
const xp=v=>'×'+v.toFixed(2).replace('.',',');
const nivel=p=>Math.min(10,Math.floor(Math.sqrt((G0().rep[p]||0)/3)));
const tiempo=ms=>{const x=Math.max(0,Math.ceil(ms/1e3)),h=Math.floor(x/3600),m=Math.floor(x%3600/60);return h?h+' h '+m+' min':mmss(x)};
// solo puedes cargar lo que tienes en la Tierra (el primer té y el bambú, siempre)
const tes=()=>TEA.map((_,i)=>i).filter(i=>i===1||(i>1&&s.n[i]>0));
const wares=()=>WARE.map((_,j)=>j).filter(j=>j===0||s.n[NT+j]>0);
function bonus(p,te,wa){return PL[p][6]*(te===PL[p][4]?1.5:1)*(wa===PL[p][5]?1.5:1)*(1+.03*(te-1+wa))*(1+.05*nivel(p))}
const paga=(q,v)=>Math.max(1,Math.round(q.n/40*v*bonus(q.p,q.te,q.wa)));

const mc=()=>s.cel||{};
const viaje=p=>PL[p][2]*6e4*(1-.1*((mc().up||{}).ve||0))*((mc().mo||{}).far?.75:1);
function bodega(){const g=G0(),now=Date.now();g.b=Math.min(CAP,g.b+Math.max(0,now-g.t)/CAJA);g.t=now}
function enviar(p){const g=G0(),P=PL[p];bodega();
 if(g.sh.length>=huecos()||g.b<P[3])return;
 const te=tes().includes(g.te)?g.te:1,wa=wares().includes(g.wa)?g.wa:0;
 g.b-=P[3];g.sh.push({id:Date.now()+Math.random(),p,te,wa,n:P[3],ini:Date.now(),fin:Date.now()+viaje(p),modo:g.modo,k:0});
 save();pinta()}
function vender(q,t){const g=G0(),i=g.sh.indexOf(q);if(i<0)return;
 const v=precio(q.p,t),es=paga(q,v),c=s.cel||(s.cel={});
 g.sh.splice(i,1);c.es=(c.es||0)+es;c.col=c.col||{};
 g.rep[q.p]=(g.rep[q.p]||0)+(PL[q.p][2]<=5?2:1);
 let m=PL[q.p][1]+': vendido a '+xp(v)+', +'+es+' esencia';
 // los tés celestiales exigen vender caro; los 6 raros, además, una ruta larga
 const faltan=[...Array(12).keys()].filter(n=>!c.col[n]&&(n<6||PL[q.p][2]>=60));
 if(v>=1.3&&faltan.length&&Math.random()<(PL[q.p][2]>=60?.3:.04)){c.col[faltan[0]]=1;m+=' y un té celestial nuevo'}
 toast(m);calc();save()}
// órdenes automáticas, también con el juego cerrado
function repetir(q){const g=G0(),P=PL[q.p];bodega();
 if(!(mc().mo||{}).obs||g.b<P[3]||g.sh.length>=huecos())return;
 g.b-=P[3];g.sh.push({...q,id:Date.now()+Math.random(),ini:Date.now(),fin:Date.now()+viaje(q.p),k:0});save()}
function ordenes(){const now=Date.now();G0().sh.slice().forEach(q=>{if(!q.modo||now<q.fin)return;
 if(q.modo===1){vender(q,q.fin);repetir(q);return}
 for(let t=Math.max(q.fin,q.k);t<=now;t+=1e4)if(precio(q.p,t)>=q.modo){vender(q,t);repetir(q);return}
 q.k=now})}

const css=document.createElement('style');css.textContent=`
#cel .row:has([data-x^="s"]),#cel h3:has(+.row>[data-x^="s"]),#cel h3:first-of-type,#cel h3:first-of-type+.hint{display:none}
#gx{grid-column:1/-1}
#gx h3{font:600 15px var(--sf);margin:18px 0 6px}
#gx .paso{background:var(--no);border-left:3px solid var(--am);border-radius:8px;padding:10px;font-weight:600}
#gx .c{border:1px solid var(--bd);border-radius:10px;padding:10px;margin-bottom:8px}
#gx .c.ok,#gx .c.ab{border-color:var(--jd);box-shadow:0 0 0 1px var(--jd)}
#gx .c small{display:block;color:var(--mu);font-size:13px}
#gx .cab{display:flex;gap:10px;align-items:center;width:100%;border:0;background:none;padding:0;text-align:left}
#gx label{display:block;margin-top:10px;font-size:13px;font-weight:600}
#gx select{font:inherit;font-size:16px;color:var(--ink);background:var(--cd);border:1px solid var(--bd);border-radius:8px;padding:8px;width:100%}
#gx .go{width:100%;margin-top:10px;padding:12px;border:1px solid var(--jd);background:var(--jd);color:var(--cd);border-radius:8px;font-weight:700}
#gx .go:disabled{background:none;color:var(--mu);border-color:var(--bd)}
#gx .lk{width:100%;margin-top:10px;border:1px solid var(--bd);background:none;border-radius:8px;padding:10px;text-align:left}
#gx details{margin-top:12px;font-size:13px}#gx summary{font-weight:600;cursor:pointer}
#gx .bar{height:8px;background:var(--no);border-radius:4px;overflow:hidden;margin:6px 0}#gx .bar i{display:block;height:100%;background:var(--jd)}
#gx .c.off{border-style:dashed}#gx .c.off .e{filter:grayscale(1);opacity:.6}#gx .c.off .bar i{background:var(--am)}#gx .cab:disabled{cursor:default;color:var(--ink)}
#gx .pz{display:inline-block;margin-top:4px;padding:2px 8px;border-radius:999px;color:#fff;font-size:13px;font-weight:700;background:#c23b3b}#gx .pz.up{background:#1c7f49}
#nv.gm [data-t=h],#nv.gm [data-t="t w"],#nv.gm [data-t=u],#nv:not(.gm) [data-t=gx],#nv:not(.gm) [data-t=cel]{display:none!important}
#nv.gm [data-t=cel]{display:block!important}
body.gm :is(#gl,#guide,#by){display:none!important}
@media(min-width:900px){body.gm main>#h{display:none!important}body.gm main>:is(#gx,#cel,#e,#a,#c,#chp){grid-column:1/-1!important}main>#gx{grid-column:2/-1}}`;
document.head.appendChild(css);
const sec=document.createElement('section');sec.className='p';sec.id='gx';sec.hidden=true;
sec.innerHTML='<h2>Galaxia <small id="gxE"></small></h2><div id="gxB"></div><details><summary>Cómo funciona</summary><p>Tu bodega se llena sola de cajas. Envías cajas a un planeta, la nave viaja y al vender ganas esencia ✨.</p><p>Ganas más si llevas lo que le gusta al planeta y si vendes con el precio alto. Cada venta mejora tu reputación allí y abre planetas nuevos.</p></details><button type="button" class="lk" id="gxC">✨ Gastar esencia en mejoras</button>';
$('main').prepend(sec);
const cuerpo=sec.querySelector('#gxB');
const ABRE=[0,0,2,5,10]; // ventas necesarias para abrir cada planeta
const ventas=()=>Object.entries(G0().rep).reduce((a,[p,r])=>a+Math.ceil(r/(PL[p][2]<=5?2:1)),0);
let html='',abierto=-1;
const opts=(a,sel)=>a.map(o=>'<option value="'+o[0]+'"'+(o[0]===sel?' selected':'')+'>'+o[1]+'</option>').join('');
const dur=m=>m<60?m+' min':m/60+' h';
const nivelP=(v,sube)=>'<span class="pz'+(sube?' up':'')+'">'+(sube?'▲ Sube':'▼ Baja')+' · '+xp(v)+(v>=1.25?' alto':v<=.75?' bajo':'')+'</span>';
const barra=r=>'<div class="bar"><i style="width:'+Math.floor(Math.max(0,Math.min(1,r))*100)+'%"></i></div>';

function pinta(){if(!s.as)return;const g=G0(),now=Date.now();bodega();
 $('#gxE').textContent='✨ '+f((s.cel&&s.cel.es)||0)+' esencia';
 if(sec.contains(document.activeElement)&&document.activeElement.tagName==='SELECT')return;
 const libre=g.sh.length<huecos(),listas=g.sh.filter(q=>now>=q.fin).length,n=ventas();
 let h='<div class="paso">'+(listas?'Tienes una venta lista: pulsa «Vender».':!libre?'Todas tus naves están viajando. Vuelve cuando lleguen.':abierto<0?'Toca un planeta para enviarle una nave.':'Elige la carga y pulsa «Enviar».')+'</div>';
 h+='<h3>Tus naves ('+g.sh.length+' de '+huecos()+' ocupadas)</h3>';
 g.sh.forEach((q,i)=>{const P=PL[q.p],ya=now>=q.fin,v=precio(q.p,now);
  h+='<div class="c'+(ya?' ok':'')+'"><b>'+P[0]+' '+P[1]+'</b><small>'+(ya?nivelP(v,precio(q.p,now+3e4)>v):'Llega en '+tiempo(q.fin-now))+'</small>'+(ya?'':barra((now-q.ini)/(q.fin-q.ini)))+'<small>'+(q.modo?q.modo===1?'Se venderá sola al llegar':'Se venderá sola cuando el precio llegue a '+xp(q.modo):'La vendes tú cuando quieras')+'</small>'+(ya?'<button class="go" data-v="'+i+'">Vender por '+paga(q,v)+' ✨</button>':'')+'</div>'});
 if(!g.sh.length)h+='<small>Ninguna en viaje.</small>';
 h+='<h3>Almacén: '+Math.floor(g.b)+' / '+CAP+' cajas</h3>'+barra(g.b/CAP)+'<p class="hint">'+(g.b>=CAP?'Lleno: envía cajas para que sigan llegando.':'Se llena en '+tiempo((CAP-g.b)*CAJA))+'</p><h3>Planetas</h3>';
 PL.forEach((P,p)=>{if(n<ABRE[p]){if(p===0||n>=ABRE[p-1])h+='<div class="c"><b>🔒 Planeta por descubrir</b><small>Te faltan '+(ABRE[p]-n)+' ventas.</small></div>';return}
  const v=precio(p,now),falta=Math.ceil(P[3]-g.b),off=falta>0||!libre,ab=abierto===p&&!off;
  h+='<div class="c'+(ab?' ab':'')+(off?' off':'')+'"><button class="cab" data-p="'+p+'" aria-expanded="'+ab+'"'+(off?' disabled':'')+'><span class="e">'+P[0]+'</span><span><b>'+P[1]+'</b><small>Viaje de '+dur(P[2])+', usa '+P[3]+' cajas</small><small>'+nivelP(v,precio(p,now+3e4)>v)+'</small></span></button>';
  if(off)h+=(falta>0?barra(g.b/P[3])+'<small>🔒 Faltan '+falta+' cajas · '+tiempo((P[3]-g.b)*CAJA)+'</small>':'<small>🔒 Sin naves libres</small>');
  if(ab){const q={p,te:g.te,wa:g.wa,n:P[3]};
   h+='<small>Le gusta: '+TEA[P[4]][1]+' y '+WARE[P[5]][1]+' (cada acierto paga +50 %)</small><label>Té'+(g.te===P[4]?' ✓ le gusta':'')+'<select data-s="te">'+opts(tes().map(i=>[i,TEA[i][1]]),g.te)+'</select></label><label>Teaware'+(g.wa===P[5]?' ✓ le gusta':'')+'<select data-s="wa">'+opts(wares().map(j=>[j,WARE[j][1]]),g.wa)+'</select></label><label>Al llegar<select data-s="modo">'+opts([[1,'Vender automáticamente'],[1.25,'Esperar a un precio alto'],[0,'Ya decidiré yo']],g.modo)+'</select></label><button class="go" data-e="'+p+'">Enviar (hoy valdría '+paga(q,v)+' ✨)</button>'}
  h+='</div>'});
 if(h!==html){html=h;cuerpo.innerHTML=h}}
cuerpo.onclick=e=>{const b=e.target.closest('button');if(!b)return;const g=G0(),d=b.dataset;
 if(d.p){const p=+d.p;abierto=abierto===p?-1:p;
  // preselecciona lo que le gusta, si lo tienes
  if(abierto>=0){if(tes().includes(PL[p][4]))g.te=PL[p][4];if(wares().includes(PL[p][5]))g.wa=PL[p][5];if(!tes().includes(g.te))g.te=1;if(!wares().includes(g.wa))g.wa=0}
  pinta()}
 if(d.e){const antes=g.sh.length;enviar(+d.e);if(g.sh.length>antes){abierto=-1;pinta()}}
 if(d.v){const q=g.sh[d.v];if(q&&Date.now()>=q.fin){vender(q,Date.now());pinta()}}};
cuerpo.onchange=e=>{const k=e.target.dataset.s;if(!k)return;G0()[k]=+e.target.value;e.target.blur();save();pinta()};
sec.querySelector('#gxC').onclick=()=>$('#nv [data-t=cel]').click();

let abierta=false;
function abrir(){if(abierta||!s.as)return;abierta=true;sec.hidden=false;
 const nav=$('#nv'),btn=t=>nav.querySelector('[data-t="'+t+'"]'),gxb=document.createElement('button'),sw=document.createElement('button');
 gxb.dataset.t='gx';gxb.textContent='Galaxia';sw.dataset.t='sw';
 nav.prepend(gxb);const cel=btn('cel');if(cel)gxb.after(cel);nav.append(sw);
 const modo=gm=>{nav.classList.toggle('gm',gm);document.body.classList.toggle('gm',gm);sw.textContent=gm?'🌍 Ir a Tierra':'🚀 Ir a Galaxia'};
 nav.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.t;
  if(t==='gx'||t==='cel')modo(true);else if(t==='h'||t==='t w'||t==='u')modo(false)});
 sw.onclick=e=>{e.stopPropagation();const gm=nav.classList.contains('gm');
  btn(gm?(matchMedia('(min-width:900px)').matches?'t w':'h'):'gx').click()};
 gxb.click()}
function liquidar(){const c=s.cel;if(!c||!c.sh||!c.sh.length)return;
 const es=c.sh.reduce((a,q)=>a+([1,2,10,35,100][q.r]||1),0);c.sh.length=0;c.es=(c.es||0)+es;
 toast('Los envíos de Cielo ahora salen desde Galaxia: +'+es+' esencia por los que estaban en ruta');save()}
function franja(){const t=document.querySelector('header .rk+button');
 if(t&&!t.dataset.gx){t.dataset.gx=1;t.innerHTML='<span>✨ Cielo: mejoras y monumentos</span>'}}
function tick(){abrir();if(!s.as)return;liquidar();franja();ordenes();pinta();
 const b=document.querySelector('#nv [data-t=gx]'),g=G0();
 if(b)b.classList.toggle('rdy',g.sh.some(q=>Date.now()>=q.fin))}
setInterval(tick,1000);tick();
})();