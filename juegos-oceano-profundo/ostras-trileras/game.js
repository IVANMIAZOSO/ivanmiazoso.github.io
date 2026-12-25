// Ostras Trileras — juego de la página Juegos del Mar. Código propio.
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
const SLUG="ostras-trileras",NAME="Ostras Trileras",EMO="🦪",UNIT="aciertos",TIP="Sigue con la vista la ostra que guarda la perla mientras se mezclan. Cada ronda se mezclan más rápido.",INTRO="Mira en qué ostra se esconde la perla. Después se cierran y se mezclan: cuando paren, toca la ostra que crees que tiene la perla.",HINT="Sigue la perla y toca";
let os,pe,ph,sw,sp,ns,lv,show;
function init(){lv=3;round();}
function round(){os=[0,1,2].map(i=>({s:i,x:150+i*150}));pe=K.ri(0,2);ph='show';show=1.2;ns=4+Math.min(10,score);sw=null;sp=Math.max(.22,.55-score*.03);}
function slotX(s){return 150+s*150;}
onTap(p=>{if(ph!=='pick')return;const o=os.find(o=>Math.abs(o.x-p.x)<65&&Math.abs(500-p.y)<70);if(!o)return;ph='rev';show=1;const i=os.indexOf(o);if(i===pe){score++;K.sfx('coin');K.burst(o.x,500,14,['#fff','#ffd166'],150,.5,4);}else{lv--;K.sfx('hit');}});
function update(dt){if(ph==='show'){show-=dt;if(show<=0)ph='mix';}else if(ph==='mix'){if(!sw){if(ns<=0){ph='pick';return;}ns--;let a=K.ri(0,2),b=(a+K.ri(1,2))%3;sw={a,b,k:0};K.sfx('click');}sw.k+=dt/sp;const A=os[sw.a],B=os[sw.b],k=Math.min(1,sw.k);A.x=slotX(A.s)+(slotX(B.s)-slotX(A.s))*k;B.x=slotX(B.s)+(slotX(A.s)-slotX(B.s))*k;A.lift=-Math.sin(k*Math.PI)*40;B.lift=Math.sin(k*Math.PI)*40;if(sw.k>=1){const s=A.s;A.s=B.s;B.s=s;A.lift=B.lift=0;sw=null;}}else if(ph==='rev'){show-=dt;if(show<=0){if(lv<=0)over();else round();}}}
function draw(){sea('#48cae4','#03045e');sand(600);if(!os)return;os.forEach((o,i)=>{const y=500+(o.lift||0),open=(ph==='show'||ph==='rev');ctx.fillStyle='#8d99ae';ctx.beginPath();ctx.ellipse(o.x,y+20,60,26,0,0,Math.PI);ctx.fill();if(open&&i===pe){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(o.x,y+8,15,0,7);ctx.fill();ctx.fillStyle='rgba(255,192,203,.6)';ctx.beginPath();ctx.arc(o.x-4,y+4,5,0,7);ctx.fill();}ctx.fillStyle='#adb5bd';ctx.beginPath();ctx.ellipse(o.x,y-(open?24:0),60,26,0,Math.PI,0);ctx.fill();ctx.strokeStyle='#6c757d';ctx.lineWidth=3;for(let k=-2;k<=2;k++){ctx.beginPath();ctx.moveTo(o.x,y-(open?24:0));ctx.lineTo(o.x+k*24,y-22-(open?24:0));ctx.stroke();}});
 K.text(ctx,ph==='show'?'¡Mira dónde está la perla!':ph==='mix'?'Mezclando…':ph==='pick'?'¿Dónde está la perla?':'',300,300,30,'#fff');hud('🦪 '+score+'   '+'❤'.repeat(lv));}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
