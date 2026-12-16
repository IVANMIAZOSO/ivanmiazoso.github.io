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


const KEY='contador-palabras-texto';const ta=$('#txt');
const STOP=new Set('de la que el en y a los del se las por un para con no una su al lo como más mas pero sus le ya o este sí si porque esta entre cuando muy sin sobre también me hasta hay donde quien desde todo nos durante todos uno les ni contra otros ese eso ante ellos e esto mí antes algunos qué unos yo otro otras otra él tanto esa estos mucho quienes nada muchos cual poco ella estar estas algunas algo nosotros mi mis tú te ti tu tus ellas nosotras vosotros vosotras os mío mía es son fue ha han era sea ser está están the and of to is in it'.split(' '));
const words=s=>s.match(/[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu)||[];
function fmtT(sec){sec=Math.round(sec);if(sec<60)return sec+' s';const m=Math.floor(sec/60),s=sec%60;if(m<60)return m+' min'+(s?' '+s+' s':'');const h=Math.floor(m/60);return h+' h '+(m%60)+' min';}
function set(id,v){const e=$('#'+id);const s=String(v);if(e.textContent!==s){e.textContent=s;e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop');}}
const nf=n=>n.toLocaleString('es-ES');
function calc(){const s=ta.value;const w=words(s);const W=w.length;set('sW',nf(W));set('sC',nf([...s].length));set('sCn',nf([...s.replace(/\s/g,'')].length));
  const fr=s.split(/[.!?…]+(?=\s|$)/).filter(x=>words(x).length).length;set('sF',nf(fr));set('sP',nf(s.split(/\n\s*\n|\n/).filter(x=>x.trim()).length));
  set('sU',nf(new Set(w.map(x=>x.toLowerCase())).size));set('sL',W?(w.reduce((a,b)=>a+[...b].length,0)/W).toFixed(1).replace('.',','):'0');
  const vR=Math.max(1,+$('#vR').value||200),vS=Math.max(1,+$('#vS').value||130);$('#tR').textContent=fmtT(W/vR*60);$('#tS').textContent=fmtT(W/vS*60);
  const pill=$('#pillW');pill.textContent=nf(W)+' palabra'+(W===1?'':'s');pill.classList.add('bump');setTimeout(()=>pill.classList.remove('bump'),200);
  const c={};w.forEach(x=>{const k=x.toLowerCase();if(k.length>1&&!STOP.has(k)&&!/^\d+$/.test(k))c[k]=(c[k]||0)+1;});const top=Object.entries(c).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'es')).slice(0,8);
  $('#top').innerHTML=top.length?top.map(([k,n])=>'<li><span>'+k.replace(/[&<>]/g,'')+'</span><b>'+n+'</b></li>').join(''):'<li class="empty">Aún no hay palabras.</li>';
  const g=+$('#goal').value||0;if(g>0){const p=Math.min(100,W/g*100);$('#gfill').style.width=p+'%';$('#gtxt').textContent=W>=g?'¡Objetivo cumplido! 🎉':'Faltan '+nf(g-W);if(W>=g&&!calc.done){calc.done=1;confetti(['#b8321f','#ffcf56','#2b2118','#fff'],120);}if(W<g)calc.done=0;}else{$('#gfill').style.width='0';$('#gtxt').textContent='';}
  try{localStorage.setItem(KEY,s);localStorage.setItem(KEY+'-goal',$('#goal').value);}catch(e){}}
try{ta.value=localStorage.getItem(KEY)||'';$('#goal').value=localStorage.getItem(KEY+'-goal')||'';}catch(e){}
ta.addEventListener('input',calc);['vR','vS','goal'].forEach(i=>$('#'+i).addEventListener('input',calc));
const tit=s=>s.toLowerCase().replace(/(^|[\s(¿¡"«])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase());
$$('.tb[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a,s=ta.value;ta.value=a==='up'?s.toUpperCase():a==='low'?s.toLowerCase():a==='tit'?tit(s):s.replace(/[ \t]{2,}/g,' ').replace(/ +\n/g,'\n');calc();beep(600,40);});
$('#copy').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(ta.value).then(()=>{$('#copy').textContent='✔ Copiado';setTimeout(()=>$('#copy').textContent='📋 Copiar',1500);});};
$('#clear').onclick=()=>{if(ta.value&&!confirm('¿Borrar todo el texto?'))return;ta.value='';calc();ta.focus();};
calc();window.__cp={calc,words};
