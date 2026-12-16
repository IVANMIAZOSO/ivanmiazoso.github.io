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


const fmt=n=>n.toLocaleString('es-ES'); const pad=n=>String(n).padStart(5,'0');
let dec=1; const num=$('#num');
function setDec(v){ dec=Math.max(1,Math.min(10,v)); $('#dec').textContent=dec; $('#pl').textContent=dec>1?'s':''; }
$('#plus').onclick=()=>setDec(dec+1); $('#minus').onclick=()=>setDec(dec-1);
num.addEventListener('input',()=>{ num.value=num.value.replace(/\D/g,'').slice(0,5); });
$('#rand').onclick=()=>{ let k=0; const t=setInterval(()=>{ num.value=pad(Math.floor(Math.random()*1e5)); if(++k>12){clearInterval(t); beep(880,140);} else beep(300+k*40,30,'square',.03); },60); };
num.value=localStorage.getItem('lot-num')||pad(Math.floor(Math.random()*1e5));
function myNum(){ let v=num.value.replace(/\D/g,''); if(!v){ v=pad(Math.floor(Math.random()*1e5)); } v=pad(+v); num.value=v; localStorage.setItem('lot-num',v); return +v; }
function draw(){ const u=new Set(); const p=()=>{ let n; do{ n=Math.floor(Math.random()*1e5);}while(u.has(n)); u.add(n); return n; };
  return {g:p(),s:p(),t:p(),c:[p(),p()],q:[p(),p(),p(),p(),p(),p(),p(),p()]}; }
const PED=1794/99987;
function prize(n,D){ const L=[]; const add=(v,l)=>L.push([v,l]);
  if(n===D.g) add(400000,'El Gordo'); else if(n===D.s) add(125000,'Segundo premio'); else if(n===D.t) add(50000,'Tercer premio');
  else if(D.c.includes(n)) add(20000,'Cuarto premio'); else if(D.q.includes(n)) add(6000,'Quinto premio'); else if(Math.random()<PED) add(100,'Pedrea');
  const near=(p)=>n===(p+1)%1e5||n===(p+99999)%1e5;
  if(near(D.g)) add(2000,'Aproximación al Gordo'); if(near(D.s)) add(1250,'Aproximación al segundo'); if(near(D.t)) add(960,'Aproximación al tercero');
  [[D.g,'del Gordo'],[D.s,'del segundo'],[D.t,'del tercero'],[D.c[0],'de un cuarto'],[D.c[1],'de un cuarto']].forEach(([p,l])=>{ if(n!==p&&Math.floor(n/100)===Math.floor(p/100)) add(100,'Centena '+l); });
  [[D.g,'del Gordo'],[D.s,'del segundo'],[D.t,'del tercero']].forEach(([p,l])=>{ if(n!==p&&n%100===p%100) add(100,'Terminación '+l); });
  if(n!==D.g&&n%10===D.g%10) add(20,'Reintegro');
  return L; }
const net=v=>v>40000?v-0.2*(v-40000):v;
function era(y){ if(y>=1812) return 'Ya existía el sorteo: la Lotería de Navidad se celebra desde 1812.';
  if(y>=1492) return 'Más o menos cuando Colón llegaba a América. Aún no existía la Lotería de Navidad.';
  if(y>=476) return 'En plena Edad Media: castillos, juglares… y ni rastro de décimos.';
  if(y>=-3000) return 'En la Edad Antigua. Ni Teatro Real, ni niños de San Ildefonso.';
  if(y>=-10000) return 'En el Neolítico: los primeros agricultores… sin bombo.';
  return 'En el Paleolítico. Tendrías que haber empezado a jugar en la época de las cavernas.'; }
const out=$('#out');
$('#goYear').onclick=()=>{ const n=myNum(); const D=draw(); const L=prize(n,D); const tot=L.reduce((a,b)=>a+b[0],0);
  const bl=[['g','El Gordo',D.g],['','2º premio',D.s],['','3er premio',D.t],['','4º premio',D.c[0]],['','4º premio',D.c[1]]];
  out.innerHTML='<h2>🎡 Sorteo simulado</h2><div class="drawn">'+bl.map((b,i)=>`<div class="dball ${b[0]}" style="animation-delay:${i*.35}s"><b>${pad(b[2])}</b><small>${b[1]}</small></div>`).join('')+'</div>'
   +`<p class="tiny" style="color:#6e4a33">Además salen 8 quintos: ${D.q.map(pad).join(', ')} y 1.794 números de la pedrea.</p>`
   +`<div class="verdict ${tot>=6000?'win':''}" id="vd" style="opacity:0;transition:opacity .4s">Tu número <b>${pad(n)}</b>: `+(L.length?L.map(x=>x[1]+' ('+fmt(x[0])+' €)').join(' + ')+`<br>Total con ${dec} décimo${dec>1?'s':''}: <b>${fmt(tot*dec)} €</b> (neto ${fmt(Math.round(L.reduce((a,b)=>a+net(b[0]),0)*dec))} €)`:'no tiene premio este año. ¡Otra vez será!')+'</div>'
   +`<div class="row"><button type="button" id="again">🔁 Otro sorteo</button></div>`;
  out.classList.remove('hidden'); out.scrollIntoView({behavior:'smooth',block:'start'});
  bl.forEach((b,i)=>setTimeout(()=>beep(520+i*90,110,'triangle'),i*350));
  setTimeout(()=>{ $('#vd').style.opacity=1; if(tot>=6000) confetti(['#f2c94c','#ffffff','#b0122a','#ffe07a']); },bl.length*350+200);
  $('#again').onclick=()=>$('#goYear').click(); window.siteTrack&&siteTrack('year'); };
