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


const E=(n,d=0)=>isFinite(n)?n.toLocaleString('es-ES',{minimumFractionDigits:d,maximumFractionDigits:d})+' €':'—';
const P=(n,d=1)=>isFinite(n)?n.toLocaleString('es-ES',{minimumFractionDigits:d,maximumFractionDigits:d})+' %':'—';
let mode='fija';const ids=['precio','ahorro','gastos','plazo','tin','afijo','eur','dif','ingr','extra','extraY'];
function v(id){const x=parseFloat(($('#'+id).value||'').replace(',','.'));return isFinite(x)?x:0;}
function pay(C,annual,n){const i=annual/1200;if(n<=0)return 0;if(Math.abs(i)<1e-9)return C/n;return C*i/(1-Math.pow(1+i,-n));}
// calendario mensual: devuelve filas {m,cuota,int,cap,pend}
function schedule(C,years,rateAt,extra){const N=Math.round(years*12);let pend=C,rows=[],cuota=pay(C,rateAt(0),N),curRate=rateAt(0);
  for(let m=0;m<N&&pend>0.005;m++){const r=rateAt(m);if(r!==curRate){cuota=pay(pend,r,N-m);curRate=r;}
    if(extra&&m===extra.m){pend=Math.max(0,pend-extra.amt);if(extra.mode==='cuota')cuota=pay(pend,r,N-m);if(pend<=0.005)break;}
    const it=pend*r/1200;let cap=Math.min(pend,cuota-it);if(cap<0)cap=0;pend-=cap;rows.push({m,cuota:cap+it,int:it,cap,pend});}
  return rows;}
function rateFn(){const tin=v('tin'),varR=v('eur')+v('dif'),af=v('afijo')*12;if(mode==='fija')return ()=>tin;if(mode==='variable')return ()=>varR;return m=>m<af?tin:varR;}
let last=null;
function calc(){const precio=v('precio'),ahorro=v('ahorro'),gp=v('gastos'),yrs=v('plazo');$('#plazoV').textContent=yrs;const gastos=precio*gp/100;const C=Math.max(0,precio-Math.max(0,ahorro-gastos));
  const rows=C>0?schedule(C,yrs,rateFn()):[];last={rows,C,yrs};const first=rows[0]?rows[0].cuota:0,ints=rows.reduce((a,r)=>a+r.int,0),tot=rows.reduce((a,r)=>a+r.cuota,0);
  const el=$('#cuota');el.textContent=E(first,2);el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');
  if(mode==='mixta'&&rows.length>v('afijo')*12){$('#cuota2').textContent='Desde el año '+(v('afijo')+1)+': '+E(rows[Math.round(v('afijo')*12)].cuota,2)+' al mes';}else if(mode==='variable'){$('#cuota2').textContent='Con Euríbor '+P(v('eur'),2)+' + '+P(v('dif'),2)+' (revisable)';}else $('#cuota2').textContent=yrs+' años · '+Math.round(yrs*12)+' cuotas';
  $('#capital').textContent=E(C);$('#intereses').textContent=E(ints);$('#total').textContent=E(tot);const ltv=precio?C/precio*100:0;$('#ltv').textContent=P(ltv);$('#nec').textContent=E(precio-C+gastos);
  const ing=v('ingr');const esf=ing>0?first/ing*100:NaN;$('#esf').textContent=ing>0?P(esf):'—';
  const w=[];if(ahorro<gastos)w.push('Tus ahorros no cubren los gastos e impuestos estimados ('+E(gastos)+'); la diferencia se suma al préstamo, y los bancos no suelen financiar los gastos.');if(ltv>80)w.push('Pides el '+P(ltv,0)+' del precio. Es habitual que los bancos financien como máximo en torno al 80 % en vivienda habitual.');if(ing>0&&esf>35)w.push('La cuota supone el '+P(esf,0)+' de tus ingresos. Se suele recomendar no superar el 30-35 %.');
  $('#warn').hidden=!w.length;$('#warn').innerHTML=w.map(x=>'⚠ '+x).join('<br>');donut(C,ints);chart(rows);table(rows);extraCalc();saveHash();}
function donut(C,I){const c=$('#dn'),x=c.getContext('2d');x.clearRect(0,0,300,300);const tot=C+I||1;let a=-Math.PI/2;[[C,'#8ec5ff'],[I,'#ffb347']].forEach(([val,col])=>{const b=a+val/tot*Math.PI*2;x.beginPath();x.moveTo(150,150);x.arc(150,150,140,a,b);x.closePath();x.fillStyle=col;x.fill();a=b;});
  x.fillStyle='#0a2f6e';x.beginPath();x.arc(150,150,84,0,7);x.fill();x.fillStyle='#e6f1ff';x.font='700 30px "Space Grotesk",sans-serif';x.textAlign='center';x.fillText(Math.round(I/tot*100)+'%',150,152);x.font='16px "Share Tech Mono",monospace';x.fillStyle='#9cc4ff';x.fillText('intereses',150,178);}
