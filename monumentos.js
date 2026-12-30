/* Imperio del Té · Monumentos (cargar la última, tras interfaz.js)
   Compras únicas con legado sobrante. Se guardan en s.mo, así que sobreviven a la Ascensión. */
(()=>{
const MO=[
['jar','⛩️','Jardín del té',2000,'Recoge las hojas doradas que se te escapen, con la mitad de premio'],
['pab','🏮','Pabellón de mezclas',6000,'Fija una mezcla favorita que se renueva sola'],
['car','🌙','Caravana nocturna',10000,'+50 % de ganancia offline y opción a reliquia por cada 8 h fuera (máx. 3)'],
['pal','🏯','Palacio imperial',15000,'Añade un segundo decreto en cada dinastía'],
['est','🗿','Estatua del fundador',40000,'Título y marco dorado. Mejora una reliquia una vez por dinastía']];
// Segundos decretos (Austeridad queda fuera: sola solo perjudica)
const DC={
te:['Auge del té','Tés ×3 · Teaware ×0,4',()=>({t:3,w:.4})],
tw:['Gremio alfarero','Teaware ×3 · Tés ×0,4',()=>({w:3,t:.4})],
ma:['Manos laboriosas','Cosecha ×8 · Ingresos ×0,8',()=>({c:8,all:.8})],
im:['Impulso imperial','Ingresos ×3 durante 15 min, ×0,6 después',()=>({all:(Date.now()-s.x.dst)/6e4<15?3:.6})],
eq:['Equilibrio','Ingresos ×1,25',()=>({all:1.25})]};
const RL={ces:'🧺 Cesta remendada',hoj:'🍃 Hoja de plata',taz:'🥣 Taza astillada',mon:'🪙 Moneda antigua',cuc:'🥄 Cuchara de jade',tet:'🫖 Tetera del abuelo',pin:'🖌️ Pincel de bambú',cue:'🍶 Cuenco de rocío',sel:'🔏 Sello imperial',cof:'⏳ Cofre del tiempo',map:'🗺️ Mapa estelar',ger:'🌸 Flor de la eternidad'};
const M=()=>(s.mo&&typeof s.mo==='object')?s.mo:(s.mo={});
const key=()=>s.dy+'-'+s.as;
const dec2=()=>{const d=M().d2;return M().pal&&d&&d.k===key()&&s.x&&s.x.dec&&d.id!==s.x.dec?d.id:''};

// segundo decreto sobre el cálculo
const c0=calc;calc=function(){c0();const id=dec2();if(!id)return;const m=DC[id][2]();let t=0;
 G.forEach(g=>{const k=(m.all||1)*(g.k?m.w||1:m.t||1);g.u*=k;g.tot*=k;t+=g.tot});cache.cps=t;cache.click*=(m.all||1)*(m.c||1)};

// Jardín: recoge la hoja en sus últimos 3 s; si la pulsas antes, premio entero
function jardin(){const e=$('#gd');if(!M().jar||e.hidden||!gdEnd||gdEnd-Date.now()>3000)return;
 const c=s.c,life=s.life,all=s.all,b=bf,t0=toast;
 toast=m=>{if(!m.startsWith('Hoja dorada:'))t0(m)};
 try{e.onclick()}finally{toast=t0}
 if(bf!==b){const now=Date.now();bf=Math.max(b,now+(bf-now)/2)}
 else{const h=(s.all-all)/2;s.c-=h;s.life-=h;s.all-=h}
 toast('El Jardín recogió una hoja dorada (mitad de premio)')}

// Pabellón: repite la mezcla favorita cuando termina el reposo
function pabellon(){const f2=M().fav;if(!M().pab||!f2||!s.fl.mix||s.ch=='nw'||ax()||Date.now()<s.mcd||!(s.n[f2.i]>0&&s.n[NT+f2.j]>0))return;
 const mp=s.mp;s.mp=[f2.i,f2.j];try{$('#mxb').onclick()}finally{s.mp=mp}}

TI.push({id:'mo',e:'🗿',n:'Fundador eterno',ok:()=>!!M().est,rq:'Levanta la Estatua del fundador'});

const st=document.createElement('style');st.textContent=`
#mow{margin-top:10px}
#mow select{font:inherit;color:var(--ink);background:var(--cd);border:1px solid var(--bd);border-radius:8px;padding:8px;width:100%;font-size:16px}
.mox{padding:8px 0;border-top:1px solid var(--bd)}.mox b{display:block;font-size:13px;margin-bottom:4px}
.mox button{margin-top:6px;border:1px solid var(--am);background:none;color:var(--am);border-radius:8px;padding:8px 12px;font-weight:600}
html.mo-est header{border-bottom:3px solid #d4a62a}html.mo-est #clk{border:2px solid #d4a62a}`;
document.head.appendChild(st);
const box=document.createElement('div');box.id='mow';box.className='cz';box.dataset.cz='mon';
box.innerHTML='<h2 tabindex="0" role="button">Monumentos <small></small></h2><div></div>';
$('#u').appendChild(box);
const body=box.lastChild,head=box.querySelector('small');
let sig='';
const opts=(a,sel)=>a.map(x=>'<option value="'+x[0]+'"'+(x[0]===sel?' selected':'')+'>'+x[1]+'</option>').join('');

function paint(){const m=M(),av=s.lg-s.sp,n=MO.filter(x=>m[x[0]]).length;
 box.hidden=!(s.lg||n);document.documentElement.classList.toggle('mo-est',!!m.est);
 const rls=Object.keys(RL).filter(k=>s.rl&&s.rl[k]>0&&s.rl[k]<5);
 const g=JSON.stringify([m,MO.map(x=>av>=x[3]),key(),s.x&&s.x.dec,rls.map(k=>k+s.rl[k])]);
 if(g===sig)return;sig=g;head.textContent=n+'/'+MO.length;
 let h=MO.map(x=>'<div class="row"><span class="e">'+x[1]+'</span><div class="m"><b>'+x[2]+'</b><small>'+x[4]+'</small></div><button class="bt'+(m[x[0]]||av<x[3]?' no':'')+'" data-m="'+x[0]+'">'+(m[x[0]]?'Levantado':'Levantar<small> '+f(x[3])+' ◆</small>')+'</button></div>').join('');
 if(m.pab){const v=m.fav;h+='<div class="mox"><b>Mezcla favorita: '+(v?TEA[v.i][1]+' + '+WARE[v.j][1]:'ninguna')+'</b><button data-a="fav">Fijar la elegida en Mezclas</button>'+(v?' <button data-a="nofav">Quitar</button>':'')+'</div>'}
 if(m.pal){const d=dec2();h+='<div class="mox"><b>Segundo decreto</b>'+(d?DC[d][0]+': '+DC[d][1]:!(s.x&&s.x.dec)?'<p class="hint">Elige antes el primer decreto.</p>':'<select id="mod" aria-label="Segundo decreto">'+opts(Object.keys(DC).filter(k=>k!==s.x.dec).map(k=>[k,DC[k][0]+' · '+DC[k][1]]))+'</select><button data-a="dec">Aplicar en esta dinastía</button>')+'</div>'}
 if(m.est){h+='<div class="mox"><b>Restaurar una reliquia</b>'+(m.used===key()?'<p class="hint">Usado en esta dinastía.</p>':rls.length?'<select id="mor" aria-label="Reliquia">'+opts(rls.map(k=>[k,RL[k]+' · nv. '+s.rl[k]]))+'</select><button data-a="rel">Subir un nivel</button>':'<p class="hint">No tienes reliquias por mejorar.</p>')+'</div>'}
 body.innerHTML=h}

body.onclick=e=>{const b=e.target.closest('button');if(!b)return;const m=M(),a=b.dataset.a,x=MO.find(q=>q[0]===b.dataset.m);
 if(x){if(m[x[0]]||s.lg-s.sp<x[3]||!confirm('¿Levantar '+x[2]+' por '+f(x[3])+' puntos de legado?'))return;s.sp+=x[3];m[x[0]]=1;toast(x[1]+' '+x[2]+' levantado')}
 else if(a==='fav')m.fav={i:s.mp[0],j:s.mp[1]};
 else if(a==='nofav')delete m.fav;
 else if(a==='dec')m.d2={k:key(),id:$('#mod').value};
 else if(a==='rel'){const k=$('#mor').value;if(m.used===key()||!(s.rl[k]>0&&s.rl[k]<5))return;s.rl[k]++;m.used=key();toast('Reliquia restaurada: '+RL[k])}
 sig='';calc();draw();save()};

const d0=draw;draw=function(){d0();paint()};
setInterval(()=>{jardin();pabellon()},1000);
calc();

// Caravana: cada 8 h fuera, 25 % de reliquia (70 % común, 25 % rara, 5 % épica)
function caravana(raw){const got=[];if(!M().car)return got;const ids=Object.keys(RL);
 for(let n=Math.min(3,Math.floor(raw/28800));n>0;n--){if(Math.random()>=.25)continue;
  const q=Math.random()*100,r=q<70?0:q<95?1:2,id=ids[r*4+Math.floor(Math.random()*4)];
  if(!s.rl)s.rl={};const lv=s.rl[id]||0;
  if(lv<5){s.rl[id]=lv+1;got.push(RL[id])}else if(s.x){s.x.se+=1;got.push('+1 sello')}}
 return got}

// Ganancia offline con todos los bonus cargados (T0 y EX vienen de index.html)
if(typeof T0==='number'){const raw=(Date.now()-T0)/1e3,cap=(12+12*(s.h.off||0)+ssum('o'))*3600,off=Math.min(raw,cap);
 if(off>60&&cache.cps>0){const te=s.esp?G.reduce((a,x,i)=>a+(!x.k&&i?x.tot:0),0):0,mc=M().car?1.5:1;
  if(s.esp)s.esp.off=te*off*mc;
  const g=(cache.cps-te)*off*mc,p0=s.pu,got=caravana(raw);
  earn(g);if(s.n[7]>0)s.pu=Math.min(120,s.pu+off*pur());calc();
  welcome({off,raw,cap,g,pu:s.pu-p0,ex:EX});
  got.forEach(x=>$('#wbl').insertAdjacentHTML('beforeend','<div class="wr"><span>Caravana</span><b>'+x+'</b></div>'));
  save()}}
draw();
})();