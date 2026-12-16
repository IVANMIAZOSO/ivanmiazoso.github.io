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

const PUZ=[[["Palos de la baraja española", ["OROS", "COPAS", "ESPADAS", "BASTOS"]], ["Frutas rojas", ["FRESA", "CEREZA", "FRAMBUESA", "SANDÍA"]], ["Provincias andaluzas", ["GRANADA", "CÁDIZ", "JAÉN", "ALMERÍA"]], ["___ de mar", ["ESTRELLA", "ERIZO", "CABALLITO", "PEPINO"]]], [["Instrumentos de cuerda", ["GUITARRA", "VIOLÍN", "ARPA", "LAÚD"]], ["Tipos de pasta", ["MACARRÓN", "ESPAGUETI", "LASAÑA", "RAVIOLI"]], ["Cosas con teclas", ["ORDENADOR", "CAJERO", "CALCULADORA", "ACORDEÓN"]], ["Esconden un número", ["DOSIS", "CIENCIA", "MILAGRO", "TUNO"]]], [["Planetas", ["MARTE", "VENUS", "SATURNO", "MERCURIO"]], ["Metales", ["HIERRO", "COBRE", "PLATA", "ESTAÑO"]], ["Bailes", ["TANGO", "SALSA", "JOTA", "VALS"]], ["Salsas", ["ALIOLI", "MAYONESA", "BRAVA", "ROMESCO"]]], [["Dulces navideños", ["TURRÓN", "MAZAPÁN", "POLVORÓN", "ROSCÓN"]], ["Ingredientes del cocido", ["GARBANZO", "CHORIZO", "MORCILLA", "TOCINO"]], ["Juguetes de toda la vida", ["PEONZA", "COMBA", "CANICA", "YOYÓ"]], ["Esconden la palabra PAN", ["CAMPANA", "PANTALLA", "EMPANADA", "ESPANTO"]]], [["Deportes de raqueta", ["TENIS", "PÁDEL", "BÁDMINTON", "SQUASH"]], ["Posiciones en el fútbol", ["PORTERO", "DEFENSA", "DELANTERO", "LATERAL"]], ["Partes de una casa", ["TEJADO", "SÓTANO", "DESVÁN", "PASILLO"]], ["___ verde", ["CHISTE", "VIEJO", "LUZ", "TÉ"]]], [["Ríos de España", ["EBRO", "TAJO", "DUERO", "GUADIANA"]], ["Quesos españoles", ["MANCHEGO", "CABRALES", "IDIAZÁBAL", "TETILLA"]], ["Islas Canarias", ["TENERIFE", "LANZAROTE", "FUERTEVENTURA", "GOMERA"]], ["Empiezan por una nota musical", ["DOMINGO", "SOLDADO", "MITAD", "SIRENA"]]], [["Articulaciones", ["CODO", "RODILLA", "TOBILLO", "HOMBRO"]], ["Herramientas", ["MARTILLO", "ALICATES", "DESTORNILLADOR", "SERRUCHO"]], ["Pescados", ["MERLUZA", "BACALAO", "SARDINA", "ATÚN"]], ["Se pueden «echar»", ["SIESTA", "CARTA", "CUENTAS", "CHISPAS"]]], [["Animales de granja", ["VACA", "CERDO", "OVEJA", "GALLINA"]], ["Signos del zodiaco", ["ARIES", "LEO", "PISCIS", "LIBRA"]], ["Unidades de medida", ["METRO", "LITRO", "GRAMO", "MILLA"]], ["Medios de transporte", ["BARCO", "TREN", "AVIÓN", "TAXI"]]], [["Comidas del día", ["DESAYUNO", "ALMUERZO", "MERIENDA", "CENA"]], ["Pintores españoles", ["GOYA", "VELÁZQUEZ", "DALÍ", "MIRÓ"]], ["Prendas de ropa", ["BUFANDA", "CHAQUETA", "CALCETÍN", "FALDA"]], ["Anagramas entre sí", ["AMOR", "RAMO", "MORA", "ROMA"]]], [["Juegos de cartas", ["MUS", "CHINCHÓN", "TUTE", "BRISCA"]], ["Frutos secos", ["NUEZ", "ALMENDRA", "AVELLANA", "PISTACHO"]], ["Material escolar", ["GOMA", "REGLA", "ESTUCHE", "COMPÁS"]], ["Saca___", ["CORCHOS", "PUNTAS", "MUELAS", "BOCADOS"]]]];

