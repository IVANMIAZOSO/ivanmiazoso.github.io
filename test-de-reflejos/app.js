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


const zone=$('#zone'), zin=$('#zin'), BOLT=$('.lb').innerHTML;
let view='r', st='idle', tGo=0, to=null, R=[], aimN=0, aimT=[], aimLast=0;
const MED=273;
function set(s,html){ st=s; zone.className='zone s-'+s; zin.innerHTML=html; }
function idle(){ R=[]; set('idle',`${BOLT.replace('class="bolt"','class="bolt"')}<div class="big">Test de reflejos</div><p>Cuando el rojo se vuelva <b>verde</b>, pulsa lo más rápido que puedas.</p><p><b>Pulsa en cualquier sitio para empezar</b></p>`); tries(); }
function wait(){ set('wait','<div class="big dots3">Espera al verde</div><p>No pulses todavía</p>'); clearTimeout(to); to=setTimeout(()=>{ set('go','<div class="big">¡PULSA!</div>'); tGo=performance.now(); },1500+Math.random()*3500); }
function ring(x,y){ const r=document.createElement('span'); r.className='ring'; const b=zone.getBoundingClientRect(); r.style.left=(x-b.left)+'px'; r.style.top=(y-b.top)+'px'; zone.appendChild(r); setTimeout(()=>r.remove(),650); }
function press(e){ if(view!=='r') return; if(e.target.closest('button,a')) return; const x=e.clientX||innerWidth/2, y=e.clientY||300; ring(x,y);
  if(st==='idle'||st==='res'){ if(R.length>=5) R=[]; wait(); }
  else if(st==='wait'){ clearTimeout(to); beep(150,160,'sawtooth',.05); set('soon','<div class="big">¡Demasiado pronto!</div><p>Ese intento no cuenta.</p><p><b>Pulsa para volver a intentarlo</b></p>'); }
  else if(st==='soon'){ wait(); }
  else if(st==='go'){ const ms=Math.round(performance.now()-tGo); R.push(ms); beep(880,70,'triangle'); tries();
    if(R.length<5) set('res',`${BOLT}<div class="big">${ms} ms</div><p>Intento ${R.length} de 5</p><p><b>Pulsa para seguir</b></p>`);
    else summary(); } }
zone.addEventListener('pointerdown',press);
zone.addEventListener('keydown',e=>{ if(e.code==='Space'||e.key==='Enter'){ e.preventDefault(); press({target:zone}); } });
function summary(){ const avg=Math.round(R.reduce((a,b)=>a+b,0)/R.length), best=Math.min(...R), worst=Math.max(...R);
  const k='rx-best'; const pb=+(localStorage.getItem(k)||0); const nb=!pb||avg<pb; if(nb) localStorage.setItem(k,avg);
  const cmp=avg<MED?`${MED-avg} ms más rápido que la mediana`:avg===MED?'justo en la mediana':`${avg-MED} ms más lento que la mediana`;
  const txt=`⚡ Mi tiempo de reacción medio es de ${avg} ms (mejor: ${best} ms). ¿Eres más rápido? https://ivanmiazoso.github.io/test-de-reflejos/`;
  set('res',`${BOLT}<p>Tu media en 5 intentos</p><div class="big">${avg} ms</div><div class="sm"><div><b>${best}</b>mejor</div><div><b>${worst}</b>peor</div><div><b>${pb&&!nb?pb:avg}</b>tu récord</div></div><p>${cmp} (≈273 ms).${nb&&pb?' 🏆 ¡Nuevo récord!':''}</p>
   <button type="button" class="zbtn" id="ag">↻ Otra vez</button> <button type="button" class="zbtn w" id="sh">📤 Compartir</button> <a class="zbtn wa" href="${waLink(txt)}" target="_blank" rel="noopener" style="text-decoration:none;display:inline-block">WhatsApp</a>`);
  $('#ag').onclick=()=>{ R=[]; tries(); wait(); }; $('#sh').onclick=e=>shareText(txt,e.currentTarget);
  if(avg<MED) confetti(['#ffd60a','#ffffff','#4bdb6a','#2b87d1']); window.siteTrack&&siteTrack('done'); }
