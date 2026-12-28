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


(function(){"use strict";
const PRESETS={
animales:["Crucigrama de animales","ELEFANTE: Mamífero enorme con trompa\nJIRAFA: Tiene el cuello muy largo\nTORTUGA: Lleva una coraza y camina despacio\nDELFIN: Mamífero marino muy inteligente\nCONEJO: Animal de orejas largas al que le gustan las zanahorias\nMARIPOSA: Insecto que antes fue oruga\nPINGUINO: Ave que no vuela y vive en el hemisferio sur\nCABALLO: Animal que relincha\nLEON: Conocido como el rey de la selva\nARDILLA: Roedor que guarda nueces y bellotas"],
espacio:["Crucigrama del espacio","PLANETA: Cuerpo que orbita alrededor de una estrella\nSATURNO: Planeta famoso por sus anillos\nCOMETA: Astro con una cola brillante\nGALAXIA: Conjunto enorme de estrellas, como la Vía Láctea\nLUNA: Satélite natural de la Tierra\nMARTE: El planeta rojo\nECLIPSE: Ocurre cuando un astro oculta a otro\nTELESCOPIO: Instrumento para observar astros lejanos\nORBITA: Trayectoria de un cuerpo alrededor de otro"],
espana:["Crucigrama de España","MADRID: Capital de España\nEBRO: Río que desemboca en el Mediterráneo por Tarragona\nSEVILLA: Ciudad de la Giralda\nPIRINEOS: Cordillera entre España y Francia\nGALICIA: Comunidad autónoma del noroeste\nTEIDE: Volcán de Tenerife y pico más alto de España\nVALENCIA: Ciudad donde nació la paella\nBALEARES: Archipiélago de Mallorca, Menorca e Ibiza\nDUERO: Río que pasa por Soria y Zamora"],
cuerpo:["Crucigrama del cuerpo humano","CORAZON: Órgano que bombea la sangre\nPULMON: Órgano de la respiración\nRODILLA: Articulación situada en medio de la pierna\nCEREBRO: Órgano que controla el pensamiento\nESTOMAGO: Donde comienza buena parte de la digestión\nHUESO: Cada una de las piezas del esqueleto\nLENGUA: Órgano del sentido del gusto\nCODO: Articulación entre el brazo y el antebrazo\nPIEL: Órgano que recubre todo el cuerpo"],
navidad:["Crucigrama de invierno","BUFANDA: Prenda que abriga el cuello\nGUANTES: Abrigan las manos\nNIEVE: Agua helada que cae en copos\nREGALO: Lo que se entrega a alguien en una celebración\nCHIMENEA: Lugar de la casa donde se enciende fuego para calentarla\nABRIGO: Prenda exterior para protegerse del frío\nINVIERNO: La estación más fría del año\nCAMPANA: Instrumento que suena doce veces en Nochevieja\nCHOCOLATE: Bebida caliente que se toma con churros"]
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function norm(s){return String(s).toUpperCase().replace(/Ñ/g,'\u0001').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u0001/g,'Ñ').replace(/[^A-ZÑ]/g,'');}
const K=(r,c)=>r+','+c;
let puzzle=null,active=null,dir='A',values={},revealed=false;

function parse(text){
 const out=[],seen=new Set(),warn=[];
 const lines=text.split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
 for(const l of lines){
  let m=l.match(/^([^:;=\t]+)[:;=\t]\s*(.*)$/);
  if(!m)m=l.match(/^(.+?)\s+-\s+(.*)$/);
  const raw=m?m[1]:l,clue=m?m[2].trim():'';
  const w=norm(raw);
  if(w.length<2||w.length>15){warn.push('«'+raw.trim()+'» debe tener entre 2 y 15 letras');continue;}
  if(seen.has(w))continue;
  if(out.length>=20){warn.push('solo se usan las 20 primeras palabras');break;}
  seen.add(w);out.push({w,clue:clue||('Palabra de '+w.length+' letras que empieza por '+w[0])});
 }
 return {entries:out,warn};
}
function bounds(cells){let r0=Infinity,r1=-Infinity,c0=Infinity,c1=-Infinity;for(const k of cells.keys()){const [r,c]=k.split(',').map(Number);r0=Math.min(r0,r);r1=Math.max(r1,r);c0=Math.min(c0,c);c1=Math.max(c1,c);}return {r0,r1,c0,c1,h:r1-r0+1,w:c1-c0+1};}
function scorePlace(cells,w,r,c,d){
 const dr=d==='D'?1:0,dc=d==='A'?1:0;
 if(cells.has(K(r-dr,c-dc))||cells.has(K(r+dr*w.length,c+dc*w.length)))return -1;
 let cross=0;
 for(let i=0;i<w.length;i++){
  const rr=r+dr*i,cc=c+dc*i,ch=cells.get(K(rr,cc));
  if(ch!==undefined){if(ch!==w[i])return -1;cross++;}
  else{
   if(d==='A'){if(cells.has(K(rr-1,cc))||cells.has(K(rr+1,cc)))return -1;}
   else{if(cells.has(K(rr,cc-1))||cells.has(K(rr,cc+1)))return -1;}
  }
 }
 return cross===w.length?-1:cross;
}
function attempt(entries,randomize){
 const order=entries.slice().sort((a,b)=>b.w.length-a.w.length);
 if(randomize){for(let i=order.length-1;i>0;i--){if(Math.random()<.45){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}}}
 const cells=new Map(),placed=[],left=[];
 function put(e,r,c,d){for(let i=0;i<e.w.length;i++)cells.set(K(r+(d==='D'?i:0),c+(d==='A'?i:0)),e.w[i]);placed.push({...e,r,c,d});}
 put(order[0],0,0,randomize&&Math.random()<.3?'D':'A');
 let pending=order.slice(1);
 for(let pass=0;pass<2&&pending.length;pass++){
  const next=[];
  for(const e of pending){
   let best=null,bs=-Infinity;const b=bounds(cells);
   for(const [k,ch] of cells){
    const [r,c]=k.split(',').map(Number);
    for(let i=0;i<e.w.length;i++){if(e.w[i]!==ch)continue;
     for(const d of ['A','D']){
      const sr=d==='D'?r-i:r,sc=d==='A'?c-i:c;
      const cr=scorePlace(cells,e.w,sr,sc,d);if(cr<=0)continue;
      const er=sr+(d==='D'?e.w.length-1:0),ec=sc+(d==='A'?e.w.length-1:0);
      const h=Math.max(b.r1,er)-Math.min(b.r0,sr)+1,w=Math.max(b.c1,ec)-Math.min(b.c0,sc)+1;
      if(h>23||w>23)continue;
      const s=cr*30-h*w*.35-Math.abs(h-w)*1.5-(h>w? (h-w)*2:0)+Math.random()*(randomize?14:5);
      if(s>bs){bs=s;best={sr,sc,d};}
     }
    }
   }
   if(best)put(e,best.sr,best.sc,best.d);else next.push(e);
  }
  pending=next;
 }
 left.push(...pending);
 const b=bounds(cells);
 return {cells,placed,left,b,score:placed.length*10000-b.h*b.w*8-Math.max(b.h,b.w)*20-Math.max(0,b.h-b.w)*35};
}
function generate(entries){
 let best=null;
 for(let i=0;i<36;i++){const a=attempt(entries,i>0);if(!best||a.score>best.score)best=a;}
 const {b}=best,cells=new Map();
 for(const [k,v] of best.cells){const [r,c]=k.split(',').map(Number);cells.set(K(r-b.r0,c-b.c0),v);}
 const placed=best.placed.map(p=>({...p,r:p.r-b.r0,c:p.c-b.c0}));
 const nums={};let n=0;
 for(let r=0;r<b.h;r++)for(let c=0;c<b.w;c++){const here=placed.filter(p=>p.r===r&&p.c===c);if(here.length){n++;nums[K(r,c)]=n;here.forEach(p=>p.n=n);}}
 placed.sort((a,b)=>a.n-b.n);
 return {cells,placed,left:best.left,h:b.h,w:b.w,nums,title:$('#titleInput').value.trim()||'Mi crucigrama'};
}
function wordCells(p){return [...p.w].map((_,i)=>K(p.r+(p.d==='D'?i:0),p.c+(p.d==='A'?i:0)));}
function wordsAt(k){return puzzle.placed.filter(p=>wordCells(p).includes(k));}
function currentWord(){if(!active)return null;const ws=wordsAt(active);return ws.find(p=>p.d===dir)||ws[0]||null;}
function inputAt(k){return $('#board').querySelector('input[data-k="'+k+'"]');}

function render(){
 const p=puzzle,board=$('#board');
 $('#puzzleTitle').textContent=p.title;
 board.style.gridTemplateColumns='repeat('+p.w+',minmax(0,1fr))';
 board.style.maxWidth=Math.min(640,p.w*46)+'px';
 board.style.minWidth=(p.w*23)+'px';
 let h='';
 for(let r=0;r<p.h;r++)for(let c=0;c<p.w;c++){const k=K(r,c);if(!p.cells.has(k)){h+='<div class="cell empty" aria-hidden="true"></div>';continue;}
 h+='<div class="cell" data-k="'+k+'">'+(p.nums[k]?'<span class="n">'+p.nums[k]+'</span>':'')+'<input type="text" data-k="'+k+'" maxlength="3" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Fila '+(r+1)+', columna '+(c+1)+'" value="'+esc(values[k]||'')+'"></div>';}
 board.innerHTML=h;
 for(const [d,id] of [['A','#across'],['D','#down']]){
  const list=p.placed.filter(x=>x.d===d);
  $(id).innerHTML=list.length?list.map(x=>'<li><button type="button" data-i="'+p.placed.indexOf(x)+'"><b>'+x.n+'.</b> '+esc(x.clue)+' ('+x.w.length+')</button></li>').join(''):'<li>Ninguna</li>';
 }
 active=wordCells(p.placed[0])[0];dir=p.placed[0].d;highlight();
}
function highlight(){
 if(!puzzle||!active)return;
 const p=currentWord(),wc=new Set(p?wordCells(p):[]);
 $$('#board .cell:not(.empty)').forEach(el=>{el.classList.toggle('word',wc.has(el.dataset.k));el.classList.toggle('active',el.dataset.k===active);});
 $$('.clues button').forEach(b=>{const x=puzzle.placed[+b.dataset.i];b.classList.toggle('sel',x===p);b.classList.toggle('solved',wordCells(x).every(k=>values[k]===puzzle.cells.get(k)));});
 if(p)$('#current').innerHTML='<b>'+p.n+' '+(p.d==='A'?'horizontal':'vertical')+':</b> '+esc(p.clue);
}
function focusCell(k){if(!k)return;active=k;const i=inputAt(k);if(i){i.focus({preventScroll:true});i.select();}highlight();}
function setVal(k,v){values[k]=v;const i=inputAt(k);if(i){i.value=v;i.parentElement.classList.remove('bad','good');}}
function solved(){return [...puzzle.cells].every(([k,v])=>values[k]===v);}
function celebrate(){if(solved()){$('#current').textContent='🎉 ¡Crucigrama completado!';confetti(['#e94f37','#2457d6','#ffd84d','#172044'],100);}}

$('#board').addEventListener('click',e=>{const i=e.target.closest('input');if(!i)return;const k=i.dataset.k;if(active===k){const ws=wordsAt(k);if(ws.length>1)dir=dir==='A'?'D':'A';}else{active=k;const ws=wordsAt(k);if(!ws.some(p=>p.d===dir))dir=ws[0].d;}i.select();highlight();});
$('#board').addEventListener('focusin',e=>{const i=e.target.closest('input');if(!i)return;active=i.dataset.k;const ws=wordsAt(active);if(!ws.some(p=>p.d===dir))dir=ws[0].d;highlight();});
$('#board').addEventListener('input',e=>{
 const i=e.target.closest('input');if(!i)return;const k=i.dataset.k,v=norm(i.value),ch=v?v[v.length-1]:'';
 setVal(k,ch);
 if(ch){const p=currentWord(),cs=wordCells(p),idx=cs.indexOf(k);let next=cs.slice(idx+1).find(x=>!values[x])||cs[idx+1];if(next)focusCell(next);else i.select();}
 highlight();save();celebrate();
});
$('#board').addEventListener('keydown',e=>{
 const i=e.target.closest('input');if(!i)return;const k=i.dataset.k,[r,c]=k.split(',').map(Number);
 if(e.key==='Backspace'){e.preventDefault();if(values[k])setVal(k,'');else{const cs=wordCells(currentWord()),idx=cs.indexOf(k);if(idx>0){focusCell(cs[idx-1]);setVal(cs[idx-1],'');}}highlight();save();return;}
 const mv={ArrowRight:[0,1,'A'],ArrowLeft:[0,-1,'A'],ArrowDown:[1,0,'D'],ArrowUp:[-1,0,'D']}[e.key];
 if(mv){e.preventDefault();let rr=r+mv[0],cc=c+mv[1];while(rr>=0&&cc>=0&&rr<puzzle.h&&cc<puzzle.w){if(puzzle.cells.has(K(rr,cc))){dir=mv[2];focusCell(K(rr,cc));const ws=wordsAt(active);if(!ws.some(p=>p.d===dir))dir=ws[0].d;highlight();break;}rr+=mv[0];cc+=mv[1];}}
});
$$('.clues').forEach(box=>box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const p=puzzle.placed[+b.dataset.i];dir=p.d;const cs=wordCells(p);focusCell(cs.find(k=>!values[k])||cs[0]);}));

