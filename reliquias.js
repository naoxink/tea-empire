/* Imperio del Té · Reliquias, logros ocultos y títulos (cargar tras dinastias.js) */
(()=>{
const RL=[
['ces','🧺','Cesta remendada',1,'c',.06],['hoj','🍃','Hoja de plata',1,'t',.03],['taz','🥣','Taza astillada',1,'w',.03],['mon','🪙','Moneda antigua',1,'all',.02],
['cuc','🥄','Cuchara de jade',2,'all',.03],['tet','🫖','Tetera del abuelo',2,'t',.06],['pin','🖌️','Pincel de bambú',2,'c',.12],['cue','🍶','Cuenco de rocío',2,'w',.06],
['sel','🔏','Sello imperial',3,'all',.05],['cof','⏳','Cofre del tiempo',3,'dy',.004],['map','🗺️','Mapa estelar',3,'tw',.08],['ger','🌸','Flor de la eternidad',3,'all',.04]];
const RN=['','Común','Rara','Épica'],MAXL=5,pc=v=>String(Math.round(v*1000)/10).replace('.',',');
const rd=()=>(s.rl&&typeof s.rl==='object')?s.rl:(s.rl={});
const eff=(x,n)=>{const v=x[5]*n;return({all:'Ingresos +'+pc(v)+' %',t:'Tés +'+pc(v)+' %',w:'Teaware +'+pc(v)+' %',c:'Cosecha +'+pc(v)+' %',tw:'Tés y teaware +'+pc(v)+' %',dy:'Ingresos +'+pc(v)+' % por dinastía fundada (ahora +'+pc(v*s.dy)+' %)'})[x[4]]};
function rm(){const r=rd();let all=1,t=1,w=1,c=1;RL.forEach(x=>{const n=r[x[0]]||0;if(!n)return;const v=x[5]*n;switch(x[4]){case'all':all*=1+v;break;case't':t*=1+v;break;case'w':w*=1+v;break;case'c':c*=1+v;break;case'tw':t*=1+v;w*=1+v;break;case'dy':all*=1+v*s.dy}});return{all,t,w,c}}
const have=()=>RL.filter(x=>(rd()[x[0]]||0)>0).length;
const c1=calc;calc=function(){c1();const m=rm();let t=0;G.forEach(g=>{const k=m.all*(g.k?m.w:m.t);g.u*=k;g.tot*=k;t+=g.tot});cache.cps=t;cache.click*=m.all*m.c};
function drop(p){if(Math.random()>=p)return;const q=Math.random()*100,rar=q<70?1:q<95?2:3,pool=RL.filter(x=>x[3]==rar),x=pool[Math.floor(Math.random()*pool.length)],r=rd(),n=r[x[0]]||0;
 if(n>=MAXL){if(s.x&&typeof s.x.se==='number'){s.x.se+=1;toast('Reliquia repetida: '+x[2]+' (máx.) · +1 sello')}else toast('Reliquia repetida: '+x[2]+' (nivel máximo)');save();return}
 r[x[0]]=n+1;calc();toast(n?'Reliquia mejorada: '+x[1]+' '+x[2]+' · nv. '+(n+1):'¡Nueva reliquia! '+x[1]+' '+x[2]+' ('+RN[rar]+')');save();draw()}
// hojas doradas y pedidos
const go=$('#gd').onclick;$('#gd').onclick=()=>{go();drop(.12)};
let lo=s.od;setInterval(()=>{if(s.od<lo)lo=s.od;let n=Math.min(5,s.od-lo);lo=s.od;while(n-->0)drop(.06)},1000);
// panel
const st=document.createElement('style');st.textContent='#rll{display:grid;gap:6px;grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}#rll .cs{padding:6px;border-left:3px solid var(--bd)}#rll .cs.r2{border-left-color:var(--am)}#rll .cs.r3{border-left-color:var(--ice)}#rll .cs b{display:block;font-size:13px}#rll .cs small{white-space:normal;overflow:visible}#rll .cs .rn{font-size:11px;color:var(--mu)}';document.head.appendChild(st);
const box=document.createElement('div');box.id='rlw';box.className='xg';box.innerHTML='<h2>Reliquias <small id="rln"></small></h2><p class="hint" style="margin:0 0 8px">Las hojas doradas (12 %) y los pedidos entregados (6 %) pueden soltar una reliquia. Las repetidas la mejoran hasta el nivel 5; después dan 1 sello.</p><div id="rll"></div>';
$('#a').appendChild(box);let ls='';
function rdraw(){const r=rd(),sig=RL.map(x=>r[x[0]]||0).join()+'|'+s.dy;if(sig===ls)return;ls=sig;$('#rln').textContent=have()+'/'+RL.length;
 $('#rll').innerHTML=RL.map(x=>{const n=r[x[0]]||0;return n?'<div class="cs on r'+x[3]+'"><b>'+x[1]+' '+x[2]+'</b><span class="rn">'+RN[x[3]]+' · nv. '+n+'/'+MAXL+'</span><small>'+eff(x,n)+'</small></div>':'<div class="cs r'+x[3]+'"><b>❔ ???</b><span class="rn">'+RN[x[3]]+'</span></div>'}).join('')}
const d1=draw;draw=function(){d1();rdraw()};
// logros (algunos ocultos) y títulos
const HID=['nc','rl3','rl4','dy2','ar'],nvs=()=>s.x&&s.x.nv?Object.values(s.x.nv).reduce((a,b)=>a+b,0):0;
A.push(['rl1','Primer hallazgo','Consigue una reliquia',()=>have()>=1],['rl2','Vitrina','Consigue 6 reliquias distintas',()=>have()>=6],['rl3','Museo del té','Consigue las 12 reliquias',()=>have()>=RL.length],['rl4','Pieza perfecta','Sube una reliquia al nivel 5',()=>Object.values(rd()).some(v=>v>=MAXL)],
['dy1','Dinastía X','Funda 10 dinastías',()=>s.dy>=10],['dy2','Estirpe eterna','Funda 25 dinastías',()=>s.dy>=25],
['nc','Manos quietas','Llega a 1 T en una dinastía sin hacer ningún clic',()=>!!(s.x&&s.x.dst&&s.x.mb&&s.dy>0&&s.life>=1e12&&s.cl===s.x.mb.cl)],
['ar','Arboricultor','Suma 20 niveles en el árbol de sellos',()=>nvs()>=20],['mx','Maratón del té','Juega 10 horas',()=>s.pt>=36000],['gd','Cazador de hojas','Recoge 500 hojas doradas',()=>s.gc>=500],['pd','Proveedor oficial','Entrega 500 pedidos',()=>s.od>=500]);
TI.push({id:'rl',e:'🏺',n:'Guardián de reliquias',ok:()=>!!s.ach.rl3,rq:'Consigue las 12 reliquias'},{id:'nc',e:'🤫',n:'Maestro sin manos',ok:()=>!!s.ach.nc,rq:'Logro oculto'},{id:'dy2',e:'♾️',n:'Estirpe eterna',ok:()=>!!s.ach.dy2,rq:'Funda 25 dinastías'},{id:'mx2',e:'⌛',n:'Maratoniano del té',ok:()=>!!s.ach.mx,rq:'Juega 10 horas'},{id:'ar',e:'🌳',n:'Arboricultor',ok:()=>!!s.ach.ar,rq:'Logro oculto'});
const da=drawA;drawA=function(){da();[...$('#alist').children].forEach((d,i)=>{const a=A[i];if(a&&HID.includes(a[0])&&!s.ach[a[0]]){d.children[0].textContent='🔒';d.children[1].innerHTML='<b>???</b><small>Logro oculto</small>'}})};
lastA=-1;lastTi='';calc();draw();
})();