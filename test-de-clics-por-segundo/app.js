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


const fx=(n,d)=>n.toFixed(d).replace('.',',');
let dur=10,st=0,t0=0,n=0,hits=[],iv=null,lock=0;
const recs=()=>{try{return JSON.parse(localStorage.getItem('cps-recs')||'{}');}catch(e){return {};}};
function showRec(){const r=recs()[dur];$('#rec').textContent=r?fx(r,1):'—';try{$('#runs').textContent=localStorage.getItem('cps-runs')||'0';}catch(e){}}
function reset(){clearInterval(iv);st=0;n=0;hits=[];$('#tm').textContent=fx(dur,1);$('#ck').textContent='0';$('#cps').textContent='0,0';$('#padt').textContent='Haz clic o toca para empezar';$('#pad').className='pad';$('#res').hidden=true;$$('.modes button').forEach(b=>b.disabled=false);showRec();}
function tick(){const e=(performance.now()-t0)/1000,l=Math.max(0,dur-e);$('#tm').textContent=fx(l,1);$('#cps').textContent=fx(e>0.05?n/Math.min(e,dur):0,1);if(l<=0)finish();}
function hit(ev){if(lock||st===2)return;if(st===0){st=1;t0=performance.now();iv=setInterval(tick,50);$('#pad').classList.add('go');$('#padt').textContent='¡Sigue!';$$('.modes button').forEach(b=>b.disabled=true);}
 const e=(performance.now()-t0)/1000;if(e>dur)return;n++;hits.push(e);$('#ck').textContent=n;beep(500+Math.min(n,60)*8,18);
 const p=$('#pad');p.classList.add('hit');setTimeout(()=>p.classList.remove('hit'),60);if(ev&&ev.clientX!=null){const r=p.getBoundingClientRect(),s=document.createElement('i');s.className='rp';s.style.left=(ev.clientX-r.left)+'px';s.style.top=(ev.clientY-r.top)+'px';p.appendChild(s);setTimeout(()=>s.remove(),500);}}
function finish(){clearInterval(iv);st=2;lock=1;setTimeout(()=>lock=0,700);const cps=n/dur;$('#tm').textContent='0,0';$('#cps').textContent=fx(cps,1);$('#pad').className='pad done';$('#padt').textContent='¡Tiempo!';const R=recs(),old=R[dur]||0,isRec=cps>old;if(isRec){R[dur]=cps;try{localStorage.setItem('cps-recs',JSON.stringify(R));}catch(e){}}try{localStorage.setItem('cps-runs',String((+localStorage.getItem('cps-runs')||0)+1));}catch(e){}showRec();
 $('#rt').textContent=fx(cps,2)+' clics por segundo';$('#rp').textContent=n+' clics en '+dur+' s'+(isRec&&n?' · ¡Nuevo récord!':old?' · Récord: '+fx(old,1)+' CPS':'');$('#res').hidden=false;$$('.modes button').forEach(b=>b.disabled=false);chart();if(isRec&&n)confetti(['#2ec4b6','#ff5d5d','#14213d'],60);beep(isRec?990:660,150);}
function chart(){const c=$('#ch'),x=c.getContext('2d'),W=c.width,H=c.height,secs=Math.max(1,Math.ceil(dur)),b=Array(secs).fill(0);hits.forEach(h=>{b[Math.min(secs-1,Math.floor(h))]++;});const mx=Math.max(1,...b);x.clearRect(0,0,W,H);x.strokeStyle='#d5dfd0';x.lineWidth=1;for(let i=1;i<4;i++){x.beginPath();x.moveTo(0,H*i/4);x.lineTo(W,H*i/4);x.stroke();}const bw=W/secs;b.forEach((v,i)=>{const h=(v/mx)*(H-34);x.fillStyle=i%2?'#2ec4b6':'#20a89b';x.fillRect(i*bw+bw*.15,H-18-h,bw*.7,h);if(secs<=30){x.fillStyle='#14213d';x.font='bold 14px Space Mono,monospace';x.textAlign='center';x.fillText(v,i*bw+bw/2,H-22-h);}});x.fillStyle='#5c6b80';x.font='12px Space Grotesk,sans-serif';x.textAlign='left';x.fillText('clics en cada segundo',6,H-4);}
$('#pad').addEventListener('pointerdown',e=>{e.preventDefault();hit(e);});
document.addEventListener('keydown',e=>{if(e.code==='Space'&&e.target.tagName!=='INPUT'){e.preventDefault();if(!e.repeat)hit(null);}});
$$('.modes button').forEach(b=>b.onclick=()=>{if(st===1)return;dur=+b.dataset.s;$$('.modes button').forEach(x=>x.classList.toggle('on',x===b));reset();});
$('#again').onclick=reset;$('#clr').onclick=()=>{try{localStorage.removeItem('cps-recs');}catch(e){}showRec();$('#rp').textContent='Récords borrados';};
reset();
window.__cps={hit,get n(){return n;},get st(){return st;},setDur:d=>{dur=d;$$('.modes button').forEach(x=>x.classList.toggle('on',+x.dataset.s===d));reset();},finish};
