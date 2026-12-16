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


const DEF={d:[25,5,15],li:4,ab:false,ap:false,snd:true,nt:false};
let S=Object.assign({},DEF,JSON.parse(localStorage.getItem('pomo-set')||'{}'));
let mode=0, left=S.d[0]*60, end=null, tick=null, count=+(localStorage.getItem('pomo-cnt-'+new Date().toDateString())||0), cyc=1;
let tasks=JSON.parse(localStorage.getItem('pomo-tasks')||'[]'), cur=+(localStorage.getItem('pomo-cur')||0);
const MSG=['¡A concentrarse!','¡Tómate un respiro!','¡Descanso largo, te lo has ganado!'];
function fmt(s){ return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); }
function setMode(m,auto){ mode=m; stop(); left=S.d[m]*60; document.body.classList.remove('m1','m2'); if(m) document.body.classList.add('m'+m);
  $$('.tabs button').forEach(b=>b.classList.toggle('on',+b.dataset.m===m)); $('#msg').textContent=MSG[m]; draw();
  if(auto&&((m===0&&S.ap)||(m>0&&S.ab))) start(); }
function draw(){ $('#time').textContent=fmt(left); const tot=S.d[mode]*60, f=1-left/tot; $('#bar').style.width=(f*100)+'%';
  const fl=$('#fill'); fl.setAttribute('y',40+160*f); fl.setAttribute('height',160*(1-f));
  const t=tasks[cur]; document.title=(end?fmt(left)+' · ':'')+(mode===0?(t&&!t.done?t.t:'Pomodoro'):'Descanso')+' | Tomatito';
  $('#cyc').textContent='#'+cyc; }
function start(){ if(end) return; end=Date.now()+left*1000; $('#go').textContent='PAUSAR'; $('#go').classList.add('on'); $('#skip').classList.remove('hidden'); document.body.classList.add('running');
  tick=setInterval(()=>{ left=Math.max(0,Math.round((end-Date.now())/1000)); draw(); if(left<=0) done(); },250); beep(880,60,'triangle',.05); }
function stop(){ clearInterval(tick); end=null; $('#go').textContent='EMPEZAR'; $('#go').classList.remove('on'); $('#skip').classList.add('hidden'); document.body.classList.remove('running'); }
function bell(){ if(!S.snd) return; [0,350,700].forEach((d,i)=>setTimeout(()=>{ beep(1046,600,'sine',.12); beep(1568,500,'sine',.05); },d)); }
function done(){ stop(); bell();
  if(mode===0){ count++; localStorage.setItem('pomo-cnt-'+new Date().toDateString(),count); const t=tasks[cur]; if(t&&!t.done){ t.act=(t.act||0)+1; saveT(); }
    confetti(['#ffffff','#ffd166','#3fa34d','#ff8a7a'],80); notify('¡Pomodoro terminado! 🍅','Toca descansar un poco.'); cyc++; setMode(count%S.li===0?2:1,true); }
  else { notify('¡Se acabó el descanso!','Vuelta al trabajo 💪'); setMode(0,true); } renderT(); window.siteTrack&&siteTrack('done'); }
