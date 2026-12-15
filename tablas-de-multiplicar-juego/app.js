
const $=id=>document.getElementById(id);
let sel=new Set([2,3,4,5]), qs=[], i=0, ok=0, fails=[], busy=false;
const box=$('tablas');
for(let t=1;t<=10;t++){ const b=document.createElement('button'); b.type='button'; b.textContent='×'+t; b.className=sel.has(t)?'on':''; b.onclick=()=>{ sel.has(t)?sel.delete(t):sel.add(t); b.classList.toggle('on'); }; box.appendChild(b); }
function start(){ if(!sel.size){ alert('Elige al menos una tabla'); return; }
  const T=[...sel]; qs=[]; for(let k=0;k<10;k++){ qs.push([T[Math.floor(Math.random()*T.length)], 1+Math.floor(Math.random()*10)]); }
  i=0; ok=0; fails=[]; $('end').classList.add('hidden'); $('play').classList.remove('hidden'); show(); window.siteTrack&&siteTrack('start'); }
function show(){ busy=false; $('n').textContent=i+1; $('ok').textContent=ok; $('q').textContent=qs[i][0]+' × '+qs[i][1]+' = ?'; $('ans').value=''; $('fb').textContent=''; $('fb').className='msg'; $('ans').focus(); }
function check(){ if(busy||$('ans').value==='') return; busy=true; const [a,b]=qs[i], v=+$('ans').value;
  if(v===a*b){ ok++; $('fb').textContent='✅ ¡Correcto!'; $('fb').className='msg good'; } else { fails.push(a+'×'+b+'='+a*b); $('fb').textContent='❌ Era '+a*b; $('fb').className='msg bad'; }
  $('ok').textContent=ok; setTimeout(()=>{ i++; if(i>=10) finish(); else show(); }, 800); }
function finish(){ $('play').classList.add('hidden'); $('end').classList.remove('hidden');
  const best=Math.max(ok,+(localStorage.getItem('tab-best')||0)); localStorage.setItem('tab-best',best);
  $('nota').textContent=ok+'/10 '+(ok===10?'🏆 ¡Perfecto!':ok>=7?'👏 ¡Muy bien!':ok>=5?'🙂 Aprobado':'💪 A repasar');
  $('fallos').textContent=fails.length?('Repasa: '+fails.join(', ')):'Sin fallos, ¡enhorabuena!'; $('best').textContent=best; window.siteTrack&&siteTrack('fin'); }
$('start').onclick=start; $('again').onclick=start; $('send').onclick=check;
$('ans').addEventListener('keydown',e=>{ if(e.key==='Enter') check(); });
$('best').textContent=localStorage.getItem('tab-best')||'-';
$('share').onclick=async()=>{ const t='✖️ He sacado '+ok+'/10 en las tablas de multiplicar. ¿Me superas?'; try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); $('share').textContent='¡Copiado!'; } }catch(e){} window.siteTrack&&siteTrack('share'); };
