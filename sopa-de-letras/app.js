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

const TH={"Navidad": ["TURRÓN", "VILLANCICO", "BELÉN", "REYES", "ESTRELLA", "CAMPANA", "REGALO", "NIEVE", "ZAMBOMBA", "MAZAPÁN", "PASTORES", "ÁRBOL"], "Animales": ["ELEFANTE", "JIRAFA", "CANGURO", "PINGÜINO", "TORTUGA", "DELFÍN", "LEÓN", "CEBRA", "BÚHO", "ARDILLA", "MURCIÉLAGO", "LINCE"], "Cocina española": ["PAELLA", "TORTILLA", "GAZPACHO", "CROQUETA", "JAMÓN", "CHURROS", "FABADA", "PULPO", "CALAMARES", "SALMOREJO", "COCIDO", "ALIOLI"], "Deportes": ["FÚTBOL", "TENIS", "PÁDEL", "BALONCESTO", "NATACIÓN", "CICLISMO", "BALONMANO", "GOLF", "RUGBY", "ESGRIMA", "ATLETISMO", "VOLEIBOL"], "Países": ["ESPAÑA", "PORTUGAL", "FRANCIA", "ITALIA", "MÉXICO", "ARGENTINA", "PERÚ", "JAPÓN", "CHINA", "EGIPTO", "CANADÁ", "GRECIA"], "Profesiones": ["MÉDICO", "MAESTRA", "BOMBERO", "CARPINTERO", "ENFERMERA", "PANADERO", "PILOTO", "ABOGADA", "COCINERO", "FONTANERO", "DENTISTA", "POLICÍA"], "En el cole": ["PIZARRA", "LÁPIZ", "MOCHILA", "CUADERNO", "RECREO", "ESTUCHE", "GOMA", "REGLA", "COMPÁS", "PUPITRE", "TIJERAS", "PATIO"], "Naturaleza": ["MONTAÑA", "RÍO", "BOSQUE", "VOLCÁN", "CASCADA", "DESIERTO", "PLAYA", "SELVA", "LAGO", "PRADERA", "ISLA", "GLACIAR"], "Reyes Magos": ["ROSCÓN", "CAMELLO", "CARROZA", "CORONA", "MELCHOR", "GASPAR", "BALTASAR", "CARAMELO", "PAJE", "ZAPATO", "JUGUETE", "CARTA"], "Año Nuevo": ["ENERO", "PROPÓSITO", "UVAS", "CAMPANADAS", "FIESTA", "BRINDIS", "DESEO", "CALENDARIO", "INVIERNO", "CONFETI", "ABRAZO", "FUEGOS"], "Espacio": ["PLANETA", "COMETA", "SATURNO", "GALAXIA", "COHETE", "LUNA", "ESTRELLA", "METEORO", "ÓRBITA", "NEPTUNO", "MARTE", "SOL"]};