function message(s,err){$('#msg').textContent=s;$('#msg').classList.toggle('err',!!err);}
function create(keep){
 const {entries,warn}=parse($('#words').value);
 if(entries.length<2){message('Escribe al menos dos palabras válidas, una por línea.'+(warn.length?' '+warn.join('; ')+'.':''),true);return false;}
 puzzle=generate(entries);values={};revealed=false;$('#reveal').textContent='Ver solución';
 render();
 let s=puzzle.placed.length+' de '+entries.length+' palabras colocadas.';
 if(puzzle.left.length)s+=' Sin colocar: '+puzzle.left.map(x=>x.w).join(', ')+'. Prueba otra disposición.';
 if(warn.length)s+=' Aviso: '+warn.join('; ')+'.';
 message(s,false);save();return true;
}
function save(){if(!puzzle)return;try{localStorage.setItem('cruza-letras',JSON.stringify({title:$('#titleInput').value,words:$('#words').value,puzzle:{...puzzle,cells:[...puzzle.cells]},values}));}catch(e){}}
function loadPreset(k){const p=PRESETS[k];if(!p)return;$('#titleInput').value=p[0];$('#words').value=p[1];create();}
$('#preset').onchange=e=>loadPreset(e.target.value);
$('#create').onclick=()=>{if(create()&&innerWidth<=820)$('#play').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});};
$('#again').onclick=()=>create();
$('#clearWords').onclick=()=>{$('#words').value='';$('#words').focus();message('Escribe tus propias palabras y pulsa «Crear crucigrama».');};
$('#titleInput').addEventListener('input',()=>{if(puzzle){puzzle.title=$('#titleInput').value.trim()||'Mi crucigrama';$('#puzzleTitle').textContent=puzzle.title;save();}});
$('#checkBtn').onclick=()=>{let bad=0,empty=0;for(const [k,v] of puzzle.cells){const el=inputAt(k).parentElement;el.classList.remove('bad','good');if(!values[k])empty++;else if(values[k]!==v){bad++;el.classList.add('bad');}else el.classList.add('good');}
 $('#current').textContent=bad||empty?'Letras incorrectas: '+bad+' · Casillas vacías: '+empty+'.':'🎉 ¡Todo correcto!';if(!bad&&!empty)celebrate();};
