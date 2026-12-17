// Ordena los Planetas — juego de la página Juegos de Pizarra. Código propio.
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
const SLUG="ordena-los-planetas",NAME="Ordena los Planetas",EMO="🪐",UNIT="sistemas",TIP="El orden desde el Sol es: Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano y Neptuno.",INTRO="Los ocho planetas están desordenados en la pizarra. Tócalos en orden, empezando por el más cercano al Sol. Cada sistema solar completo suma un punto. Tienes 60 segundos.",HINT="Toca del más cercano al más lejano";
const PL=[['Mercurio',14,'#c9c3b6'],['Venus',20,OR],['Tierra',22,BL],['Marte',17,PK],['Júpiter',46,'#e8c39e'],['Saturno',40,YE],['Urano',30,'#a0f0e8'],['Neptuno',29,'#8fb3ff']];
let pos,nx,tm;
function deal(){pos=[];const sl=[];for(let i=0;i<8;i++)sl.push(i);sl.sort(()=>Math.random()-.5);sl.forEach((s,i)=>pos[s]={x:150+(i%2)*300,y:190+Math.floor(i/2)*150});nx=0;}
function init(){tm=60;deal();}
onTap(p=>{for(let i=0;i<8;i++){const q=pos[i];if(Math.hypot(q.x-p.x,q.y-p.y)<70){if(i===nx){nx++;K.tone(300+nx*60,.1,'sine',.18);if(nx===8){score++;tm+=5;K.sfx('win');K.burst(300,450,24,[YE,BL,PK],200,.6,5);setTimeout(()=>{if(state==='play')deal();},500);}}else if(i>nx){tm-=3;K.sfx('hit');}return;}}});
function update(dt){tm-=dt;if(tm<=0){tm=0;over();}}
function draw(){bd();if(!pos)return;cir(-60,450,110,YE,'rgba(255,230,128,.25)',6);PL.forEach((p,i)=>{const q=pos[i],d=i<nx;cir(q.x,q.y-12,p[1],p[2],d?'rgba(255,255,255,.1)':p[2],4);if(p[0]==='Saturno'){sty(YE,3);ctx.beginPath();ctx.ellipse(q.x,q.y-12,62,14,-.3,0,7);ctx.stroke();}tx(p[0],q.x,q.y+p[1]+20,24,d?'rgba(255,255,255,.35)':WH);if(d)tx(String(i+1),q.x,q.y-2,28,'#22352b');});hud('🪐 '+score+'   ⏱ '+Math.ceil(tm),100);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
