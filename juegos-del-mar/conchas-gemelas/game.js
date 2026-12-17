// Conchas Gemelas — juego de la página Juegos del Mar. Código propio.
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
const SLUG="conchas-gemelas",NAME="Conchas Gemelas",EMO="🐚",UNIT="parejas",TIP="Recuerda dónde está cada animal escondido bajo las conchas. Cuantos menos fallos, mejor.",INTRO="Toca dos conchas para ver qué esconden. Si es el mismo animal, se quedan abiertas. Encuentra las 10 parejas antes de 30 fallos.",HINT="Toca las conchas";
const A=['🐠','🐙','🦀','🐢','🐬','🦑','🐳','🦞','🦭','🐡'];let cd,op,lock,miss,done;
function init(){const d=A.concat(A).sort(()=>Math.random()-.5);cd=d.map((e,i)=>({e,i,up:0,ok:0}));op=[];lock=0;miss=0;done=0;}
onTap(p=>{if(lock)return;const c=Math.floor((p.x-30)/135),r=Math.floor((p.y-150)/128);if(c<0||c>3||r<0||r>4)return;const k=cd[r*4+c];if(!k||k.up||k.ok)return;k.up=1;op.push(k);K.sfx('click');if(op.length===2){lock=1;const[a,b]=op;setTimeout(()=>{if(a.e===b.e){a.ok=b.ok=1;done++;score=Math.max(0,done*10-miss);K.sfx('coin');if(done===10){score+=20;K.sfx('win');setTimeout(over,400);}}else{a.up=b.up=0;miss++;K.sfx('hit');if(miss>=30)over();}op=[];lock=0;},650);}});
function update(dt){}
function draw(){sea('#90e0ef','#0077b6');sand(800);if(!cd)return;cd.forEach((k,i)=>{const x=30+(i%4)*135,y=150+Math.floor(i/4)*128;ctx.save();ctx.translate(x+60,y+56);if(k.up||k.ok){ctx.fillStyle=k.ok?'#caffbf':'#fff3e0';K.rr(ctx,-58,-52,116,104,22);ctx.fill();K.text(ctx,k.e,0,18,54,'#000');}else{ctx.fillStyle='#ffb4a2';ctx.beginPath();ctx.moveTo(0,48);for(let a=-2.6;a<=-.5;a+=.35)ctx.lineTo(Math.cos(a)*62,Math.sin(a)*62+20);ctx.closePath();ctx.fill();ctx.strokeStyle='#e5989b';ctx.lineWidth=3;for(let a=-2.5;a<=-.6;a+=.38){ctx.beginPath();ctx.moveTo(0,48);ctx.lineTo(Math.cos(a)*58,Math.sin(a)*58+20);ctx.stroke();}}ctx.restore();});
 hud('🐚 '+done+'/10   Fallos: '+miss,90);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
