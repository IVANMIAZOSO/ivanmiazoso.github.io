// Línea Recta — juego de la página Juegos de Pizarra. Código propio.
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
const SLUG="linea-recta",NAME="Línea Recta",EMO="📏",UNIT="puntos",TIP="Une los dos puntos con un trazo lo más recto posible. Cuanto menos te desvíes, más puntos. Tienes 6 intentos.",INTRO="Dibuja a mano alzada una línea recta desde el punto amarillo hasta el rosa. Al soltar, medimos cuánto te has desviado de la regla.",HINT="Une los puntos con una recta";
let A,B,pts,dr,tries,last;
function place(){A={x:K.rnd(60,240),y:K.rnd(200,700)};B={x:K.rnd(360,540),y:K.rnd(200,700)};pts=[];}
function init(){tries=6;last=null;place();}
cv.addEventListener('pointerdown',e=>{if(!live())return;dr=1;pts=[K.pos(e)];});cv.addEventListener('pointermove',e=>{if(dr&&live())pts.push(K.pos(e));});addEventListener('pointerup',()=>{if(!dr)return;dr=0;judge();});
function judge(){if(pts.length<5){last='Muy corto';return;}const s=pts[0],e=pts[pts.length-1];const L=Math.hypot(B.x-A.x,B.y-A.y);const startOk=Math.hypot(s.x-A.x,s.y-A.y)<40&&Math.hypot(e.x-B.x,e.y-B.y)<40||Math.hypot(s.x-B.x,s.y-B.y)<40&&Math.hypot(e.x-A.x,e.y-A.y)<40;if(!startOk){last='Empieza y acaba en los puntos';tries--;K.sfx('hit');if(tries<=0)setTimeout(over,800);return;}let dev=0;pts.forEach(p=>{dev+=Math.abs((B.y-A.y)*p.x-(B.x-A.x)*p.y+B.x*A.y-B.y*A.x)/L;});dev/=pts.length;const sc=Math.max(0,Math.round(100-dev*6));score+=sc;last=sc+' %';tries--;K.sfx(sc>85?'win':'coin');setTimeout(()=>{if(state==='play'&&tries>0){place();last=null;}},800);if(tries<=0)setTimeout(over,900);}
function update(dt){}
function draw(){bd();if(!A)return;cir(A.x,A.y,12,YE,YE);cir(B.x,B.y,12,PK,PK);if(pts.length>1){sty(WH,6);ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);pts.forEach(p=>ctx.lineTo(p.x,p.y));ctx.stroke();}if(last)tx(last,300,800,40,YE);tx('Intentos: '+tries,300,120,26,WH);hud('📏 '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
