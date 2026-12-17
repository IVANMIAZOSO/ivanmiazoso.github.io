// Calamar Cohete — juego de la página Juegos del Mar. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860),W=600,H=860;
let state='menu',t=0,score=0;
function sea(a,b){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,a||'#4fd1e8');g.addColorStop(1,b||'#06406e');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);ctx.fillStyle='rgba(255,255,255,.06)';for(let i=0;i<5;i++){const o=Math.sin(t*.6+i)*30;ctx.beginPath();ctx.moveTo(40+i*130+o,-10);ctx.lineTo(90+i*130+o,-10);ctx.lineTo(60+i*140,H);ctx.lineTo(10+i*140,H);ctx.fill();}ctx.fillStyle='rgba(255,255,255,.25)';for(let i=0;i<14;i++){const x=(i*97)%600,y=H-((t*40+i*173)%H);ctx.beginPath();ctx.arc(x+Math.sin(t*2+i)*6,y,2+i%4,0,7);ctx.fill();}}
function fish(x,y,s,c,d,eye){ctx.save();ctx.translate(x,y);ctx.scale(d<0?-1:1,1);ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,0,s,s*.62,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(-s*.8,0);ctx.lineTo(-s*1.5,-s*.55+Math.sin(t*12+x)*s*.1);ctx.lineTo(-s*1.5,s*.55+Math.sin(t*12+x)*s*.1);ctx.fill();ctx.fillStyle='rgba(255,255,255,.3)';ctx.beginPath();ctx.ellipse(-s*.1,-s*.25,s*.5,s*.18,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(s*.45,-s*.15,s*.2,0,7);ctx.fill();ctx.fillStyle=eye||'#123';ctx.beginPath();ctx.arc(s*.5,-s*.15,s*.1,0,7);ctx.fill();ctx.restore();}
function bub(x,y,r,a){ctx.strokeStyle='rgba(255,255,255,'+(a||.7)+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.18)';ctx.fill();ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.arc(x-r*.35,y-r*.35,r*.18,0,7);ctx.fill();}
function sand(y){ctx.fillStyle='#e9c46a';ctx.beginPath();ctx.moveTo(-20,H+20);for(let x=-20;x<=620;x+=40)ctx.lineTo(x,y+Math.sin(x*.03)*8);ctx.lineTo(620,H+20);ctx.fill();ctx.fillStyle='#ff8c69';for(let i=0;i<6;i++){const x=40+i*105;ctx.fillRect(x,y-30,6,30);ctx.beginPath();ctx.arc(x+3,y-30,9,0,7);ctx.fill();}}
const live=()=>state==='play'&&K.playing;
function onTap(fn){cv.addEventListener('pointerdown',e=>{e.preventDefault();if(live())fn(K.pos(e));});}
let ptr=null;cv.addEventListener('pointerdown',e=>{ptr=K.pos(e);});cv.addEventListener('pointermove',e=>{if(ptr||e.pointerType==='mouse')ptr=K.pos(e);});addEventListener('pointerup',()=>{if(ptr&&ptr.keep!==1)ptr=null;});
function hud(s,y){K.text(ctx,s,300,y||56,30,'#ffffff');}
const SLUG="calamar-cohete",NAME="Calamar Cohete",EMO="🦑",UNIT="metros",TIP="Toca para lanzar un chorro de tinta que te impulsa hacia arriba y hacia donde toques. Esquiva las redes.",INTRO="El calamar se impulsa a chorro. Toca a la izquierda o a la derecha para salir disparado en esa dirección y subir. Esquiva las redes de pesca que bajan.",HINT="Toca a los lados para impulsarte";
let c,nets,sp,dist;
function init(){c={x:300,y:600,vx:0,vy:0};nets=[];sp=1;dist=0;}
function jet(d){if(!live())return;c.vy=-460;c.vx=d*220;K.sfx('jump');K.burst(c.x,c.y+40,8,['#3a2e39','#6c567b'],100,.6,6);}
onTap(p=>jet(p.x<c.x?-1:1));K.on('ArrowLeft',()=>jet(-1));K.on('ArrowRight',()=>jet(1));K.on('Space',()=>jet(0));
function update(dt){c.vy+=500*dt;c.vx*=Math.pow(.3,dt);c.x+=c.vx*dt;c.y+=c.vy*dt;if(c.x<30){c.x=30;c.vx*=-.5;}if(c.x>570){c.x=570;c.vx*=-.5;}if(c.y<300){const d=300-c.y;c.y=300;dist+=d/10;nets.forEach(n=>n.y+=d);}score=Math.floor(dist);if(c.y>880){over();return;}
 sp-=dt;if(sp<=0){sp=Math.max(.8,1.6-dist/400);const w=K.rnd(150,320);nets.push({x:K.rnd(0,600-w),y:-60,w});}nets.forEach(n=>n.y+=60*dt);nets=nets.filter(n=>n.y<920);for(const n of nets)if(c.x>n.x-14&&c.x<n.x+n.w+14&&Math.abs(c.y-n.y)<34){K.sfx('hit');over();return;}}
function draw(){sea('#4895ef','#10002b');if(!c)return;nets.forEach(n=>{ctx.strokeStyle='#dda15e';ctx.lineWidth=3;ctx.strokeRect(n.x,n.y-20,n.w,40);ctx.beginPath();for(let x=n.x;x<=n.x+n.w;x+=16){ctx.moveTo(x,n.y-20);ctx.lineTo(x,n.y+20);}ctx.moveTo(n.x,n.y);ctx.lineTo(n.x+n.w,n.y);ctx.stroke();});
 ctx.save();ctx.translate(c.x,c.y);ctx.rotate(K.clamp(c.vx/600,-.5,.5));ctx.fillStyle='#ff8fab';ctx.beginPath();ctx.moveTo(0,-44);ctx.lineTo(22,-10);ctx.lineTo(18,20);ctx.lineTo(-18,20);ctx.lineTo(-22,-10);ctx.fill();ctx.strokeStyle='#ff8fab';ctx.lineWidth=5;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*7,20);ctx.quadraticCurveTo(i*9+Math.sin(t*10+i)*6,36,i*8,52);ctx.stroke();}ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-8,6,6,0,7);ctx.arc(8,6,6,0,7);ctx.fill();ctx.fillStyle='#123';ctx.beginPath();ctx.arc(-8,7,3,0,7);ctx.arc(8,7,3,0,7);ctx.fill();ctx.restore();hud('🦑 '+score+' m');}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
