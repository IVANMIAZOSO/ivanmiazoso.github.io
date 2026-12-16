/* utilidades comunes */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function confetti(cols,n){ if(RM) return; const cv=document.createElement('canvas'); cv.className='tconf'; document.body.appendChild(cv);
  const d=Math.min(devicePixelRatio||1,2); cv.width=innerWidth*d; cv.height=innerHeight*d; const x=cv.getContext('2d'); x.scale(d,d);
  const P=[]; for(let i=0;i<(n||140);i++) P.push({x:innerWidth/2+(Math.random()-.5)*200,y:innerHeight*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*13-4,s:Math.random()*8+5,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:cols[i%cols.length]});
  let t=0; (function f(){ x.clearRect(0,0,innerWidth,innerHeight); P.forEach(p=>{p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore();});
    if(++t<170) requestAnimationFrame(f); else cv.remove(); })(); }
async function shareText(t,btn){ try{ if(navigator.share){ await navigator.share({text:t}); return; } }catch(e){ return; }
  try{ await navigator.clipboard.writeText(t); if(btn){ const o=btn.innerHTML; btn.innerHTML='✅ ¡Copiado!'; setTimeout(()=>btn.innerHTML=o,1800);} }catch(e){ prompt('Copia el texto:',t); } }
function waLink(t){ return 'https://wa.me/?text='+encodeURIComponent(t); }
function rng(seed){ let a=seed>>>0; return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function dayNum(){ const d=new Date(); return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,11,16))/864e5); }
let _ac=null; function beep(f=660,ms=120,type='sine',vol=.08){ try{ _ac=_ac||new (window.AudioContext||window.webkitAudioContext)(); const o=_ac.createOscillator(),g=_ac.createGain(); o.type=type;o.frequency.value=f;g.gain.value=vol;o.connect(g);g.connect(_ac.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,_ac.currentTime+ms/1000);o.stop(_ac.currentTime+ms/1000+.02);}catch(e){} }
function shuffle(a,r=Math.random){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }

const WORDS=["de", "la", "que", "el", "en", "y", "a", "los", "se", "del", "las", "un", "por", "con", "no", "una", "su", "para", "es", "al", "lo", "como", "más", "pero", "sus", "le", "ya", "o", "este", "sí", "porque", "esta", "entre", "cuando", "muy", "sin", "sobre", "también", "me", "hasta", "hay", "donde", "quien", "desde", "todo", "nos", "durante", "todos", "uno", "les", "ni", "contra", "otros", "ese", "eso", "ante", "ellos", "e", "esto", "mí", "antes", "algunos", "qué", "unos", "yo", "otro", "otras", "otra", "él", "tanto", "esa", "estos", "mucho", "quienes", "nada", "muchos", "cual", "poco", "ella", "estar", "estas", "algunas", "algo", "nosotros", "mi", "mis", "tú", "te", "ti", "tu", "tus", "ellas", "nosotras", "vosotros", "os", "mío", "mía", "tuyo", "suyo", "nuestro", "casa", "tiempo", "vida", "día", "año", "mundo", "hombre", "mujer", "parte", "niño", "ciudad", "país", "forma", "caso", "agua", "lugar", "trabajo", "noche", "hora", "mano", "cosa", "calle", "familia", "amigo", "libro", "mesa", "puerta", "perro", "gato", "coche", "tren", "playa", "campo", "montaña", "río", "mar", "sol", "luna", "cielo", "verde", "azul", "rojo", "blanco", "negro", "grande", "pequeño", "nuevo", "viejo", "bueno", "malo", "largo", "corto", "alto", "bajo", "rápido", "lento", "feliz", "claro", "fácil", "difícil", "ahora", "luego", "siempre", "nunca", "hoy", "mañana", "ayer", "aquí", "allí", "bien", "mal", "mejor", "peor", "hacer", "decir", "poder", "ir", "ver", "dar", "saber", "querer", "llegar", "pasar", "deber", "poner", "parecer", "quedar", "creer", "hablar", "llevar", "dejar", "seguir", "encontrar", "llamar", "venir", "pensar", "salir", "volver", "tomar", "conocer", "vivir", "sentir", "tratar", "mirar", "contar", "empezar", "esperar", "buscar", "existir", "entrar", "trabajar", "escribir", "perder", "producir", "ocurrir", "entender", "pedir", "recibir", "recordar", "terminar", "permitir", "aparecer", "conseguir", "comenzar", "servir", "sacar", "necesitar", "mantener", "resultar", "leer", "caer", "cambiar", "presentar", "crear", "abrir", "considerar", "oír", "acabar", "convertir", "ganar", "formar", "traer", "partir", "morir", "aceptar", "realizar", "suponer", "comprender", "lograr", "explicar"],PHR=["La técnica es más importante que la velocidad: primero precisión, después rapidez.", "El veloz murciélago hindú comía feliz cardillo y kiwi.", "Mañana por la mañana iremos a la playa si no llueve demasiado.", "Escribir sin mirar el teclado se aprende con un poco de práctica cada día.", "Los dedos índices descansan sobre la F y la J, que tienen una pequeña marca.", "En Navidad comemos turrón, mazapán y polvorones con toda la familia.", "El cielo de invierno estaba tan claro que se veían todas las estrellas.", "Quien madruga no siempre encuentra sitio para aparcar, pero lo intenta.", "¿Cuántas palabras por minuto eres capaz de escribir sin cometer errores?", "La niña pequeña dibujó un pingüino azul con una bufanda roja."];