const LV=[{n:10,dirs:[[0,1],[1,0],[1,1]],max:7},{n:12,dirs:[[0,1],[1,0],[1,1],[-1,1],[0,-1]],max:9},{n:14,dirs:[[0,1],[1,0],[1,1],[-1,1],[0,-1],[-1,0],[-1,-1],[1,-1]],max:10}];
const COLS=['#ffd23f','#7bdff2','#f49cbb','#b2f7a1','#ffb347','#c3a6ff','#ff6b6b','#5ce1e6','#ffe066','#a0e426','#f4a261','#9bf6ff'];
const norm=w=>w.toUpperCase().normalize('NFD').replace(/(?!\u0303)[\u0300-\u036f]/g,'').normalize('NFC').replace(/[^A-ZÑ]/g,'');
const KEYS=Object.keys(TH); const day=dayNum();
const DAILY29=KEYS.slice(0,8);
let lvl=+(localStorage.getItem('sopa-lvl')||1), theme=DAILY29[((day%DAILY29.length)+DAILY29.length)%DAILY29.length], seed=day+1000, daily=true;
let G,W,found,t0,timer,N;
const ABC='AAAAABCDEEEEEFGHIIIJLLMNNÑOOOOPQRRRSSSTTUUUVYZ';
function build(){ const L=LV[lvl]; N=L.n; const r=rng(seed*31+lvl*7+KEYS.indexOf(theme));
  let words=shuffle(TH[theme],r).map(w=>({d:w,w:norm(w)})).filter(o=>o.w.length<=L.max).slice(0,lvl===0?8:lvl===1?10:12);
  for(let attempt=0;attempt<60;attempt++){ G=Array.from({length:N},()=>Array(N).fill('')); const placed=[]; let ok=true;
    for(const o of words.slice().sort((a,b)=>b.w.length-a.w.length)){ let done=false;
      for(let k=0;k<300&&!done;k++){ const [dr,dc]=L.dirs[Math.floor(r()*L.dirs.length)]; const r0=Math.floor(r()*N), c0=Math.floor(r()*N);
        const r1=r0+dr*(o.w.length-1), c1=c0+dc*(o.w.length-1); if(r1<0||r1>=N||c1<0||c1>=N) continue;
        let fit=true; for(let i=0;i<o.w.length;i++){ const ch=G[r0+dr*i][c0+dc*i]; if(ch&&ch!==o.w[i]){fit=false;break;} }
        if(!fit) continue; for(let i=0;i<o.w.length;i++) G[r0+dr*i][c0+dc*i]=o.w[i]; placed.push({...o,r0,c0,r1,c1}); done=true; }
      if(!done){ ok=false; break; } }
    if(ok){ W=placed; break; } }
  for(let i=0;i<N;i++) for(let j=0;j<N;j++) if(!G[i][j]) G[i][j]=ABC[Math.floor(r()*ABC.length)];
  found=new Set(); render(); clearInterval(timer); t0=null; $('#time').textContent='0:00'; $('#win').classList.add('hidden'); showBest(); }
