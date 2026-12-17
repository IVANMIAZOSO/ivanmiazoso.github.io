// Letras Perdidas — juego de la página Juegos de Pizarra. Código propio.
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
const SLUG="letras-perdidas",NAME="Letras Perdidas",EMO="🔡",UNIT="palabras",TIP="Lee la palabra entera en voz baja: suele bastar para saber qué letra falta. Tres fallos y se acaba.",INTRO="A cada palabra escrita en la pizarra le falta una letra. Toca la letra que la completa entre las tres opciones. ¡Rápido, que el tiempo corre!",HINT="Toca la letra que falta";
const WS=['PIZARRA','CUADERNO','MOCHILA','RECREO','ESCUELA','DIBUJO','REGLA','TIJERAS','ESTUCHE','PUPITRE','PLANETA','MARIPOSA','ELEFANTE','JIRAFA','GUITARRA','BICICLETA','CASTILLO','ESTRELLA','CHOCOLATE','NARANJA','TORTUGA','CANGURO','PARAGUAS','ZAPATO','VENTANA','BALLENA','CARACOL','MANZANA','PELOTA','CABALLO','GALLETA','SOMBRERO','TOMATE','BOMBERO','CAMISETA','HELADO','PANTALLA','FRESA','CEBOLLA','LECHUGA'];
let w,k,op,tm,lim,lv;const AB='ABCDEFGHIJLMNOPRSTUVZ';
function next(){w=WS[K.ri(0,WS.length-1)];k=K.ri(0,w.length-1);const s=new Set([w[k]]);while(s.size<3)s.add(AB[K.ri(0,AB.length-1)]);op=[...s].sort(()=>Math.random()-.5);lim=Math.max(2.5,6-score*.15);tm=lim;}
function init(){lv=3;next();}
function ans(i){if(!live())return;if(op[i]===w[k]){score++;K.sfx('coin');}else{lv--;K.sfx('hit');K.shake(6,.2);if(lv<=0){over();return;}}next();}
onTap(p=>{const i=hitBtn(p,3,640,120);if(i>=0)ans(i);});['Digit1','Digit2','Digit3'].forEach((c,i)=>K.on(c,()=>ans(i)));
function update(dt){tm-=dt;if(tm<=0){lv--;K.sfx('hit');if(lv<=0){over();return;}next();}}
function draw(){bd();if(!w)return;const s=[...w].map((c,i)=>i===k?'_':c).join(' ');tx(s,300,400,Math.min(56,900/w.length),WH);ctx.fillStyle=YE;ctx.fillRect(100,480,400*tm/lim,10);btns(op,640,120);hud('🔡 '+score+'   '+'❤'.repeat(lv));}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