$('#hint').onclick=()=>{let k=active;if(!k||values[k]===puzzle.cells.get(k)){const p=currentWord();const cs=p?wordCells(p):[];k=cs.find(x=>values[x]!==puzzle.cells.get(x))||[...puzzle.cells.keys()].find(x=>values[x]!==puzzle.cells.get(x));}if(k){setVal(k,puzzle.cells.get(k));highlight();save();celebrate();}};
$('#reveal').onclick=()=>{revealed=!revealed;for(const [k,v] of puzzle.cells)setVal(k,revealed?v:'');$('#reveal').textContent=revealed?'Ocultar solución':'Ver solución';highlight();save();};
$('#reset').onclick=()=>{for(const k of puzzle.cells.keys())setVal(k,'');revealed=false;$('#reveal').textContent='Ver solución';highlight();save();};

function printPage(sol){
 const p=puzzle,size=Math.min(34,Math.floor(680/p.w),Math.floor(620/p.h));
 let h='<section class="printpage"><h1>'+esc(p.title)+(sol?' — Solución':'')+'</h1><div class="who">'+(sol?'':'Nombre: ______________________________ &nbsp;&nbsp; Fecha: ______________')+'</div><div class="pgrid" style="grid-template-columns:repeat('+p.w+','+size+'px);width:'+p.w*size+'px">';
 for(let r=0;r<p.h;r++)for(let c=0;c<p.w;c++){const k=K(r,c);h+=p.cells.has(k)?'<div style="height:'+size+'px">'+(p.nums[k]?'<small>'+p.nums[k]+'</small>':'')+(sol?esc(p.cells.get(k)):'' )+'</div>':'<div class="pe" style="height:'+size+'px"></div>';}
 h+='</div><div class="pclues">';
 for(const [d,name] of [['A','Horizontales'],['D','Verticales']])h+='<div><h3>'+name+'</h3>'+p.placed.filter(x=>x.d===d).map(x=>'<p><b>'+x.n+'.</b> '+esc(x.clue)+' ('+x.w.length+')</p>').join('')+'</div>';
 return h+'</div></section>';
}
$('#print').onclick=()=>{if(!puzzle)return;$('#printArea').innerHTML=printPage(false)+($('#withSol').checked?printPage(true):'');window.print();};

