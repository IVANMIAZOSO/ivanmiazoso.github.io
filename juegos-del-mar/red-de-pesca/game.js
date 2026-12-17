// Red de Pesca — juego de la página Juegos del Mar. Código propio.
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
const SLUG="red-de-pesca",NAME="Red de Pesca",EMO="🎣",UNIT="peces",TIP="Atrapa los peces con la red y deja pasar la basura: botas, latas y bolsas quitan una vida.",INTRO="Mueve la red de lado a lado para atrapar los peces que caen desde la ola. No recojas la basura.",HINT="Arrastra o usa ← →";
let nx,it,lv,sp;
function init(){nx=300;it=[];lv=3;sp=.5;}
function update(dt){if(K.down('ArrowLeft'))nx-=420*dt;if(K.down('ArrowRight'))nx+=420*dt;if(ptr)nx+=K.clamp(ptr.x-nx,-600*dt,600*dt);nx=K.clamp(nx,60,540);
 sp-=dt;if(sp<=0){sp=Math.max(.35,.9-score*.012);const tr=Math.random()<.3;it.push({x:K.rnd(40,560),y:-30,vy:K.rnd(160,240)+score*4,tr,k:tr?['🥾','🥫','🛍️'][K.ri(0,2)]:null,c:['#ffd166','#ef476f','#4cc9f0','#80ed99'][K.ri(0,3)]});}
 for(let i=it.length-1;i>=0;i--){const o=it[i];o.y+=o.vy*dt;if(o.y>740&&o.y<770&&Math.abs(o.x-nx)<62){it.splice(i,1);if(o.tr){lv--;K.sfx('hit');K.shake(8,.3);if(lv<=0)over();}else{score++;K.sfx('coin');K.burst(o.x,740,8,[o.c],130,.4,4);}continue;}if(o.y>900)it.splice(i,1);}}
function draw(){sea('#48cae4','#023e8a');if(!it)return;it.forEach(o=>{if(o.tr)K.text(ctx,o.k,o.x,o.y+14,40,'#000');else fish(o.x,o.y,20,o.c,1);});
 ctx.strokeStyle='#8d6e63';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(nx+64,760);ctx.lineTo(nx+110,860);ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(nx,760,64,16,0,0,7);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=2;for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(nx+i*18,762);ctx.lineTo(nx+i*8,820);ctx.stroke();}ctx.beginPath();ctx.moveTo(nx-60,770);ctx.quadraticCurveTo(nx,860,nx+60,770);ctx.stroke();hud('🐟 '+score+'   '+'❤'.repeat(lv));}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