let T=+(localStorage.getItem('tt-t')||30), M=localStorage.getItem('tt-m')||'w';
let words=[],wi=0,started=false,ended=false,t0=0,timer=null,keys=0,okKeys=0,hist=[],errsTotal=0;
const deacc=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[¿¡]/g,'');
function gen(){ let out=[];
  if(M==='f'){ const p=shuffle(PHR); while(out.length<400) out=out.concat(p.join(' ').split(' ')); }
  else { while(out.length<400) out.push(WORDS[Math.floor(Math.random()*WORDS.length)]); }
  if(M==='n') out=out.map(w=>deacc(w).replace(/ñ/g,'n')); return out.slice(0,400); }
function reset(){ clearInterval(timer); words=gen().map(w=>({w,typed:''})); wi=0; started=ended=false; keys=okKeys=errsTotal=0; hist=[];
  $('#left').textContent=T; $('#lwpm').textContent=''; $('#res').classList.add('hidden'); $('#test').classList.remove('hidden');
  const box=$('#words'); box.style.transform=''; box.innerHTML=words.slice(0,140).map((o,i)=>`<span class="w" id="w${i}">${[...o.w].map(c=>`<span class="l">${c}</span>`).join('')}</span>`).join('');
  $('#inp').value=''; $('#tbox').classList.remove('typing'); place(); focusIn(); }
function place(){ const we=$('#w'+wi); if(!we) return; const ls=we.querySelectorAll('.l'); const n=words[wi].typed.length; const box=$('#tbox').getBoundingClientRect();
  let r; if(n<ls.length){ r=ls[n].getBoundingClientRect(); var x=r.left; } else { r=ls[ls.length-1].getBoundingClientRect(); var x=r.right; }
  const c=$('#caret'); c.style.left=(x-box.left-1)+'px'; c.style.top=(r.top-box.top+r.height*.12)+'px';
  const lh=r.height*1.3; const top=we.offsetTop; if(top>lh*1.2){ const cur=+($('#words').dataset.sh||0); const ns=top-lh*0.0; }
  // desplazar líneas
  const lineH=parseFloat(getComputedStyle($('#tbox')).lineHeight); const off=we.offsetTop; const sh=Math.max(0,Math.floor(off/lineH)-1)*lineH; $('#words').style.transform=`translateY(${-sh}px)`;
  requestAnimationFrame(()=>{ const r2=(n<ls.length?ls[n]:ls[ls.length-1]).getBoundingClientRect(); c.style.top=(r2.top-box.top+r2.height*.12)+'px'; c.style.left=((n<ls.length?r2.left:r2.right)-box.left-1)+'px'; }); }
function paint(i){ const o=words[i], we=$('#w'+i); if(!we) return; const t=o.typed;
  let h=''; for(let k=0;k<Math.max(o.w.length,t.length);k++){ const exp=o.w[k], got=t[k]; if(exp===undefined) h+=`<span class="l ex">${got}</span>`; else if(got===undefined) h+=`<span class="l">${exp}</span>`; else h+=`<span class="l ${got===exp?'ok':'no'}">${exp}</span>`; }
  we.innerHTML=h; }
function start(){ started=true; t0=Date.now(); $('#tbox').classList.add('typing'); timer=setInterval(()=>{ const el=(Date.now()-t0)/1000; const left=Math.max(0,T-Math.floor(el)); $('#left').textContent=left;
  const w=Math.round(correctChars()/5/(el/60)); hist.push(w); $('#lwpm').textContent=w+' ppm'; if(el>=T) finish(); },1000); window.siteTrack&&siteTrack('start'); }
function correctChars(){ let c=0; for(let i=0;i<wi;i++){ if(words[i].typed===words[i].w) c+=words[i].w.length+1; } const cu=words[wi]; if(cu){ let k=0; while(k<cu.typed.length&&cu.typed[k]===cu.w[k]) k++; c+=k; } return c; }
const inp=$('#inp');
inp.addEventListener('input',e=>{ if(ended) return; if(!started) start(); let v=inp.value; const o=words[wi];
  if(v.endsWith(' ')){ v=v.trimEnd(); if(!v.length){ inp.value=''; return; } o.typed=v; keys++; if(o.typed===o.w) okKeys++; else errsTotal++; $('#w'+wi).classList.toggle('bad',o.typed!==o.w); paint(wi); wi++; inp.value=''; place(); flash(' ',o.typed===o.w); return; }
  const prev=o.typed; o.typed=v; if(v.length>prev.length){ keys++; const k=v.length-1; const ok=v[k]===o.w[k]; if(ok) okKeys++; else errsTotal++; flash(v[k],ok); if(!ok) beep(200,40,'square',.02); }
  paint(wi); place(); });
