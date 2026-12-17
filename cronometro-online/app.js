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


const f2=n=>String(n).padStart(2,'0');
function fmt(ms){const cs=Math.floor(ms/10)%100,s=Math.floor(ms/1000)%60,m=Math.floor(ms/60000)%60,h=Math.floor(ms/3600000);return (h?h+':'+f2(m):f2(m))+':'+f2(s)+'<small>,'+f2(cs)+'</small>';}
const plain=ms=>fmt(ms).replace(/<\/?small>/g,'');
let run=0,t0=0,acc=0,laps=[],lastLap=0;
const now=()=>performance.now(),el=()=>acc+(run?now()-t0:0);
function tick(){$('#disp').innerHTML=fmt(el());if(run)requestAnimationFrame(tick);}
function ss(){if(run){acc+=now()-t0;run=0;}else{t0=now();run=1;requestAnimationFrame(tick);}$('#ss').textContent=run?'⏸ Pausar':'▶ Seguir';$('#ss').classList.toggle('pause',!!run);$('#lap').disabled=!run;beep(run?880:440,60);}
function lap(){if(!run)return;const e=el();laps.push({p:e-lastLap,t:e});lastLap=e;drawLaps();beep(1200,40);}
function drawLaps(){const ps=laps.map(l=>l.p),mn=Math.min(...ps),mx=Math.max(...ps);$('#laps tbody').innerHTML=laps.map((l,i)=>'<tr class="'+(laps.length>2&&l.p===mn?'best':laps.length>2&&l.p===mx?'worst':'')+'"><td>'+(i+1)+'</td><td>'+plain(l.p)+'</td><td>'+plain(l.t)+'</td></tr>').reverse().join('');}
function rs(){run=0;acc=0;laps=[];lastLap=0;$('#disp').innerHTML=fmt(0);$('#ss').textContent='▶ Iniciar';$('#ss').classList.remove('pause');$('#lap').disabled=true;drawLaps();}
$('#ss').onclick=ss;$('#lap').onclick=lap;$('#rs').onclick=rs;
let arun=0,aend=0,arem=300000,aiv=null;
function afmt(ms){const s=Math.ceil(ms/1000),m=Math.floor(s/60);return f2(m)+':'+f2(s%60);}
function aset(){if(arun)return;arem=(Math.max(0,+$('#am').value||0)*60+Math.min(59,Math.max(0,+$('#as').value||0)))*1000;$('#adisp').textContent=afmt(arem);$('#adisp').classList.remove('end');}
function atick(){const r=aend-now();if(r<=0){clearInterval(aiv);arun=0;arem=0;$('#adisp').textContent='00:00';$('#adisp').classList.add('end');$('#ass').textContent='▶ Iniciar';$('#ass').classList.remove('pause');[0,400,800,1200,1600].forEach(d=>setTimeout(()=>beep(990,250),d));confetti(['#ffb000','#22c55e','#ffffff'],70);return;}$('#adisp').textContent=afmt(r);}
function ass(){if(arun){arem=aend-now();clearInterval(aiv);arun=0;}else{if(arem<=0)aset();if(arem<=0)return;aend=now()+arem;arun=1;$('#adisp').classList.remove('end');aiv=setInterval(atick,100);atick();}$('#ass').textContent=arun?'⏸ Pausar':'▶ Seguir';$('#ass').classList.toggle('pause',!!arun);beep(arun?880:440,60);}
function ars(){clearInterval(aiv);arun=0;aset();$('#ass').textContent='▶ Iniciar';$('#ass').classList.remove('pause');}
$('#am').oninput=aset;$('#as').oninput=aset;$('#ass').onclick=ass;$('#ars').onclick=ars;
$$('.quick button').forEach(b=>b.onclick=()=>{if(arun)ars();const q=+b.dataset.q;$('#am').value=Math.floor(q/60);$('#as').value=q%60;aset();beep(660,40);});
$$('.tab').forEach(b=>b.onclick=()=>{$$('.tab').forEach(x=>x.classList.toggle('on',x===b));$('#bc').hidden=b.dataset.t!=='c';$('#ba').hidden=b.dataset.t!=='a';});
document.addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const c=!$('#bc').hidden;if(e.code==='Space'){e.preventDefault();c?ss():ass();}else if(e.code==='KeyV'&&c)lap();else if(e.code==='KeyR'){c?rs():ars();}});
window.__cr={el,ss,lap,rs,ass,aset,fmt:plain};
