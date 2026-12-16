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


const COL=[['#e63946','#fff'],['#1d4ed8','#fff'],['#f59e0b','#111'],['#111827','#fff'],['#10b981','#fff'],['#8b5cf6','#fff'],['#ec4899','#fff'],['#f97316','#fff'],['#06b6d4','#fff'],['#84cc16','#111'],['#a16207','#fff'],['#64748b','#fff']];
const CN=['Rojos','Azules','Amarillos','Negros','Verdes','Morados','Rosas','Naranjas','Celestes','Limas','Marrones','Grises'];
const FUN=['Los Tigres','Las Panteras','Los Cohetes','Atlético Sofá','Real Pachanga','Los Galácticos','Deportivo Siesta','Las Águilas','Los Rayos','Sporting Churro','Unión Tortilla','Los Halcones','Inter de Barrio','Los Leones','Racing Croqueta','Las Cobras'];
let mode='t', val=2;
const jersey=(c,t)=>`<svg viewBox="0 0 64 64"><path d="M22 6 10 12 4 26l9 4 3-6v34h32V24l3 6 9-4-6-14-12-6c-1 5-5 8-10 8s-9-3-10-8z" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/><path d="M22 6c1 5 5 8 10 8s9-3 10-8" fill="none" stroke="${t}" stroke-width="2.5"/><rect x="16" y="40" width="32" height="4" fill="${t}" opacity=".5"/></svg>`;
function parse(){ return $('#names').value.split(/\n|,|;/).map(l=>l.replace(/^\s*(\d+[\.\)\-]|[-•*·])\s*/,'').replace(/[✅✔️☑️👍]/gu,'').trim()).filter(Boolean).map(l=>{
  const gk=/\((p|por|portero|portera)\)/i.test(l); let lv=null; const m=l.match(/(?:^|\s)\*?([1-5])\s*$/); if(m){ lv=+m[1]; l=l.slice(0,m.index); }
  const name=l.replace(/\((p|por|portero|portera)\)/ig,'').replace(/\s+/g,' ').trim(); return {name,gk,lv}; }).filter(p=>p.name); }
function updCount(){ const n=parse().length; $('#ncount').textContent=n; }
$('#names').addEventListener('input',updCount);
function setVal(v){ val=Math.max(mode==='t'?2:1,Math.min(mode==='t'?12:50,v)); $('#nv').textContent=val; }
$('#up').onclick=()=>setVal(val+1); $('#dn').onclick=()=>setVal(val-1);
$$('#modeSeg button').forEach(b=>b.onclick=()=>{ mode=b.dataset.m; $$('#modeSeg button').forEach(x=>x.classList.toggle('on',x===b)); setVal(mode==='t'?2:5); });
function draw(){ const P=parse(); if(P.length<2){ alert('Escribe al menos 2 nombres.'); return; }
  const nT=mode==='t'?Math.min(val,P.length):Math.max(1,Math.ceil(P.length/val)); const T=Array.from({length:nT},()=>[]);
  const bal=$('#bal').checked, gkOn=$('#gk').checked;
  let gks=gkOn?shuffle(P.filter(p=>p.gk)):[], rest=shuffle(gkOn?P.filter(p=>!p.gk):P);
  const sum=t=>t.reduce((a,p)=>a+(p.lv||3),0);
  const place=(arr)=>{ if(bal){ arr.sort((a,b)=>(b.lv||3)-(a.lv||3)); arr.forEach(p=>{ const minLen=Math.min(...T.map(t=>t.length)); const cand=T.filter(t=>t.length===minLen); cand.sort((a,b)=>sum(a)-sum(b)); cand[0].push(p); }); }
    else arr.forEach(p=>{ const minLen=Math.min(...T.map(t=>t.length)); const cand=shuffle(T.filter(t=>t.length===minLen)); cand[0].push(p); }); };
  place(gks); place(rest);
  const names=shuffle(FUN); const fun=$('#fun').checked; const order=shuffle(COL.map((c,i)=>i)).slice(0,nT);
  const html=T.map((t,i)=>{ const ci=order[i%order.length]; const [c,tx]=COL[ci]; const nm=fun?names[i%names.length]:'Equipo '+CN[ci];
    return `<article class="team" style="animation-delay:${i*.12}s"><div class="thd" style="background:${c};color:${tx}">${jersey(c==='#111827'?'#374151':shade(c),tx)}<div><h3>${nm}</h3><small>${t.length} jugador${t.length===1?'':'es'}${bal?' · nivel '+sum(t):''}</small></div></div>
    <ul>${t.map(p=>`<li><span>${esc(p.name)}${p.gk?'<span class="gkb">POR</span>':''}</span>${p.lv?`<span class="lv">${'★'.repeat(p.lv)}</span>`:''}</li>`).join('')}</ul></article>`; }).join('');
  $('#teams').innerHTML=html; $('#out').classList.remove('hidden');
  const txt='⚽ Equipos sorteados:\n\n'+T.map((t,i)=>`${fun?names[i%names.length]:'Equipo '+CN[order[i%order.length]]}: ${t.map(p=>p.name+(p.gk?' (P)':'')).join(', ')}`).join('\n')+'\n\nHecho con https://ivanmiazoso.github.io/generador-de-equipos/';
  $('#wa').href=waLink(txt); $('#copy').onclick=e=>shareText(txt,e.currentTarget);
  $('#sb1').textContent=Math.floor(Math.random()*6); $('#sb2').textContent=Math.floor(Math.random()*6);
  T.forEach((t,i)=>setTimeout(()=>beep(440+i*110,90,'triangle'),i*120)); confetti(T.map((t,i)=>COL[order[i%order.length]][0]).concat(['#ffe14d']),90);
  $('#out').scrollIntoView({behavior:'smooth',block:'start'}); window.siteTrack&&siteTrack('draw'); }
function shade(c){ return c; }
const esc=s=>s.replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
$('#go').onclick=draw; $('#again').onclick=draw;
updCount();