function tries(){ $('#tries').innerHTML=R.map((v,i)=>`<li>${v} ms <span>${v<200?'⚡ rapidísimo':v<MED?'👍 rápido':v<350?'🙂 normal':'🐢 lento'}</span></li>`).join('')||'<li style="list-style:none;margin-left:-1.4rem;color:#5b6475;font-weight:600">Aún no hay intentos.</li>';
  const pb=localStorage.getItem('rx-best'); $('#bestR').textContent=pb?'🏅 Tu mejor media: '+pb+' ms':''; dist(); }
function dist(){ const svg=$('#dist'); const lo=100,hi=600,W=320,H=130; const x=v=>20+(Math.min(hi,Math.max(lo,v))-lo)/(hi-lo)*(W-30);
  let s=`<line x1="20" y1="${H}" x2="${W-10}" y2="${H}" stroke="#c9d0dc"/>`; [100,200,300,400,500,600].forEach(v=>s+=`<text x="${x(v)}" y="${H+14}" text-anchor="middle">${v}</text>`);
  s+=`<line x1="${x(MED)}" x2="${x(MED)}" y1="10" y2="${H}" stroke="#ce2636" stroke-dasharray="4 4" stroke-width="2"/><text x="${x(MED)+4}" y="18" fill="#ce2636">273 ms</text>`;
  R.forEach((v,i)=>s+=`<rect x="${x(v)-6}" y="${H-30-i*18}" width="12" height="${30+i*18}" rx="4" fill="#2b87d1" opacity=".85"><animate attributeName="height" from="0" to="${30+i*18}" dur=".4s"/></rect>`);
  svg.innerHTML=s; }
// puntería
const aim=$('#aim');
function aimIntro(){ aim.classList.add('hidden'); set('aim',`<svg viewBox="0 0 64 64" class="bolt"><circle cx="32" cy="32" r="26" fill="none" stroke="#fff" stroke-width="6"/><circle cx="32" cy="32" r="15" fill="none" stroke="#fff" stroke-width="6"/><circle cx="32" cy="32" r="5" fill="#fff"/></svg><div class="big">Puntería</div><p>Toca las 30 dianas lo más rápido que puedas.</p><button type="button" class="zbtn" id="aimGo">🎯 Empezar</button>`); $('#aimGo').onclick=aimStart; }
function aimStart(){ aimN=0; aimT=[]; zin.innerHTML=''; aim.classList.remove('hidden'); aim.innerHTML='<div class="aimhud" id="hud">Quedan 30</div>'; aimLast=performance.now(); spawn(); }
function spawn(){ const b=zone.getBoundingClientRect(); const t=document.createElement('button'); t.type='button'; t.className='tgt'; t.setAttribute('aria-label','Diana');
  t.style.left=(8+Math.random()*84)+'%'; t.style.top=(14+Math.random()*76)+'%';
  t.addEventListener('pointerdown',e=>{ e.stopPropagation(); const now=performance.now(); aimT.push(now-aimLast); aimLast=now; aimN++; beep(500+aimN*15,40,'triangle',.04); t.remove(); $('#hud').textContent='Quedan '+(30-aimN); if(aimN>=30) aimEnd(); else spawn(); });
  aim.appendChild(t); }
function aimEnd(){ aim.classList.add('hidden'); aim.innerHTML=''; const avg=Math.round(aimT.reduce((a,b)=>a+b,0)/aimT.length); const k='rx-aim'; const pb=+(localStorage.getItem(k)||0); if(!pb||avg<pb) localStorage.setItem(k,avg);
  const txt=`🎯 He hecho ${avg} ms por diana en el test de puntería. ¿Me superas? https://ivanmiazoso.github.io/test-de-reflejos/`;
  set('aim',`<div class="big">${avg} ms</div><p>de media por diana (30 dianas)</p><p>${pb&&avg>=pb?'Tu récord: '+pb+' ms':'🏆 ¡Récord personal!'}</p><button type="button" class="zbtn" id="aimGo">↻ Otra vez</button> <button type="button" class="zbtn w" id="sh2">📤 Compartir</button>`);
  $('#aimGo').onclick=aimStart; $('#sh2').onclick=e=>shareText(txt,e.currentTarget); confetti(['#ffd60a','#ffffff','#ce2636']); window.siteTrack&&siteTrack('aim'); }
$$('.mt button').forEach(b=>b.onclick=()=>{ view=b.dataset.v; $$('.mt button').forEach(x=>x.classList.toggle('on',x===b)); clearTimeout(to); if(view==='r'){ aim.classList.add('hidden'); aim.innerHTML=''; idle(); } else aimIntro(); });
idle();
