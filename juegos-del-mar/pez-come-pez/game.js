// Pez Come Pez — juego de la página Juegos del Mar. Código propio.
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
const SLUG="pez-come-pez",NAME="Pez Come Pez",EMO="🐟",UNIT="peces",TIP="Come solo peces más pequeños que tú; los grandes te comen a ti. Cuanto más comes, más creces.",INTRO="Guía a tu pez naranja por el arrecife. Cómete a los peces más pequeños para crecer y huye de los que son más grandes que tú.",HINT="Arrastra o usa las flechas";
let p,fs,sp;
function init(){p={x:300,y:430,r:16,d:1};fs=[];sp=0;}
function update(dt){let mx=0,my=0;if(K.down('ArrowLeft'))mx=-1;if(K.down('ArrowRight'))mx=1;if(K.down('ArrowUp'))my=-1;if(K.down('ArrowDown'))my=1;
 if(mx||my){p.x+=mx*260*dt;p.y+=my*260*dt;if(mx)p.d=mx;}else if(ptr){const dx=ptr.x-p.x,dy=ptr.y-p.y,d=Math.hypot(dx,dy);if(d>4){const v=Math.min(d,300*dt);p.x+=dx/d*v;p.y+=dy/d*v;if(Math.abs(dx)>3)p.d=Math.sign(dx);}}
 p.x=K.clamp(p.x,20,580);p.y=K.clamp(p.y,110,820);sp-=dt;if(sp<=0){sp=K.rnd(.5,1.1);const d=Math.random()<.5?1:-1,r=K.clamp(p.r*K.rnd(.45,1.7),8,90);fs.push({x:d>0?-100:700,y:K.rnd(120,810),r,d,v:K.rnd(60,150)*(r<p.r?1.1:.8),c:['#4cc9f0','#b5179e','#80ed99','#ffd166','#ef476f','#8338ec'][K.ri(0,5)]});}
 for(let i=fs.length-1;i>=0;i--){const f=fs[i];f.x+=f.d*f.v*dt;f.y+=Math.sin(t*2+f.r)*20*dt;if(f.x<-150||f.x>750){fs.splice(i,1);continue;}if(Math.hypot(f.x-p.x,f.y-p.y)<(f.r+p.r)*.75){if(f.r<p.r){fs.splice(i,1);score++;p.r=Math.min(70,p.r+f.r*.06);K.sfx('pop');K.burst(f.x,f.y,8,['#fff',f.c],120,.4,4);}else{K.burst(p.x,p.y,20,['#ff9f1c','#fff'],200,.6,5);over();return;}}}}
function draw(){sea();fs&&fs.forEach(f=>fish(f.x,f.y,f.r,f.r<p.r?f.c:'#555c7a',f.d));fish(p.x,p.y,p.r,'#ff9f1c',p.d);ctx.fillStyle='#fff';ctx.fillRect(p.x-p.r*.2,p.y-p.r*.62,p.r*.12,p.r*1.24);hud('🐟 '+score);K.text(ctx,'Los peces grises son más grandes que tú',300,845,18,'#d8f6ff');}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