const N=PUZ.length, today=((dayNum()%N)+N)%N; let cur=today, st;
const LS='cx-state', S=JSON.parse(localStorage.getItem(LS)||'{}');
function save(){ S[cur]=st; localStorage.setItem(LS,JSON.stringify(S)); }
function load(i){ cur=i; const p=PUZ[i]; const old=S[i];
  if(old){ st=old; } else { const words=shuffle(p.flatMap(g=>g[1]), rng(i*7919+13)); st={order:words,solved:[],mist:0,guesses:[],done:false}; }
  sel=[]; render(); $('#pnum').textContent=(i===today?'Reto de hoy':'Tablero')+' nº '+(i+1);
  $$('#archive button').forEach((b,k)=>{ b.classList.toggle('cur',k===i); b.classList.toggle('done',!!(S[k]&&S[k].done)); }); }
let sel=[];
const grpOf=w=>PUZ[cur].findIndex(g=>g[1].includes(w));
function render(){ const p=PUZ[cur];
  $('#solved').innerHTML=st.solved.map(gi=>`<div class="grow c${gi}"><b>${p[gi][0]}</b><span>${p[gi][1].join(', ')}</span></div>`).join('');
  const left=st.order.filter(w=>!st.solved.includes(grpOf(w)));
  const g=$('#grid'); g.innerHTML='';
  left.forEach(w=>{ const b=document.createElement('button'); b.type='button'; b.className='tile'+(sel.includes(w)?' sel':''); b.textContent=w; b.setAttribute('aria-pressed',sel.includes(w));
    b.onclick=()=>{ if(st.done) return; if(sel.includes(w)) sel=sel.filter(x=>x!==w); else if(sel.length<4){ sel.push(w); beep(500+sel.length*60,40,'triangle',.04);} render(); }; g.appendChild(b); });
  $$('#dots i').forEach((d,k)=>d.classList.toggle('off',k>=4-st.mist));
  $('#sub').disabled=sel.length!==4||st.done; $('#desel').disabled=!sel.length;
  if(st.done) showEnd(); else $('#end').classList.add('hidden'); }
function toast(t){ const e=$('#toast'); e.textContent=t; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); clearTimeout(toast.t); toast.t=setTimeout(()=>e.textContent='',2200); }
$('#shuf').onclick=()=>{ st.order=shuffle(st.order); save(); render(); };
$('#desel').onclick=()=>{ sel=[]; render(); };
$('#sub').onclick=async()=>{ if(sel.length!==4) return; const key=sel.slice().sort().join('|');
  if(st.guesses.some(g=>g.slice().sort().join('|')===key)){ toast('Ya lo has intentado'); return; }
  const tiles=$$('.tile.sel'); for(let k=0;k<tiles.length;k++){ tiles[k].classList.add('jump'); await new Promise(r=>setTimeout(r,110)); }
  await new Promise(r=>setTimeout(r,250));
  st.guesses.push(sel.slice()); const gs=sel.map(grpOf); const cnt={}; gs.forEach(x=>cnt[x]=(cnt[x]||0)+1); const mx=Math.max(...Object.values(cnt));
  if(mx===4){ st.solved.push(gs[0]); sel=[]; beep(784,120,'triangle'); setTimeout(()=>beep(1046,160,'triangle'),110);
    if(st.solved.length===4){ st.done=true; st.win=true; confetti(['#f9df6d','#a0c35a','#b0c4ef','#ba81c5']); stat(true); } }
  else { st.mist++; $('#grid').classList.add('shake'); setTimeout(()=>$('#grid').classList.remove('shake'),450); beep(160,180,'sawtooth',.05);
    toast(mx===3?'¡Casi! Te falta una…':'No es un grupo'); 
    if(st.mist>=4){ st.done=true; st.win=false; [0,1,2,3].forEach(i=>{ if(!st.solved.includes(i)) st.solved.push(i); }); stat(false); } }
  save(); render(); };
