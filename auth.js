const DONO='erickrodriguesdacruz360@gmail.com';
const URL_SB='https://qzofjnegmbbsfyakafcc.supabase.co';
const KEY_SB='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF6b2ZqbmVnbWJic2Z5YWthZmNjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc4NjcwMzIsImV4cCI6MjExMzQ0MzAzMn0.e0MsrJTI2_TPYzYqL0wbyLnu3tDjS81oEjFdnrG1QbA';
(()=>{
const box=document.createElement('div');
box.style.cssText='position:fixed;inset:0;z-index:9999;background:#14162a;color:#fff;display:flex;overflow:auto;font:16px system-ui,sans-serif';
box.innerHTML=`<form style="margin:auto;width:min(320px,90vw);display:grid;gap:10px;padding:16px">
<h2 style="margin:0;text-align:center">Entrar</h2>
<button type="button" id="lg" style="background:#fff;color:#222"><img src="/google.png" alt="" width="18" height="18" style="vertical-align:middle;margin-right:8px" onerror="this.remove()">Entrar com Google</button>
<div style="text-align:center">ou</div>
<input id="le" type="email" name="email" autocomplete="username" placeholder="E-mail" required>
<input id="ls" type="password" name="password" autocomplete="current-password" placeholder="Senha" minlength="6" required>
<button>Entrar</button><button type="button" id="lc">Criar conta</button>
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
  if(window.carregarCfg)carregarCfg(sb);
}
sb.auth.onAuthStateChange((_,s)=>setTimeout(()=>entrar(s),0));
$l('lg').onclick=async()=>{const{error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:volta(),queryParams:{prompt:'select_account'}}});if(error)msg(error.message)};
box.querySelector('form').onsubmit=async e=>{e.preventDefault();msg('Entrando...');const{error}=await sb.auth.signInWithPassword({email:$l('le').value,password:$l('ls').value});if(error)msg('Não entrou: '+error.message)};
$l('lc').onclick=async()=>{if(!box.querySelector('form').reportValidity())return;const{data,error}=await sb.auth.signUp({email:$l('le').value,password:$l('ls').value,options:{emailRedirectTo:volta()}});msg(error?error.message:data.session?'Conta criada!':'Confirme pelo link enviado ao seu e-mail.')};
})();
