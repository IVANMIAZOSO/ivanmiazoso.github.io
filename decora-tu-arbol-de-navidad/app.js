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


const NS='http://www.w3.org/2000/svg', sc=$('#sc'), items=$('#items');
let S={it:[],tree:0,top:'star',bg:0,lt:true,sn:true,msg:'¡Feliz Navidad!'}, sel=-1;
const SKY=['url(#sky0)','url(#sky1)','url(#sky2)'], TR=['url(#tr0)','url(#tr1)','url(#tr2)'];
function pt(e){ const p=sc.createSVGPoint(); p.x=e.clientX; p.y=e.clientY; return p.matrixTransform(sc.getScreenCTM().inverse()); }
function inTree(x,y){ const tiers=[[78,215,200,68],[140,318,200,100],[210,410,200,130]]; return tiers.some(([t,b,cx,hw])=>y>t+18&&y<b-8&&Math.abs(x-cx)<(y-t)/(b-t)*hw*1.0); }
function randSpot(gift){ if(gift) return {x:120+Math.random()*160,y:418+Math.random()*12}; for(let i=0;i<200;i++){ const x=90+Math.random()*220, y=100+Math.random()*290; if(inTree(x,y)) return {x,y}; } return {x:200,y:300}; }
function render(){ items.innerHTML=''; S.it.forEach((o,i)=>{ const u=document.createElementNS(NS,'use'); u.setAttribute('href','#o-'+o.k); u.setAttribute('transform',`translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) scale(${o.s})`); u.dataset.i=i; if(i===sel) u.setAttribute('class','sel'); items.appendChild(u); });
  $('#selbar').classList.toggle('hidden',sel<0); }
function scene(){ $('#sky').setAttribute('fill',SKY[S.bg]); ['t1','t2','t3'].forEach(id=>$('#'+id).setAttribute('fill',TR[S.tree])); $('#topper').setAttribute('href','#t-'+S.top);
  $('#garland').setAttribute('stroke',S.tree===2?'#fff':'#ffd23f');
  const bd=$('#bgdeco'); bd.innerHTML=S.bg===0?'<circle cx="335" cy="70" r="26" fill="#fff8d6"/><circle cx="347" cy="62" r="24" fill="#0b1a3a"/>'+Array.from({length:22},(_, i)=>`<circle cx="${(i*73)%400}" cy="${(i*41)%180+10}" r="${i%3?1:1.8}" fill="#fff" opacity=".8"/>`).join('')
   :S.bg===1?'<rect x="0" y="0" width="400" height="430" fill="url(#sky1)"/><rect x="20" y="40" width="90" height="120" rx="6" fill="#2b4a7a" stroke="#d9b38c" stroke-width="6"/><path d="M65 40v120M20 100h90" stroke="#d9b38c" stroke-width="4"/><rect x="290" y="300" width="100" height="130" fill="#8b5a3c"/><rect x="305" y="340" width="70" height="90" fill="#2a1a12"/><path d="M318 430c4-30 18-30 22-60 6 25 20 30 22 60z" fill="#ff8c1a"/><path d="M328 430c3-18 10-20 12-36 4 16 10 20 12 36z" fill="#ffd23f"/>'
   :'<circle cx="80" cy="330" r="60" fill="#ffd27d" opacity=".8"/>'+'<path d="M0 380 60 320 110 360 170 300 240 370 300 320 400 380V430H0Z" fill="#5b3a8a" opacity=".6"/>';
  // luces
  const L=$('#lights'); L.innerHTML=''; if(S.lt){ const cols=['#ff4d5e','#ffd23f','#5ab4ff','#5ee08a','#ff9ff3']; const paths=[[146,186,200,214,258,180],[118,280,200,318,286,270],[92,370,200,410,312,360]]; let k=0;
    paths.forEach(([x0,y0,cx,cy,x1,y1])=>{ for(let t=0;t<=1.0001;t+=1/9){ const x=(1-t)*(1-t)*x0+2*(1-t)*t*cx+t*t*x1, y=(1-t)*(1-t)*y0+2*(1-t)*t*cy+t*t*y1+3; const c=cols[k%cols.length];
      L.insertAdjacentHTML('beforeend',`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.2" fill="${c}" style="filter:drop-shadow(0 0 4px ${c});animation:blinkL ${1+(k%3)*.4}s ${-(k%5)*.3}s infinite"/>`); k++; } }); }
  const sn=$('#snow'); sn.innerHTML=''; if(S.sn){ for(let i=0;i<45;i++){ const x=(i*89)%400, d=6+(i%7)*1.3, r=1.2+(i%4)*.7; sn.insertAdjacentHTML('beforeend',`<circle cx="${x}" cy="-10" r="${r}" fill="#fff" opacity=".85"><animate attributeName="cy" values="-10;510" dur="${d}s" begin="${-(i*0.37)%d}s" repeatCount="indefinite"/><animate attributeName="cx" values="${x};${x+12};${x}" dur="${d/2}s" repeatCount="indefinite"/></circle>`); } }
  $('#msgT').textContent=S.msg; $('#banner').style.display=S.msg?'':'none';
  $$('#treeC button').forEach(b=>b.classList.toggle('on',+b.dataset.v===S.tree)); $$('#bgC button').forEach(b=>b.classList.toggle('on',+b.dataset.v===S.bg)); $$('#topC button').forEach(b=>b.classList.toggle('on',b.dataset.v===S.top));
  $('#lt').checked=S.lt; $('#sn').checked=S.sn; $('#msg').value=S.msg; save(); }
