// Palabra Colgada — juego de la página Juegos de Pizarra. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860),W=600,H=860;
let state='menu',t=0,score=0;
const CF='"Cabin Sketch",Kalam,"Lilita One",sans-serif',WH='#f4f1e8',YE='#ffe680',PK='#ffadc8',BL='#9ad8ff',GR='#b8f0a0',OR='#ffc078';
function bd(){ctx.fillStyle='#22352b';ctx.fillRect(-20,-20,640,900);ctx.fillStyle='rgba(255,255,255,.035)';for(let i=0;i<9;i++){ctx.beginPath();ctx.ellipse((i*173)%600,(i*271)%860,140,50,i,0,7);ctx.fill();}ctx.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<120;i++)ctx.fillRect((i*97)%600,(i*61)%860,2,1);}
function sty(c,w){ctx.strokeStyle=c||WH;ctx.lineWidth=w||4;ctx.lineCap='round';ctx.lineJoin='round';}
function ln(a,b,c,d,col,w){sty(col,w);ctx.globalAlpha=.9;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();ctx.globalAlpha=.35;ctx.beginPath();ctx.moveTo(a+1.5,b-1);ctx.lineTo(c+1,d+1.5);ctx.stroke();ctx.globalAlpha=1;}
function cir(x,y,r,col,fill,w){if(fill){ctx.fillStyle=fill;ctx.globalAlpha=.55;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.globalAlpha=1;}sty(col,w);ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();ctx.globalAlpha=.35;ctx.beginPath();ctx.arc(x+1.5,y-1,r,.2,6.5);ctx.stroke();ctx.globalAlpha=1;}
function box(x,y,w,h,col,fill,lw){if(fill){ctx.fillStyle=fill;ctx.globalAlpha=.5;ctx.fillRect(x,y,w,h);ctx.globalAlpha=1;}sty(col,lw);ctx.globalAlpha=.9;ctx.strokeRect(x,y,w,h);ctx.globalAlpha=.35;ctx.strokeRect(x+1.5,y-1,w,h);ctx.globalAlpha=1;}
function tx(s,x,y,size,col,al){K.text(ctx,s,x,y,size||28,col||WH,al||'center',CF);}
const live=()=>state==='play'&&K.playing;
function onTap(fn){cv.addEventListener('pointerdown',e=>{e.preventDefault();if(live())fn(K.pos(e));});}
let ptr=null;cv.addEventListener('pointerdown',e=>{ptr=K.pos(e);});cv.addEventListener('pointermove',e=>{if(ptr||e.pointerType==='mouse')ptr=K.pos(e);});addEventListener('pointerup',()=>{ptr=null;});
function hud(s,y){tx(s,300,y||54,32,YE);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[YE,PK,BL,GR][i%4],'rgba(255,255,255,.06)',4);tx(o,x+w/2,y+(h||90)/2+12,34,WH);});return w;}
function hitBtn(p,n,y,h){if(p.y<y||p.y>y+(h||90))return -1;const w=(560-(n-1)*14)/n;for(let i=0;i<n;i++){const x=20+i*(w+14);if(p.x>=x&&p.x<=x+w)return i;}return -1;}
const SLUG="palabra-colgada",NAME="Palabra Colgada",EMO="🔤",UNIT="palabras",TIP="Empieza por las vocales y las letras más comunes (E, A, O, S, R, N). Seis fallos y se completa el dibujo.",INTRO="Adivina la palabra oculta letra a letra. Cada letra que no está añade un trazo al dibujo; con 6 fallos se acaba. ¡Encadena palabras!",HINT="Toca las letras";
const WS=['PIZARRA','COLEGIO','CUADERNO','LAPICERO','MOCHILA','RECREO','BIBLIOTECA','ESCUELA','DIBUJO','REGLA','CARPETA','TIJERAS','PEGAMENTO','ESTUCHE','MAESTRA','PUPITRE','LIBRETA','HISTORIA','PINCEL','CIENCIAS','PLANETA','BALLENA','MARIPOSA','ELEFANTE','JIRAFA','GUITARRA','BICICLETA','MONTAÑA','CASTILLO','CARACOL','ESTRELLA','CHOCOLATE','NARANJA','TORTUGA','COCODRILO','CANGURO','PARAGUAS','ZAPATO','VENTANA','CALENDARIO'];
const AB='ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');let w,used,err;
function newW(){w=WS[K.ri(0,WS.length-1)];used=new Set();err=0;}
function init(){newW();}
function guess(l){if(!live()||used.has(l))return;used.add(l);if(w.includes(l)){K.tone(600,.08,'triangle',.15);if([...w].every(c=>used.has(c))){score++;K.sfx('win');setTimeout(()=>{if(state==='play')newW();},900);}}else{err++;K.sfx('hit');if(err>=6)setTimeout(over,900);}}
onTap(p=>{const c=Math.floor((p.x-15)/63),r=Math.floor((p.y-560)/70);if(c<0||c>8||r<0||r>2)return;const l=AB[r*9+c];if(l)guess(l);});
addEventListener('keydown',e=>{const k=e.key.toUpperCase();if(AB.includes(k))guess(k);});
function update(dt){}
function draw(){bd();if(!w)return;const P=[()=>ln(380,400,520,400),()=>ln(420,400,420,130),()=>ln(420,130,500,130),()=>cir(500,180,26),()=>ln(500,206,500,300),()=>{ln(500,230,470,270);ln(500,230,530,270);ln(500,300,475,350);ln(500,300,525,350);}];ln(380,400,520,400,WH,3);for(let i=0;i<err;i++){sty(PK,4);P[i]();}
 const lw=Math.min(52,540/w.length);[...w].forEach((c,i)=>{const x=300-w.length*lw/2+i*lw+lw/2;ln(x-lw*.35,480,x+lw*.35,480,WH,3);if(used.has(c)||err>=6)tx(c,x,470,lw*.8,used.has(c)?YE:PK);});
 AB.forEach((l,i)=>{const x=15+(i%9)*63,y=560+Math.floor(i/9)*70;const u=used.has(l);box(x+4,y+4,55,60,u?(w.includes(l)?GR:'rgba(255,255,255,.2)'):BL,u?null:'rgba(255,255,255,.04)',3);tx(l,x+31,y+46,32,u?'rgba(255,255,255,.35)':WH);});tx('Fallos: '+err+'/6',150,200,28,WH);hud('🔤 '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
