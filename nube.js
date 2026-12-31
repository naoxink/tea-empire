/* Imperio del Té · Copia en la nube (cargar la última, tras cava.js)
   localStorage sigue siendo el guardado principal. Sin sesión no hace nada. */
(()=>{
const URL_SB='https://bvcyenlkdutehkgevrhd.supabase.co';
const KEY_SB='sb_publishable_ZoATFrL7M2UimgxKVPtANg_67VPQq-m';          // nunca la secret / service_role
const LIB='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/dist/umd/supabase.js';
const CADA=5*60e3;
const AUTH='imperioTeAuth',MARCA='imperioTeNube',ANTES='imperioTeAntesNube';

let sb,user,filas=[],ocupado=false,ultima=0;

const st=document.createElement('style');st.textContent=`
#nbw{margin-top:10px;font-size:13px}
#nbw summary{cursor:pointer;font-weight:600;padding:4px 0}
#nbw input,#nbw select{font:inherit;font-size:16px;width:100%;margin-top:6px;padding:8px;color:var(--ink);background:var(--cd);border:1px solid var(--bd);border-radius:8px}
#nbw .ft{margin-top:6px}#nbw p{margin-top:6px;color:var(--mu)}`;
document.head.appendChild(st);

const box=document.createElement('details');box.id='nbw';
box.innerHTML=`<summary>☁️ Copia en la nube</summary>
<div data-v="out"><input type="email" placeholder="Correo" autocomplete="username" aria-label="Correo">
<input type="password" placeholder="Contraseña" autocomplete="current-password" aria-label="Contraseña">
<div class="ft"><button data-a="entrar">Entrar</button></div></div>
<div data-v="in" hidden><div class="ft"><button data-a="subir">Subir ahora</button><button data-a="salir">Cerrar sesión</button></div>
<select aria-label="Copia a restaurar"></select>
<div class="ft"><button data-a="restaurar">Restaurar copia</button><button data-a="deshacer" hidden>Deshacer restauración</button></div></div>
<p role="status"></p>`;
($('#svw')||$('#h')).appendChild(box);

const q=c=>box.querySelector(c),[mail,pass]=box.querySelectorAll('input'),sel=q('select');
const di=t=>{q('p').textContent=t};
const hora=t=>new Date(t).toLocaleString('es',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const marca=()=>{try{return JSON.parse(localStorage.getItem(MARCA))}catch(e){return null}};
const marcar=(t,pt)=>localStorage.setItem(MARCA,JSON.stringify({u:user.id,t,pt}));

let carga;
function cliente(){
 return carga||(carga=new Promise((ok,mal)=>{
  const e=document.createElement('script');e.src=LIB;
  e.onload=()=>{sb=supabase.createClient(URL_SB,KEY_SB,{auth:{storageKey:AUTH}});ok()};
  e.onerror=()=>{carga=null;e.remove();mal(new Error('No se pudo cargar Supabase'))};
  document.head.appendChild(e)}));
}

function vista(){
 q('[data-v=out]').hidden=!!user;q('[data-v=in]').hidden=!user;
 q('[data-a=deshacer]').hidden=!localStorage.getItem(ANTES);
}

async function listar(){
 const{data,error}=await sb.from('te_partidas').select('slot,updated_at,pt:data->pt,dy:data->dy,est:data->as');
 if(error)throw error;
 filas=data.sort((a,b)=>Date.parse(b.updated_at)-Date.parse(a.updated_at));
 const elegido=sel.value;
 sel.innerHTML=filas.map(r=>'<option value="'+r.slot+'">'+(r.slot==='actual'?'Última: ':'')+hora(r.updated_at)
  +' · dinastía '+((+r.dy||0)+1)+(r.est?' · '+r.est+' ★':'')+' · '+fmtT(+r.pt||0)+'</option>').join('')
  ||'<option value="">Sin copias todavía</option>';
 if(filas.some(r=>r.slot===elegido))sel.value=elegido;
}

// hay conflicto si la nube cambió desde otro sitio o la partida local ha retrocedido
function conflicto(){
 const a=filas.find(r=>r.slot==='actual'),m=marca();
 if(!a)return false;
 return !m||m.u!==user.id||Date.parse(m.t)!==Date.parse(a.updated_at)||s.pt<m.pt;
}

async function subir(manual){
 if(!user||ocupado)return;
 ocupado=true;
 try{
  await listar();
  if(conflicto()){
   if(!manual){di('Subida automática en pausa: la copia de la nube no coincide con esta partida. Restaura una o pulsa «Subir ahora».');return}
   if(!confirm('La copia de la nube es de otra partida o más avanzada. ¿Sustituirla por la de este dispositivo?'))return;
  }
  save();
  const t=new Date().toISOString(),pt=s.pt,data=JSON.parse(JSON.stringify(s));
  const{error}=await sb.from('te_partidas').upsert(
   ['actual','d'+new Date().getDay()].map(slot=>({user_id:user.id,slot,data,updated_at:t})));
  if(error)throw error;
  marcar(t,pt);ultima=Date.now();
  await listar();di('Subida a la nube: '+hora(t));
 }catch(e){di('No se pudo subir: '+e.message)}
 finally{ocupado=false}
}

// sustituye la partida local; s cambia antes de recargar para que el guardado de salida no la pise
function cargar(obj){
 if(!load(JSON.stringify(obj))){di('Esa copia no es una partida válida');return false}
 save();location.reload();return true;
}

async function restaurar(){
 const slot=sel.value;if(!slot||ocupado)return;
 if(!confirm('¿Sustituir la partida de este dispositivo por la copia elegida?'))return;
 ocupado=true;
 try{
  const{data,error}=await sb.from('te_partidas').select('data').eq('slot',slot).single();
  if(error)throw error;
  save();localStorage.setItem(ANTES,JSON.stringify(s));
  const a=filas.find(r=>r.slot==='actual');
  if(a)marcar(a.updated_at,+a.pt||0);   // si la copia es anterior, la subida automática queda en pausa
  cargar(data.data);
 }catch(e){di('No se pudo restaurar: '+e.message)}
 finally{ocupado=false}
}

async function entrar(){
 await cliente();
 const{data,error}=await sb.auth.signInWithPassword({email:mail.value.trim(),password:pass.value});
 if(error){di('No se pudo entrar: '+error.message);return}
 pass.value='';await sesion(data.user);
}

async function sesion(u){
 user=u;vista();
 await listar();
 if(conflicto())di('La nube tiene otra partida. Restaura una copia o pulsa «Subir ahora» para usar la de este dispositivo.');
 else await subir(false);
}

box.onclick=async ev=>{
 const a=ev.target.dataset.a;if(!a)return;
 try{
  if(a==='entrar')await entrar();
  if(a==='subir')await subir(true);
  if(a==='restaurar')await restaurar();
  if(a==='deshacer'&&confirm('¿Volver a la partida de antes de restaurar?')){
   const o=JSON.parse(localStorage.getItem(ANTES));
   if(cargar(o))localStorage.removeItem(ANTES);
  }
  if(a==='salir'){await sb.auth.signOut({scope:'local'});user=null;vista();di('Sesión cerrada')}
 }catch(e){di(e.message)}
};
pass.onkeydown=e=>{if(e.key==='Enter')q('[data-a=entrar]').click()};

setInterval(()=>subir(false),CADA);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&Date.now()-ultima>60e3)subir(false)});

vista();
// la librería solo se descarga al arrancar si ya había sesión
const arrancar=async()=>{await cliente();const{data}=await sb.auth.getSession();if(data.session&&!user)await sesion(data.session.user)};
if(localStorage.getItem(AUTH))arrancar().catch(e=>di(e.message));
else box.addEventListener('toggle',()=>cliente().catch(e=>di(e.message)),{once:true});
})();