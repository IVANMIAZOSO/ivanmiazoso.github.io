// Pulpo Malabarista — juego de la página Juegos del Mar. Código propio.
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
const SLUG="pulpo-malabarista",NAME="Pulpo Malabarista",EMO="🐙",UNIT="toques",TIP="Toca cada pelota antes de que caiga al fondo. Cada 10 toques entra una pelota más.",INTRO="El pulpo hace malabares con pelotas de playa bajo el agua. Toca las pelotas para lanzarlas hacia arriba; si una toca el fondo, se acaba.",HINT="Toca las pelotas";
let bl;
function add(){bl.push({x:K.rnd(150,450),y:200,vx:K.rnd(-60,60),vy:0,c:['#ef476f','#ffd166','#06d6a0','#118ab2'][bl.length%4]});}
function init(){bl=[];add();}
onTap(p=>{let best=null,bd=80;bl.forEach(b=>{const d=Math.hypot(b.x-p.x,b.y-p.y);if(d<bd){bd=d;best=b;}});if(best){best.vy=-K.rnd(620,720);best.vx=(best.x-p.x)*4+K.rnd(-50,50);score++;K.sfx('pop');K.burst(best.x,best.y,6,['#fff'],100,.3,3);if(score%10===0&&bl.length<4)add();}});
function update(dt){bl.forEach(b=>{b.vy+=520*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<36){b.x=36;b.vx=Math.abs(b.vx);}if(b.x>564){b.x=564;b.vx=-Math.abs(b.vx);}if(b.y<80){b.y=80;b.vy=Math.abs(b.vy);}if(b.y>780)over();});}
function draw(){sea('#4cc9f0','#3a0ca3');sand(800);if(!bl)return;ctx.fillStyle='#c77dff';ctx.beginPath();ctx.arc(300,700,60,Math.PI,0);ctx.fill();ctx.strokeStyle='#c77dff';ctx.lineWidth=14;ctx.lineCap='round';for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(250+i*20,700);ctx.quadraticCurveTo(220+i*32+Math.sin(t*4+i)*20,760,200+i*40,790);ctx.stroke();}ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(280,675,10,0,7);ctx.arc(320,675,10,0,7);ctx.fill();ctx.fillStyle='#123';ctx.beginPath();ctx.arc(282,677,5,0,7);ctx.arc(322,677,5,0,7);ctx.fill();
 bl.forEach(b=>{ctx.fillStyle=b.c;ctx.beginPath();ctx.arc(b.x,b.y,32,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.arc(b.x,b.y,32,t*2,t*2+.9);ctx.fill();ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.arc(b.x,b.y,32,t*2+3.1,t*2+4);ctx.fill();});hud('🐙 '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
