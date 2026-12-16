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


const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const DIA=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const DAY=86400000;
const iso=t=>{const d=new Date(t);return d.getUTCFullYear()+'-'+String(d.getUTCMonth()+1).padStart(2,'0')+'-'+String(d.getUTCDate()).padStart(2,'0');};
const parse=s=>{if(!s)return null;const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);if(!m)return null;return Date.UTC(+m[1],+m[2]-1,+m[3]);};
const now=new Date();const TODAY=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
const fmt=t=>{const d=new Date(t);return DIA[d.getUTCDay()]+', '+d.getUTCDate()+' de '+MES[d.getUTCMonth()]+' de '+d.getUTCFullYear();};
const nf=n=>n.toLocaleString('es-ES');
const leap=y=>(y%4===0&&y%100!==0)||y%400===0;
function isoWeek(t){const d=new Date(t);const wd=(d.getUTCDay()+6)%7;const th=t-wd*DAY+3*DAY;const y=new Date(th).getUTCFullYear();const j1=Date.UTC(y,0,1);return{w:1+Math.floor((th-j1)/DAY/7),y};}
function ymd(a,b){const A=new Date(a),B=new Date(b);let y=B.getUTCFullYear()-A.getUTCFullYear(),m=B.getUTCMonth()-A.getUTCMonth(),d=B.getUTCDate()-A.getUTCDate();if(d<0){m--;d+=new Date(Date.UTC(B.getUTCFullYear(),B.getUTCMonth(),0)).getUTCDate();}if(m<0){y--;m+=12;}return{y,m,d};}
function fests(){const out=new Set();($('#fest').value||'').split(/[\s,;]+/).forEach(s=>{const m=/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})$/.exec(s.trim());if(m){let y=+m[3];if(y<100)y+=2000;const t=Date.UTC(y,+m[2]-1,+m[1]);if(!isNaN(t))out.add(t);}});return out;}
function plural(n,s,p){return nf(n)+' '+(Math.abs(n)===1?s:p);}
function ymdTxt(o){const p=[];if(o.y)p.push(plural(o.y,'año','años'));if(o.m)p.push(plural(o.m,'mes','meses'));if(o.d||!p.length)p.push(plural(o.d,'día','días'));return p.length>1?p.slice(0,-1).join(', ')+' y '+p[p.length-1]:p[0];}
let lastSheet='';
function sheet(t){const d=new Date(t);const k=iso(t);if(k===lastSheet)return;lastSheet=k;const s=$('#sheet');s.classList.remove('flip');void s.offsetWidth;s.classList.add('flip');setTimeout(()=>{$('#shM').textContent=MES[d.getUTCMonth()].slice(0,3).toUpperCase();$('#shD').textContent=d.getUTCDate();$('#shW').textContent=DIA[d.getUTCDay()];},280);beep(660,40,'triangle',.03);}
function tiles(arr){return'<div class="grid4">'+arr.map(([v,l,c])=>`<div class="tile ${c||''}"><b>${v}</b><small>${l}</small></div>`).join('')+'</div>';}
function acts(txt){return`<div class="acts"><button type="button" data-copy="${encodeURIComponent(txt)}">📋 Copiar</button><button type="button" data-share="${encodeURIComponent(txt)}">📤 Compartir</button></div>`;}
document.addEventListener('click',e=>{const c=e.target.closest('[data-copy]'),s=e.target.closest('[data-share]');if(c){navigator.clipboard&&navigator.clipboard.writeText(decodeURIComponent(c.dataset.copy));c.textContent='✅ Copiado';beep(880,60,'sine',.04);setTimeout(()=>c.textContent='📋 Copiar',1500);}if(s)shareText(decodeURIComponent(s.dataset.share)+' https://ivanmiazoso.github.io/calculadora-de-fechas/',s);});
// ---- Entre fechas ----
function calcDif(){const a=parse($('#d1').value),b=parse($('#d2').value),R=$('#r-dif');if(a==null||b==null){R.innerHTML='<p class="err">Elige las dos fechas.</p>';return;}
  let s=Math.min(a,b),e=Math.max(a,b);const incl=$('#incl').checked;const neg=b<a;let days=Math.round((e-s)/DAY)+(incl?1:0);
  const F=fests();let lab=0,we=0,fe=0;const end=e;const from=incl?s:s+DAY;
  if(days<=200000){for(let t=from;t<=end;t+=DAY){const wd=new Date(t).getUTCDay();if(wd===0||wd===6)we++;else if(F.has(t))fe++;else lab++;}}
  const o=ymd(s,incl?e+DAY:e);const wk=Math.floor(days/7),rd=days%7;
  const txt=(neg?'Del ':'Del ')+fmt(a)+' al '+fmt(b)+': '+plural(days,'día','días')+(incl?' (incluyendo el último)':'')+'.';
  R.innerHTML=`<div class="bigr"><b>${nf(days)}</b><span>${days===1?'día':'días'}${neg?' (la fecha final es anterior)':''}</span><span class="sub">${ymdTxt(o)} · ${fmt(a)} → ${fmt(b)}</span></div>`+
   tiles([[nf(lab),'días laborables (L-V)'+(fe?' sin festivos':''),'t'],[nf(we),'días de fin de semana','r'],[fe?nf(fe):'0','festivos descontados','y'],[nf(wk)+(rd?' + '+rd:''),'semanas'+(rd?' y días':''),''],[nf(Math.round(days*24)),'horas',''],[(days/30.4375).toLocaleString('es-ES',{maximumFractionDigits:1}),'meses (media)','y']])+acts(txt);
  sheet(b);}
