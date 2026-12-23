/* Layout novo do @lyam: muda a estrutura das telas; logo e cartões ficam como estão. */
(()=>{
const Q=s=>document.querySelector(s), R=document.documentElement;
const T={pix:['Pix','Envie, receba e gerencie suas chaves'],cartao:['Cartões','Seus cartões KGM Bank'],invest:['Investimentos','Sua carteira em um só lugar'],cofre:['Cofre','Guarde e organize seus ativos'],emprestimo:['Empréstimo KGM','Simule e acompanhe suas parcelas'],conjunta:['Conta conjunta','Um saldo compartilhado'],empresa:['Conta Empresa','Sua operação separada da pessoal'],funcionarios:['Funcionários','Equipe e folha de pagamento'],contatos:['Contatos','Pessoas e empresas KGM'],market:['KGM Marketplace','Compre e venda'],loja:['Loja KGM','Skins do Kay e produtos oficiais'],ia:['Kay IA KGM','Seu assistente'],presentes:['Presentes KGM','Receba, guarde e envie'],meuspres:['Meus presentes','Seus presentes recebidos'],sorteio:['Sorteio KGM','Sua participação'],quadro:['Quadro de avisos','Comunicados e novidades'],config:['Configurações','Personalize sua experiência'],online:['Online agora','Presença em tempo real'],saldos:['Saldos dos usuários','Painel administrativo']};
const MAIS=[['empresa','Empresa'],['funcionarios','Funcionários'],['contatos','Contatos'],['conjunta','Conta conjunta'],['cofre','Cofre'],['loja','Loja KGM'],['market','Marketplace'],['presentes','Presentes'],['meuspres','Meus presentes'],['ia','Kay IA'],['emprestimo','Empréstimo'],['quadro','Quadro de avisos'],['sorteio','Sorteio'],['config','Configurações'],['saldos','Saldos usuários'],['online','Online agora']];
const L='html[data-lyam][data-layout] ';
const css=`|body{background:radial-gradient(90% 45% at 100% 0,#0c2550,transparent 70%),#050b16 fixed;color:#fff}
|header.home-top,|#ola,|#hero,|#moedaSeg,|#tab-inicio>:not(#lyHome):not(#painelMov){display:none!important}
|.ly-head{display:grid;grid-template-columns:40px 1fr 44px;align-items:center;gap:6px;margin:4px 0 18px}
|.ly-head button{background:none;border:0;color:#fff;font-size:30px;padding:0;width:auto;margin:0}
|.ly-head h1{font-size:21px;margin:0}|.ly-head small{color:#93a4bf;font-size:12px}
|.ly-head button:last-child{font-size:15px;background:#111f37;border-radius:14px;height:34px}
|.ly-top{display:flex;justify-content:space-between;align-items:center}|.ly-top img{width:64px;height:64px}
|.ly-top button{width:46px;height:46px;border-radius:50%;border:2px solid #1668ff;background:#111f37;color:#fff;font-weight:700;padding:0;margin:0}
|.ly-box{background:#0f1b30;border:1px solid #24395e;border-radius:20px;padding:18px;margin:12px 0}
|.ly-saldo{border-left:5px solid #1668ff;cursor:pointer}|.ly-saldo b{display:block;font-size:34px;margin:10px 0 4px}
|.ly-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}|.ly-two{grid-template-columns:1fr 1fr}
|.ly-grid button{background:#111f37;border:1px solid #1d3050;border-radius:18px;color:#fff;min-height:78px;padding:8px 2px;margin:0;font-weight:650;font-size:12px}
|.ly-grid i{display:block;font-style:normal;font-size:22px;color:#35c4ff;margin-bottom:6px}
|.card,|.cr-t{background:#0d182b;border:1px solid #1d3050;border-radius:18px;box-shadow:none}
|button.full:not(.sec){background:#1668ff;color:#fff;border-radius:12px}
|.seg button.on{background:#1668ff;color:#fff}
|input:not([type=checkbox]):not([type=radio]):not([type=range]),|select,|textarea{background:#0b1526;border-color:#1d3050}
|nav{left:0;right:0;bottom:0;max-width:none;border-radius:0;border-top:1px solid #1d3050;background:#070e1c}
|nav button.on{background:none;color:#35c4ff}|nav button.on svg{stroke:#35c4ff}
#lyMais{position:fixed;inset:0 0 62px;z-index:14;overflow:auto;background:#050b16;padding:calc(16px + env(safe-area-inset-top)) 16px 20px}
#lyMais[hidden]{display:none}
|[id*=ofre i][style*=fixed],|.cofre-fab,|#cofreFab,|#cfFab,|#btnCofre{display:none!important}`.replace(/\|/g,L);
const st=document.createElement('style'); st.textContent=css;

const el=(cls,html)=>{const d=document.createElement('div'); d.className=cls; d.innerHTML=html; return d;};
const head=(t,s)=>el('ly-head',`<button type="button" data-go="inicio" aria-label="Voltar">‹</button><div><h1>${t}</h1><small>${s}</small></div><button type="button" data-mais aria-label="Mais serviços">•••</button>`);
const tile=(a,i,n)=>`<button type="button" ${a}><i aria-hidden="true">${i}</i>${n}</button>`;
let home, mais;
function monta(){
  document.head.appendChild(st);
  home=el('',`<div class="ly-top"><img alt="KGM Bank"><button type="button" data-go="config" aria-label="Perfil">Y</button></div>
<h2 id="lyOla"></h2><small>Que bom ter você de volta.</small>
<div class="ly-box ly-saldo" role="button" tabindex="0" data-olho>Seu saldo disponível<b id="lySaldo"></b><small>Dinheiro virtual simulado · toque para ocultar</small></div>
<div class="ly-grid">${tile('data-go="pix"','◇','Pix')}${tile('data-go="cartao"','▣','Cartões')}${tile('data-go="invest"','↗','Investir')}${tile('data-ext','▤','Extrato')}</div>
<div class="ly-box"><b>Meu patrimônio</b><p>Dólar: <span id="lyUsd"></span></p><button type="button" class="link" data-go="cofre">Ouro e diamante no cofre ›</button></div>`);
  home.id='lyHome'; home.querySelector('img').src=Q('.marca-top img').src;
  Q('#tab-inicio').prepend(home);
  mais=el('',''); mais.id='lyMais'; mais.hidden=true; document.body.appendChild(mais);
}
function abreMais(){
  const ok=n=>(n!=='saldos'&&n!=='online'||ehKgm())&&(n!=='sorteio'||sorteioVisivel());
  mais.innerHTML='';
  mais.append(head('Mais serviços','Tudo do KGM Bank em um só lugar'), el('ly-grid ly-two',MAIS.filter(m=>ok(m[0])).map(m=>tile(`data-go="${m[0]}"`,'◈',m[1])).join('')+tile('data-menu','☰','Menu e contas')));
  mais.hidden=false;
}
document.addEventListener('click',e=>{
  if(!R.hasAttribute('data-lyam')) return;
  const b=e.target.closest('[data-go],[data-mais],[data-menu],[data-ext],[data-olho],nav button'); if(!b) return;
  if(b.id==='b-mais'||b.hasAttribute('data-mais')){ e.stopPropagation(); e.preventDefault(); return abreMais(); }
  mais.hidden=true;
  if(b.dataset.go) irPara(b.dataset.go);
  else if(b.hasAttribute('data-menu')) abreMenuLat();
  else if(b.hasAttribute('data-ext')) alternaExtratoCompleto();
  else if(b.hasAttribute('data-olho')){ alternaSaldo(); tick(); }
},true);
function tick(){
  const on=ehCofre();
  if(on!==R.hasAttribute('data-lyam')){
    R.toggleAttribute('data-lyam',on); Q('#b-invest').lastChild.textContent=on?'Investir':'Investimentos';
    if(on) monta(); else { st.remove(); home.remove(); mais.remove(); document.querySelectorAll('.ly-head').forEach(x=>x.remove()); }
  }
  if(!on) return;
  for(const n in T){ const s=Q('#tab-'+n); if(s&&!s.querySelector(':scope>.ly-head')) s.prepend(head(...T[n])); }
  Q('#lyOla').textContent='Olá, '+((usuario.displayName||'').trim());
  Q('#lySaldo').textContent=Q('#saldo').textContent;
  Q('#lyUsd').textContent=(Q('#lySaldo').textContent.includes('•')?'••••':usdTxt(usdCent()));
}
tick(); setInterval(tick,500);
})();

