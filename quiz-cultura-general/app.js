
const $=id=>document.getElementById(id);
let qs=[], i=0, ok=0, fails=[], lock=false;
function shuffle(a){ for(let k=a.length-1;k>0;k--){ const j=Math.floor(Math.random()*(k+1)); [a[k],a[j]]=[a[j],a[k]]; } return a; }
function start(){ qs=shuffle(window.QB.slice()).slice(0,10); i=0; ok=0; fails=[]; $('end').classList.add('hidden'); $('quiz').classList.remove('hidden'); show(); window.siteTrack&&siteTrack('start'); }
function show(){ lock=false; const [q,opts,c]=qs[i]; $('num').textContent='Pregunta '+(i+1)+' de 10 · Aciertos: '+ok; $('q').textContent=q; $('fb').textContent='';
 const box=$('ans'); box.innerHTML=''; opts.forEach((o,k)=>{ const b=document.createElement('button'); b.type='button'; b.textContent=o; b.onclick=()=>pick(k,b); box.appendChild(b); }); }
function pick(k,b){ if(lock) return; lock=true; const [q,opts,c]=qs[i]; const bs=[...$('ans').children];
 bs[c].classList.add('ok'); if(k===c){ ok++; $('fb').textContent='✅ ¡Correcto!'; } else { b.classList.add('ko'); fails.push(q+' → '+opts[c]); $('fb').textContent='❌ La respuesta era: '+opts[c]; }
 setTimeout(()=>{ i++; if(i>=10) finish(); else show(); },1300); }
function finish(){ $('quiz').classList.add('hidden'); $('end').classList.remove('hidden');
 const best=Math.max(ok,+(localStorage.getItem('cg-best')||0)); localStorage.setItem('cg-best',best);
 $('nota').textContent=ok+'/10 '+(ok===10?'🏆 ¡Genio!':ok>=7?'👏 ¡Muy bien!':ok>=5?'🙂 Aprobado':'📚 A estudiar');
 $('fallos').innerHTML=fails.length?'<strong>Repasa:</strong><br>'+fails.map(x=>x.replace(/</g,'&lt;')).join('<br>'):'Sin fallos.'; $('best').textContent=best; window.siteTrack&&siteTrack('fin'); }
$('again').onclick=start;
$('share').onclick=async()=>{ const t='🧠 He sacado '+ok+'/10 en el quiz de cultura general. ¿Me superas?'; try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); $('share').textContent='¡Copiado!'; } }catch(e){} window.siteTrack&&siteTrack('share'); };
start();
