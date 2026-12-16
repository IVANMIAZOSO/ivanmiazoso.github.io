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


const st={mode:'add',rate:'21',lines:[]};
const num=s=>{s=String(s).trim().replace(/\s/g,'');if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');const v=parseFloat(s);return isFinite(v)?v:0;};
const r2=v=>Math.round((v+Number.EPSILON)*100)/100;
const eur=v=>v.toLocaleString('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
const RE={21:5.2,10:1.4,4:0.5,0:0};
function curRate(){return st.rate==='x'?num($('#cust').value):+st.rate;}
function seg(id,key){$$('#'+id+' button').forEach(b=>b.onclick=()=>{$$('#'+id+' button').forEach(x=>x.classList.toggle('on',x===b));st[key]=b.dataset.v;if(id==='rate')$('#custL').hidden=st.rate!=='x';beep&&beep(520,.03);calc();});}
function lineRow(l,i){const d=document.createElement('div');d.className='ln';d.innerHTML='<input placeholder="Concepto" value="'+(l.c||'').replace(/"/g,'&quot;')+'"><input inputmode="decimal" placeholder="Base €" value="'+(l.b||'')+'"><select><option value="21">21 %</option><option value="10">10 %</option><option value="4">4 %</option><option value="0">0 %</option></select><button type="button" aria-label="Quitar línea">✕</button>';const[c,b,s,x]=d.children;s.value=l.r;c.oninput=()=>{l.c=c.value;calc();};b.oninput=()=>{l.b=b.value;calc();};s.onchange=()=>{l.r=s.value;calc();};x.onclick=()=>{st.lines.splice(i,1);drawLines();calc();};return d;}
function drawLines(){const w=$('#lines');w.innerHTML='';st.lines.forEach((l,i)=>w.appendChild(lineRow(l,i)));}
function calc(){const a=num($('#amt').value),r=curRate();let rows=[];
  if(st.mode==='add')rows.push({c:'Importe',b:r2(a),r});else{const b=r2(a/(1+r/100));rows.push({c:'Importe',b,r,fix:r2(a)});}
  st.lines.forEach(l=>{const b=num(l.b);if(b)rows.push({c:l.c||'Línea',b:r2(b),r:+l.r});});
  const by={};rows.forEach(x=>{const q=x.fix!=null?r2(x.fix-x.b):r2(x.b*x.r/100);x.q=q;(by[x.r]=by[x.r]||{b:0,q:0,re:0});by[x.r].b=r2(by[x.r].b+x.b);by[x.r].q=r2(by[x.r].q+q);});
  const useRE=$('#re').checked,ir=+$('#irpf').value;let B=0,Q=0,R=0;Object.keys(by).forEach(k=>{const o=by[k];B=r2(B+o.b);Q=r2(Q+o.q);if(useRE){o.re=r2(o.b*(RE[k]!=null?RE[k]:0)/100);R=r2(R+o.re);}});const I=r2(B*ir/100);const T=r2(B+Q+R-I);
  const now=new Date();let h='<h3>CALCULA IVA</h3><div class="c">'+now.toLocaleDateString('es-ES')+' · '+now.toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'})+'</div><hr>';
  rows.forEach(x=>h+='<div class="tl"><span>'+esc(x.c)+' ('+fmtP(x.r)+')</span><span>'+eur(x.b)+'</span></div>');h+='<hr>';
  Object.keys(by).sort((a,b)=>b-a).forEach(k=>{const o=by[k];h+='<div class="tl mut"><span>Base '+fmtP(+k)+'</span><span>'+eur(o.b)+'</span></div><div class="tl"><span>IVA '+fmtP(+k)+'</span><span>'+eur(o.q)+'</span></div>';if(useRE&&o.re)h+='<div class="tl"><span>Recargo '+fmtP(RE[k])+'</span><span>'+eur(o.re)+'</span></div>';});
  h+='<hr><div class="tl"><span>Base imponible</span><span>'+eur(B)+'</span></div><div class="tl"><span>Total IVA</span><span>'+eur(Q)+'</span></div>';if(R)h+='<div class="tl"><span>Total recargo</span><span>'+eur(R)+'</span></div>';if(ir)h+='<div class="tl"><span>Retención IRPF '+ir+' %</span><span>−'+eur(I)+'</span></div>';
  h+='<div class="tl tot"><span>TOTAL</span><span>'+eur(T)+'</span></div><div class="bar"></div><div class="c">¡Gracias por calcular!</div>';const t=$('#ticket');t.innerHTML=h;st.text=t.innerText;st.T=T;}
const fmtP=v=>String(v).replace('.',',')+' %';const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
seg('mode','mode');seg('rate','rate');['amt','cust'].forEach(i=>$('#'+i).oninput=calc);$('#irpf').onchange=calc;$('#re').onchange=calc;
$('#addLine').onclick=()=>{st.lines.push({c:'',b:'',r:'21'});drawLines();calc();const ins=$$('#lines .ln');ins.length&&ins[ins.length-1].children[0].focus();};
$('#copy').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(st.text).then(()=>{$('#copy').textContent='✔ Copiado';setTimeout(()=>$('#copy').textContent='📋 Copiar',1500);});};
$('#print').onclick=()=>window.print();$('#clear').onclick=()=>{$('#amt').value='';st.lines=[];drawLines();$('#irpf').value='0';$('#re').checked=false;calc();$('#amt').focus();};
const t=$('#ticket');const re=()=>{t.style.animation='none';void t.offsetWidth;t.style.animation='';};$('#amt').addEventListener('change',re);
calc();window.__iva={calc,st};