function save(){ try{ localStorage.setItem('arbol',JSON.stringify(S)); }catch(e){} }
function add(k,x,y){ const gift=k.startsWith('gift'); const p=(x==null)?randSpot(gift):{x,y}; S.it.push({k,x:p.x,y:p.y,s:gift?1.2:1}); sel=S.it.length-1; render(); save(); beep(700+Math.random()*400,70,'triangle',.05); }
// arrastre
let drag=null;
items.addEventListener('pointerdown',e=>{ const u=e.target.closest('use'); if(!u) return; e.preventDefault(); sel=+u.dataset.i; const p=pt(e); const o=S.it[sel]; drag={dx:p.x-o.x,dy:p.y-o.y}; try{sc.setPointerCapture(e.pointerId);}catch(_){} render(); });
sc.addEventListener('pointermove',e=>{ if(!drag||sel<0) return; const p=pt(e); const o=S.it[sel]; o.x=Math.max(10,Math.min(390,p.x-drag.dx)); o.y=Math.max(10,Math.min(490,p.y-drag.dy)); const u=items.children[sel]; u&&u.setAttribute('transform',`translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) scale(${o.s})`); });
sc.addEventListener('pointerup',()=>{ if(drag){ drag=null; save(); } });
sc.addEventListener('pointerdown',e=>{ if(!e.target.closest('#items use')){ sel=-1; render(); } });
// paleta: toque = añadir; arrastre = soltar en el árbol
$$('.orn').forEach(b=>{ let st=null, ghost=null;
  b.addEventListener('pointerdown',e=>{ st={x:e.clientX,y:e.clientY}; try{b.setPointerCapture(e.pointerId);}catch(_){} });
  b.addEventListener('pointermove',e=>{ if(!st) return; if(!ghost&&Math.hypot(e.clientX-st.x,e.clientY-st.y)>8){ ghost=b.cloneNode(true); Object.assign(ghost.style,{position:'fixed',width:'56px',height:'56px',pointerEvents:'none',zIndex:99,opacity:.9}); document.body.appendChild(ghost); }
    if(ghost){ ghost.style.left=(e.clientX-28)+'px'; ghost.style.top=(e.clientY-28)+'px'; } });
  b.addEventListener('pointerup',e=>{ if(ghost){ ghost.remove(); ghost=null; const r=sc.getBoundingClientRect(); if(e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom){ const p=pt(e); add(b.dataset.k,p.x,p.y); } } else if(st) add(b.dataset.k); st=null; });
  b.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); add(b.dataset.k); } }); });
