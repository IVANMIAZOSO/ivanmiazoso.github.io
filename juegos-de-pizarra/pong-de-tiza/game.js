// Pong de Tiza — juego de la página Juegos de Pizarra. Código propio.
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
const SLUG="pong-de-tiza",NAME="Pong de Tiza",EMO="🏓",UNIT="puntos",TIP="Golpea la bola con el borde de la pala para darle más ángulo. Gana quien llegue antes a 7.",INTRO="Un clásico dibujado con tiza: mueve tu pala (abajo) a izquierda y derecha para devolver la bola al rival. Cada punto que ganas suma; llega a 7 antes que la pizarra.",HINT="Arrastra o usa ← →";
let me,ai,b,cpu,serve;
function init(){me=300;ai=300;cpu=0;serve=1;nb(1);}
function nb(d){b={x:300,y:430,vx:K.rnd(-160,160),vy:260*d};}
function update(dt){if(K.down('ArrowLeft'))me-=460*dt;if(K.down('ArrowRight'))me+=460*dt;if(ptr)me+=K.clamp(ptr.x-me,-700*dt,700*dt);me=K.clamp(me,60,540);const sp=230+score*25;ai+=K.clamp(b.x-ai,-sp*dt,sp*dt);ai=K.clamp(ai,60,540);
 b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<14||b.x>586){b.vx*=-1;b.x=K.clamp(b.x,14,586);K.sfx('click');}
 if(b.vy>0&&b.y>760&&b.y<785&&Math.abs(b.x-me)<66){b.vy=-Math.abs(b.vy)*1.05;b.vx=(b.x-me)*6;K.tone(520,.06,'square',.12);}if(b.vy<0&&b.y<100&&b.y>75&&Math.abs(b.x-ai)<66){b.vy=Math.abs(b.vy)*1.04;b.vx=(b.x-ai)*6;K.tone(380,.06,'square',.12);}
 if(b.y<20){score++;K.sfx('coin');if(score>=7){K.sfx('win');score+=Math.max(0,7-cpu)*2;over();return;}nb(1);}if(b.y>840){cpu++;K.sfx('hit');if(cpu>=7){over();return;}nb(-1);}}
function draw(){bd();if(!b)return;for(let x=10;x<600;x+=40)ln(x,430,x+20,430,'rgba(255,255,255,.5)',3);ln(ai-60,88,ai+60,88,PK,12);ln(me-60,772,me+60,772,YE,12);cir(b.x,b.y,10,WH,WH);tx(String(cpu),540,380,50,PK);tx(String(Math.min(score,7)),540,510,50,YE);hud('Tú '+Math.min(score,7)+' · Pizarra '+cpu,40);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
