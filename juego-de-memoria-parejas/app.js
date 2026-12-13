
const $=id=>document.getElementById(id);
const E=['🐶','🐱','🦊','🐼','🐸','🦁','🐙','🦄','🍕','🍩','🚀','⚽'];
let n=8, first=null, lock=false, tries=0, found=0;
const key=()=>'mem-'+n;
function rec(){ const r=localStorage.getItem(key()); $('rec').textContent=r||'-'; }
function start(){ const a=E.slice(0,n); let d=a.concat(a).sort(()=>Math.random()-.5); first=null; lock=false; tries=0; found=0;
  $('int').textContent=0; $('par').textContent='0/'+n; $('msg').textContent=''; const t=$('tab'); t.innerHTML=''; t.className='mem'+(n===12?' c6':'');
  d.forEach(e=>{ const b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label','Carta'); b.textContent='❓'; b.dataset.e=e; b.onclick=()=>flip(b); t.appendChild(b); }); rec(); }
function flip(b){ if(lock||b.classList.contains('up')||b.classList.contains('ok')) return; b.textContent=b.dataset.e; b.classList.add('up');
  if(!first){ first=b; return; } tries++; $('int').textContent=tries;
  if(first.dataset.e===b.dataset.e){ first.className=b.className='ok'; found++; $('par').textContent=found+'/'+n; first=null;
    if(found===n){ $('msg').textContent='🎉 ¡Completado en '+tries+' intentos!'; const r=+localStorage.getItem(key())||999; if(tries<r){ localStorage.setItem(key(),tries); rec(); } window.siteTrack&&siteTrack('win'); } }
  else { lock=true; const f=first; first=null; setTimeout(()=>{ f.textContent=b.textContent='❓'; f.classList.remove('up'); b.classList.remove('up'); lock=false; },800); } }
[...$('niv').children].forEach(b=>b.onclick=()=>{ n=+b.dataset.n; [...$('niv').children].forEach(x=>x.classList.toggle('on',x===b)); start(); });
$('nueva').onclick=start;
$('share').onclick=async()=>{ const t='Juego de memoria: ¿puedes encontrar todas las parejas? https://ivanmiazoso.github.io/juego-de-memoria-parejas/'; if(navigator.share){try{await navigator.share({text:t});return;}catch(e){}} try{await navigator.clipboard.writeText(t);$('share').textContent='✅ Copiado';}catch(e){prompt('Copia:',t);} };
start();
