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


const P={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]};
const CP={4:'polygon(50% 4%,96% 92%,4% 92%)',8:'polygon(50% 0,100% 50%,50% 100%,0 50%)',10:'polygon(50% 0,96% 38%,80% 96%,20% 96%,4% 38%)',12:'polygon(50% 0,90% 20%,100% 62%,74% 98%,26% 98%,0 62%,10% 20%)',20:'polygon(50% 0,94% 25%,94% 75%,50% 100%,6% 75%,6% 25%)'};
function rnd(n){const a=new Uint32Array(1),lim=Math.floor(4294967296/n)*n;let v;do{crypto.getRandomValues(a);v=a[0];}while(v>=lim);return v%n+1;}
const hist=[],cnt={};let cc=0,cx=0,rot=0;
function dieHTML(v,k){if(k===6){let s='';for(let i=1;i<=9;i++)s+=P[v].includes(i)?'<i></i>':'<span></span>';return '<div class="die rolling" aria-label="'+v+'">'+s+'</div>';}return '<div class="die num rolling" style="--cp:'+CP[k]+'" aria-label="'+v+'">'+v+'</div>';}
function roll(){const n=+$('#n').value,k=+$('#k').value;const r=[];for(let i=0;i<n;i++)r.push(rnd(k));$('#dice').innerHTML=r.map(v=>dieHTML(v,k)).join('');const s=r.reduce((a,b)=>a+b,0);$('#sum').textContent=n>1?r.join(' + ')+' = '+s:'Ha salido '+s;
 [0,90,180].forEach((d,i)=>setTimeout(()=>beep(300+Math.random()*300,30),d));hist.unshift(n+'d'+k+': '+(n>1?s:r[0]));hist.length=Math.min(hist.length,12);$('#hist').innerHTML=hist.map(h=>'<span>'+h+'</span>').join('');
 const key='d'+k;cnt[key]=cnt[key]||{};r.forEach(v=>cnt[key][v]=(cnt[key][v]||0)+1);$('#stats').innerHTML='<div>Veces que ha salido cada número (d'+k+'):</div>'+Array.from({length:k},(_,i)=>'<div>'+(i+1)+': <b>'+(cnt[key][i+1]||0)+'</b></div>').join('');
 if(n>1&&r.every(v=>v===k))confetti(['#f6c453','#e63946','#fff'],80);}
function flip(){const c=rnd(2)===1;rot+=1800+(c?0:180)-(rot%360);$('#coin').style.transform='rotateY('+rot+'deg)';$('#cres').textContent='…';beep(900,40);setTimeout(()=>{c?cc++:cx++;$('#cres').textContent=c?'¡CARA!':'¡CRUZ!';beep(c?660:440,120);$('#cstats').innerHTML='<div>Caras: <b>'+cc+'</b></div><div>Cruces: <b>'+cx+'</b></div><div>Total: <b>'+(cc+cx)+'</b></div>';},1600);}
$('#roll').onclick=roll;$('#flip').onclick=flip;
$$('.tab').forEach(b=>b.onclick=()=>{$$('.tab').forEach(x=>x.classList.toggle('on',x===b));$('#pd').hidden=b.dataset.t!=='d';$('#pm').hidden=b.dataset.t!=='m';});
document.addEventListener('keydown',e=>{if(e.code==='Space'&&e.target.tagName!=='SELECT'&&e.target.tagName!=='BUTTON'){e.preventDefault();$('#pd').hidden?flip():roll();}});
window.__dm={rnd,roll,flip};roll();
