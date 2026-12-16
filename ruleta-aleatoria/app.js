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


const PRE={sino:['Sí','No'],num:['1','2','3','4','5','6','7','8','9','10'],comida:['Pizza','Hamburguesa','Sushi','Tortilla','Paella','Tacos','Ensalada','Kebab'],reto:['Verdad','Reto','Verdad','Reto','Comodín: eliges tú'],tareas:['Fregar','Barrer','Poner la lavadora','Sacar la basura','Hacer la compra','Cocinar']};
const COLS=['#d7263d','#f6b93b','#1ba39c','#1b2a4a','#ff7f50','#6c5ce7','#2ecc71','#e84393','#00a8e8','#fdcb6e'];
const ta=$('#ta'),cv=$('#wh'),ctx=cv.getContext('2d');let rot=0,spinning=false,opts=[],hist=[];
function rnd(n){ const a=new Uint32Array(1); crypto.getRandomValues(a); return a[0]%n; }
function parse(){ opts=ta.value.split('\n').map(s=>s.trim()).filter(Boolean).slice(0,100); $('#cnt').textContent='('+opts.length+')'; draw(); try{ localStorage.setItem('rul-o',ta.value); }catch(e){} }
function draw(){ const W=640,R=300,c=320,n=Math.max(opts.length,1); ctx.clearRect(0,0,W,W); ctx.save(); ctx.translate(c,c);
  ctx.beginPath(); ctx.arc(0,0,R+16,0,7); ctx.fillStyle='#2a1a12'; ctx.fill(); for(let i=0;i<24;i++){ const a=i/24*Math.PI*2; ctx.beginPath(); ctx.arc(Math.cos(a)*(R+8),Math.sin(a)*(R+8),4.5,0,7); ctx.fillStyle=(i+Math.floor(performance.now()/300))%2?'#ffe9a8':'#c98a12'; ctx.fill(); }
  ctx.rotate(rot); for(let i=0;i<n;i++){ const a0=i/n*Math.PI*2-Math.PI/2,a1=(i+1)/n*Math.PI*2-Math.PI/2; ctx.beginPath(); ctx.moveTo(0,0); ctx.arc(0,0,R,a0,a1); ctx.closePath(); ctx.fillStyle=opts.length?COLS[i%COLS.length]:'#ddd'; if(opts.length>1&&n%COLS.length===1&&i===n-1) ctx.fillStyle=COLS[5]; ctx.fill(); ctx.strokeStyle='rgba(255,255,255,.6)'; ctx.lineWidth=2; ctx.stroke();
    if(!opts.length) continue; ctx.save(); ctx.rotate((a0+a1)/2); ctx.textAlign='right'; ctx.textBaseline='middle'; const fs=Math.max(12,Math.min(34,520/n,260/Math.max(4,opts[i].length)*1.6)); ctx.font=`700 ${fs}px Rubik, sans-serif`; ctx.fillStyle=['#f6b93b','#fdcb6e'].includes(ctx.fillStyle)?'#2a1a12':'#fff'; const col=COLS[i%COLS.length]; ctx.fillStyle=(col==='#f6b93b'||col==='#fdcb6e')?'#2a1a12':'#fff'; let t=opts[i]; if(t.length>22) t=t.slice(0,21)+'…'; ctx.fillText(t,R-18,0); ctx.restore(); }
  ctx.restore(); ctx.beginPath(); ctx.arc(c,c,R*0.15,0,7); ctx.fillStyle='#fff4e0'; ctx.fill(); }
(function idle(){ if(!spinning) draw(); setTimeout(()=>requestAnimationFrame(idle),300); })();
function spin(){ if(spinning||opts.length<2){ if(opts.length<2) alert('Escribe al menos 2 opciones'); return; } spinning=true; $('#spin').disabled=true; const n=opts.length,k=rnd(n),seg=Math.PI*2/n,target=-(k+0.5)*seg+ (Math.random()-0.5)*seg*0.7; let cur=((rot%(Math.PI*2))+Math.PI*2)%(Math.PI*2); const end=rot-cur+Math.PI*2*(6+rnd(3))+((target%(Math.PI*2))+Math.PI*2)%(Math.PI*2); const st=rot,t0=performance.now(),dur=4200+rnd(1200); let lastSeg=-1;
  (function f(t){ const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,4); rot=st+(end-st)*e; const s=Math.floor((((-rot)%(Math.PI*2))+Math.PI*2)%(Math.PI*2)/seg); if(s!==lastSeg){ lastSeg=s; beep(900,25,'square',.03); } draw(); if(p<1) requestAnimationFrame(f); else done(k); })(t0); }
function done(k){ spinning=false; $('#spin').disabled=false; const v=opts[k]; hist.unshift(v); hist=hist.slice(0,30); $('#hist').innerHTML=hist.map(h=>'<li>'+esc(h)+'</li>').join(''); $('#winv').textContent=v; $('#win').hidden=false; confetti(); [523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,180,'triangle',.08),i*110)); window.siteTrack&&siteTrack('spin');
  if($('#rm').checked){ const L=ta.value.split('\n'); let idx=-1,c=0; for(let i=0;i<L.length;i++){ if(L[i].trim()){ if(c===k){ idx=i; break; } c++; } } if(idx>=0){ L.splice(idx,1); ta.value=L.join('\n'); parse(); } } }
