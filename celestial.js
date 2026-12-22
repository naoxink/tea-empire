/* Imperio del Té · Casa de té celestial (cargar tras ajustes.js). Se abre con la 1.ª estrella */
(()=>{
const RT=[['🌙','Ruta lunar',1,1,.1],['🌌','Ruta de la nebulosa',4,5,.4],['⏳','Confín del tiempo',10,15,1]]; // icono, nombre, horas, esencia, prob. de té
const UPC=[['ar','Aroma estelar','Ingresos +25 % por nivel',3,10],['co','Cosecha lunar','Cosecha +100 % por nivel',2,5],['ve','Velas solares','Envíos un 10 % más rápidos por nivel',4,5],['mu','Muelle orbital','+1 cargamento a la vez',10,2]];
const TE=['Rocío de Selene','Niebla de Orión','Hoja de cometa','Flor de púlsar','Cosecha del eclipse','Primera infusión'];
const cel=()=>{const c=s.cel||(s.cel={});c.es=c.es||0;c.up=c.up||{};c.sh=c.sh||[];c.col=c.col||{};return c};
const lv=k=>cel().up[k]||0,ncol=()=>Object.keys(cel().col).length;
const cost=u=>u[3]*(lv(u[0])+1);

const c0=calc;calc=function(){c0();if(!s.as)return;
 const m=(1+.25*lv('ar'))*(1+.1*ncol());G.forEach(g=>{g.u*=m;g.tot*=m});cache.cps*=m;cache.click*=m*(1+lv('co'))};

const st=document.createElement('style');st.textContent=`
#cel{background:radial-gradient(1px 1px at 20% 15%,#fff,transparent 2px),radial-gradient(1px 1px at 75% 40%,#fff,transparent 2px),radial-gradient(1px 1px at 45% 70%,#fff,transparent 2px),linear-gradient(#14123a,#2b1f52);color:#eee9ff;border-color:#c9a0ff;grid-column:1/-1}
#cel h3{font:600 14px var(--sf);margin:14px 0 4px;color:#f0d9a0}
#cel .row{border-color:#ffffff26}#cel .m small{color:#bdb4e0}
#cel .bt{background:#c9a0ff;border-color:#c9a0ff;color:#14123a}#cel .bt.no{background:none;color:#bdb4e0;border-color:#ffffff40}`;
document.head.appendChild(st);
const sec=document.createElement('section');sec.className='p';sec.id='cel';sec.hidden=true;$('main').appendChild(sec);
const nb=document.createElement('button');nb.dataset.t='cel';nb.textContent='Cielo';nb.hidden=true;$('#nv').appendChild(nb);

const row=(e,t,d,id,label,off)=>'<div class="row"><span class="e">'+e+'</span><div class="m"><b>'+t+'</b><small>'+d+'</small></div><button class="bt'+(off?' no':'')+'" data-x="'+id+'">'+label+'</button></div>';
const left=ms=>{const m=Math.ceil(ms/6e4);return Math.floor(m/60)+' h '+m%60+' min'};
let html='';
function cdraw(){
 const on=s.as>0;nb.hidden=sec.hidden=!on;if(!on)return;
 const c=cel(),now=Date.now(),slots=1+lv('mu'),full=c.sh.length>=slots;
 let h='<h2>Casa de té celestial <small>✨ '+c.es+' esencia</small></h2><h3>Cargamentos '+c.sh.length+'/'+slots+'</h3>';
 c.sh.forEach((q,i)=>{const r=RT[q.r],ok=now>=q.end;h+=row(r[0],r[1],ok?'Ha vuelto':'Vuelve en '+left(q.end-now),'g'+i,ok?'Recoger':'En camino',!ok)});
 if(!full)RT.forEach((r,i)=>{h+=row(r[0],r[1],left(r[2]*36e5*(1-.1*lv('ve')))+' · '+r[3]+' esencia · té celestial '+r[4]*100+' %','s'+i,'Enviar')});
 h+='<h3>Mejoras celestiales</h3>'+UPC.map(u=>{const mx=lv(u[0])>=u[4];return row('✨',u[1]+' · nv. '+lv(u[0]),u[2],'u'+u[0],mx?'Máximo':'Coste '+cost(u),mx||c.es<cost(u))}).join('');
 h+='<h3>Tés celestiales '+ncol()+'/'+TE.length+' · +'+ncol()*10+' % ingresos</h3><p>'+TE.map((t,i)=>c.col[i]?'🍵 '+t:'❔ ???').join(' · ')+'</p>';
 if(h!==html){html=h;sec.innerHTML=h}
 nb.classList.toggle('rdy',c.sh.some(q=>now>=q.end));
}
sec.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const c=cel(),k=b.dataset.x[0],v=b.dataset.x.slice(1);
 if(k=='s'){if(c.sh.length>=1+lv('mu'))return;c.sh.push({r:+v,end:Date.now()+RT[v][2]*36e5*(1-.1*lv('ve'))})}
 if(k=='g'){const q=c.sh[v];if(!q||Date.now()<q.end)return;const r=RT[q.r];c.sh.splice(v,1);c.es+=r[3];
  const miss=TE.map((_,i)=>i).filter(i=>!c.col[i]);let msg='+'+r[3]+' esencia';
  if(miss.length&&Math.random()<r[4]){const i=miss[Math.floor(Math.random()*miss.length)];c.col[i]=1;msg+=' · nuevo té: '+TE[i]}
  toast(msg)}
 if(k=='u'){const u=UPC.find(x=>x[0]==v);if(lv(v)>=u[4]||c.es<cost(u))return;c.es-=cost(u);c.up[v]=lv(v)+1}
 calc();save();draw()};

const d0=draw;draw=function(){d0();cdraw()};
calc();draw();
})();