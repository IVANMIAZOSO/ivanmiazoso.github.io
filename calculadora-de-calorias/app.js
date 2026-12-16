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


const ACT=[[1.2,'🛋️','Sedentario','Trabajo sentado, casi sin ejercicio'],[1.375,'🚶','Ligero','Ejercicio 1-3 días/semana'],[1.55,'🏃','Moderado','Ejercicio 3-5 días/semana'],[1.725,'🏋️','Activo','Ejercicio intenso 6-7 días'],[1.9,'⚡','Muy activo','Trabajo físico + entreno diario']];
const GOAL=[[-0.2,'🔥','Perder rápido','−20 %'],[-0.1,'📉','Perder suave','−10 %'],[0,'⚖️','Mantener','= gasto'],[0.1,'💪','Ganar músculo','+10 %']];
const MX={bal:{f:.25},low:{f:.40},hi:{f:.20}};
$('#acts').innerHTML=ACT.map((a,i)=>`<label><input type="radio" name="ac" value="${i}" ${i===1?'checked':''}><span><em>${a[1]}</em><div><b>${a[2]}</b><i>${a[3]}</i></div></span></label>`).join('');
$('#goals').innerHTML=GOAL.map((g,i)=>`<label><input type="radio" name="gl" value="${i}" ${i===1?'checked':''}><span><em>${g[1]}</em><div><b>${g[2]}</b><i>${g[3]}</i></div></span></label>`).join('');
try{ const s=JSON.parse(localStorage.getItem('kcal-in')||'null'); if(s){ ['age','ht','wt'].forEach(k=>{ if(s[k]) $('#'+k).value=s[k]; }); if(s.sx) $(`input[name=sx][value=${s.sx}]`).checked=true; if(s.ac!=null) $(`input[name=ac][value="${s.ac}"]`).checked=true; if(s.gl!=null) $(`input[name=gl][value="${s.gl}"]`).checked=true; if(s.mx) $('#mx').value=s.mx; } }catch(e){}
const fmt=n=>Math.round(n).toLocaleString('es-ES');
function anim(el,to){ const from=+(el.dataset.v||0),t0=performance.now(); el.dataset.v=to; (function f(t){ const k=Math.min(1,(t-t0)/700),e=1-Math.pow(1-k,3); el.textContent=fmt(from+(to-from)*e); if(k<1) requestAnimationFrame(f); })(t0); }
let last='';
function calc(){ const sx=$('input[name=sx]:checked').value,age=+$('#age').value,ht=+$('#ht').value,wt=+$('#wt').value,ac=+$('input[name=ac]:checked').value,gl=+$('input[name=gl]:checked').value,mx=$('#mx').value;
  localStorage.setItem('kcal-in',JSON.stringify({sx,age,ht,wt,ac,gl,mx}));
  if(!(age>=18&&age<=99&&ht>=120&&ht<=230&&wt>=35&&wt<=250)){ $('#kcal').textContent='–'; $('#gname').textContent='Revisa los datos (adultos 18-99 años)'; return; }
  const bmr=10*wt+6.25*ht-5*age+(sx==='h'?5:-161),tdee=bmr*ACT[ac][0],min=sx==='h'?1500:1200; let kc=tdee*(1+GOAL[gl][0]); let capped=false; if(kc<min&&GOAL[gl][0]<0){ kc=Math.max(min,Math.min(tdee,kc)); capped=true; }
  kc=Math.round(kc/10)*10; anim($('#kcal'),kc); $('#gname').textContent=GOAL[gl][2]+(capped?' · mínimo seguro':''); $('#bmr').textContent=fmt(bmr)+' kcal'; $('#tdee').textContent=fmt(tdee)+' kcal';
  const diff=kc-tdee,wk=diff*7/7700; $('#pace').textContent=Math.abs(wk)<0.02?'estable':(wk>0?'+':'−')+Math.abs(wk).toFixed(2).replace('.',',')+' kg/sem';
  $('#ringv').style.strokeDashoffset=540-540*Math.min(1,kc/4000); $('#ringv').style.stroke=GOAL[gl][0]<0?'#2ef2c3':GOAL[gl][0]>0?'#ff4f8b':'#c6ff3d';
  const pg=(GOAL[gl][0]===0?1.6:2.0)*wt,pk=pg*4,fk=kc*MX[mx].f,fg=fk/9,ck=Math.max(0,kc-pk-fk),cg=ck/4;
  const M=[['🥩 Proteína',pg,pk,'#ff4f8b'],['🥑 Grasas',fg,fk,'#ffd23f'],['🍚 Hidratos',cg,ck,'#2ef2c3']];
  $('#macros').innerHTML=M.map(m=>`<div class="mrow"><span>${m[0]}</span><div class="bar"><i style="background:${m[3]}" data-w="${(m[2]/kc*100).toFixed(1)}"></i></div><b>${fmt(m[1])} g</b></div>`).join('');
  requestAnimationFrame(()=>requestAnimationFrame(()=>$$('#macros i').forEach(i=>i.style.width=i.dataset.w+'%')));
  $('#water').textContent=(wt*0.035).toFixed(1).replace('.',',')+' L/día';
  const bmi=wt/Math.pow(ht/100,2),cat=bmi<18.5?'Bajo peso':bmi<25?'Peso normal':bmi<30?'Sobrepeso':'Obesidad'; $('#bmi').textContent=bmi.toFixed(1).replace('.',','); $('#bmic').textContent=cat;
  $('#bmip').style.left='calc('+Math.max(0,Math.min(100,(bmi-15)/(40-15)*100))+'% - 2px)';
  const ML=[['☕','Desayuno',.25],['🍽️','Comida',.35],['🍏','Merienda',.10],['🌙','Cena',.30]];
  $('#meals').innerHTML=ML.map((m,i)=>`<div class="meal" style="animation-delay:${i*80}ms"><em>${m[0]}</em><span>${m[1]}</span><b>${fmt(kc*m[2])}</b><span>kcal</span></div>`).join('');
  last=`Mi objetivo: ${fmt(kc)} kcal/día (${GOAL[gl][2].toLowerCase()}). Proteína ${fmt(pg)} g · Grasas ${fmt(fg)} g · Hidratos ${fmt(cg)} g. Calcula el tuyo gratis: ${location.href.split('#')[0]}`;
  window.siteTrack&&siteTrack('calc'); }
$('#f').addEventListener('input',calc); $('#f').addEventListener('change',calc);
$('#share').onclick=e=>shareText(last,e.currentTarget); $('#print').onclick=()=>print();
calc();