/* Inventário holográfico do cofre: só aparece com o cofre aberto. */
(()=>{
const st=document.createElement('style'); st.textContent=`
#invBt,#inv button{font-family:ui-monospace,Menlo,monospace;letter-spacing:.12em;text-transform:uppercase;color:#7ff6ff;background:rgba(0,229,255,.09);border:1px solid #00e5ff;cursor:pointer}
#invBt{width:100%;padding:15px;margin:0 0 12px;box-shadow:0 0 18px rgba(0,229,255,.35),inset 0 0 14px rgba(0,229,255,.2)}
#inv{position:fixed;inset:0;z-index:40;overflow:auto;padding:calc(18px + env(safe-area-inset-top)) 16px calc(24px + env(safe-area-inset-bottom));color:#dffcff;font-family:ui-monospace,Menlo,monospace;background:linear-gradient(rgba(0,229,255,.07) 1px,transparent 1px) 0 0/100% 28px,linear-gradient(90deg,rgba(0,229,255,.07) 1px,transparent 1px) 0 0/28px 100%,radial-gradient(100% 50% at 50% 0,#0a2c4d,#02060e 75%)}
#inv h2{margin:14px 0 2px;font-size:22px;letter-spacing:.18em;text-shadow:0 0 12px #00e5ff}
#inv small{color:#6fb6c4}
#inv .it{display:grid;grid-template-columns:66px 1fr auto;gap:12px;align-items:center;margin-top:12px;padding:10px 14px 10px 10px;background:linear-gradient(100deg,rgba(0,229,255,.16),rgba(124,77,255,.1));border-left:3px solid #00e5ff;clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px));animation:invIn .5s both}
#inv .ho{position:relative;width:66px;height:66px;display:grid;place-items:center}
#inv .ho::before{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid transparent;border-top-color:#00e5ff;border-bottom-color:#b388ff;animation:invGira 3s linear infinite}
#inv .ho img{max-width:48px;max-height:48px;filter:drop-shadow(0 0 7px #00e5ff)}
#inv .nm{min-width:0;overflow-wrap:anywhere;font-weight:700}
#inv .qt{font-size:17px;font-weight:800;color:#7ff6ff;text-shadow:0 0 10px #00e5ff;text-align:right}
@keyframes invIn{from{opacity:0;transform:translateX(40px)}}@keyframes invGira{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){#inv *,#inv .ho::before{animation:none!important}}`;
document.head.appendChild(st);
let painel=null, urls=[], abrindo=false;
function fecha(){ if(painel) painel.remove(); painel=null; urls.forEach(URL.revokeObjectURL); urls=[]; }
async function abre(){
  if(abrindo||!cfAberto) return; abrindo=true;
  let arqs=[], falhou=false;
  try{ arqs=(await cofreBanco('readonly',s=>s.getAll())).filter(x=>x.uid===usuario.uid); }catch(e){ falhou=true; }
  abrindo=false; if(!cfAberto) return; fecha();
  const itens=[];
  if(cofreTotal('brl')>0) itens.push([CF_MACO.brl,'Real guardado',brl(cofreTotal('brl')/100)]);
  if(cofreTotal('usd')>0) itens.push([CF_MACO.usd,'Dólar guardado',usdTxt(cofreTotal('usd'))]);
  for(const [t,n] of [['ouro','Ouro KGM'],['dia','Diamante KGM']]) if(metalQtd(t)>0) itens.push([metalFoto(t),n,'×'+metalQtd(t)]);
  const grupos=new Map();
  for(const a of arqs){ const n=a.nome.replace(/\.png$/i,''), g=grupos.get(n)||{blob:a.blob,q:0}; g.q++; grupos.set(n,g); }
  for(const [n,g] of grupos){ const u=URL.createObjectURL(g.blob); urls.push(u); itens.push([u,n,'×'+g.q]); }
  painel=document.createElement('div'); painel.id='inv'; painel.setAttribute('role','dialog'); painel.setAttribute('aria-label','Inventário do cofre');
  painel.innerHTML='<button type="button" style="padding:8px 14px">‹ Voltar</button><h2>INVENTÁRIO</h2><small></small>';
  painel.querySelector('button').onclick=fecha;
  painel.querySelector('small').textContent='● Cofre aberto · '+itens.length+' produto(s)'+(falhou?' · não foi possível ler as imagens PNG':'')+(itens.length?'':' · vazio');
  itens.forEach(([src,nome,qtd],k)=>{
    const d=document.createElement('div'); d.className='it'; d.style.animationDelay=Math.min(k,10)*80+'ms';
    d.innerHTML='<span class="ho"><img alt=""></span><span class="nm"></span><span class="qt"></span>';
    d.querySelector('img').src=src; d.querySelector('.nm').textContent=nome; d.querySelector('.qt').textContent=qtd;
    painel.appendChild(d);
  });
  document.body.appendChild(painel);
}
const bt=document.createElement('button'); bt.type='button'; bt.id='invBt'; bt.textContent='◈ Ver inventário do cofre'; bt.onclick=abre;
document.getElementById('cfDentro').prepend(bt);
setInterval(()=>{ if(painel&&(!cfAberto||document.getElementById('tab-cofre').hidden)) fecha(); },300);
})();