// ---- Sumar ----
let sop=1,stype='n';
function addWork(t,n,dir){const F=fests();let c=0,g=0;while(c<n&&g<400000){t+=dir*DAY;g++;const wd=new Date(t).getUTCDay();if(wd!==0&&wd!==6&&!F.has(t))c++;}return t;}
function calcSum(){const a=parse($('#s1').value),n=Math.max(0,Math.floor(+$('#sn').value||0)),R=$('#r-sum');if(a==null){R.innerHTML='<p class="err">Elige la fecha de partida.</p>';return;}if(n>100000){R.innerHTML='<p class="err">Como máximo 100.000 días.</p>';return;}
  const r=stype==='n'?a+sop*n*DAY:addWork(a,n,sop);const nat=Math.round(Math.abs(r-a)/DAY);const w=isoWeek(r);
  const txt=fmt(a)+(sop>0?' + ':' − ')+plural(n,stype==='n'?'día':'día laborable',stype==='n'?'días':'días laborables')+' = '+fmt(r)+'.';
  R.innerHTML=`<div class="bigr"><b>${new Date(r).getUTCDate()} ${MES[new Date(r).getUTCMonth()].slice(0,3)}.</b><span>${new Date(r).getUTCFullYear()}</span><span class="sub">${fmt(r)}</span></div>`+
   tiles([[DIA[new Date(r).getUTCDay()],'día de la semana','t'],['S'+w.w,'semana ISO '+w.y,'y'],[nf(nat),'días naturales de diferencia',''],[r>=TODAY?nf(Math.round((r-TODAY)/DAY)):'—',r>=TODAY?'días desde hoy':'ya ha pasado','r']])+acts(txt);sheet(r);}
// ---- Edad ----
function calcEdad(){const a=parse($('#e1').value),b=parse($('#e2').value)??TODAY,R=$('#r-edad');if(a==null){R.innerHTML='<p class="err">Escribe tu fecha de nacimiento.</p>';return;}if(a>b){R.innerHTML='<p class="err">La fecha de nacimiento es posterior a la de cálculo.</p>';return;}
  const o=ymd(a,b);const days=Math.round((b-a)/DAY);const A=new Date(a),B=new Date(b);let ny=B.getUTCFullYear();const bday=y=>{let m=A.getUTCMonth(),d=A.getUTCDate();if(m===1&&d===29&&!leap(y))d=28;return Date.UTC(y,m,d);};let nb=bday(ny);if(nb<=b)nb=bday(++ny);const left=Math.round((nb-b)/DAY);
  const prev=bday(ny-1);const pct=Math.round((b-prev)/(nb-prev)*100);const isB=left===0||bday(B.getUTCFullYear())===b;
  const txt='Tengo '+ymdTxt(o)+' ('+nf(days)+' días vividos). Nací un '+DIA[A.getUTCDay()]+'.';
  R.innerHTML=`<div class="bigr"><b>${o.y}</b><span>${o.y===1?'año':'años'}</span><span class="sub">${ymdTxt(o)}${isB?' · 🎉 ¡Hoy es tu cumpleaños!':''}</span></div>`+
   tiles([[nf(days),'días vividos','t'],[nf(Math.floor(days/7)),'semanas','y'],[nf(o.y*12+o.m),'meses',''],[nf(days*24),'horas aprox.',''],[DIA[A.getUTCDay()],'día de la semana en que naciste','r'],[nf(left),'días para tu próximo cumpleaños','t']])+
   `<p style="margin:.9rem 0 0;font-weight:700">🎂 Cumplirás ${ny-A.getUTCFullYear()} el ${fmt(nb)}</p><div class="bar"><i style="width:${pct}%"></i></div><p class="tiny">${pct}% del camino hasta tu próximo cumpleaños.</p>`+acts(txt);
  if(isB)confetti(['#e63946','#f4b400','#1d9a8a']);sheet(nb);}
