// Ballena Surtidor — juego de la página Juegos del Mar. Código propio.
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
const SLUG="ballena-surtidor",NAME="Ballena Surtidor",EMO="🐳",UNIT="aros",TIP="Dispara el chorro justo cuando un aro pase por encima de la ballena. Tienes 45 segundos.",INTRO="La ballena nada de un lado a otro. Toca la pantalla (o la barra espaciadora) para lanzar un chorro de agua y atravesar los aros flotantes antes de que se acabe el tiempo.",HINT="Toca para lanzar el chorro";
let wh,jets,rings,tm,sp;
function init(){wh={x:300,d:1};jets=[];rings=[];tm=45;sp=0;}
function shoot(){if(!live()||jets.length>1)return;jets.push({x:wh.x,h:0,v:900});K.sfx('shoot');}
onTap(shoot);K.on('Space',shoot);
function update(dt){tm-=dt;if(tm<=0){tm=0;over();return;}wh.x+=wh.d*170*dt;if(wh.x>540||wh.x<60)wh.d*=-1;sp-=dt;if(sp<=0){sp=K.rnd(.7,1.4);const d=Math.random()<.5?1:-1;rings.push({x:d>0?-40:640,y:K.rnd(180,520),d,v:K.rnd(90,170),r:K.rnd(24,36)});}
 rings.forEach(r=>r.x+=r.d*r.v*dt);rings=rings.filter(r=>r.x>-60&&r.x<660&&!r.hit);
 jets.forEach(j=>{j.h+=j.v*dt;j.v-=1100*dt;const top=720-j.h;rings.forEach(r=>{if(!r.hit&&Math.abs(r.x-j.x)<r.r*.8&&Math.abs(top-r.y)<20){r.hit=1;score++;K.sfx('coin');K.burst(r.x,r.y,14,['#ffd166','#fff'],170,.5,5);}});});jets=jets.filter(j=>j.h>0);}
function draw(){sea('#90e0ef','#0077b6');ctx.fillStyle='#caf0f8';ctx.fillRect(-20,-20,640,120);if(!wh)return;rings.forEach(r=>{ctx.strokeStyle='#ff8c69';ctx.lineWidth=9;ctx.beginPath();ctx.ellipse(r.x,r.y,r.r*.5,r.r,0,0,7);ctx.stroke();});
 jets.forEach(j=>{ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillRect(j.x-8,720-j.h,16,j.h);ctx.beginPath();ctx.arc(j.x,720-j.h,14,0,7);ctx.fill();});
 ctx.save();ctx.translate(wh.x,760);if(wh.d<0)ctx.scale(-1,1);ctx.fillStyle='#3a86ff';ctx.beginPath();ctx.ellipse(0,0,80,42,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(-70,0);ctx.lineTo(-120,-30+Math.sin(t*5)*8);ctx.lineTo(-115,25);ctx.fill();ctx.fillStyle='#caf0f8';ctx.beginPath();ctx.ellipse(10,18,60,18,0,0,Math.PI);ctx.fill();ctx.fillStyle='#123';ctx.beginPath();ctx.arc(45,-8,5,0,7);ctx.fill();ctx.restore();
 hud('⭕ '+score+'   ⏱ '+Math.ceil(tm));}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
