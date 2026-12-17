// Punto a Punto — juego de la página Juegos de Pizarra. Código propio.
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
const SLUG="punto-a-punto",NAME="Punto a Punto",EMO="🔢",UNIT="dibujos",TIP="Toca los puntos en orden, del 1 al último, lo más rápido que puedas. Cada dibujo completado suma tiempo.",INTRO="Los puntos numerados esconden un dibujo. Tócalos en orden (1, 2, 3…) para unirlos con tiza. Si te equivocas pierdes tiempo. ¿Cuántos dibujos completas en 60 segundos?",HINT="Toca los puntos en orden";
const SH=[[[300,200],[380,380],[560,400],[420,520],[470,720],[300,610],[130,720],[180,520],[40,400],[220,380]],[[150,300],[300,180],[450,300],[450,700],[150,700]],[[300,180],[520,700],[80,700]],[[200,250],[400,250],[520,450],[400,650],[200,650],[80,450]],[[300,200],[340,330],[480,330],[370,420],[410,560],[300,480],[190,560],[230,420],[120,330],[260,330]],[[120,400],[300,220],[480,400],[420,400],[420,700],[180,700],[180,400]]];
let pts,nx,tm;
function deal(){const s=SH[K.ri(0,SH.length-1)];const j=()=>K.rnd(-15,15);pts=s.map(p=>({x:p[0]+j(),y:p[1]+j()}));nx=0;}
function init(){tm=60;deal();}
onTap(p=>{for(let i=0;i<pts.length;i++){if(Math.hypot(pts[i].x-p.x,pts[i].y-p.y)<34){if(i===nx){nx++;K.tone(400+nx*40,.08,'triangle',.15);if(nx===pts.length){score++;tm+=4;K.sfx('win');K.burst(300,450,24,[YE,PK,BL],200,.6,5);setTimeout(()=>{if(state==='play')deal();},500);}}else if(i>=nx){tm-=2;K.sfx('hit');}return;}}});
function update(dt){tm-=dt;if(tm<=0){tm=0;over();}}
function draw(){bd();if(!pts)return;for(let i=1;i<nx;i++)ln(pts[i-1].x,pts[i-1].y,pts[i].x,pts[i].y,YE,5);if(nx===pts.length)ln(pts[nx-1].x,pts[nx-1].y,pts[0].x,pts[0].y,YE,5);pts.forEach((p,i)=>{cir(p.x,p.y,8,i<nx?YE:WH,i<nx?YE:null,3);tx(String(i+1),p.x+20,p.y-14,24,i===nx?PK:WH);});hud('🖼️ '+score+'   ⏱ '+Math.ceil(tm),110);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
