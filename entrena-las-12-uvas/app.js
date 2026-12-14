
const $=id=>document.getElementById(id);
let ms=3000,n=0,hits=0,t0=[],tap=[],timer=null,ac=null,run=false;
function bell(){ try{ ac=ac||new (window.AudioContext||window.webkitAudioContext)(); const o=ac.createOscillator(),g=ac.createGain(); o.type='sine'; o.frequency.value=523; g.gain.setValueAtTime(.4,ac.currentTime); g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+1.2); o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime+1.2); }catch(e){} }
function ring(){ n++; t0.push(performance.now()); bell(); $('cnt').textContent='🍇 '+hits+'/12'; $('msg').textContent='🔔 Campanada '+n+' — ¡uva!'; if(n>=12){ clearInterval(timer); setTimeout(fin,ms*0.7); } }
function fin(){ run=false; $('uva').disabled=true; $('go').disabled=false; const lim=Math.min(900,ms*0.4); let ok=0, sum=0; t0.forEach(t=>{ const x=tap.filter(a=>a>=t-100&&a<=t+ms*0.9).sort((a,b)=>a-b)[0]; if(x!==undefined){ ok++; sum+=x-t; } }); hits=ok; $('cnt').textContent='🍇 '+ok+'/12';
 const k='uvas-'+ms; const b=+(localStorage.getItem(k)||0); if(ok>b) localStorage.setItem(k,ok);
 $('msg').textContent=(ok===12?'🎉 ¡Perfecto! Las 12 uvas a tiempo. ':ok>=9?'👏 Muy bien. ':ok>=6?'🙂 Vas bien, practica un poco más. ':'😅 Entrena un poco más antes de Nochevieja. ')+(ok?('Tiempo de reacción medio: '+Math.round(sum/ok)+' ms.'):'');
 $('rec').textContent='Mejor resultado en este nivel: '+Math.max(ok,b)+'/12'; window.siteTrack&&siteTrack('finish'); }
$('go').onclick=()=>{ if(run) return; run=true; n=0; hits=0; t0=[]; tap=[]; $('go').disabled=true; $('uva').disabled=false; $('cnt').textContent='🍇 0/12'; $('msg').textContent='Prepárate…'; setTimeout(()=>{ ring(); timer=setInterval(ring,ms); },900); };
$('uva').onclick=()=>{ if(!run) return; tap.push(performance.now()); hits=Math.min(12,hits+1); $('cnt').textContent='🍇 '+Math.min(hits,12)+'/12'; };
document.querySelectorAll('#vel button').forEach(b=>b.onclick=()=>{ if(run) return; ms=+b.dataset.ms; document.querySelectorAll('#vel button').forEach(z=>z.classList.toggle('on',z===b)); });
$('share').onclick=async()=>{ const t='🍇 ¿Puedes comerte las 12 uvas a tiempo? Entrena aquí: https://ivanmiazoso.github.io/entrena-las-12-uvas/'; if(navigator.share){try{await navigator.share({text:t});return;}catch(e){}} try{await navigator.clipboard.writeText(t);$('share').textContent='✅ Copiado';}catch(e){prompt('Copia:',t);} };
