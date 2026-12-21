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
  barra.innerHTML='<span id="en">Toque no que quer mudar</span><input type="color" id="ec" hidden style="width:64px;height:40px"><button id="et">Tela inicial</button><button id="es">Salvar para todos</button><button id="ex">Sair da edição</button>';
  document.body.append(capa,barra);
  const q=id=>barra.querySelector('#'+id),nome={floor:'Piso',bg:'Fundo',dirt:'Sujeira',enemy:'Rato inimigo',player:'Personagem'};
  let chave=null,inicio=false;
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
    let o=hit&&hit.object;chave=hit?null:'bg';
    if(o===floor)chave='floor';else if(o===dirtM)chave='dirt';
    for(;o;o=o.parent){if(o===player)chave='player';if(rats.some(x=>x.m===o))chave='enemy';}
    q('ec').hidden=!chave;
    if(chave){q('en').textContent=nome[chave]+': toque na cor';q('ec').value=CFG.colors[chave];}
    else q('en').textContent='Esse item ainda não muda de cor';
  };
  q('et').onclick=()=>{inicio=!inicio;menu.style.display=inicio?'':'none';q('et').textContent=inicio?'Voltar ao jogo':'Tela inicial';q('ec').hidden=true;};
  q('es').onclick=async()=>{try{localStorage.setItem('ss_cfg',JSON.stringify(CFG))}catch(e){}const{error}=await sb.from('game_config').upsert({id:1,data:CFG});alert(error?'Não salvou: '+error.message:'Salvo para todos!')};
  q('ex').onclick=()=>location.reload();
}
