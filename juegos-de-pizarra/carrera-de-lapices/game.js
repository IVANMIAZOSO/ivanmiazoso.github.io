// Carrera de Lápices — juego de la página Juegos de Pizarra. Código propio.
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
const SLUG="carrera-de-lapices",NAME="Carrera de Lápices",EMO="🏎️",UNIT="metros",TIP="Cambia de carril para esquivar las gomas y coge las estrellas para sumar 20 metros extra.",INTRO="Un coche de carreras dibujado con tiza corre por una carretera de tres carriles. Cambia de carril tocando a izquierda o derecha (o con ← →) para esquivar las gomas de borrar.",HINT="Toca a los lados para cambiar de carril";
let ln2,x,ob,sp,dist;
function init(){ln2=1;x=300;ob=[];sp=.6;dist=0;}
function mv(d){if(live()){ln2=K.clamp(ln2+d,0,2);K.sfx('click');}}
K.on('ArrowLeft',()=>mv(-1));K.on('ArrowRight',()=>mv(1));onTap(p=>mv(p.x<x?-1:1));
function update(dt){const v=380+Math.min(400,dist*.7);dist+=v*dt/25;score=Math.floor(dist);x+=(120+ln2*180-x)*Math.min(1,dt*12);sp-=dt;if(sp<=0){sp=Math.max(.35,.8-dist/2000);const s=Math.random()<.2;ob.push({l:K.ri(0,2),y:-40,s});}ob.forEach(o=>o.y+=v*dt);for(const o of ob)if(!o.h&&Math.abs(120+o.l*180-x)<60&&Math.abs(o.y-720)<60){o.h=1;if(o.s){dist+=20;K.sfx('coin');}else{K.sfx('boom');K.shake(10,.4);over();return;}}ob=ob.filter(o=>o.y<920&&!o.h);}
function draw(){bd();if(!ob)return;ln(30,0,30,860,WH,5);ln(570,0,570,860,WH,5);const off=(dist*25)%80;for(let y=-80;y<900;y+=80){ln(210,y+off,210,y+off+40,'rgba(255,255,255,.5)',4);ln(390,y+off,390,y+off+40,'rgba(255,255,255,.5)',4);}
 ob.forEach(o=>{const ox=120+o.l*180;if(o.s)tx('★',ox,o.y+20,60,YE);else box(ox-40,o.y-20,80,40,BL,'rgba(154,216,255,.3)');});box(x-28,680,56,90,PK,'rgba(255,173,200,.25)',5);box(x-38,692,10,22,WH,null,3);box(x+28,692,10,22,WH,null,3);box(x-38,738,10,22,WH,null,3);box(x+28,738,10,22,WH,null,3);hud(score+' m');}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
