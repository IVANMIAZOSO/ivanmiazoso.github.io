// Cañón Pirata — juego de la página Juegos del Mar. Código propio.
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
const SLUG="canon-pirata",NAME="Cañón Pirata",EMO="🏴‍☠️",UNIT="barcos",TIP="Arrastra hacia atrás desde el cañón para apuntar: la longitud marca la fuerza. Tienes 10 balas.",INTRO="Hunde los barcos pirata que navegan por el horizonte. Arrastra desde el cañón para elegir ángulo y fuerza, y suelta para disparar. Tienes 10 balas.",HINT="Arrastra y suelta para disparar";
let bs,ball,am,dr;const CX=80,CY=700;
function init(){bs=[{x:420,d:1,v:50,sz:1}];ball=null;am=10;dr=null;}
cv.addEventListener('pointerdown',e=>{if(live()&&!ball&&am>0)dr=K.pos(e);});cv.addEventListener('pointerup',e=>{if(!dr||!live())return;const p=K.pos(e)||dr,dx=CX-p.x,dy=CY-p.y,pw=Math.min(240,Math.hypot(dx,dy));dr=null;if(pw<20)return;const a=Math.atan2(dy,dx);ball={x:CX,y:CY,vx:Math.cos(a)*pw*4.2,vy:Math.sin(a)*pw*4.2};am--;K.sfx('boom');});
function update(dt){bs.forEach(b=>{b.x+=b.d*b.v*dt;if(b.x>560||b.x<220)b.d*=-1;});if(ball){ball.vy+=600*dt;ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;for(const b of bs){if(Math.abs(ball.x-b.x)<50*b.sz&&Math.abs(ball.y-600)<40){score++;K.sfx('coin');K.burst(b.x,600,20,['#ff8c69','#ffd166','#fff'],200,.6,5);b.x=K.rnd(250,540);b.v=50+score*8;b.sz=Math.max(.6,1-score*.04);if(score%3===0&&bs.length<3)bs.push({x:300,d:-1,v:60+score*5,sz:.8});ball=null;break;}}if(ball&&(ball.y>700||ball.x>640))ball=null;if(!ball&&am<=0)over();}}
function draw(){const g=ctx.createLinearGradient(0,0,0,600);g.addColorStop(0,'#ffcad4');g.addColorStop(1,'#a2d2ff');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,640);ctx.fillStyle='#0077b6';ctx.fillRect(-20,610,640,300);ctx.fillStyle='rgba(255,255,255,.4)';for(let x=0;x<600;x+=40)ctx.fillRect(x+(t*20)%40,620,20,3);if(!bs)return;
 bs.forEach(b=>{ctx.save();ctx.translate(b.x,600);ctx.scale(b.sz*b.d,b.sz);ctx.fillStyle='#6f4518';ctx.beginPath();ctx.moveTo(-50,0);ctx.lineTo(50,0);ctx.lineTo(36,22);ctx.lineTo(-36,22);ctx.fill();ctx.fillStyle='#432818';ctx.fillRect(-3,-80,6,80);ctx.fillStyle='#212529';ctx.beginPath();ctx.moveTo(3,-78);ctx.lineTo(40,-40);ctx.lineTo(3,-12);ctx.fill();K.text(ctx,'☠',16,-36,18,'#fff');ctx.restore();});
 ctx.fillStyle='#bc6c25';ctx.fillRect(0,720,180,200);ctx.fillStyle='#343a40';ctx.save();ctx.translate(CX,CY);let a=-.6;if(dr&&ptr)a=Math.atan2(CY-ptr.y,CX-ptr.x);ctx.rotate(a);K.rr(ctx,-10,-14,70,28,10);ctx.fill();ctx.restore();ctx.beginPath();ctx.arc(CX,CY+10,22,0,7);ctx.fill();
 if(dr&&ptr){ctx.strokeStyle='rgba(255,255,255,.7)';ctx.setLineDash([6,6]);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(CX,CY);ctx.lineTo(CX+(CX-ptr.x),CY+(CY-ptr.y));ctx.stroke();ctx.setLineDash([]);}
 if(ball){ctx.fillStyle='#212529';ctx.beginPath();ctx.arc(ball.x,ball.y,9,0,7);ctx.fill();}hud('🏴‍☠️ '+score+'   💣 '+am);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
