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


const COLS=['#ff4d8d','#7c3aed','#0ea5e9','#16a34a','#f97316','#e11d48','#111827'];
let col=localStorage.getItem('bg-col')||COLS[0];
$('#se').value=localStorage.getItem('bg-se')||Math.floor(Math.random()*9000+1000);
$('#cols').innerHTML=COLS.map(c=>`<button type="button" style="background:${c}" data-c="${c}" aria-label="Color ${c}"></button>`).join('');
function card(seed,n){ const r=rng(seed*1000+n*7+3);
  for(let t=0;t<500;t++){ const cnt=Array(9).fill(1); let extra=6; while(extra>0){ const c=Math.floor(r()*9); if(cnt[c]<3){ cnt[c]++; extra--; } }
    const pos=cnt.map(k=>shuffle([0,1,2],r).slice(0,k).sort()); const rows=[0,0,0]; pos.forEach(p=>p.forEach(x=>rows[x]++));
    if(rows.every(x=>x===5)){ const G=[[],[],[]].map(()=>Array(9).fill(0));
      pos.forEach((p,c)=>{ const lo=c===0?1:c*10, hi=c===8?90:c*10+9; const pool=[]; for(let v=lo;v<=hi;v++) pool.push(v); const nums=shuffle(pool,r).slice(0,p.length).sort((a,b)=>a-b); p.forEach((row,i)=>G[row][c]=nums[i]); });
      return G; } } }
function cardHtml(G,n,seed,title,mark){ return `<article class="card" style="--cc:${col};animation-delay:${Math.min(n,12)*.05}s"><div class="ch"><b></b><span>Serie ${seed} · Nº ${n}</span></div><div class="cg">${G.flat().map(v=>v?`<div class="${mark&&mark.has(v)?'m':''}">${v}</div>`:'<div class="e"></div>').join('')}</div></article>`; }
function gen(){ const n=Math.max(1,Math.min(60,+$('#n').value||6)); const seed=Math.max(1,+$('#se').value||1); localStorage.setItem('bg-se',seed);
  const title=$('#ti').value.trim()||'Bingo'; const box=$('#cards'); box.innerHTML='';
  for(let i=1;i<=n;i++){ box.insertAdjacentHTML('beforeend',cardHtml(card(seed,i),i,seed,title)); }
  $$('#cards .ch b').forEach(b=>b.textContent=title);
  $$('#cards .cg div:not(.e)').forEach(d=>d.onclick=()=>{ d.classList.toggle('m'); beep(600,50,'triangle',.04); });
  $$('.cols button').forEach(b=>b.classList.toggle('on',b.dataset.c===col)); window.siteTrack&&siteTrack('gen'); }
$$('.cols button').forEach(b=>b.onclick=()=>{ col=b.dataset.c; localStorage.setItem('bg-col',col); $$('#cards .card').forEach(c=>c.style.setProperty('--cc',col)); $$('.cols button').forEach(x=>x.classList.toggle('on',x===b)); });
$('#gen').onclick=()=>{ $('#se').value=Math.floor(Math.random()*9000+1000); gen(); };
$('#prt').onclick=()=>print();
// pestañas
$$('.tabs button').forEach(b=>b.onclick=()=>{ $$('.tabs button').forEach(x=>x.classList.toggle('on',x===b)); $('#tc').classList.toggle('hidden',b.dataset.t!=='c'); $('#tb').classList.toggle('hidden',b.dataset.t!=='b'); });
// bombo
let drawn=JSON.parse(localStorage.getItem('bg-drawn')||'[]'), voice=true, autoT=null;
$('#board').innerHTML=Array.from({length:90},(_,i)=>`<span id="n${i+1}">${i+1}</span>`).join('');
const NUMS=['','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez'];
function say(n){ if(!voice||!('speechSynthesis' in window)) return; try{ speechSynthesis.cancel(); const s=String(n).split(''); const u=new SpeechSynthesisUtterance(n>9?`${n}. ${s.join(', ')}`:`${n}`); u.lang='es-ES'; u.rate=.95; speechSynthesis.speak(u); }catch(e){} }
function paintB(){ $$('#board span').forEach(s=>s.className=''); drawn.forEach((v,i)=>{ const e=$('#n'+v); e.className='on'+(i===drawn.length-1?' nw':''); });
  $('#last').innerHTML=drawn.slice(-6).reverse().map(v=>`<span>${v}</span>`).join(''); $('#cnt').textContent=`${drawn.length} de 90 bolas`; if(drawn.length) $('#bn').textContent=drawn[drawn.length-1]; localStorage.setItem('bg-drawn',JSON.stringify(drawn)); }
function draw(){ if(drawn.length>=90){ $('#said').textContent='¡Ya han salido las 90 bolas!'; stopAuto(); return; }
  const left=[]; for(let v=1;v<=90;v++) if(!drawn.includes(v)) left.push(v); const v=left[Math.floor(Math.random()*left.length)];
  const dr=$('.drum'); dr.classList.add('rolling'); $('#draw').disabled=true;
  let k=0; const iv=setInterval(()=>{ beep(300+Math.random()*300,25,'square',.02); if(++k>8){ clearInterval(iv); dr.classList.remove('rolling'); drawn.push(v); const b=$('#ball'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    $('#said').textContent=v>9?`¡El ${v}! ${String(v).split('').join(' y ')}`:`¡El ${v}!`; paintB(); say(v); $('#draw').disabled=false; } },70); }
function stopAuto(){ clearInterval(autoT); autoT=null; $('#auto').textContent='▶️ Automático'; }
$('#draw').onclick=draw;
$('#auto').onclick=()=>{ if(autoT) return stopAuto(); draw(); autoT=setInterval(draw,5000); $('#auto').textContent='⏸️ Pausar'; };
$('#voice').onclick=()=>{ voice=!voice; $('#voice').setAttribute('aria-pressed',voice); };
$('#rst').onclick=()=>{ if(drawn.length&&!confirm('¿Empezar una partida nueva? Se borran las bolas que han salido.')) return; stopAuto(); drawn=[]; $('#bn').textContent='?'; $('#said').textContent='Pulsa para sacar la primera bola'; $('#chkOut').innerHTML=''; paintB(); };
$('#chk').onsubmit=e=>{ e.preventDefault(); const n=+$('#cn').value, seed=+$('#se').value||1; const G=card(seed,n); const D=new Set(drawn);
  const rowsDone=G.map(row=>row.filter(Boolean).every(v=>D.has(v))).filter(Boolean).length; const all=G.flat().filter(Boolean).every(v=>D.has(v));
  $('#chkOut').innerHTML=`<p>${all?'🎉 ¡BINGO!':rowsDone?'✅ ¡Línea! ('+rowsDone+')':'Aún nada: le faltan '+G.flat().filter(v=>v&&!D.has(v)).length+' números'}</p>`+cardHtml(G,n,seed,'',D);
  $('#chkOut .ch b').textContent=$('#ti').value||'Bingo'; if(all) confetti(COLS); };
paintB(); gen();
