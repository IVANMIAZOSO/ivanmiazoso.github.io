// Salto del Canguro — juego de la página Juegos de Pizarra. Código propio.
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
const SLUG="salto-del-canguro",NAME="Salto del Canguro",EMO="🦘",UNIT="metros",TIP="Mantén pulsado para saltar más alto: los cactus altos necesitan salto largo y los pájaros, quedarse abajo.",INTRO="Un canguro de tiza corre por la pizarra. Toca para saltar los obstáculos; si mantienes pulsado, salta más alto. ¡Llega lo más lejos posible!",HINT="Toca o mantén para saltar";
let k,ob,sp,dist,hold;const GY=640;
function init(){k={y:GY,vy:0};ob=[];sp=1;dist=0;}
function jump(){if(live()&&k.y>=GY){k.vy=-620;K.sfx('jump');}}
cv.addEventListener('pointerdown',()=>{hold=1;jump();});addEventListener('pointerup',()=>hold=0);K.on('Space',jump);K.on('ArrowUp',jump);
function update(dt){const h=hold||K.down('Space','ArrowUp');k.vy+=(h&&k.vy<0?1100:2400)*dt;k.y+=k.vy*dt;if(k.y>=GY){k.y=GY;k.vy=0;}const v=320+Math.min(320,dist*.8);dist+=v*dt/30;score=Math.floor(dist);sp-=dt;if(sp<=0){sp=K.rnd(.7,1.5)*Math.max(.6,1-dist/1500);const r=Math.random();ob.push(r<.25&&dist>40?{x:660,y:GY-110,w:40,h:24,b:1}:{x:660,y:GY,w:30,h:r<.6?50:90,b:0});}
 ob.forEach(o=>o.x-=v*dt);ob=ob.filter(o=>o.x>-60);for(const o of ob){const top=o.b?o.y-o.h:o.y-o.h,bot=o.b?o.y:o.y;if(Math.abs(o.x-150)<(o.w/2+20)&&k.y>top&&k.y-60<bot){K.sfx('hit');over();return;}}}
function draw(){bd();if(!k)return;ln(0,GY+4,600,GY+4,WH,4);for(let i=0;i<12;i++){const x=((i*90)-(dist*12)%90+900)%900-60;ln(x,GY+30,x+30,GY+30,'rgba(255,255,255,.3)',3);}
 ob.forEach(o=>{if(o.b){sty(PK,4);ctx.beginPath();ctx.moveTo(o.x-20,o.y-12+Math.sin(t*12)*8);ctx.lineTo(o.x,o.y-4);ctx.lineTo(o.x+20,o.y-12-Math.sin(t*12)*8);ctx.stroke();}else{ln(o.x,o.y,o.x,o.y-o.h,GR,8);ln(o.x,o.y-o.h*.6,o.x-14,o.y-o.h*.75,GR,6);ln(o.x,o.y-o.h*.4,o.x+14,o.y-o.h*.55,GR,6);}});
 const y=k.y;sty(OR,5);ctx.beginPath();ctx.ellipse(150,y-40,26,22,0,0,7);ctx.stroke();cir(172,y-74,12,OR);ln(166,y-86,160,y-104,OR,4);ln(176,y-86,178,y-104,OR,4);ln(126,y-36,90,y-20,OR,5);ln(140,y-20,130,y,OR,5);ln(160,y-20,170,y,OR,5);hud(score+' m');}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