function emoGrid(){ return st.guesses.map(g=>g.map(w=>['🟨','🟩','🟦','🟪'][grpOf(w)]).join('')).join('\n'); }
function showEnd(){ const e=$('#end'); e.classList.remove('hidden');
  const txt=`Conexiones nº ${cur+1}\n${emoGrid()}\nhttps://ivanmiazoso.github.io/conexiones-en-espanol/`;
  const h=new Date(); const m=new Date(h.getFullYear(),h.getMonth(),h.getDate()+1); const mins=Math.round((m-h)/6e4);
  e.innerHTML=`<h2>${st.win?(st.mist===0?'¡Perfecto! 🏆':'¡Lo has conseguido! 🎉'):'¡Uy! Hoy no ha podido ser'}</h2><p>${st.win?'Has encontrado los 4 grupos con '+st.mist+' error'+(st.mist===1?'':'es')+'.':'Aquí tienes la solución.'}</p><div class="emo">${emoGrid().replace(/\n/g,'<br>')}</div>
  <div class="row"><button type="button" id="shr">📤 Compartir</button><a class="wa" href="${waLink(txt)}" target="_blank" rel="noopener">WhatsApp</a>${cur!==today?'<button type="button" id="tod">Volver al reto de hoy</button>':''}</div>
  <p class="nx">Nuevo tablero en ${Math.floor(mins/60)} h ${mins%60} min</p>`;
  $('#shr').onclick=ev=>shareText(txt,ev.currentTarget); if($('#tod')) $('#tod').onclick=()=>load(today); }
function stat(win){ if(cur!==today) return; const k='cx-stats'; const s=JSON.parse(localStorage.getItem(k)||'{"p":0,"w":0,"streak":0,"max":0,"last":-9}');
  s.p++; if(win){ s.w++; s.streak=(s.last===dayNum()-1?s.streak:0)+1; s.max=Math.max(s.max,s.streak); } else s.streak=0; s.last=dayNum(); localStorage.setItem(k,JSON.stringify(s)); window.siteTrack&&siteTrack(win?'win':'lose'); }
$('#archive').innerHTML=PUZ.map((p,i)=>`<button type="button">nº ${i+1}${i===today?' (hoy)':''}</button>`).join('');
$$('#archive button').forEach((b,i)=>b.onclick=()=>{ load(i); scrollTo({top:0,behavior:'smooth'}); });
$('#helpB').onclick=()=>$('#help').classList.remove('hidden');
$('#statB').onclick=()=>{ const s=JSON.parse(localStorage.getItem('cx-stats')||'{"p":0,"w":0,"streak":0,"max":0}');
  $('#statsIn').innerHTML=`<div><b>${s.p}</b><span>Jugadas</span></div><div><b>${s.p?Math.round(s.w/s.p*100):0}%</b><span>Ganadas</span></div><div><b>${s.streak}</b><span>Racha</span></div><div><b>${s.max}</b><span>Mejor racha</span></div>`; $('#stats').classList.remove('hidden'); };
$$('.modal').forEach(m=>m.addEventListener('click',e=>{ if(e.target===m||e.target.hasAttribute('data-close')) m.classList.add('hidden'); }));
if(!localStorage.getItem('cx-seen')){ $('#help').classList.remove('hidden'); localStorage.setItem('cx-seen','1'); }
load(today);
