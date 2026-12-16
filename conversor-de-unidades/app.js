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


const C={
 longitud:{n:'📏 Longitud',u:[['mm','milímetro',1e-3],['cm','centímetro',1e-2],['m','metro',1],['km','kilómetro',1e3],['in','pulgada',0.0254],['ft','pie',0.3048],['yd','yarda',0.9144],['mi','milla',1609.344],['nmi','milla náutica',1852]],d:'m'},
 peso:{n:'⚖️ Peso',u:[['mg','miligramo',1e-6],['g','gramo',1e-3],['kg','kilogramo',1],['t','tonelada',1e3],['oz','onza',0.028349523125],['lb','libra',0.45359237],['st','stone',6.35029318]],d:'kg'},
 temperatura:{n:'🌡️ Temperatura',u:[['°C','grado Celsius'],['°F','grado Fahrenheit'],['K','kelvin']],d:'°C',temp:1},
 volumen:{n:'🧪 Volumen',u:[['ml','mililitro',1e-3],['cl','centilitro',1e-2],['l','litro',1],['m³','metro cúbico',1e3],['cdta','cucharadita (EE. UU.)',0.00492892159375],['cda','cucharada (EE. UU.)',0.01478676478125],['taza','taza (EE. UU.)',0.2365882365],['fl oz','onza líquida (EE. UU.)',0.0295735295625],['gal','galón (EE. UU.)',3.785411784],['gal UK','galón (Reino Unido)',4.54609]],d:'l'},
 superficie:{n:'🟩 Superficie',u:[['cm²','centímetro cuadrado',1e-4],['m²','metro cuadrado',1],['a','área',100],['ha','hectárea',1e4],['km²','kilómetro cuadrado',1e6],['ft²','pie cuadrado',0.09290304],['ac','acre',4046.8564224],['mi²','milla cuadrada',2589988.110336]],d:'m²'},
 velocidad:{n:'🚀 Velocidad',u:[['m/s','metro por segundo',1],['km/h','kilómetro por hora',1/3.6],['mph','milla por hora',0.44704],['kn','nudo',1852/3600],['ft/s','pie por segundo',0.3048]],d:'km/h'},
 tiempo:{n:'⏱️ Tiempo',u:[['ms','milisegundo',1e-3],['s','segundo',1],['min','minuto',60],['h','hora',3600],['d','día',86400],['sem','semana',604800],['año','año (365 días)',31536000]],d:'h'},
 datos:{n:'💾 Datos',u:[['bit','bit',0.125],['B','byte',1],['kB','kilobyte',1e3],['MB','megabyte',1e6],['GB','gigabyte',1e9],['TB','terabyte',1e12],['KiB','kibibyte',1024],['MiB','mebibyte',1048576],['GiB','gibibyte',1073741824],['TiB','tebibyte',1099511627776]],d:'GB'},
 presion:{n:'🎈 Presión',u:[['Pa','pascal',1],['kPa','kilopascal',1e3],['bar','bar',1e5],['atm','atmósfera',101325],['psi','libra por pulgada²',6894.757293168],['mmHg','milímetro de mercurio',133.322387415]],d:'bar'},
 energia:{n:'⚡ Energía',u:[['J','julio',1],['kJ','kilojulio',1e3],['cal','caloría',4.184],['kcal','kilocaloría',4184],['Wh','vatio hora',3600],['kWh','kilovatio hora',3.6e6]],d:'kcal'}};
const KEY='conversor-unidades-cat';let cat=localStorage.getItem(KEY);if(!C[cat])cat='longitud';
const num=s=>{s=String(s).trim().replace(/\s/g,'');if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');const v=parseFloat(s);return isFinite(v)?v:NaN;};
function fmt(v){if(!isFinite(v))return '—';if(v===0)return '0';const a=Math.abs(v);if(a>=1e15||a<1e-6)return v.toExponential(6).replace('.',',').replace('e+',' × 10^').replace('e-',' × 10^-');return Number(v.toPrecision(10)).toLocaleString('es-ES',{maximumFractionDigits:10});}
function toC(v,u){return u==='°C'?v:u==='°F'?(v-32)*5/9:v-273.15;}function fromC(c,u){return u==='°C'?c:u==='°F'?c*9/5+32:c+273.15;}
function conv(v,f,t){const D=C[cat];if(D.temp)return fromC(toC(v,f),t);const uf=D.u.find(x=>x[0]===f),ut=D.u.find(x=>x[0]===t);return v*uf[2]/ut[2];}
function cats(){$('#cats').innerHTML=Object.entries(C).map(([k,o])=>'<button type="button" data-k="'+k+'" class="'+(k===cat?'on':'')+'">'+o.n+'</button>').join('');$$('#cats button').forEach(b=>b.onclick=()=>{cat=b.dataset.k;try{localStorage.setItem(KEY,cat);}catch(e){}cats();fill();calc();beep(520,40);});}
function fill(){const D=C[cat];$('#from').innerHTML=D.u.map(u=>'<option value="'+u[0]+'"'+(u[0]===D.d?' selected':'')+'>'+u[1]+' ('+u[0]+')</option>').join('');}
function calc(){const D=C[cat],v=num($('#val').value),f=$('#from').value;const uf=D.u.find(x=>x[0]===f);if(isNaN(v)){$('#big').textContent='Escribe una cantidad';$('#res').innerHTML='';return;}
  const others=D.u.filter(u=>u[0]!==f);const main=others[0];$('#big').textContent=fmt(v)+' '+f+' = '+fmt(conv(v,f,main[0]))+' '+main[0];
  $('#res').innerHTML=D.u.map(u=>'<div class="r'+(u[0]===f?' src':'')+'" data-u="'+u[0]+'" title="Toca para copiar"><span>'+u[1]+'</span><b>'+fmt(u[0]===f?v:conv(v,f,u[0]))+' '+u[0]+'</b></div>').join('');
  $$('#res .r').forEach(r=>r.onclick=()=>{const txt=r.querySelector('b').textContent;navigator.clipboard&&navigator.clipboard.writeText(txt);toast('Copiado: '+txt);});
  $('#note').textContent=D.temp?'Fórmulas exactas: °F = °C × 9/5 + 32 · K = °C + 273,15':cat==='datos'?'kB, MB, GB… son potencias de 1000; KiB, MiB, GiB… de 1024.':'Toca un resultado para copiarlo.';}
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),1400);}
$('#val').oninput=calc;$('#from').onchange=calc;$('#swap').onclick=()=>{const D=C[cat],f=$('#from').value,v=num($('#val').value);const others=D.u.filter(u=>u[0]!==f);const to=others[0][0];if(!isNaN(v))$('#val').value=fmt(conv(v,f,to)).replace(/\./g,'');$('#from').value=to;calc();beep(440,40);};
cats();fill();calc();window.__cv={conv:(v,f,t,c)=>{const o=cat;if(c)cat=c;const r=conv(v,f,t);cat=o;return r;},calc};
