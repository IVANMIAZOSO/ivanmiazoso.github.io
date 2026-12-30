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


const MSG=[
['todos','carino','Que el {año} te traiga salud, tiempo para disfrutar y muchos motivos para sonreír.'],
['todos','carino','Gracias por compartir este año conmigo. Te deseo un {año} lleno de paz, cariño y buenos momentos.'],
['todos','carino','Ojalá cada mes del {año} te regale una sorpresa bonita y alguien con quien compartirla.'],
['todos','carino','Dejemos atrás lo que pesa y brindemos por todo lo bueno que nos espera en {año}.'],
['familia','carino','Que en {año} sigamos llenando la mesa de risas, abrazos y momentos para recordar.'],
['familia','carino','Mi mejor deseo para {año} es veros bien y disfrutar de muchos días juntos en familia.'],
['familia','carino','Gracias por hacer de cada año un hogar. Que el {año} nos encuentre siempre unidos.'],
['amigos','carino','Brindo por nuestra amistad y por todas las aventuras que viviremos en {año}.'],
['amigos','carino','Tenerte cerca hace mejores los días. Que este {año} nos regale muchas tardes más juntos.'],
['amigos','carino','Que el {año} cumpla tus deseos y que yo esté allí para celebrarlos contigo.'],
['pareja','carino','Empieza un año nuevo y mi deseo sigue siendo el mismo: recorrerlo de tu mano. Feliz {año}.'],
['pareja','carino','Que el {año} nos encuentre riéndonos de cualquier tontería y queriéndonos un poquito más.'],
['pareja','carino','Por todos los planes que nos faltan por vivir juntos. Bienvenido, {año}, si es contigo.'],
['trabajo','carino','Gracias por tu ayuda y tu buen humor durante este año. Te deseo un {año} lleno de proyectos ilusionantes.'],
['trabajo','breve','¡Feliz {año}! Que sea un año de buenos proyectos y grandes satisfacciones.'],
['trabajo','formal','Le deseo un próspero {año}, repleto de salud, bienestar y nuevos logros personales y profesionales.'],
['todos','formal','Le envío mis mejores deseos para el {año}. Que sea un año de salud, tranquilidad y felicidad.'],
['todos','formal','Con motivo del nuevo año, reciba mis deseos más sinceros de paz y prosperidad para {año}.'],
['familia','formal','Te deseo a ti y a toda tu familia un {año} lleno de salud y felicidad.'],
['todos','breve','¡Feliz {año}! Salud, amor y mucha suerte.'],
['todos','breve','Que el {año} te sonría. ¡Feliz Año Nuevo!'],
['todos','breve','Nuevo año, nuevos abrazos. ¡Feliz {año}!'],
['familia','breve','¡Feliz {año}, familia! Un abrazo enorme para empezar el año.'],
['amigos','breve','¡Por otro año de amistad! Feliz {año}.'],
['pareja','breve','Otro año, el mismo amor. Feliz {año}, mi vida.'],
['todos','gracioso','Que en {año} se cumplan tus propósitos. Y si no, que al menos te sobren bocadillos en todas las fiestas.'],
['todos','gracioso','Te deseo un {año} con menos lunes, más vacaciones y el wifi siempre a máxima velocidad.'],
['todos','gracioso','Que las doce uvas te den suerte y que en ninguna cena tengas que fregar tú. ¡Feliz {año}!'],
['familia','gracioso','Prometo escribir bien la fecha a partir de febrero. Mientras tanto, ¡feliz {año} a toda la familia!'],
['familia','gracioso','En {año} prometo ayudar a recoger la mesa. Esta es mi aportación oficial: empezar deseándoos feliz año.'],
['amigos','gracioso','Mi propósito para {año} es portarme bien. Cuento contigo para que no dure demasiado.'],
['amigos','gracioso','Que en {año} tengamos más planes de los que caben en la agenda y menos alarmas por la mañana.'],
['pareja','gracioso','Otro año contigo y todavía te cedo el trozo más grande… bueno, a veces. ¡Feliz {año}!'],
['pareja','gracioso','Puedes quedarte con la mitad de mi cama durante todo {año}. Es mi propósito más generoso.'],
['trabajo','gracioso','Que en {año} las reuniones sean cortas, el café esté caliente y el viernes llegue pronto.'],
['todos','gracioso','Feliz {año}: mismo yo, calendario nuevo y grandes planes para no hacer la siesta… casi seguro que la haré.'],
['familia','carino','Os mando un abrazo de los largos para que el {año} empiece con todo el cariño que os merecéis.'],
['amigos','carino','Gracias por las conversaciones, las risas y los planes improvisados. ¡Vamos a por otro gran año en {año}!']
];
const DESIGNS=[
{name:'Rosa',bg:'#f8dcd8',bg2:'#f3c9cb',fg:'#76213d',ac:'#b65d69',decor:'flowers'},
{name:'Burdeos',bg:'#641c35',bg2:'#8f2948',fg:'#fff5e9',ac:'#efc58d',decor:'stars'},
{name:'Oliva',bg:'#edf0df',bg2:'#dce4c9',fg:'#304c3b',ac:'#718765',decor:'flowers'},
{name:'Cielo',bg:'#dfeef2',bg2:'#c5dce8',fg:'#23445d',ac:'#c87962',decor:'sun'},
{name:'Melocotón',bg:'#ffe6c5',bg2:'#ffd0a8',fg:'#783c2c',ac:'#c96d48',decor:'sun'}
];
const FORMATS={square:[1080,1080],story:[1080,1920],wide:[1440,900]};
const WHO={todos:'Para todos',familia:'Familia',amigos:'Amigos',pareja:'Pareja',trabajo:'Trabajo'};
const TONE={carino:'Cariñoso',gracioso:'Gracioso',breve:'Breve',formal:'Formal'};
let current=0,design=0,format='square';
const now=new Date();
function defaultYear(){const d=new Date();return d.getMonth()===0?d.getFullYear():d.getFullYear()+1;}
$('#year').value=defaultYear();
function year(){const v=Number($('#year').value);return Number.isInteger(v)&&v>=2020&&v<=2100?v:defaultYear();}
const fill=s=>s.replaceAll('{año}',String(year()));
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');