$('#bigger').onclick=()=>{ if(sel>=0){ S.it[sel].s=Math.min(2.6,S.it[sel].s*1.18); render(); save(); } };
$('#smaller').onclick=()=>{ if(sel>=0){ S.it[sel].s=Math.max(.5,S.it[sel].s/1.18); render(); save(); } };
$('#del').onclick=()=>{ if(sel>=0){ S.it.splice(sel,1); sel=-1; render(); save(); } };
$('#dup').onclick=()=>{ if(sel>=0){ const o=S.it[sel]; S.it.push({...o,x:o.x+18,y:o.y+12}); sel=S.it.length-1; render(); save(); } };
document.addEventListener('keydown',e=>{ if((e.key==='Delete'||e.key==='Backspace')&&sel>=0&&document.activeElement.tagName!=='INPUT'){ $('#del').click(); } });
$$('#treeC button').forEach(b=>b.onclick=()=>{ S.tree=+b.dataset.v; scene(); });
$$('#bgC button').forEach(b=>b.onclick=()=>{ S.bg=+b.dataset.v; scene(); });
$$('#topC button').forEach(b=>b.onclick=()=>{ S.top=b.dataset.v; scene(); });
$('#lt').onchange=e=>{ S.lt=e.target.checked; scene(); }; $('#sn').onchange=e=>{ S.sn=e.target.checked; scene(); };
$('#msg').oninput=e=>{ S.msg=e.target.value; $('#msgT').textContent=S.msg; $('#banner').style.display=S.msg?'':'none'; save(); };
$('#clr').onclick=()=>{ if(S.it.length&&!confirm('¿Quitar todos los adornos?')) return; S.it=[]; sel=-1; render(); save(); };
$('#auto').onclick=()=>{ const ks=['ball-red','ball-gold','ball-blue','ball-silver','cane','bell','star','bow','ginger','heart','flake','ball-purple','ball-green']; S.it=S.it.filter(o=>o.k.startsWith('gift'));
  for(let i=0;i<16;i++){ const p=randSpot(false); S.it.push({k:ks[i%ks.length],x:p.x,y:p.y,s:.9+Math.random()*.3}); } ['gift-red','gift-blue','gift-green'].forEach((k,i)=>S.it.push({k,x:140+i*60,y:422,s:1.3}));
  sel=-1; render(); save(); confetti(['#ffd23f','#e11d48','#22c55e','#fff']); };
// exportar PNG
$('#dl').onclick=async()=>{ sel=-1; render(); const clone=sc.cloneNode(true); clone.querySelectorAll('animate').forEach(a=>a.remove()); clone.querySelectorAll('#snow circle').forEach((c,i)=>c.setAttribute('cy',(i*53)%480+10));
  clone.querySelectorAll('#lights circle').forEach(c=>{ c.removeAttribute('style'); }); clone.setAttribute('width',1200); clone.setAttribute('height',1500);
  const xml=new XMLSerializer().serializeToString(clone); const img=new Image(); img.onload=()=>{ const cv=document.createElement('canvas'); cv.width=1200; cv.height=1500; const x=cv.getContext('2d'); x.drawImage(img,0,0,1200,1500);
    x.fillStyle='rgba(255,255,255,.7)'; x.font='bold 22px sans-serif'; x.textAlign='right'; x.fillText('ivanmiazoso.github.io/decora-tu-arbol-de-navidad',1185,1490);
    cv.toBlob(b=>{ const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download='mi-arbol-de-navidad.png'; document.body.appendChild(a); a.click(); a.remove(); window.siteTrack&&siteTrack('download'); }); };
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml); };
// compartir enlace con el árbol dentro
function enc(){ const o={t:S.tree,p:S.top,b:S.bg,l:S.lt?1:0,n:S.sn?1:0,m:S.msg,i:S.it.map(o=>[o.k,Math.round(o.x),Math.round(o.y),Math.round(o.s*100)])}; return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); }
function dec(h){ try{ const o=JSON.parse(decodeURIComponent(escape(atob(h.replace(/-/g,'+').replace(/_/g,'/'))))); return {tree:o.t|0,top:o.p||'star',bg:o.b|0,lt:!!o.l,sn:!!o.n,msg:(o.m||'').slice(0,28),it:(o.i||[]).slice(0,120).map(a=>({k:String(a[0]).replace(/[^a-z-]/g,''),x:+a[1],y:+a[2],s:(+a[3]||100)/100}))}; }catch(e){ return null; } }
$('#sh').onclick=e=>{ const u=location.origin+location.pathname+'#a='+enc(); shareText('🎄 Mira el árbol de Navidad que he decorado y decora el tuyo: '+u,e.currentTarget); window.siteTrack&&siteTrack('share'); };
const fromHash=location.hash.startsWith('#a=')?dec(location.hash.slice(3)):null;
if(fromHash) S=Object.assign(S,fromHash); else { try{ const s=JSON.parse(localStorage.getItem('arbol')||'null'); if(s) S=Object.assign(S,s); }catch(e){} }
if(!S.it.length&&!fromHash){ S.it=[{k:'ball-red',x:170,y:250,s:1},{k:'ball-gold',x:235,y:300,s:1},{k:'cane',x:200,y:180,s:1},{k:'gift-red',x:160,y:424,s:1.3},{k:'gift-blue',x:240,y:426,s:1.2}]; }
scene(); render();
