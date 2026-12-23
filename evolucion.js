/* Imperio del Té · Evolución visual (cargar la última, tras celestial.js)
   Un paisaje y una interfaz que se embellecen por etapas. Solo cambia el aspecto.
   La etapa máxima se guarda en s.vx: no retrocede al fundar dinastía ni al ascender. */
(()=>{
// [nombre, condición, pista]
const E=[
['Puesto junto al camino',()=>true,''],
['Huerto de té',()=>s.all>=1e6,'acumula 1 M'],
['Casa de té',()=>s.all>=1e11||s.dy>=1,'acumula 100 B o funda una dinastía'],
['Jardín de los faroles',()=>s.all>=1e16||s.dy>=3,'acumula 10 Qa o 3 dinastías'],
['Pagoda de jade',()=>s.all>=1e23||s.dy>=7,'acumula 100 Sx o 7 dinastías'],
['Palacio dorado',()=>s.all>=1e28||s.dy>=12,'acumula 10 Oc o 12 dinastías'],
['Jardín entre estrellas',()=>s.as>=1||s.dy>=20,'asciende o funda 20 dinastías'],
['Imperio celestial',()=>s.as>=3||s.dy>=35,'3 estrellas o 35 dinastías']];
const vx=()=>s.vx||(s.vx={max:0,ver:-1,fx:1});
const real=()=>{let n=0;E.forEach((e,i)=>{if(e[1]())n=i});return n};
const shown=()=>{const v=vx();return v.ver>=0&&v.ver<=v.max?v.ver:v.max};

const st=document.createElement('style');st.textContent=`
#vis{margin-bottom:10px}
#vis canvas{display:block;width:100%;aspect-ratio:2/1;border-radius:12px;border:1px solid var(--bd)}
#vis .vb{display:flex;gap:6px;margin-top:6px;align-items:center}
#vis select{flex:1;min-width:0;font:inherit;font-size:16px;color:var(--ink);background:var(--cd);border:1px solid var(--bd);border-radius:8px;padding:6px}
#vis button{border:1px solid var(--bd);background:none;border-radius:8px;padding:8px 10px;color:var(--mu)}
html[data-v] body{background-attachment:fixed}
/* 1: tierra y hojas */
html:not([data-v="0"]) body{background-image:radial-gradient(120% 60% at 50% 0,color-mix(in srgb,var(--jd) 18%,transparent),transparent 70%)}
html:not([data-v="0"]) .p{box-shadow:0 6px 18px -12px color-mix(in srgb,var(--jd) 70%,transparent)}
/* 2: madera lacada */
html:is([data-v="2"],[data-v="3"],[data-v="4"],[data-v="5"],[data-v="6"],[data-v="7"]) .p{border-radius:14px;border-top:4px solid var(--jd)}
html:is([data-v="2"],[data-v="3"],[data-v="4"],[data-v="5"],[data-v="6"],[data-v="7"]) :is(.bt:not(.no),#qmb:not(:disabled)){background-image:linear-gradient(#fff3,transparent 50%,#0002);box-shadow:0 2px 0 #0004}
/* 3: medallón y faroles */
html:is([data-v="3"],[data-v="4"],[data-v="5"],[data-v="6"],[data-v="7"]) #clk{border-radius:90px 90px 16px 16px;background:radial-gradient(circle at 50% 30%,color-mix(in srgb,var(--am) 30%,var(--cd)),var(--no) 75%)}
html:is([data-v="3"],[data-v="4"],[data-v="5"],[data-v="6"],[data-v="7"]) .row .e{background:var(--no);border-radius:50%;height:34px;width:34px;line-height:34px;font-size:20px;box-shadow:0 0 0 1px var(--am)}
html:is([data-v="3"],[data-v="4"],[data-v="5"],[data-v="6"],[data-v="7"]) .p h2{font-size:17px}
/* 4: jade */
html:is([data-v="4"],[data-v="5"],[data-v="6"],[data-v="7"]) .p{background:linear-gradient(160deg,color-mix(in srgb,var(--jd) 14%,var(--cd)),var(--cd) 45%);border:1px solid var(--jd);outline:1px solid color-mix(in srgb,var(--jd) 50%,transparent);outline-offset:3px}
html:is([data-v="4"],[data-v="5"],[data-v="6"],[data-v="7"]) main{gap:16px}
/* 5: oro */
html:is([data-v="5"],[data-v="6"],[data-v="7"]) .p{border:3px double #d4a62a;outline:0}
html:is([data-v="5"],[data-v="6"],[data-v="7"]) header{border-bottom:3px double #d4a62a}
html:is([data-v="5"],[data-v="6"],[data-v="7"]) #co{background:linear-gradient(90deg,#a9781a,#e8c255,#a9781a) 0/200%;-webkit-background-clip:text;background-clip:text;color:transparent}
html:is([data-v="5"],[data-v="6"],[data-v="7"]) .row{border-top-color:#d4a62a55}
/* 6-7: cielo */
html:is([data-v="6"],[data-v="7"]) body{background-image:radial-gradient(1px 1px at 20% 30%,var(--am),transparent 2px),radial-gradient(1px 1px at 70% 60%,var(--ice),transparent 2px),radial-gradient(1px 1px at 40% 85%,var(--jd),transparent 2px),radial-gradient(90% 50% at 50% 0,#8a5cf640,transparent 75%);background-size:130px 170px,190px 140px,160px 210px,100% 100%}
html:is([data-v="6"],[data-v="7"]) .p{box-shadow:0 0 22px -6px #a98bff}
html[data-v="7"] header::after{height:4px;background:linear-gradient(90deg,#5fe0c0,#a98bff,#f0c55a,#5fe0c0) 0/200%;animation:vxa 6s linear infinite}
html[data-v="7"] #clk{box-shadow:0 0 24px #f0c55a88}
@keyframes vxa{to{background-position:200% 0}}
@media(prefers-reduced-motion:reduce){html[data-v="7"] header::after{animation:none}}`;
document.head.appendChild(st);

const box=document.createElement('div');box.id='vis';
box.innerHTML='<canvas width="600" height="300" role="img"></canvas><div class="vb"><select aria-label="Aspecto"></select><button type="button"></button></div><p class="hint"></p>';
$('#h').prepend(box);
const cv=box.querySelector('canvas'),x=cv.getContext('2d'),sel=box.querySelector('select'),fxb=box.querySelector('button'),hint=box.querySelector('p');

// ---------- estaciones: cambian cada 20 min de juego ----------
const DUR=1200;
const SN=[ // nombre, bonus, colina lejana, colina cercana, mata, brote, árbol, partículas
['🌸 Primavera','cosecha manual +50 %','#7db877','#5c9d5e','#2f7a43','#6fbf6a','#eea3bb','#f8c3d2'],
['☀️ Verano','tés +15 %','#6fa76f','#4f8c57','#24703a','#48995a','#3f7f4b','#fff3a0'],
['🍁 Otoño','teaware +15 %','#c29a55','#a5763c','#5f7436','#a08a35','#d9692f','#e8803a'],
['❄️ Invierno','ingresos +8 %','#dfe9ec','#c3d5da','#3f6a58','#e8f2f2','#cfdde2','#ffffff']];
const season=()=>Math.floor((s.pt||0)/DUR)%4;
const c0=calc;calc=function(){c0();const k=season();let tot=0;
 G.forEach(g=>{const m=k===1&&!g.k?1.15:k===2&&g.k?1.15:k===3?1.08:1;g.u*=m;g.tot*=m;tot+=g.tot});cache.cps=tot;cache.click*=k===0?1.5:k===3?1.08:1};

// ---------- logros dentro del paisaje ----------
function trophies(t){const mo=s.mo||{},col=(s.cel&&s.cel.col)||{};
 // ceremonias: banderines (bronce, plata u oro según el nivel)
 x.strokeStyle='#5a3d2b';x.lineWidth=1.5;x.beginPath();x.moveTo(0,4);x.quadraticCurveTo(300,40,600,4);x.stroke();
 SETS.forEach((y,i)=>{const l=sLv(y);if(!l)return;const u=(i+1)/14,a=600*u,b=4+72*u*(1-u),w=Math.sin(t*2+i)*2;P(['#c07a45','#cfd6dc','#f0c55a'][l-1],a-8,b,a+8,b,a+w,b+17)});
 // tés celestiales: orbes en órbita
 ['#9fd8ff','#c9a0ff','#8ff0c8','#ffb3d1','#ffd27a','#ffffff'].forEach((c,i)=>{if(!col[i])return;const g=t*.35+i*Math.PI/3,a=300+Math.cos(g)*185,b=95+Math.sin(g)*42;x.save();x.shadowColor=c;x.shadowBlur=18;C(a,b,6,c);x.restore()});
 // monumentos
 if(mo.jar){R(28,244,6,40,'#c23b2a');R(68,244,6,40,'#c23b2a');R(18,240,66,7,'#c23b2a');R(24,253,54,4,'#8f2a1f')}
 if(mo.pab){R(132,262,4,28,'#8f2a1f');R(178,262,4,28,'#8f2a1f');R(128,288,58,5,'#d8c7a0');roof(157,265,52,'#b5472f','#f0c55a');C(157,278,5,'#ffd66b')}
 if(mo.pal){R(428,260,84,30,'#f1e6cc');for(let i=0;i<4;i++)R(436+i*20,268,8,22,'#9b2f25');roof(470,263,88,'#d4a62a','#fff0b0');R(449,226,42,14,'#f1e6cc');roof(470,229,44,'#d4a62a')}
 if(mo.est){R(284,278,32,16,'#8b8f8c');P('#f0c55a',290,278,296,254,304,254,310,278);C(300,248,7,'#f0c55a');P('#d4a62a',288,245,300,235,312,245)}
 if(mo.car){const a=(t*9)%700-50;R(a,279,30,12,'#8a5a36');P('#e9d9b8',a,279,a+6,267,a+24,267,a+30,279);C(a+6,292,4,'#2b1d14');C(a+24,292,4,'#2b1d14');C(a+42,283,6,'#a9774c');C(a+49,276,3,'#a9774c');C(a+15,273,3,'#f3efd8')}
}

// ---------- dibujo ----------
const R=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
const C=(a,b,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
const P=(c,...p)=>{x.fillStyle=c;x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.fill()};
const hill=(y,a,c,o)=>{x.fillStyle=c;x.beginPath();x.moveTo(0,300);for(let i=0;i<=600;i+=20)x.lineTo(i,y+Math.sin(i/90+o)*a+Math.sin(i/37+o*2)*a/3);x.lineTo(600,300);x.fill()};
const roof=(a,b,w,c,g)=>{x.fillStyle=c;x.beginPath();x.moveTo(a-w/2-14,b);x.quadraticCurveTo(a-w/2+6,b-6,a-w/4,b-24);x.lineTo(a+w/4,b-24);x.quadraticCurveTo(a+w/2-6,b-6,a+w/2+14,b);x.fill();if(g)R(a-w/4,b-26,w/2,3,g)};
const lamp=(a,b,t,i)=>{const w=Math.sin(t*1.5+i)*2;R(a,b-10,1,10,'#3b2a20');x.save();x.shadowColor='#ffb347';x.shadowBlur=16;C(a+w,b+5,6,'#e4572e');x.restore();R(a+w-3,b-2,6,2,'#f0c55a')};
const tree=(a,b,r,c)=>{R(a-3,b-r,6,r+4,'#5a3d2b');C(a,b-r,r,c);C(a-r*.7,b-r*.7,r*.7,c);C(a+r*.7,b-r*.7,r*.7,c)};

function scene(L,t){
 const k=season(),S=SN[k];
 const h=new Date().getHours(),night=L>=6||h>=20||h<7,dusk=!night&&(h>=18||h<9);
 const sky=x.createLinearGradient(0,0,0,220),col=L>=6?['#100c33','#4a2f73']:night?['#0f2038','#2d4a5e']:dusk?['#6a5a94','#f2a878']:['#8ccbe0','#e6f3e4'];
 sky.addColorStop(0,col[0]);sky.addColorStop(1,col[1]);R(0,0,600,300,sky);
 if(night)for(let i=0;i<25+L*10;i++){x.globalAlpha=.4+.6*Math.abs(Math.sin(t+i));R(i*137%600,i*71%150,2,2,'#fff')}
 x.globalAlpha=1;
 if(L>=7)for(let k=0;k<3;k++){x.strokeStyle=['#5fe0c055','#a98bff55','#f0c55a44'][k];x.lineWidth=16;x.beginPath();for(let i=0;i<=600;i+=20)x.lineTo(i,35+k*20+Math.sin(i/80+t/2+k)*18);x.stroke()}
 C(500,55,night?22:28,night?'#f3efd8':'#ffd66b');
 if(L>=6){C(90,60,26,'#c98a5a');x.strokeStyle='#f0d9a0';x.lineWidth=3;x.beginPath();x.ellipse(90,60,44,10,-.3,0,7);x.stroke()}
 if(L<6)for(let i=0;i<3;i++){const a=(t*(6+i*3)+i*230)%720-60,b=40+i*26;x.globalAlpha=.65;C(a,b,14,'#fff');C(a+18,b+3,18,'#fff');C(a+38,b+5,11,'#fff');x.globalAlpha=1}
 if(L>=1){P(night?'#243f4a':'#8fb3ac',0,220,130,90,270,220);P(night?'#1f3844':'#7aa59c',150,220,330,70,520,220);if(L>=4)P('#eef6f4',300,93,330,70,362,94,342,88,330,98,318,87)}
 hill(195,12,S[2],1);hill(225,10,S[3],3);
 if(night){x.globalAlpha=.55;hill(195,12,'#0a1c2c',1);hill(225,10,'#0a1c2c',3);x.globalAlpha=1}
 // bancales de té: crecen con la etapa
 for(let f=0;f<Math.min(4,L+1);f++)for(let i=0;i<22;i++){const a=i*29+(f%2)*14,b=238+f*17+Math.sin(i/3+f)*3;C(a,b,8,S[4]);C(a+6,b-3,6,S[5])}
 // edificio principal
 if(!L){R(264,190,4,40,'#6b4a32');R(332,190,4,40,'#6b4a32');P('#c2553a',250,194,300,168,350,194);R(258,214,84,16,'#9a7048')}
 else if(L<4){const w=70+L*25;R(300-w/2,185,w,45,'#e9d9b8');R(290,200,20,30,'#5a3d2b');for(let s2=-1;s2<2;s2+=2)R(300+s2*w/3-8,198,16,14,night?'#ffd66b':'#7a5a40');roof(300,188,w,L>=2?'#8a3b2e':'#8c7142');if(L>=3){R(278,142,44,22,'#e9d9b8');roof(300,145,46,'#8a3b2e')}}
 else{const floors=Math.min(5,L),gold=L>=5?'#f0c55a':null,rc=L>=5?'#9b2f25':'#2c6e5c';for(let i=0;i<floors;i++){const w=150-i*22,b=230-i*34;R(300-w/2,b-28,w,28,'#f1e6cc');for(let k=-1;k<2;k++)R(300+k*w/4-5,b-22,10,14,night?'#ffd66b':'#6b4a32');roof(300,b-26,w,rc,gold)}R(298,230-floors*34-28,4,30,gold||'#3b2a20');C(300,230-floors*34-30,5,gold||'#f3efe2')
  if(L>=5)[[150,200],[450,200]].forEach(p=>{R(p[0]-30,p[1],60,30,'#f1e6cc');roof(p[0],p[1]+2,60,rc,gold)})}
 tree(70,232,14+Math.min(L,3)*4,S[6]);tree(535,232,16+Math.min(L,3)*4,S[6]);
 if(L>=3){for(let i=0;i<4;i++){const a=i<2?120+i*45:435+(i-2)*45;R(a,198,2,34,'#3b2a20');lamp(a+1,200,t,i)}
  x.strokeStyle='#b5472f';x.lineWidth=7;x.beginPath();x.arc(455,310,55,3.6,5.82);x.stroke()}
 // recolectores según los que tengas
 for(let i=0;i<Math.min(8,Math.ceil(s.n[0]/10));i++){const a=(i*83+t*(5+i%3*3))%620-10,b=250+i%3*14;C(a,b-12,4,'#f0c9a0');R(a-3,b-8,6,10,'#35506b');P('#d9b25f',a-8,b-13,a,b-21,a+8,b-13)}
 if(L>=6)for(let i=0;i<3;i++){const a=(t*(12+i*5)+i*220)%700-50,b=95+i*22+Math.sin(t+i)*6;x.fillStyle='#f3efe2';x.beginPath();x.ellipse(a,b,16,9,0,0,7);x.fill();P('#f3efe2',a+13,b,a+27,b-8,a+16,b+5);C(a,b+16,3,'#ffd66b')}
 trophies(t);
 // nieve, flores u hojas según la estación
 for(let i=0;i<26+L*4;i++){const sp=k===3?18:12,a=(i*97+t*(k===2?30:12)+Math.sin(t+i)*12)%600,b=(i*53+t*(sp+i%5*3))%300;x.fillStyle=S[7];x.beginPath();
  if(k===3)x.arc(a,b,1.5+i%3*.6,0,7);else if(k===1)x.arc(a,b,1.6,0,7);else x.ellipse(a,b,4.5,2.2,t+i,0,7);x.fill()}
}

// ---------- imagen para compartir: se adorna según la etapa ----------
card=function(){
 const L=shown(),ti=curTi(),W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const k=c.getContext('2d');
 const sf='Georgia,"Iowan Old Style",serif',ss='system-ui,-apple-system,"Segoe UI",sans-serif';
 const ac=['#a9b8a0','#8fcf8a','#e0a070','#ff9d6e','#6fe0bc','#f0c55a','#c9b0ff','#f7d77a'][L];
 const grad=(cols,y0,y1,x1=0)=>{const g=k.createLinearGradient(0,y0,x1,y1);cols.forEach((q,i)=>g.addColorStop(i/(cols.length-1),q));return g};
 const txt=(s2,a,b,font,col)=>{k.font=font;k.fillStyle=col;k.fillText(s2,a,b)};
 const dot=(a,b,r,col)=>{k.fillStyle=col;k.beginPath();k.arc(a,b,r,0,7);k.fill()};
 const frame=(m,r,w,col)=>{k.strokeStyle=col;k.lineWidth=w;rr(k,m,m,W-2*m,H-2*m,r);k.stroke()};
 const gold=grad(['#9a6d14','#ffe9a0','#b8861f','#ffe9a0','#9a6d14'],0,H,W),aurora=grad(['#5fe0c0','#a98bff','#f0c55a','#ff9ac1','#5fe0c0'],0,H,W);
 const BG=[['#1c201c','#262b25'],['#0f1d16','#1d3526'],['#21140f','#3a241a'],['#1d1024','#47222a'],['#06201c','#10443a'],['#1f0c0c','#4a1c14'],['#0c0a26','#2e1d56'],['#070720','#2a1150','#0c3a48']];
 k.fillStyle=grad(BG[L],0,H);k.fillRect(0,0,W,H);
 if(L>=6)for(let i=0;i<150;i++){k.globalAlpha=.25+i%5*.15;dot(i*373%W,i*211%H,1+i%3*.7,'#fff')}
 k.globalAlpha=1;
 // marco
 if(L<2)frame(40,L?36:8,3,ac);
 else if(L<4){frame(30,30,12,'#7a3f2a');frame(48,20,3,ac)}
 else if(L==4){frame(30,34,10,'#2c8a6e');frame(48,24,2,'#a8f0d8')}
 else{const col=L>=7?aurora:L==6?'#c9b0ff':gold;k.save();if(L>=6){k.shadowColor=L>=7?'#a98bff':'#c9b0ff';k.shadowBlur=30}frame(28,38,12,col);k.restore();frame(48,26,3,gold)}
 k.textAlign='center';k.textBaseline='alphabetic';
 txt('IMPERIO DEL TÉ',W/2,111,'600 36px '+ss,L>=5?gold:ac);
 // tu paisaje, redibujado a más resolución
 cv.width=960;cv.height=480;x.setTransform(1.6,0,0,1.6,0,0);scene(L,performance.now()/1e3);
 k.save();rr(k,60,140,960,480,L?28:8);k.clip();k.drawImage(cv,60,140);k.restore();
 cv.width=600;cv.height=300;scene(L,performance.now()/1e3);
 k.strokeStyle=L>=5?gold:ac;k.lineWidth=L>=3?6:3;rr(k,60,140,960,480,L?28:8);k.stroke();
 // faroles colgantes y adornos de esquina
 if(L>=3)[105,975].forEach(a=>{k.fillStyle=ac;k.fillRect(a-2,50,4,60);k.save();k.shadowColor='#ffb347';k.shadowBlur=30;dot(a,135,28,'#d9482f');k.restore();k.fillStyle='#f0c55a';k.fillRect(a-16,108,32,6);k.fillRect(a-16,157,32,6);k.fillRect(a-2,163,4,26)});
 if(L>=1){k.font=(L>=4?54:42)+'px '+ss;const e=['','🌿','🍃','🏮','🐉','👑','✨','💫'][L];[[92,1268],[988,1268]].forEach(q=>k.fillText(e,q[0],q[1]))}
 // emblema del título
 if(L>=5){k.save();k.translate(W/2,630);k.fillStyle=L>=7?'#f7d77a55':'#f0c55a33';for(let i=0;i<20;i++){k.rotate(Math.PI/10);k.beginPath();k.moveTo(-9,0);k.lineTo(0,i%2?-135:-175);k.lineTo(9,0);k.fill()}k.restore()}
 dot(W/2,630,86,BG[L][0]);k.strokeStyle=L>=7?aurora:L>=5?gold:ac;k.lineWidth=L>=2?8:3;k.beginPath();k.arc(W/2,630,86,0,7);k.stroke();
 k.textBaseline='middle';txt(ti.e,W/2,636,'92px '+ss,'#fff');k.textBaseline='alphabetic';
 let fs=72;do{k.font='700 '+fs+'px '+sf;fs-=4}while(k.measureText(ti.n).width>930&&fs>36);
 k.fillStyle=L>=5?gold:'#f1f5f2';k.fillText(ti.n,W/2,796);
 txt(E[L][0]+' · etapa '+(L+1)+'/'+E.length,W/2,846,'italic 34px '+sf,ac);
 txt((s.dy?'Dinastía '+ROM(s.dy+1)+' · '+eraN():'Primera dinastía')+(s.as?' · '+'★'.repeat(Math.min(s.as,5)):''),W/2,892,'600 30px '+ss,'#e9e4d4');
 const rl=Object.values(s.rl||{}).filter(v=>v>0).length,mo=Object.values(s.mo||{}).filter(v=>v===1).length;
 [['Monedas totales',f(s.all)],['Máx. ingresos',f(Math.max(s.pk,cache.cps))+'/s'],['Tiempo jugado',fmtT(s.pt)],['Logros',Object.keys(s.ach).length+'/'+A.length],['Ceremonias',SETS.reduce((a,y)=>a+sLv(y),0)+'/'+SETS.length*3],['Mezclas',Object.keys(s.mk).length+'/'+TEA.length*WARE.length],['Reliquias',rl+'/12'],['Monumentos',mo+'/5'],['Tés celestiales',Object.keys((s.cel&&s.cel.col)||{}).length+'/6']].forEach((q,i)=>{
  const a=70+i%3*320,b=920+Math.floor(i/3)*102;k.fillStyle='#ffffff0f';rr(k,a,b,300,90,L?18:4);k.fill();
  if(L>=4){k.strokeStyle=L>=5?'#f0c55a88':'#6fe0bc66';k.lineWidth=2;k.stroke()}
  txt(q[1],a+150,b+45,'700 36px '+sf,'#fff');txt(q[0],a+150,b+74,'22px '+ss,'#b9c4be')});
 txt(new Date().toLocaleDateString('es',{day:'numeric',month:'long',year:'numeric'}),W/2,1250,'24px '+ss,'#b9c4be');
 if(location.protocol.startsWith('http'))txt(location.host+location.pathname.replace(/index\.html$/,''),W/2,1283,'24px '+ss,ac);
 return c};

// ---------- estado ----------
let sig='',applied=-1,last=-1;
const sl=document.createElement('p');sl.className='hint';box.appendChild(sl);
function sync(){const v=vx(),r=real();
 if(r>v.max){v.max=r;v.ver=-1;toast('✨ Tu jardín florece: '+E[r][0]);save()}
 const k=season();if(k!==last){if(last>=0)toast('Llega la estación: '+SN[k][0]+' · '+SN[k][1]);last=k;calc()}
 const left=Math.ceil((DUR-(s.pt||0)%DUR)/60),tx=SN[k][0]+': '+SN[k][1]+' · cambia en '+left+' min';if(sl.textContent!==tx)sl.textContent=tx;
 const L=shown(),g=[v.max,L,v.fx,k].join();if(g===sig)return;sig=g;
 document.documentElement.dataset.v=L;
 sel.innerHTML=E.slice(0,v.max+1).map((e,i)=>'<option value="'+i+'"'+(i===L?' selected':'')+'>'+(i+1)+'/'+E.length+' · '+e[0]+'</option>').join('');
 fxb.textContent=v.fx?'Pausar':'Animar';cv.setAttribute('aria-label','Paisaje: '+E[L][0]);
 const nx=E[v.max+1];hint.textContent=nx?'Siguiente paisaje: '+nx[2]+'.':'Has visto florecer todo el imperio.';
 applied=L;scene(L,performance.now()/1e3)}
sel.onchange=()=>{const v=vx(),n=+sel.value;v.ver=n===v.max?-1:n;sync();save()};
fxb.onclick=()=>{vx().fx=vx().fx?0:1;sync();save()};

const still=matchMedia('(prefers-reduced-motion:reduce)');
setInterval(()=>{if(applied>=0&&vx().fx&&!still.matches&&!document.hidden&&cv.offsetParent)scene(applied,performance.now()/1e3)},66);
setInterval(()=>{sync();if(!vx().fx||still.matches)scene(applied,0)},1000);
sync();
})();