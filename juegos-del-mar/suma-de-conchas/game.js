// Suma de Conchas — juego de la página Juegos del Mar. Código propio.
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
const SLUG="suma-de-conchas",NAME="Suma de Conchas",EMO="🔢",UNIT="sumas",TIP="Toca conchas cuyos números sumen exactamente el objetivo. Si te pasas, la suma vuelve a cero.",INTRO="Cada concha tiene un número. Tócalas para sumar sus valores y llegar exactamente al número objetivo antes de que se acabe el tiempo.",HINT="Toca conchas hasta llegar al objetivo";
let sh,tg,cur,tm,pk;
function deal(){sh=[];for(let i=0;i<12;i++)sh.push({v:K.ri(1,9),x:90+(i%4)*140,y:330+Math.floor(i/4)*150,u:0});const a=sh.slice().sort(()=>Math.random()-.5).slice(0,K.ri(2,Math.min(4,2+Math.floor(score/3))));tg=a.reduce((s,o)=>s+o.v,0);cur=0;pk=[];}
function init(){tm=60;deal();}
onTap(p=>{const o=sh.find(o=>!o.u&&Math.hypot(o.x-p.x,o.y-p.y)<60);if(!o)return;o.u=1;cur+=o.v;pk.push(o);K.sfx('click');if(cur===tg){score++;tm+=3;K.sfx('coin');K.burst(300,200,16,['#ffd166','#fff'],180,.5,5);deal();}else if(cur>tg){K.sfx('hit');K.shake(6,.2);pk.forEach(o=>o.u=0);pk=[];cur=0;}});
function update(dt){tm-=dt;if(tm<=0){tm=0;over();}}
function draw(){sea('#90e0ef','#0077b6');sand(780);if(!sh)return;ctx.fillStyle='rgba(3,29,58,.5)';K.rr(ctx,150,130,300,120,30);ctx.fill();K.text(ctx,'Objetivo: '+tg,300,180,38,'#ffd166');K.text(ctx,'Llevas: '+cur,300,228,28,'#fff');
 sh.forEach(o=>{ctx.globalAlpha=o.u?.35:1;ctx.fillStyle='#ffc8a2';ctx.beginPath();ctx.moveTo(o.x,o.y+50);for(let a=-2.7;a<=-.4;a+=.3)ctx.lineTo(o.x+Math.cos(a)*58,o.y+Math.sin(a)*58+20);ctx.closePath();ctx.fill();ctx.strokeStyle='#e5989b';ctx.lineWidth=3;ctx.stroke();K.text(ctx,o.v,o.x,o.y+20,40,'#6d2e46');ctx.globalAlpha=1;});hud('🔢 '+score+'   ⏱ '+Math.ceil(tm),70);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
