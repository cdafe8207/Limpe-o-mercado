const DONO='erickrodriguesdacruz360@gmail.com';
const URL_SB='https://qzofjnegmbbsfyakafcc.supabase.co';
const KEY_SB='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF6b2ZqbmVnbWJic2Z5YWthZmNjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc4NjcwMzIsImV4cCI6MjExMzQ0MzAzMn0.e0MsrJTI2_TPYzYqL0wbyLnu3tDjS81oEjFdnrG1QbA';
(()=>{
const box=document.createElement('div');
box.style.cssText='position:fixed;inset:0;z-index:9999;background:#14162a;color:#fff;display:flex;overflow:auto;font:16px system-ui,sans-serif';
box.innerHTML=`<form style="margin:auto;width:min(320px,90vw);display:grid;gap:10px;padding:16px">
<h2 style="margin:0;text-align:center">Entrar</h2>
<input id="le" type="email" name="email" autocomplete="username" placeholder="E-mail" required>
<input id="ls" type="password" name="password" autocomplete="current-password" placeholder="Senha" minlength="6" required>
<button>Entrar</button>
<div id="lm" role="status" style="text-align:center;color:#ffd23f"></div></form>`;
box.querySelectorAll('input,button').forEach(e=>Object.assign(e.style,{padding:'12px',borderRadius:'10px',border:'0',font:'inherit'}));
['keydown','keyup','pointerdown','touchstart','mousedown'].forEach(t=>box.addEventListener(t,e=>e.stopPropagation()));
document.body.appendChild(box);
const $l=id=>box.querySelector('#'+id), msg=t=>$l('lm').textContent=t;
if(!window.supabase){msg('Sem conexão. Recarregue a página.');return}
const sb=window.SB=supabase.createClient(URL_SB,KEY_SB);
window.sair=async()=>{await sb.auth.signOut();location.reload()};
const volta=()=>location.origin+location.pathname;
let dentro=false;
function entrar(s){
  if(!s||dentro)return;
  if(window.PAGINA_ADM&&s.user.email!==DONO){msg('Só o dono pode abrir o painel.');sb.auth.signOut();return}
  dentro=true;box.remove();
  const m=document.getElementById('menu');
  if(!window.PAGINA_ADM&&s.user.email===DONO&&m){const bt=document.createElement('button');bt.textContent='Editar o jogo';bt.style.cssText='display:block;margin:12px auto;padding:12px 20px;border:0;border-radius:10px;background:#fff;color:#14162a;font:bold 16px system-ui,sans-serif';bt.onclick=()=>editar(sb);m.appendChild(bt)}
  if(window.carregarCfg)carregarCfg(sb);
}
sb.auth.onAuthStateChange((_,s)=>setTimeout(()=>entrar(s),0));
box.querySelector('form').onsubmit=async e=>{
  e.preventDefault();msg('Entrando...');
  const cred={email:$l('le').value.trim(),password:$l('ls').value};
  const{error}=await sb.auth.signInWithPassword(cred);
  if(!error)return;
  if(error.message!=='Invalid login credentials'){msg(error.message==='Email not confirmed'?'Confirme pelo link enviado ao seu e-mail e entre de novo.':'Não entrou: '+error.message);return}
  const{data,error:e2}=await sb.auth.signUp({...cred,options:{emailRedirectTo:volta()}});
  if(e2)msg(/already/i.test(e2.message)?'Senha incorreta.':'Não criou a conta: '+e2.message);
  else if(data.user&&data.user.identities&&!data.user.identities.length)msg('Senha incorreta.');
  else if(!data.session)msg('Conta criada! Confirme pelo link enviado ao seu e-mail.');
};
})();

