
const $=id=>document.getElementById(id);
const Q=[
['¿Qué día se celebra el sorteo de la Lotería de Navidad?','22 de diciembre',['24 de diciembre','6 de enero','31 de diciembre']],
['¿Cómo se llama el premio mayor de la Lotería de Navidad?','El Gordo',['El Grande','La Campanada','El Roscón']],
['¿Cuántas uvas se toman en Nochevieja?','12',['10','7','24']],
['¿Qué día es el Día de Reyes?','6 de enero',['25 de diciembre','1 de enero','5 de febrero']],
['¿Qué dulce típico se toma el día de Reyes?','Roscón de Reyes',['Panettone','Tarta Sacher','Pudin inglés']],
['¿Qué se esconde en el roscón de Reyes, además de la sorpresa?','Un haba',['Una moneda de oro','Una almendra','Una avellana']],
['¿Cómo se llama la noche del 24 de diciembre?','Nochebuena',['Nochevieja','Noche de San Juan','Noche de Reyes']],
['¿Qué personaje navideño del País Vasco trae regalos?','Olentzero',['Papá Noel','El Tió','La Befana']],
['¿Qué es el «Caga Tió», tradición de Cataluña?','Un tronco que «caga» regalos',['Un dulce de Navidad','Una canción','Un belén gigante']],
['¿Cómo se llama la representación del nacimiento de Jesús que se coloca en casa?','Belén',['Pesebre moderno','Retablo','Nacimiento digital']],
['¿Qué día se celebra la Cabalgata de los Reyes Magos?','5 de enero',['6 de enero','24 de diciembre','1 de enero']],
['¿Cuál es el último día del año?','31 de diciembre',['30 de diciembre','1 de enero','24 de diciembre']]
];
let qs=[],i=0,sc=0,lock=false;
const sh=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]];}return a;};
function start(){ qs=sh(Q).slice(0,10); i=0; sc=0; $('end').classList.add('hidden'); $('game').classList.remove('hidden'); show(); }
function show(){ lock=false; const [q,c,w]=qs[i]; $('prog').textContent='Pregunta '+(i+1)+' de '+qs.length+' · Aciertos: '+sc; $('q').textContent=q; $('fb').textContent=''; const box=$('opts'); box.innerHTML='';
 sh([c,...w]).forEach(t=>{ const b=document.createElement('button'); b.type='button'; b.textContent=t; b.onclick=()=>{ if(lock) return; lock=true; const ok=t===c; if(ok) sc++; b.classList.add(ok?'ok':'ko'); box.querySelectorAll('button').forEach(z=>{ if(z.textContent===c) z.classList.add('ok'); }); $('fb').textContent=ok?'✅ ¡Correcto!':'❌ Era: '+c; setTimeout(()=>{ i++; if(i<qs.length) show(); else fin(); },ok?700:1400); }; box.appendChild(b); }); }
function fin(){ $('game').classList.add('hidden'); $('end').classList.remove('hidden'); $('score').textContent=sc+' / '+qs.length+(sc>=9?' 🎅 ¡Experto navideño!':sc>=6?' 🎄 ¡Bien!':' 🥶 ¡A repasar turrón!'); const k='quiznav-best'; const b=+(localStorage.getItem(k)||0); if(sc>b) localStorage.setItem(k,sc); $('best').textContent='Récord: '+Math.max(sc,b)+' / '+qs.length; window.siteTrack&&siteTrack('finish'); }
$('again').onclick=start;
$('share').onclick=async()=>{ const t='🎄 He sacado '+sc+'/'+qs.length+' en el Quiz de Navidad en España. ¿Me superas? https://ivanmiazoso.github.io/quiz-navidad-espana/'; if(navigator.share){try{await navigator.share({text:t});return;}catch(e){}} try{await navigator.clipboard.writeText(t);$('share').textContent='✅ Copiado';}catch(e){prompt('Copia:',t);} };
start();
