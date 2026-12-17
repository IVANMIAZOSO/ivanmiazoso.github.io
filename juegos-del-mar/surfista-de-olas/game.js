// Surfista de Olas — juego de la página Juegos del Mar. Código propio.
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
const SLUG="surfista-de-olas",NAME="Surfista de Olas",EMO="🏄",UNIT="metros",TIP="Salta las rocas y las medusas en el momento justo. Puedes hacer un doble salto en el aire.",INTRO="Surfea la ola todo lo lejos que puedas. Toca (o pulsa espacio) para saltar los obstáculos; toca otra vez en el aire para un doble salto.",HINT="Toca para saltar";
let s,ob,dist,sp,jumps;const GY=620;
function init(){s={y:GY,vy:0};ob=[];dist=0;sp=1;jumps=0;}
function jump(){if(!live()||jumps>=2)return;s.vy=-720;jumps++;K.sfx('jump');}
onTap(jump);K.on('Space',jump);K.on('ArrowUp',jump);
function update(dt){const v=300+Math.min(300,dist*.8);dist+=v*dt/30;score=Math.floor(dist);s.vy+=1900*dt;s.y+=s.vy*dt;if(s.y>=GY){s.y=GY;s.vy=0;jumps=0;}sp-=dt;if(sp<=0){sp=K.rnd(.8,1.6)*Math.max(.6,1-dist/1500);const fly=Math.random()<.3;ob.push({x:660,y:fly?GY-120:GY,k:fly?'🪼':'🪨'});}
 ob.forEach(o=>o.x-=v*dt);ob=ob.filter(o=>o.x>-60);for(const o of ob){if(Math.abs(o.x-150)<34&&Math.abs(o.y-s.y)<40){K.burst(150,s.y,20,['#fff','#48cae4'],200,.6,5);over();return;}}}
function draw(){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#ffd6a5');g.addColorStop(.5,'#ffadad');g.addColorStop(.51,'#48cae4');g.addColorStop(1,'#023e8a');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(480,170,50,0,7);ctx.fill();
 ctx.fillStyle='#0096c7';ctx.beginPath();ctx.moveTo(-20,H);for(let x=-20;x<=620;x+=20)ctx.lineTo(x,GY+36+Math.sin(x*.03+t*5)*10);ctx.lineTo(620,H);ctx.fill();if(!s)return;
 ob.forEach(o=>K.text(ctx,o.k,o.x,o.y+20,52,'#000'));ctx.save();ctx.translate(150,s.y);ctx.rotate(s.vy/3000);ctx.fillStyle='#ffd166';ctx.beginPath();ctx.ellipse(0,30,52,9,0,0,7);ctx.fill();ctx.fillStyle='#ff6f4f';ctx.fillRect(-10,-20,20,40);ctx.fillStyle='#ffd6a5';ctx.beginPath();ctx.arc(0,-32,13,0,7);ctx.fill();ctx.strokeStyle='#ffd6a5';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(-10,-14);ctx.lineTo(-30,0);ctx.moveTo(10,-14);ctx.lineTo(30,-24);ctx.stroke();ctx.restore();hud('🏄 '+score+' m');}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