function render(){ const g=$('#grid'); g.style.gridTemplateColumns=`repeat(${N},minmax(0,1fr))`; g.innerHTML='';
  G.forEach((row,i)=>row.forEach((ch,j)=>{ const d=document.createElement('div'); d.className='cell'; d.textContent=ch; d.dataset.r=i; d.dataset.c=j; g.appendChild(d); }));
  $('#ov').setAttribute('viewBox',`0 0 ${N} ${N}`); $('#ov').innerHTML='';
  const ws=W.slice().sort((a,b)=>a.d.localeCompare(b.d,'es'));
  $('#words').innerHTML=ws.map(o=>`<li data-w="${o.w}">${o.d}</li>`).join(''); $('#tot').textContent=W.length; $('#cnt').textContent=0;
  $('#theme').textContent=theme+(daily?'':' (extra)');
  $('#date').textContent=daily?new Date().toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'})+' · sopa nº '+(day+1):'Sopa extra · tema '+theme; }
function line(a,b,cls,col){ const l=document.createElementNS('http://www.w3.org/2000/svg','line'); l.setAttribute('x1',a.c+.5);l.setAttribute('y1',a.r+.5);l.setAttribute('x2',b.c+.5);l.setAttribute('y2',b.r+.5);
  l.setAttribute('stroke',col); l.setAttribute('stroke-width',.78); l.setAttribute('class',cls); const len=Math.hypot(a.c-b.c,a.r-b.r)+.1; l.style.setProperty('--l',len); l.setAttribute('stroke-dasharray',len+1); $('#ov').appendChild(l); return l; }
let start=null,tmp=null,pend=null;
function cellAt(x,y){ const e=document.elementFromPoint(x,y); return e&&e.classList.contains('cell')?{r:+e.dataset.r,c:+e.dataset.c}:null; }
function snap(a,b){ const dr=b.r-a.r, dc=b.c-a.c; if(!dr&&!dc) return b; const ang=Math.round(Math.atan2(dr,dc)/(Math.PI/4)); const dirs=[[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1]];
  const [sr,sc]=dirs[(ang+8)%8]; const len=Math.max(Math.abs(dr),Math.abs(dc)); let rr=a.r+sr*len, cc=a.c+sc*len; rr=Math.max(0,Math.min(N-1,rr)); cc=Math.max(0,Math.min(N-1,cc)); return {r:rr,c:cc}; }
const gw=$('#gwrap');
gw.addEventListener('pointerdown',e=>{ const c=cellAt(e.clientX,e.clientY); if(!c) return; e.preventDefault(); if(!t0){ t0=Date.now(); timer=setInterval(tick,500); }
  if(pend){ check(pend,c); pend=null; clearTmp(); return; } start=c; tmp=line(c,c,'tmp','#2b2118'); try{gw.setPointerCapture(e.pointerId);}catch(_){} });
gw.addEventListener('pointermove',e=>{ if(!start) return; const c=cellAt(e.clientX,e.clientY); if(!c) return; const s=snap(start,c); tmp.setAttribute('x2',s.c+.5); tmp.setAttribute('y2',s.r+.5); tmp.dataset.r=s.r; tmp.dataset.c=s.c; });
gw.addEventListener('pointerup',e=>{ if(!start) return; const end=tmp.dataset.r!==undefined?{r:+tmp.dataset.r,c:+tmp.dataset.c}:start;
  if(end.r===start.r&&end.c===start.c){ pend=start; start=null; return; } check(start,end); start=null; clearTmp(); });
function clearTmp(){ $$('#ov line.tmp').forEach(l=>l.remove()); tmp=null; }
function check(a,b){ b=snap(a,b); const o=W.find(o=>!found.has(o.w)&&((o.r0===a.r&&o.c0===a.c&&o.r1===b.r&&o.c1===b.c)||(o.r1===a.r&&o.c1===a.c&&o.r0===b.r&&o.c0===b.c)));
  if(!o){ beep(180,90,'square',.03); return; } found.add(o.w); const col=COLS[found.size%COLS.length]; const l=line({r:o.r0,c:o.c0},{r:o.r1,c:o.c1},'new',col);
  $(`#words li[data-w="${o.w}"]`).classList.add('f'); $('#cnt').textContent=found.size; beep(660+found.size*30,110,'triangle');
  if(found.size===W.length) win(); }
function tick(){ const s=Math.floor((Date.now()-t0)/1000); $('#time').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); }
function bestKey(){ return 'sopa-best-'+lvl; }
function showBest(){ const b=localStorage.getItem(bestKey()); $('#best').textContent=b?'🏅 Tu mejor tiempo en este nivel: '+b:''; }
function win(){ clearInterval(timer); const s=Math.floor((Date.now()-t0)/1000); const ts=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  const prev=localStorage.getItem(bestKey()+'-s'); if(!prev||s<+prev){ localStorage.setItem(bestKey()+'-s',s); localStorage.setItem(bestKey(),ts); }
  showBest(); confetti(COLS); const txt=`🔤 He resuelto la sopa de letras ${daily?'de hoy':''} (${theme}) en ${ts}. ¿Me ganas? https://ivanmiazoso.github.io/sopa-de-letras/`;
  const w=$('#win'); w.innerHTML=`<h2>¡Sopa completada!</h2><p>Has encontrado las ${W.length} palabras en <b>${ts}</b>.</p><button type="button" id="ws">📤 Compartir</button><a href="${waLink(txt)}" target="_blank" rel="noopener">WhatsApp</a><button type="button" id="wn">🔀 Otra sopa</button>`;
  w.classList.remove('hidden'); $('#ws').onclick=e=>shareText(txt,e.currentTarget); $('#wn').onclick=()=>$('#newb').click(); window.siteTrack&&siteTrack('win'); }
$('#hint').onclick=()=>{ const o=W.find(o=>!found.has(o.w)); if(!o) return; const c=$(`.cell[data-r="${o.r0}"][data-c="${o.c0}"]`); c.classList.remove('hint'); void c.offsetWidth; c.classList.add('hint'); };
$('#newb').onclick=()=>{ daily=false; seed=Math.floor(Math.random()*1e9); theme=$('#tsel').value==='hoy'?KEYS[Math.floor(Math.random()*KEYS.length)]:$('#tsel').value; build(); };
$('#prt').onclick=()=>print();
$('#tsel').innerHTML='<option value="hoy">📅 Sopa del día</option>'+KEYS.map(k=>`<option>${k}</option>`).join('');
$('#tsel').onchange=e=>{ if(e.target.value==='hoy'){ daily=true; seed=day+1000; theme=DAILY29[((day%DAILY29.length)+DAILY29.length)%DAILY29.length]; } else { daily=false; theme=e.target.value; seed=Math.floor(Math.random()*1e9); } build(); };
$$('#lvl button').forEach(b=>{ b.classList.toggle('on',+b.dataset.l===lvl); b.onclick=()=>{ lvl=+b.dataset.l; localStorage.setItem('sopa-lvl',lvl); $$('#lvl button').forEach(x=>x.classList.toggle('on',x===b)); build(); }; });
build();