// Muestra los mensajes específicos del destinatario y, si faltan, completa con los generales.
function matches(forList){
 const who=$('#who').value,tone=$('#tone').value;
 let strict=MSG.map((m,i)=>i).filter(i=>MSG[i][0]===who&&MSG[i][1]===tone);
 if(who!=='todos'){
   const general=MSG.map((m,i)=>i).filter(i=>MSG[i][0]==='todos'&&MSG[i][1]===tone);
   strict=strict.concat(general);
 }
 if(!strict.length)strict=MSG.map((m,i)=>i).filter(i=>(MSG[i][0]===who||MSG[i][0]==='todos'));
 if(forList){const q=norm($('#search').value.trim());if(q)strict=strict.filter(i=>norm(fill(MSG[i][2])).includes(q));}
 return strict;
}
function choose(i){current=i;$('#message').value=fill(MSG[i][2]);render();}
function generate(){const a=matches(false);const b=a.filter(i=>i!==current);const pool=b.length?b:a;choose(pool[Math.floor(Math.random()*pool.length)]);}

function star(c,x,y,r,col){c.fillStyle=col;c.beginPath();for(let i=0;i<8;i++){const a=-Math.PI/2+i*Math.PI/4,rr=i%2?r*.3:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.closePath();c.fill();}
function branch(c,x,y,s,rot,d){
 c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
 c.strokeStyle=d.ac;c.lineWidth=4;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(15,-130,0,-260);c.stroke();
 for(let i=0;i<6;i++){const yy=-35-i*38;for(const side of [-1,1]){c.save();c.translate(5,yy);c.rotate(side*.85);c.fillStyle=d.ac;c.globalAlpha=.65;c.beginPath();c.ellipse(0,-25,13,29,0,0,Math.PI*2);c.fill();c.restore();}}
 c.globalAlpha=1;
 for(let i=0;i<8;i++){c.save();c.translate(0,-265);c.rotate(i*Math.PI/4);c.fillStyle=d.ac;c.beginPath();c.ellipse(0,-22,14,24,0,0,Math.PI*2);c.fill();c.restore();}
 c.fillStyle=d.bg;c.beginPath();c.arc(0,-265,12,0,Math.PI*2);c.fill();c.restore();
}
function wrap(c,text,max){
 const out=[];for(const para of text.split('\n')){let line='';for(const word of para.split(/\s+/).filter(Boolean)){
 const test=line?line+' '+word:word;
 if(c.measureText(test).width<=max){line=test;continue;}
 if(line){out.push(line);line='';}
 if(c.measureText(word).width>max){for(const ch of word){if(c.measureText(line+ch).width>max&&line){out.push(line);line=ch;}else line+=ch;}}
 else line=word;
 }out.push(line);}return out;
}
function fitFont(c,text,family,size,max,weight='400'){let s=size;do{c.font=weight+' '+s+'px '+family;if(c.measureText(text).width<=max)break;s-=2;}while(s>16);return s;}

function draw(){
 const cv=$('#card'),c=cv.getContext('2d'),[w,h]=FORMATS[format],d=DESIGNS[design];
 if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}
 const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,d.bg);g.addColorStop(1,d.bg2);c.fillStyle=g;c.fillRect(0,0,w,h);
 c.strokeStyle=d.ac;c.lineWidth=3;c.strokeRect(32,32,w-64,h-64);c.lineWidth=1;c.strokeRect(46,46,w-92,h-92);
 if(d.decor==='flowers'){const s=format==='wide'?.72:format==='story'?1.25:1;branch(c,75,h-60,s*.65,-.12,d);branch(c,w-75,h-60,s*.65,.12,d);
 }else if(d.decor==='sun'){
 c.fillStyle=d.ac;c.globalAlpha=.18;c.beginPath();c.arc(w/2,h*.34,Math.min(w,h)*.27,0,Math.PI*2);c.fill();c.globalAlpha=1;
 c.strokeStyle=d.ac;c.globalAlpha=.45;c.lineWidth=3;for(let i=0;i<32;i++){const a=i*Math.PI/16,r1=Math.min(w,h)*.29,r2=r1+20;c.beginPath();c.moveTo(w/2+Math.cos(a)*r1,h*.34+Math.sin(a)*r1);c.lineTo(w/2+Math.cos(a)*r2,h*.34+Math.sin(a)*r2);c.stroke();}c.globalAlpha=1;
 }else{
 for(let i=0;i<36;i++){const x=75+((i*173)%Math.max(1,w-150)),y=75+((i*257)%Math.max(1,h-150));const edge=x<w*.18||x>w*.82||y<h*.15||y>h*.86;if(edge)star(c,x,y,7+(i%4)*4,d.ac);}
 }
 c.textAlign='center';c.textBaseline='middle';c.fillStyle=d.fg;
 const wide=format==='wide',story=format==='story';
 const y1=wide?125:story?410:190,y2=wide?285:story?700:420,y3=wide?440:story?930:555;
 const to=$('#to').value.trim(),from=$('#from').value.trim();
 c.font='700 28px Nunito,sans-serif';
 const greet=to?'Para '+to:'UN NUEVO COMIENZO';
 fitFont(c,greet,'Nunito,sans-serif',30,w-300,'700');c.fillText(greet,w/2,y1);
 c.font='120px "Great Vibes",cursive';fitFont(c,'Feliz Año Nuevo','"Great Vibes",cursive',wide?120:145,w-220);c.fillText('Feliz Año Nuevo',w/2,y1+(wide?0:0)+(wide?95:125));
 // El año se coloca debajo del saludo
 c.font='700 150px "Playfair Display",serif';c.fillText(String(year()),w/2,y2+(wide?45:story?90:80));
 const msg=$('#message').value.trim();
 const maxW=w-(wide?360:230),top=y3+(wide?55:story?150:125),bottom=h-(wide?145:story?330:190);
 let size=wide?38:44,lines=[];
 do{c.font='400 '+size+'px Nunito,sans-serif';lines=wrap(c,msg,maxW);if(lines.length*size*1.35<=bottom-top)break;size-=2;}while(size>18);
 const lh=size*1.35,start=(top+bottom)/2-(lines.length-1)*lh/2;
 lines.forEach((l,i)=>c.fillText(l,w/2,start+i*lh));
 if(from){fitFont(c,from,'"Great Vibes",cursive',64,w-400);c.fillText(from,w/2,h-(wide?105:story?235:125));}
 else star(c,w/2,h-(wide?105:story?235:125),18,d.ac);
 $('#sizeLabel').textContent=w+' × '+h+' px';
}
function fullText(){const to=$('#to').value.trim(),from=$('#from').value.trim();return (to?'Para '+to+':\n':'')+'¡Feliz '+year()+'!\n'+$('#message').value.trim()+(from?'\n'+from:'');}
function list(){
 const box=$('#msgList');box.innerHTML='';const a=matches(true);
 for(const i of a){const m=MSG[i],el=document.createElement('article');el.className='msg';
 const sm=document.createElement('small');sm.textContent=WHO[m[0]]+' · '+TONE[m[1]];
 const p=document.createElement('p');p.textContent=fill(m[2]);
 const b=document.createElement('button');b.type='button';b.textContent='Usar este mensaje';
 b.onclick=()=>{choose(i);$('#crear').scrollIntoView({behavior:RM?'auto':'smooth'});$('#status').textContent='Mensaje añadido a tu tarjeta.';};
 el.append(sm,p,b);box.appendChild(el);}
 $('#empty').classList.toggle('hidden',a.length>0);
}
function render(){draw();$('#chars').textContent=$('#message').value.length+'/280';$('#wa').href=waLink(fullText());}
function changeFilters(){const a=matches(false);let changed=false;
 if(!$('#message').value.trim()||$('#message').value===lastGenerated||isGenerated()){choose(a[0]);changed=true;}
 list();render();return changed;}