function editar(sb){
  const menu=document.getElementById('menu');
  menu.style.display='none';newLevel();state='edit';cam.position.set(px,6.6,pz+7);cam.lookAt(px,0,pz-1);
  if(!rats.length)rats.push(spawnRat());
  if(rats[0])rats[0].m.position.set(px+1.5,0,pz-2);
  const capa=document.createElement('div'),barra=document.createElement('div');
  capa.style.cssText='position:fixed;inset:0;z-index:9000;touch-action:none';
  barra.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:9001;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;padding:10px;border-radius:12px;background:#14162a;color:#fff;font:15px system-ui,sans-serif';
  barra.innerHTML='<span id="en">Toque no que quer mudar</span><input type="color" id="ec" hidden style="width:64px;height:40px"><span id="chao" hidden><button id="cf">Piso</button> <button id="cd">Sujeira</button></span><span id="obj" hidden><button id="om">Maior</button> <button id="on">Menor</button> <button id="og2">Girar</button> <button id="or">Remover</button></span><button id="mv1">◀</button><button id="mv2">▲</button><button id="mv3">▼</button><button id="mv4">▶</button><label style="background:#ffd23f;color:#14162a;padding:6px 10px;border-radius:6px">Importar 3D<input type="file" id="ei" accept=".glb" hidden></label><button id="et">Tela inicial</button><button id="es">Salvar para todos</button><button id="ex">Sair da edição</button>';
  document.body.append(capa,barra);
  const q=id=>barra.querySelector('#'+id),nome={floor:'Piso',bg:'Fundo',dirt:'Sujeira',enemy:'Rato inimigo',player:'Personagem'};
  let chave=null,inicio=false,sel=null,geracao=0;
  window.loadObjs=()=>{const g0=++geracao;while(og.children.length)og.remove(og.children[0]);og.userData.ob.forEach(x=>{const i=obs.indexOf(x);if(i>=0)obs.splice(i,1)});og.userData.ob=[];if(!gl)return;
    CFG.objects.forEach(o=>{if(o.src)gl.load(o.src,g=>{if(g0!==geracao)return;const m=g.scene;m.position.set(o.x,o.y,o.z);m.rotation.y=o.ry*Math.PI/180;m.scale.setScalar(o.s);m.userData.o=o;
      if(o.tint)m.traverse(n=>{if(n.isMesh){n.material=n.material.clone();n.material.color.set(o.color)}});og.add(m)},undefined,()=>alert('Não consegui abrir esse arquivo 3D.'))})};
  loadObjs();
  const cor=k=>{chave=k;sel=null;q('obj').hidden=true;q('ec').hidden=false;q('en').textContent=nome[k]+': toque na cor';q('ec').value=CFG.colors[k];};
  const muda=f=>{if(sel){f(sel);loadObjs()}};
  q('cf').onclick=()=>cor('floor');q('cd').onclick=()=>cor('dirt');
  q('om').onclick=()=>muda(o=>o.s*=1.25);q('on').onclick=()=>muda(o=>o.s*=.8);q('og2').onclick=()=>muda(o=>o.ry=(o.ry+45)%360);
  q('or').onclick=()=>muda(o=>{CFG.objects.splice(CFG.objects.indexOf(o),1);sel=null;q('obj').hidden=true;q('en').textContent='Removido';});
  const anda=(d,giro)=>{h+=giro;px=Math.max(-26,Math.min(26,px-Math.sin(h)*d));pz=Math.max(-26,Math.min(26,pz-Math.cos(h)*d));player.position.set(px,0,pz);player.rotation.y=h;};
  q('mv1').onclick=()=>anda(0,.4);q('mv2').onclick=()=>anda(2,0);q('mv3').onclick=()=>anda(-2,0);q('mv4').onclick=()=>anda(0,-.4);
  anda(0,0);
  q('ei').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
    if(f.size>3e6){alert('Arquivo maior que 3 MB. Use um .glb menor.');return}
    const r=new FileReader();r.onload=()=>{const o={name:f.name,src:r.result,x:px-Math.sin(h)*3,y:0,z:pz-Math.cos(h)*3,ry:0,s:1,tint:false,color:'#ffffff',solid:false};
      CFG.objects.push(o);sel=o;loadObjs();q('obj').hidden=false;q('ec').hidden=true;q('chao').hidden=true;q('en').textContent='Objeto importado: toque no chão para mover';};r.readAsDataURL(f);};
  const pinta=(k,v)=>{CFG.colors[k]=v;
    if(k==='floor')floor.material.color.set(v);
    if(k==='bg')scene.background.set(v);
    if(k==='dirt')dirtM.material.color.set(v);
    if(k==='player'&&ratBody)ratBody.material.color.set(v);
    if(k==='enemy')rats.forEach(r=>r.m.children[0].material.color.set(v));};
  q('ec').oninput=e=>{if(chave)pinta(chave,e.target.value)};
  capa.onclick=e=>{
    const dentro=id=>{const el=document.getElementById(id),r=el.getBoundingClientRect();return r.width&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom};
    for(const [id,k] of [['ttl','title'],['how','how'],['go','play'],['lbl','dirt'],['wins','wins']]){
      if(!dentro(id))continue;
      const atual=k==='wins'?CFG.texts.wins:document.getElementById(id).innerText;
      const novo=prompt('Novo texto:',atual);
      if(novo!==null){CFG.texts[k]=novo.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\n/g,'<br>');
        if(k==='play'||k==='dirt'||k==='wins')CFG.texts[k]=novo;
        applyCfg();}
      return;
    }
    if(inicio)return;
    const r=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();
    ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:-(e.clientY-r.top)/r.height*2+1},cam);
    const hit=ray.intersectObjects(scene.children,true).find(h=>h.object.visible);
    let o=hit&&hit.object,k=hit?null:'bg',achou=null;
    const chao=o===floor||o===dirtM;
    for(;o;o=o.parent){if(o.userData.o)achou=o.userData.o;if(o===player)k='player';if(rats.some(x=>x.m===o))k='enemy';}
    q('chao').hidden=true;
    if(chao&&sel){sel.x=hit.point.x;sel.z=hit.point.z;loadObjs();return}
    q('obj').hidden=true;q('ec').hidden=true;sel=null;chave=null;
    if(achou){sel=achou;q('obj').hidden=false;q('en').textContent='Objeto: toque no chão para mover';}
    else if(chao){q('chao').hidden=false;q('en').textContent='Mudar a cor de:';}
    else if(k)cor(k);
    else q('en').textContent='Esse item ainda não muda de cor';
  };
  q('et').onclick=()=>{inicio=!inicio;menu.style.display=inicio?'':'none';q('et').textContent=inicio?'Voltar ao jogo':'Tela inicial';q('ec').hidden=true;q('obj').hidden=true;q('chao').hidden=true;sel=null;};
  q('es').onclick=async()=>{try{localStorage.setItem('ss_cfg',JSON.stringify(CFG))}catch(e){localStorage.removeItem('ss_cfg')}const{error}=await sb.from('game_config').upsert({id:1,data:CFG});alert(error?'Não salvou: '+error.message:'Salvo para todos!')};
  q('ex').onclick=()=>location.reload();
}