function notify(t,b){ try{ if(S.nt&&'Notification' in window&&Notification.permission==='granted') new Notification(t,{body:b}); }catch(e){} }
$('#go').onclick=()=>{ end?stop():start(); };
$('#skip').onclick=()=>{ left=0; done(); };
$$('.tabs button').forEach(b=>b.onclick=()=>{ if(end&&!confirm('El temporizador está en marcha. ¿Cambiar de modo?')) return; setMode(+b.dataset.m); });
document.addEventListener('keydown',e=>{ if(e.code==='Space'&&!/INPUT|TEXTAREA|BUTTON/.test(document.activeElement.tagName)){ e.preventDefault(); $('#go').click(); } });
function saveT(){ localStorage.setItem('pomo-tasks',JSON.stringify(tasks)); localStorage.setItem('pomo-cur',cur); }
function renderT(){ $('#tl').innerHTML=tasks.map((t,i)=>`<li class="${i===cur?'cur':''} ${t.done?'done':''}" data-i="${i}"><button type="button" class="ckb" aria-label="Completar">✓</button><span class="tt"></span><span class="pc">${t.act||0}/${t.est}</span><button type="button" class="del" aria-label="Borrar">×</button></li>`).join('');
  $$('#tl li').forEach(li=>{ const i=+li.dataset.i; li.querySelector('.tt').textContent=tasks[i].t;
    li.onclick=e=>{ if(e.target.closest('.ckb')){ tasks[i].done=!tasks[i].done; if(tasks[i].done) beep(1200,80,'triangle'); } else if(e.target.closest('.del')){ tasks.splice(i,1); if(cur>=tasks.length) cur=0; } else cur=i; saveT(); renderT(); draw(); }; });
  const est=tasks.filter(t=>!t.done).reduce((a,t)=>a+Math.max(0,t.est-(t.act||0)),0); const fin=new Date(Date.now()+est*(S.d[0]+S.d[1])*60000);
  $('#sum').innerHTML=`🍅 Hoy llevas <b>${count}</b> pomodoro${count===1?'':'s'}`+(est?` · Te quedan ${est} → terminarías hacia las <b>${fin.toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'})}</b>`:'');
  $('#today').textContent=new Date().toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'short'}); }
$('#tf').onsubmit=e=>{ e.preventDefault(); const v=$('#tin').value.trim(); if(!v) return; tasks.push({t:v,est:Math.max(1,+$('#test').value||1),act:0,done:false}); if(tasks.length===1) cur=0; $('#tin').value=''; $('#test').value=1; saveT(); renderT(); draw(); };
// ruido suave (ruido marrón generado, sin descargas)
let noise=null; $('#noiseB').onclick=()=>{ const b=$('#noiseB'); try{
  if(noise){ noise.stop(); noise=null; b.setAttribute('aria-pressed','false'); return; }
  _ac=_ac||new (window.AudioContext||window.webkitAudioContext)(); const len=_ac.sampleRate*4, buf=_ac.createBuffer(1,len,_ac.sampleRate), d=buf.getChannelData(0); let last=0;
  for(let i=0;i<len;i++){ const w=Math.random()*2-1; last=(last+0.02*w)/1.02; d[i]=last*3.2; }
  const src=_ac.createBufferSource(); src.buffer=buf; src.loop=true; const g=_ac.createGain(); g.gain.value=.25; const f=_ac.createBiquadFilter(); f.type='lowpass'; f.frequency.value=900; src.connect(f); f.connect(g); g.connect(_ac.destination); src.start(); noise=src; b.setAttribute('aria-pressed','true'); }catch(e){} };
// ajustes
const set=$('#set');
$('#setB').onclick=()=>{ [0,1,2].forEach(i=>$('#s'+i).value=S.d[i]); $('#s3').value=S.li; $('#s4').checked=S.ab; $('#s5').checked=S.ap; $('#s6').checked=S.snd; $('#s7').checked=S.nt; set.classList.remove('hidden'); };
set.addEventListener('click',e=>{ if(e.target===set||e.target.hasAttribute('data-close')) set.classList.add('hidden'); });
$('#sf').onsubmit=e=>{ e.preventDefault(); S.d=[0,1,2].map(i=>Math.max(1,+$('#s'+i).value||DEF.d[i])); S.li=Math.max(2,+$('#s3').value||4); S.ab=$('#s4').checked; S.ap=$('#s5').checked; S.snd=$('#s6').checked; S.nt=$('#s7').checked;
  if(S.nt&&'Notification' in window&&Notification.permission==='default') Notification.requestPermission();
  localStorage.setItem('pomo-set',JSON.stringify(S)); set.classList.add('hidden'); if(!end){ left=S.d[mode]*60; } draw(); renderT(); };
if(!tasks.length){ tasks=[{t:'Repasar el tema 1',est:2,act:0,done:false}]; }
setMode(0); renderT();