// ---- Info ----
function calcInfo(){const a=parse($('#i1').value),R=$('#r-info');if(a==null){R.innerHTML='<p class="err">Elige un día.</p>';$('#cal').innerHTML='';return;}const d=new Date(a),y=d.getUTCFullYear();const doy=Math.round((a-Date.UTC(y,0,1))/DAY)+1;const tot=leap(y)?366:365;const w=isoWeek(a);const q=Math.floor(d.getUTCMonth()/3)+1;const diff=Math.round((a-TODAY)/DAY);
  const txt='El '+d.getUTCDate()+' de '+MES[d.getUTCMonth()]+' de '+y+' es '+DIA[d.getUTCDay()]+', semana '+w.w+' y día '+doy+' del año.';
  R.innerHTML=`<div class="bigr"><b>${DIA[d.getUTCDay()]}</b><span class="sub">${fmt(a)}</span></div>`+tiles([['S'+w.w,'semana ISO'+(w.y!==y?' de '+w.y:''),'y'],[doy+'/'+tot,'día del año','t'],[nf(tot-doy),'días que quedan del año',''],['T'+q,'trimestre',''],[leap(y)?'Sí':'No','¿'+y+' es bisiesto?','r'],[diff===0?'Hoy':(diff>0?'en '+nf(diff):'hace '+nf(-diff)),diff===0?'es hoy':'días','t']])+acts(txt);
  const m=d.getUTCMonth(),first=Date.UTC(y,m,1),nd=new Date(Date.UTC(y,m+1,0)).getUTCDate(),off=(new Date(first).getUTCDay()+6)%7;let h=`<table><caption>${MES[m]} ${y}</caption><tr>${['L','M','X','J','V','S','D'].map(x=>'<th>'+x+'</th>').join('')}</tr><tr>`;for(let i=0;i<off;i++)h+='<td class="o"></td>';for(let k=1;k<=nd;k++){const c=(off+k-1)%7;h+=`<td class="${c>=5?'we':''}${k===d.getUTCDate()?' sel':''}">${k}</td>`;if(c===6&&k<nd)h+='</tr><tr>';}$('#cal').innerHTML=h+'</tr></table>';sheet(a);}
// ---- wiring ----
const T=iso(TODAY);$('#lgM').textContent=MES[now.getMonth()].slice(0,3).toUpperCase();$('#lgD').textContent=now.getDate();$('#today').textContent='Hoy: '+fmt(TODAY);
$('#d1').value=T;$('#d2').value=iso(Date.UTC(now.getFullYear()+(now.getMonth()===11&&now.getDate()>25?1:0),11,25));$('#s1').value=T;$('#e2').value=T;$('#e1').value='2000-01-01';$('#i1').value=T;
['d1','d2','incl','fest'].forEach(id=>$('#'+id).addEventListener('input',calcDif));['s1','sn'].forEach(id=>$('#'+id).addEventListener('input',calcSum));['e1','e2'].forEach(id=>$('#'+id).addEventListener('input',calcEdad));$('#i1').addEventListener('input',calcInfo);
$('#swap').onclick=()=>{const x=$('#d1').value;$('#d1').value=$('#d2').value;$('#d2').value=x;calcDif();};$('#hoy1').onclick=()=>{$('#d1').value=T;calcDif();};
$$('#sop button').forEach(b=>b.onclick=()=>{sop=+b.dataset.v;$$('#sop button').forEach(x=>x.classList.toggle('on',x===b));calcSum();});
$$('#stype button').forEach(b=>b.onclick=()=>{stype=b.dataset.v;$$('#stype button').forEach(x=>x.classList.toggle('on',x===b));calcSum();});
$$('#quick button').forEach(b=>b.onclick=()=>{$('#sn').value=b.dataset.d;sop=1;$$('#sop button').forEach(x=>x.classList.toggle('on',x.dataset.v==='1'));calcSum();});
const CALC={dif:calcDif,sum:calcSum,edad:calcEdad,info:calcInfo};
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.classList.toggle('on',x===b));$$('.panel').forEach(p=>p.classList.toggle('on',p.id==='p-'+b.dataset.t));beep(520,40,'square',.03);CALC[b.dataset.t]();window.siteTrack&&siteTrack('tab-'+b.dataset.t);});
calcDif();
