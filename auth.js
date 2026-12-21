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
  if(!window.PAGINA_ADM&&s.user.email===DONO&&m){const a=document.createElement('a');a.href='/adm';a.textContent='Editar o jogo';a.style.cssText='display:inline-block;margin:12px;padding:12px 20px;border-radius:10px;background:#fff;color:#14162a;font:bold 16px system-ui,sans-serif;text-decoration:none';m.appendChild(a)}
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
