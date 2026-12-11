
const $=id=>document.getElementById(id), ALL=window.DISHES;
let momento=(h=>h>=17||h<5?'cena':(h<11?'desayuno':'comida'))(new Date().getHours()), tipo='todo', rot=0, spinning=false, current=null;
const COLORS=['#f97316','#0ea5e9','#22c55e','#eab308','#a855f7','#ef4444','#14b8a6','#f43f5e','#3b82f6','#84cc16'];
function okMom(d,mom){ return mom==='desayuno' ? d.m==='desayuno' : (d.m==='ambos'||d.m===mom); }
function pool(mom){ return ALL.filter(d=>okMom(d,mom)&&(tipo==='todo'||d.t===tipo)); }
const cv=$('wheel'), ctx=cv.getContext('2d'); const MAXW=8; let wheelItems=[];
function shuffleWheel(){ const P=pool(momento).slice(); for(let i=P.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [P[i],P[j]]=[P[j],P[i]]; } wheelItems=P.slice(0,MAXW); }
function syncWheel(){ wheelItems=wheelItems.filter(d=>pool(momento).includes(d)); if(!wheelItems.length) shuffleWheel(); }
function draw(){ const L=wheelItems, n=L.length, cx=320, cy=320, R=300; ctx.clearRect(0,0,640,640);
  if(!n){ ctx.fillStyle='#5b6475'; ctx.font='30px system-ui'; ctx.textAlign='center'; ctx.fillText('No hay platos con ese filtro',cx,cy); return; }
  const a=2*Math.PI/n;
  L.forEach((d,i)=>{ const s=-Math.PI/2+i*a+rot; ctx.beginPath(); ctx.moveTo(cx,cy); ctx.arc(cx,cy,R,s,s+a); ctx.closePath(); ctx.fillStyle=COLORS[i%COLORS.length]; ctx.fill(); ctx.strokeStyle='#fff'; ctx.lineWidth=4; ctx.stroke();
    ctx.save(); const mid=s+a/2, lx=cx+Math.cos(mid)*R*0.62, ly=cy+Math.sin(mid)*R*0.62;
    const words=d.n.split(' '); let lines=['']; words.forEach(w=>{ const t=(lines[lines.length-1]+' '+w).trim(); if(t.length>12&&lines[lines.length-1]) lines.push(w); else lines[lines.length-1]=t; });
    ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillStyle='#fff'; ctx.shadowColor='rgba(0,0,0,.25)'; ctx.shadowBlur=3;
    const fs=n>6?24:27, lh=fs+3, total=lines.length*lh+44; let y=ly-total/2+22;
    ctx.font='bold 40px system-ui'; ctx.fillText(d.e,lx,y); y+=30+lh/2;
    ctx.font='700 '+fs+'px system-ui'; lines.forEach(l=>{ ctx.fillText(l,lx,y); y+=lh; });
    ctx.restore(); });
  ctx.beginPath(); ctx.arc(cx,cy,46,0,2*Math.PI); ctx.fillStyle='#fff'; ctx.fill(); ctx.font='40px system-ui'; ctx.textAlign='center'; ctx.fillText('🍴',cx,cy+14); }
function setSeg(id,v){ document.querySelectorAll('#'+id+' button').forEach(b=>b.classList.toggle('on',b.dataset.v===v)); }
document.querySelectorAll('#momento button').forEach(b=>b.onclick=()=>{ if(spinning) return; momento=b.dataset.v; setSeg('momento',momento); $('res').classList.add('hidden'); shuffleWheel(); draw(); });
document.querySelectorAll('#tipo button').forEach(b=>b.onclick=()=>{ if(spinning) return; tipo=b.dataset.v; setSeg('tipo',tipo); $('res').classList.add('hidden'); shuffleWheel(); draw(); });
function showRes(d){ current=d; $('r-emoji').textContent=d.e; $('r-name').textContent=d.n;
  $('r-meta').textContent=`${d.t} · ⏱️ unos ${d.min} min`+(d.tags.length?' · '+d.tags.join(', '):''); $('res').classList.remove('hidden'); }
function spin(){ const L=wheelItems; if(spinning||!L.length) return; spinning=true; $('res').classList.add('hidden'); $('spin').disabled=true;
  const n=L.length, a=2*Math.PI/n, idx=Math.floor(Math.random()*n);
  // que el centro del sector idx quede arriba (puntero)
  const target=-((idx+0.5)*a); const turns=5+Math.floor(Math.random()*3);
  const start=rot, end=target - 2*Math.PI*turns - Math.floor((start-target)/(2*Math.PI))*0 ; 
  let endRot=target; while(endRot>start-2*Math.PI*turns) endRot-=2*Math.PI;
  const t0=performance.now(), dur=4200;
  function frame(t){ const p=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-p,4); rot=start+(endRot-start)*e; draw();
    if(p<1) requestAnimationFrame(frame); else { rot=((rot%(2*Math.PI))+2*Math.PI)%(2*Math.PI); spinning=false; $('spin').disabled=false; showRes(L[idx]); window.siteTrack&&siteTrack('spin'); } }
  requestAnimationFrame(frame); }
$('reshuffle').onclick=()=>{ if(spinning) return; shuffleWheel(); $('res').classList.add('hidden'); draw(); };
$('spin').onclick=spin; $('again').onclick=spin;
$('share').onclick=async()=>{ if(!current) return; const t=`La ruleta de menús dice que hoy toca: ${current.e} ${current.n}. ¿Qué te toca a ti?`;
  try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); $('share').textContent='¡Copiado!'; } }catch(e){} window.siteTrack&&siteTrack('share'); };
// Menú semanal
const DAYS=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo']; let week=[];
function pickWeek(mom,used){ const L=ALL.filter(d=>okMom(d,mom)&&(tipo==='todo'||d.t===tipo)&&!used.has(d.n)); const src=L.length?L:ALL.filter(d=>okMom(d,mom)&&(tipo==='todo'||d.t===tipo)); const d=src[Math.floor(Math.random()*src.length)]; used.add(d.n); return d; }
function renderWeek(){ const tb=document.querySelector('#week tbody'); tb.innerHTML=''; week.forEach((w,i)=>{ const tr=document.createElement('tr'); tr.innerHTML=`<td><b>${DAYS[i]}</b></td><td>${w[0].e} ${w[0].n} <button type="button" data-i="${i}" data-j="0" aria-label="Cambiar comida del ${DAYS[i]}">↻</button></td><td>${w[1].e} ${w[1].n} <button type="button" data-i="${i}" data-j="1" aria-label="Cambiar cena del ${DAYS[i]}">↻</button></td>`; tb.appendChild(tr); });
  tb.querySelectorAll('button').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i,j=+b.dataset.j, used=new Set(week.flat().map(d=>d.n)); week[i][j]=pickWeek(j===0?'comida':'cena',used); renderWeek(); }); }
$('gen-week').onclick=()=>{ const used=new Set(); week=DAYS.map(()=>[pickWeek('comida',used),pickWeek('cena',used)]); renderWeek(); $('week').classList.remove('hidden'); $('share-week').classList.remove('hidden'); $('gen-week').textContent='🔁 Otro menú semanal'; window.siteTrack&&siteTrack('week'); };
$('share-week').onclick=async()=>{ const t='📅 Mi menú semanal:\n'+week.map((w,i)=>`${DAYS[i]}: ${w[0].n} / ${w[1].n}`).join('\n')+'\nHecho con la Ruleta de Menús:';
  try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); $('share-week').textContent='¡Copiado!'; } }catch(e){} };
setSeg('momento',momento); shuffleWheel(); draw();
