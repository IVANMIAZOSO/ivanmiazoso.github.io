// Salto de Rocas — juego de la página Juegos del Mar. Código propio.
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
const SLUG="salto-de-rocas",NAME="Salto de Rocas",EMO="🪨",UNIT="saltos",TIP="Salta cuando la roca siguiente esté a tu alcance: las rocas se mueven con la marea.",INTRO="El cangrejo cruza la bahía saltando de roca en roca. Toca (o pulsa espacio) para saltar a la siguiente roca cuando esté cerca. Si caes al agua, se acaba.",HINT="Toca para saltar";
let rk,cr,cam,jp;
function addRock(x){rk.push({bx:x,x,y:620,a:K.rnd(30,90),ph:Math.random()*6,w:K.rnd(70,110)});}
function init(){rk=[];cam=0;addRock(150);for(let i=1;i<6;i++)addRock(150+i*180);cr={i:0,x:150,y:580};jp=null;}
function jump(){if(!live()||jp)return;jp={k:0,from:cr.x};K.sfx('jump');}
onTap(jump);K.on('Space',jump);
function update(dt){rk.forEach((r,i)=>{if(i>0)r.x=r.bx+Math.sin(t*(1+score*.03)+r.ph)*r.a;});if(jp){jp.k+=dt*2.2;const tx=jp.from+180;cr.x=jp.from+(tx-jp.from)*Math.min(1,jp.k);cr.y=580-Math.sin(Math.min(1,jp.k)*Math.PI)*140;if(jp.k>=1){const n=rk[cr.i+1];if(Math.abs(n.x-cr.x)<n.w/2+8){cr.i++;score++;K.sfx('coin');jp=null;cr.y=580;addRock(rk[rk.length-1].bx+180);}else{jp=null;K.burst(cr.x,640,20,['#fff','#48cae4'],200,.6,5);cr.y=700;over();}}}else{cr.x=rk[cr.i].x;}const want=cr.x-150;cam+=(want-cam)*Math.min(1,dt*4);}
function draw(){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#ffcad4');g.addColorStop(.6,'#90e0ef');g.addColorStop(1,'#0077b6');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);if(!rk)return;ctx.save();ctx.translate(-cam,0);rk.forEach(r=>{ctx.fillStyle='#6c757d';ctx.beginPath();ctx.ellipse(r.x,630,r.w/2,30,0,0,7);ctx.fill();ctx.fillStyle='#80ed99';ctx.fillRect(r.x-r.w/3,604,r.w/1.5,6);});ctx.fillStyle='#e63946';ctx.beginPath();ctx.ellipse(cr.x,cr.y,26,18,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(cr.x-8,cr.y-20,6,0,7);ctx.arc(cr.x+8,cr.y-20,6,0,7);ctx.fill();ctx.restore();
 ctx.fillStyle='rgba(0,119,182,.6)';ctx.beginPath();ctx.moveTo(-20,H);for(let x=-20;x<=620;x+=20)ctx.lineTo(x,650+Math.sin(x*.04+t*3)*8);ctx.lineTo(620,H);ctx.fill();hud('🦀 '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