let lastGenerated='';
function isGenerated(){return MSG.some(m=>fill(m[2])===$('#message').value)||MSG.some(m=>m[2].replaceAll('{año}',String(previousYear))===$('#message').value);}
let previousYear=year();

DESIGNS.forEach((d,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed',String(i===design));if(i===design)b.className='on';
 const sw=document.createElement('i');sw.style.background='linear-gradient(135deg,'+d.bg+' 50%,'+d.ac+' 50%)';b.append(sw,document.createTextNode(d.name));
 b.onclick=()=>{design=i;$$('#designs button').forEach((x,j)=>{x.classList.toggle('on',j===i);x.setAttribute('aria-pressed',String(j===i));});render();};$('#designs').appendChild(b);});
$$('#formats button').forEach(b=>b.onclick=()=>{format=b.dataset.f;$$('#formats button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',String(x===b));});render();});
['to','from','message'].forEach(id=>$('#'+id).addEventListener('input',()=>{render();$('#status').textContent='';}));
$('#generate').onclick=()=>{generate();lastGenerated=$('#message').value;$('#status').textContent='';};
$('#who').onchange=changeFilters;$('#tone').onchange=changeFilters;$('#search').oninput=list;
$('#year').addEventListener('input',()=>{const old=previousYear,y=year();if(MSG.some(m=>m[2].replaceAll('{año}',String(old))===$('#message').value))$('#message').value=$('#message').value.replaceAll(String(old),String(y));previousYear=y;render();list();});
$('#download').onclick=()=>$('#card').toBlob(blob=>{if(!blob){$('#status').textContent='No se pudo crear la imagen. Inténtalo de nuevo.';return;}const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='feliz-'+year()+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(u),1500);$('#status').textContent='Tarjeta descargada en PNG.';confetti(['#d96f7c','#8f2948','#c49a5c','#81906d'],100);},'image/png');
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(fullText());$('#status').textContent='Texto copiado.';}catch(e){const t=document.createElement('textarea');t.value=fullText();document.body.appendChild(t);t.select();let ok=false;try{ok=document.execCommand('copy');}catch(_){}t.remove();$('#status').textContent=ok?'Texto copiado.':'No se pudo copiar. Selecciona el mensaje y cópialo manualmente.';}};
$('#print').onclick=()=>window.print();
choose(0);lastGenerated=$('#message').value;list();
if(document.fonts)document.fonts.ready.then(render);