inp.addEventListener('keydown',e=>{ if(e.key==='Backspace'&&inp.value===''&&wi>0&&words[wi-1].typed!==words[wi-1].w){ e.preventDefault(); wi--; inp.value=words[wi].typed; words[wi].typed=inp.value; $('#w'+wi).classList.remove('bad'); paint(wi); place(); }
  if(e.key==='Tab'){ e.preventDefault(); tabbed=true; setTimeout(()=>tabbed=false,800); } if(e.key==='Enter'&&tabbed) reset(); });
let tabbed=false;
function flash(ch,ok){ const k=$(`.k[data-k="${ch===' '?' ':deacc(ch).toUpperCase().replace('N','N')}"]`)||$(`.k[data-k="${ch.toUpperCase()}"]`); if(!k) return; k.classList.add(ok?'on':'bad'); setTimeout(()=>k.classList.remove('on','bad'),130); }
function focusIn(){ inp.focus({preventScroll:true}); $('#focus').classList.add('hidden'); }
$('#tbox').addEventListener('click',focusIn); inp.addEventListener('blur',()=>{ if(!ended&&started) $('#focus').classList.remove('hidden'); });
$('#restart').onclick=reset;
function level(w){ return w<20?['🐢','Tortuga tranquila']:w<35?['🚶','Paseante']:w<50?['🚲','Ciclista']:w<70?['🚗','Coche rápido']:w<90?['🚄','Tren de alta velocidad']:['🚀','Cohete']; }
function finish(){ ended=true; clearInterval(timer); const wpm=Math.round(correctChars()/5/(T/60)); const acc=keys?Math.round(okKeys/keys*100):0;
  const okW=words.slice(0,wi).filter(o=>o.typed===o.w).length, badW=wi-okW; const [ic,lab]=level(wpm);
  const bk='tt-best-'+T+M; const best=+(localStorage.getItem(bk)||0); const nb=wpm>best; if(nb) localStorage.setItem(bk,wpm);
  const H=hist.length?hist:[wpm]; const mx=Math.max(20,...H)*1.15; const W=600,Hh=160; const pts=H.map((v,i)=>[(H.length===1?W/2:i/(H.length-1)*W),Hh-v/mx*Hh]);
  const path=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
  $('#test').classList.add('hidden'); const r=$('#res'); r.classList.remove('hidden');
  const txt=`⌨️ He escrito a ${wpm} ppm con un ${acc}% de precisión en el test de mecanografía (${T} s). ¿Y tú? https://ivanmiazoso.github.io/test-de-mecanografia/`;
  r.innerHTML=`<div class="big"><div><span>ppm</span><b id="cw">0</b></div><div class="acc"><span>precisión</span><b>${acc}%</b></div><div class="badge">${ic} ${lab}</div>${nb&&best?'<div class="badge">🏆 ¡Nuevo récord!</div>':''}</div>
  <div><svg class="chart" viewBox="0 0 ${W} ${Hh+20}" preserveAspectRatio="none">${[.25,.5,.75].map(f=>`<line class="gl" x1="0" x2="${W}" y1="${Hh*f}" y2="${Hh*f}"/>`).join('')}<path class="ar" d="${path} L${W} ${Hh} L0 ${Hh} Z"/><path class="ln" d="${path}"/><text x="4" y="${Hh+16}">ppm por segundo</text></svg>
  <div class="mini"><div><b>${okW}</b>palabras bien</div><div><b>${badW}</b>con error</div><div><b>${T} s</b>${M==='f'?'frases':M==='n'?'sin tildes':'palabras'}</div><div><b>${Math.max(best,wpm)}</b>tu récord</div></div>
  <div class="ract"><button type="button" id="again">↻ Repetir</button><button type="button" id="shr">📤 Compartir</button><a href="${waLink(txt)}" target="_blank" rel="noopener">WhatsApp</a></div></div>`;
  let k=0; const cw=$('#cw'); (function f(){ k++; cw.textContent=Math.round(wpm*Math.min(1,k/30)); if(k<30) requestAnimationFrame(f); })();
  if(nb&&wpm>=30) confetti(['#f0b429','#d8d6cb','#e2575f']); $('#again').onclick=reset; $('#shr').onclick=e=>shareText(txt,e.currentTarget); window.siteTrack&&siteTrack('done'); }
$$('#tm button').forEach(b=>{ b.classList.toggle('on',+b.dataset.t===T); b.onclick=()=>{ T=+b.dataset.t; localStorage.setItem('tt-t',T); $$('#tm button').forEach(x=>x.classList.toggle('on',x===b)); reset(); }; });
$$('#md button').forEach(b=>{ b.classList.toggle('on',b.dataset.m===M); b.onclick=()=>{ M=b.dataset.m; localStorage.setItem('tt-m',M); $$('#md button').forEach(x=>x.classList.toggle('on',x===b)); reset(); }; });
document.addEventListener('keydown',e=>{ if(document.activeElement!==inp&&!e.ctrlKey&&!e.metaKey&&e.key.length===1&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)&&!$('#test').classList.contains('hidden')) focusIn(); });
addEventListener('resize',()=>place());
document.fonts&&document.fonts.ready.then(()=>place());
reset();
