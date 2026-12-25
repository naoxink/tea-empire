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

function bodega(){const g=G0(),now=Date.now();g.b=Math.min(CAP,g.b+Math.max(0,now-g.t)/CAJA);g.t=now}
function enviar(p){const g=G0(),P=PL[p];bodega();
 if(g.sh.length>=huecos()||g.b<P[3])return;
 const te=tes().includes(g.te)?g.te:1,wa=wares().includes(g.wa)?g.wa:0;
 g.b-=P[3];g.sh.push({id:Date.now()+Math.random(),p,te,wa,n:P[3],ini:Date.now(),fin:Date.now()+P[2]*6e4,modo:g.modo,k:0});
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
function ordenes(){const now=Date.now();G0().sh.slice().forEach(q=>{if(!q.modo||now<q.fin)return;
 if(q.modo===1){vender(q,q.fin);return}
 for(let t=Math.max(q.fin,q.k);t<=now;t+=1e4)if(precio(q.p,t)>=q.modo){vender(q,t);return}
 q.k=now})}

const css=document.createElement('style');css.textContent=`
#gx{border-color:#c9a0ff;grid-column:1/-1}
#gx h3{font:600 14px var(--sf);margin:16px 0 4px}
#gx select{font:inherit;font-size:16px;color:var(--ink);background:var(--cd);border:1px solid var(--bd);border-radius:8px;padding:8px;width:100%;margin-top:6px}
#gx .bd{height:10px;background:var(--no);border-radius:5px;overflow:hidden;margin:4px 0}#gx .bd i{display:block;height:100%;background:#9a6ee0}
#gxT{width:100%;margin-top:12px;border:1px solid var(--bd);background:var(--no);border-radius:8px;padding:10px;text-align:left}
@media(min-width:900px){main>#gx{grid-column:2/-1}#gxT{display:none}}`;
document.head.appendChild(css);
const sec=document.createElement('section');sec.className='p';sec.id='gx';sec.hidden=true;
sec.innerHTML='<h2>Galaxia <small id="gxE"></small></h2><div id="gxB"></div><button type="button" id="gxT"></button>';
$('main').prepend(sec);
const cuerpo=sec.querySelector('#gxB'),tierra=sec.querySelector('#gxT');
let html='';
const opts=(a,sel)=>a.map(o=>'<option value="'+o[0]+'"'+(o[0]===sel?' selected':'')+'>'+o[1]+'</option>').join('');
const fila=(e,t,d,attr,label,off)=>'<div class="row"><span class="e">'+e+'</span><div class="m"><b>'+t+'</b><small>'+d+'</small></div><button class="bt'+(off?' no':'')+'" '+attr+'>'+label+'</button></div>';

function pinta(){if(!s.as)return;const g=G0(),now=Date.now();bodega();
 $('#gxE').textContent='✨ '+f((s.cel&&s.cel.es)||0)+' esencia';
 const t='🌍 La Tierra produce '+f(cache.cps)+'/s. Abrir la cosecha';if(tierra.textContent!==t)tierra.textContent=t;
 if(sec.contains(document.activeElement)&&document.activeElement.tagName==='SELECT')return;
 let h='<b>Bodega: '+Math.floor(g.b)+' de '+CAP+' cajas</b><div class="bd"><i style="width:'+Math.floor(g.b/CAP*100)+'%"></i></div>';
 h+='<h3>En ruta: '+g.sh.length+' de '+huecos()+'</h3>';
 g.sh.forEach((q,i)=>{const P=PL[q.p],ya=now>=q.fin,v=precio(q.p,now);
  h+=fila(P[0],P[1],(ya?'En órbita':'Llega en '+tiempo(q.fin-now))+'. Precio '+xp(v)+'. '+MODO.find(m=>m[0]===q.modo)[1],'data-v="'+i+'"',ya?'Vender<small>+'+paga(q,v)+' ✨</small>':'En viaje',!ya)});
 if(!g.sh.length)h+='<p class="hint">Todas las naves están en el puerto. Elige carga y destino.</p>';
 h+='<h3>Preparar envío</h3><select data-s="te" aria-label="Té">'+opts(tes().map(i=>[i,TEA[i][0]+' '+TEA[i][1]]),g.te)+'</select><select data-s="wa" aria-label="Teaware">'+opts(wares().map(j=>[j,WARE[j][0]+' '+WARE[j][1]]),g.wa)+'</select><select data-s="modo" aria-label="Venta">'+opts(MODO,g.modo)+'</select>';
 PL.forEach((P,p)=>{const v=precio(p,now),sube=precio(p,now+3e4)>v;
  h+=fila(P[0],P[1]+(nivel(p)?'<em>rep. '+nivel(p)+'</em>':''),(P[2]<60?P[2]+' min':P[2]/60+' h')+', '+P[3]+' cajas. Precio '+xp(v)+(sube?' ▲':' ▼')+'<span>Le gusta: '+TEA[P[4]][1]+' y '+WARE[P[5]][1]+'</span>','data-p="'+p+'"','Enviar<small>≈ '+paga({p,te:g.te,wa:g.wa,n:P[3]},v)+' ✨</small>',g.b<P[3]||g.sh.length>=huecos())});
 if(h!==html){html=h;cuerpo.innerHTML=h}}
cuerpo.onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.p)enviar(+b.dataset.p);
 if(b.dataset.v){const q=G0().sh[b.dataset.v];if(q&&Date.now()>=q.fin){vender(q,Date.now());pinta()}}};
cuerpo.onchange=e=>{const k=e.target.dataset.s;if(!k)return;G0()[k]=+e.target.value;e.target.blur();save();pinta()};
tierra.onclick=()=>{document.querySelectorAll('.p').forEach(p=>p.classList.toggle('on',p.id==='h'));scrollTo(0,0)};

let abierta=false;
function abrir(){if(abierta||!s.as)return;abierta=true;sec.hidden=false;
 const b=[...document.querySelectorAll('#nv button')].find(x=>x.dataset.t==='h');
 b.dataset.t='gx';b.textContent='Galaxia';b.click()}
function tick(){abrir();if(!s.as)return;ordenes();pinta();
 const b=document.querySelector('#nv [data-t=gx]'),g=G0();
 if(b)b.classList.toggle('rdy',g.sh.some(q=>Date.now()>=q.fin))}
setInterval(tick,1000);tick();
})();