$('#goGordo').onclick=()=>{ const n=myNum(); let y=0, won=0, wonNet=0, C={};
  const t0=performance.now();
  while(true){ y++; const D=draw(); const L=prize(n,D); let g=false;
    L.forEach(([v,l])=>{ won+=v; wonNet+=net(v); const k=l.replace(/ del .*| de un .*/,''); C[k]=(C[k]||0)+1; if(l==='El Gordo') g=true; });
    if(g||y>3e6) break; }
  const spent=y*20*dec; const startY=2026-y+1;
  const cats=['El Gordo','Segundo premio','Tercer premio','Cuarto premio','Quinto premio','Aproximación al Gordo','Aproximación al segundo','Aproximación al tercero','Pedrea','Centena','Terminación','Reintegro'];
  out.innerHTML=`<h2>⏩ ¡Por fin! Tu ${pad(n)} es el Gordo…</h2><p style="text-align:center;margin:.2rem 0">…después de jugar</p><div class="yearbig" id="yb">0</div><p style="text-align:center;font-weight:800;margin:0">años seguidos</p>
   <p class="era">Si quisieras cobrarlo este 22 de diciembre, tendrías que haber empezado a jugar en el año <b>${startY<0?fmt(-startY)+' a. C.':fmt(startY)}</b> · ${era(startY)}</p>
   <div class="stats"><div class="stat"><b>${fmt(spent)} €</b><span>gastados (${dec}×20 € al año)</span></div>
   <div class="stat"><b>${fmt(won*dec)} €</b><span>ganados en total (bruto)</span></div>
   <div class="stat"><b>${fmt(Math.round(wonNet*dec))} €</b><span>ganados tras Hacienda</span></div>
   <div class="stat"><b style="color:${wonNet*dec-spent>=0?'#1f7a3a':'#b0122a'}">${(wonNet*dec-spent>=0?'+':'')+fmt(Math.round(wonNet*dec-spent))} €</b><span>balance final</span></div></div>
   <table class="brk"><tbody>${cats.filter(k=>C[k]).map(k=>`<tr><td>${k}</td><td>${fmt(C[k])} ${C[k]===1?'vez':'veces'}</td></tr>`).join('')}</tbody></table>
   <p class="tiny" style="color:#6e4a33">Simulación al azar en tu navegador con los premios de 2026 por décimo. Cada vez saldrá un resultado distinto: la probabilidad del Gordo es 1 entre 100.000 por décimo y año.</p>
   <div class="row"><button type="button" id="again2">🔁 Volver a simular</button><button type="button" id="shr">📤 Compartir</button><a class="wa" id="wa" target="_blank" rel="noopener">WhatsApp</a></div>`;
  out.classList.remove('hidden'); out.scrollIntoView({behavior:'smooth',block:'start'});
  const yb=$('#yb'); const T=1600; const s=performance.now();
  (function f(now){ const k=Math.min(1,(now-s)/T); yb.textContent=fmt(Math.round(y*(1-Math.pow(1-k,3)))); if(k<1) requestAnimationFrame(f); else { confetti(['#f2c94c','#ffffff','#b0122a','#ffe07a'],180); beep(988,200,'triangle'); setTimeout(()=>beep(1318,300,'triangle'),180);} })(s);
  const txt=`🎟️ Con el ${pad(n)} me tocaría el Gordo de Navidad dentro de ${fmt(y)} años (habría gastado ${fmt(spent)} €). ¿Y a ti? https://ivanmiazoso.github.io/simulador-loteria-navidad/`;
  $('#shr').onclick=e=>shareText(txt,e.currentTarget); $('#wa').href=waLink(txt); $('#again2').onclick=()=>$('#goGordo').click(); window.siteTrack&&siteTrack('gordo'); };