function years(rows){const Y=[];rows.forEach(r=>{const y=Math.floor(r.m/12);Y[y]=Y[y]||{cap:0,int:0,cuota:0,n:0,pend:0};Y[y].cap+=r.cap;Y[y].int+=r.int;Y[y].cuota+=r.cuota;Y[y].n++;Y[y].pend=r.pend;});return Y;}
let anim=0;function chart(rows){const c=$('#ch'),x=c.getContext('2d'),W=1100,H=380,L=70,R=20,T=20,B=40;const Y=years(rows);const n=Y.length||1;const maxY=Math.max(...Y.map(y=>y.cap+y.int),1);const maxP=last.C||1;let k=0;cancelAnimationFrame(anim);
  (function f(){k=Math.min(1,k+0.06);x.clearRect(0,0,W,H);x.strokeStyle='rgba(230,241,255,.15)';x.lineWidth=1;x.font='14px "Share Tech Mono",monospace';x.fillStyle='#9cc4ff';x.textAlign='right';
    for(let i=0;i<=4;i++){const yy=T+(H-T-B)*(1-i/4);x.beginPath();x.moveTo(L,yy);x.lineTo(W-R,yy);x.stroke();x.fillText(Math.round(maxY*i/4).toLocaleString('es-ES')+' €',L-6,yy+4);}
    const bw=(W-L-R)/n;Y.forEach((y,i)=>{const h1=(H-T-B)*y.cap/maxY*k,h2=(H-T-B)*y.int/maxY*k,bx=L+i*bw+bw*0.15,base=H-B;x.fillStyle='#8ec5ff';x.fillRect(bx,base-h1,bw*0.7,h1);x.fillStyle='#ffb347';x.fillRect(bx,base-h1-h2,bw*0.7,h2);if(n<=20||i%5===4){x.fillStyle='#9cc4ff';x.textAlign='center';x.fillText(String(i+1),bx+bw*0.35,H-B+18);}});
    x.strokeStyle='#7ee0c3';x.lineWidth=3;x.beginPath();Y.forEach((y,i)=>{const px=L+i*bw+bw/2,py=T+(H-T-B)*(1-y.pend/maxP*k);i?x.lineTo(px,py):x.moveTo(px,py);});x.stroke();if(k<1)anim=requestAnimationFrame(f);})();}
function table(rows){const Y=years(rows);$('#tb tbody').innerHTML=Y.map((y,i)=>'<tr><td>'+(i+1)+'</td><td>'+E(y.cuota/y.n,2)+'</td><td>'+E(y.cap)+'</td><td>'+E(y.int)+'</td><td>'+E(y.pend)+'</td></tr>').join('');}
function extraCalc(){if(!last||!last.C)return;const amt=v('extra'),yr=Math.max(1,Math.round(v('extraY'))),m=(yr-1)*12;if(amt<=0||m>=last.rows.length){$('#redP').textContent='Indica una cantidad y un año dentro del plazo.';$('#redC').textContent='';return;}
  const base=last.rows.reduce((a,r)=>a+r.int,0);const a=schedule(last.C,last.yrs,rateFn(),{m,amt,mode:'plazo'}),b=schedule(last.C,last.yrs,rateFn(),{m,amt,mode:'cuota'});const ia=a.reduce((s,r)=>s+r.int,0),ib=b.reduce((s,r)=>s+r.int,0);
  const months=last.rows.length-a.length;$('#redP').innerHTML='Ahorras <b>'+E(base-ia)+'</b> en intereses y terminas <b>'+Math.floor(months/12)+' años y '+(months%12)+' meses</b> antes. La cuota sigue en '+E(last.rows[Math.min(m,last.rows.length-1)].cuota,2)+'.';
  const nc=b[m]?b[m].cuota:0;$('#redC').innerHTML='Ahorras <b>'+E(base-ib)+'</b> en intereses y tu cuota baja a <b>'+E(nc,2)+'</b> al mes desde el año '+yr+'.';}
function saveHash(){const o={m:mode};ids.forEach(i=>o[i]=$('#'+i).value);history.replaceState(null,'','#'+new URLSearchParams(o).toString());}
function loadHash(){try{const q=new URLSearchParams(location.hash.slice(1));if(q.get('m'))setMode(q.get('m'),true);ids.forEach(i=>{if(q.has(i))$('#'+i).value=q.get(i);});}catch(e){}}
function setMode(m,quiet){mode=['fija','variable','mixta'].includes(m)?m:'fija';$$('.seg button').forEach(b=>b.classList.toggle('on',b.dataset.m===mode));$$('.mode').forEach(d=>d.classList.toggle('show',d.classList.contains('m-'+mode)));$('.mf').textContent=mode==='mixta'?'TIN años fijos':'TIN fijo';if(!quiet){beep(520,60,'triangle',.05);calc();}}
$$('.seg button').forEach(b=>b.onclick=()=>setMode(b.dataset.m));ids.forEach(i=>$('#'+i).addEventListener('input',calc));
$('#link').onclick=e=>shareText(location.href,e.currentTarget);
$('#print').onclick=()=>print();
$('#csv').onclick=()=>{if(!last)return;const Y=years(last.rows);const csv='Año;Cuota media;Capital;Intereses;Pendiente\n'+Y.map((y,i)=>[i+1,(y.cuota/y.n).toFixed(2),y.cap.toFixed(2),y.int.toFixed(2),y.pend.toFixed(2)].join(';').replace(/\./g,',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'}));a.download='cuadro-amortizacion.csv';a.click();beep(700,80);};
setMode('fija',true);loadHash();calc();
window.__h={schedule,pay,calc,get last(){return last;}};