function esc(s){ return s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
const cf=$('#conf'),cx=cf.getContext('2d');let parts=[];
function confetti(){ cf.width=innerWidth; cf.height=innerHeight; for(let i=0;i<160;i++) parts.push({x:innerWidth/2,y:innerHeight/2,vx:(Math.random()-0.5)*16,vy:-Math.random()*14-4,c:COLS[i%COLS.length],r:Math.random()*6+4,a:Math.random()*6,l:1}); if(parts.length<=160) (function f(){ cx.clearRect(0,0,cf.width,cf.height); parts.forEach(p=>{ p.vy+=0.35; p.x+=p.vx; p.y+=p.vy; p.a+=0.2; p.l-=0.008; cx.save(); cx.translate(p.x,p.y); cx.rotate(p.a); cx.globalAlpha=Math.max(0,p.l); cx.fillStyle=p.c; cx.fillRect(-p.r/2,-p.r/4,p.r,p.r/2); cx.restore(); }); parts=parts.filter(p=>p.l>0&&p.y<cf.height+40); if(parts.length) requestAnimationFrame(f); else cx.clearRect(0,0,cf.width,cf.height); })(); }
$('#spin').onclick=spin; $('#again').onclick=()=>{ $('#win').hidden=true; spin(); }; $('#close').onclick=()=>$('#win').hidden=true; $('#win').onclick=e=>{ if(e.target.id==='win') $('#win').hidden=true; };
ta.addEventListener('input',parse);
$('#shuf').onclick=()=>{ const L=ta.value.split('\n').filter(s=>s.trim()); for(let i=L.length-1;i>0;i--){ const j=rnd(i+1); [L[i],L[j]]=[L[j],L[i]]; } ta.value=L.join('\n'); parse(); };
$('#link').onclick=e=>{ const u=location.href.split('#')[0]+'#o='+encodeURIComponent(opts.join('|')); shareText(u,e.currentTarget); };
$$('.presets button').forEach(b=>b.onclick=()=>{ ta.value=PRE[b.dataset.p].join('\n'); parse(); });
$$('.tab').forEach(b=>b.onclick=()=>{ $$('.tab').forEach(x=>x.classList.toggle('on',x===b)); $$('.pane').forEach(p=>p.classList.toggle('on',p.id==='p-'+b.dataset.t)); });
let init=''; const m=location.hash.match(/o=([^&]+)/); if(m){ try{ init=decodeURIComponent(m[1]).split('|').join('\n'); }catch(e){} } if(!init){ try{ init=localStorage.getItem('rul-o')||''; }catch(e){} } ta.value=init||['Ana','Luis','Marta','Pablo','Lucía','Jorge'].join('\n'); parse();
document.addEventListener('keydown',e=>{ if(e.code==='Space'&&document.activeElement!==ta&&$('#p-rul').classList.contains('on')&&!/INPUT|SELECT|TEXTAREA|BUTTON/.test(document.activeElement.tagName)){ e.preventDefault(); spin(); } });
// moneda
let cr=0,cc=[0,0]; $('#flip').onclick=()=>{ const r=rnd(2); cr+=1800+(r? 180:0)+((cr%360)?(360-cr%360):0); $('#coin').style.transform='rotateY('+cr+'deg)'; $('#coinr').innerHTML='&nbsp;'; $('#flip').disabled=true; beep(700,60,'triangle',.06); setTimeout(()=>{ cc[r]++; $('#coinr').textContent=r?'¡CRUZ!':'¡CARA!'; $('#coins').textContent='Cara '+cc[0]+' · Cruz '+cc[1]; $('#flip').disabled=false; beep(1000,120,'triangle',.08); },1650); };
// dados
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function dieHTML(v){ return '<div class="die rol">'+Array.from({length:9},(_,i)=>'<b class="'+(PIPS[v].includes(i)?'on':'')+'"></b>').join('')+'</div>'; }
$('#roll').onclick=()=>{ const n=+$('#dn').value,v=Array.from({length:n},()=>rnd(6)+1); $('#dset').innerHTML=v.map(dieHTML).join(''); $('#dicer').textContent=n>1?('Total: '+v.reduce((a,b)=>a+b,0)):'Ha salido un '+v[0]; beep(300,80,'square',.05); };
$('#dset').innerHTML=[3,5].map(dieHTML).join('');
// número
$('#gen').onclick=()=>{ let a=Math.round(+$('#n1').value),b=Math.round(+$('#n2').value),k=Math.max(1,Math.min(50,Math.round(+$('#nk').value)||1)); if(a>b) [a,b]=[b,a]; const span=b-a+1,norep=$('#nrep').checked; if(norep&&k>span){ $('#numr').textContent='No hay tantos números distintos en ese rango'; return; } const out=[],used=new Set(); while(out.length<k){ const v=a+rnd(span); if(norep&&used.has(v)) continue; used.add(v); out.push(v); } $('#numr').textContent=out.join(' · '); beep(800,80,'triangle',.06); };