function encode(obj){const bytes=new TextEncoder().encode(JSON.stringify(obj));let s='';bytes.forEach(b=>s+=String.fromCharCode(b));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
function decode(s){s=s.replace(/-/g,'+').replace(/_/g,'/');const bin=atob(s);return JSON.parse(new TextDecoder().decode(Uint8Array.from(bin,c=>c.charCodeAt(0))));}
$('#share').onclick=async()=>{
 if(!puzzle)return;
 const data={t:puzzle.title,h:puzzle.h,w:puzzle.w,p:puzzle.placed.map(p=>[p.w,p.clue,p.r,p.c,p.d])};
 const url='https://ivanmiazoso.github.io/generador-de-crucigramas/#c='+encode(data);
 try{await navigator.clipboard.writeText(url);$('#current').textContent='Enlace copiado. Quien lo abra verá este mismo crucigrama sin resolver.';}
 catch(e){window.prompt('Copia este enlace:',url);}
};
function fromHash(){
 if(!location.hash.startsWith('#c='))return false;
 try{
  const d=decode(location.hash.slice(3));
  if(!d||!Number.isInteger(d.h)||!Number.isInteger(d.w)||d.h<1||d.w<1||d.h>23||d.w>23||!Array.isArray(d.p)||!d.p.length||d.p.length>20)throw Error('bad');
  const cells=new Map(),placed=[];
  for(const a of d.p){const w=norm(a[0]),r=a[2],c=a[3],dd=a[4];if(!w||w.length>15||!Number.isInteger(r)||!Number.isInteger(c)||!['A','D'].includes(dd))throw Error('bad');
   for(let i=0;i<w.length;i++){const rr=r+(dd==='D'?i:0),cc=c+(dd==='A'?i:0);if(rr<0||cc<0||rr>=d.h||cc>=d.w)throw Error('bad');const old=cells.get(K(rr,cc));if(old&&old!==w[i])throw Error('bad');cells.set(K(rr,cc),w[i]);}
   placed.push({w,clue:String(a[1]||'').slice(0,200),r,c,d:dd});}
  const nums={};let n=0;for(let r=0;r<d.h;r++)for(let c=0;c<d.w;c++){const here=placed.filter(p=>p.r===r&&p.c===c);if(here.length){n++;nums[K(r,c)]=n;here.forEach(p=>p.n=n);}}
  placed.sort((a,b)=>a.n-b.n);
  puzzle={cells,placed,left:[],h:d.h,w:d.w,nums,title:String(d.t||'Mi crucigrama').slice(0,70)};
  $('#titleInput').value=puzzle.title;$('#words').value=placed.map(p=>p.w+': '+p.clue).join('\n');values={};render();message('Has abierto un crucigrama compartido.');return true;
 }catch(e){message('El enlace del crucigrama no es válido.',true);return false;}
}
if(!fromHash()){
 let restored=false;
 try{const s=JSON.parse(localStorage.getItem('cruza-letras')||'null');if(s&&s.puzzle){puzzle={...s.puzzle,cells:new Map(s.puzzle.cells)};values=s.values||{};$('#titleInput').value=s.title;$('#words').value=s.words;render();message(puzzle.placed.length+' palabras colocadas.');restored=true;}}catch(e){restored=false;}
 if(!restored)loadPreset('animales');
}
addEventListener('hashchange',fromHash);
})();
