// Pez Volador — juego de la página Juegos del Mar. Código propio.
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
const SLUG="pez-volador",NAME="Pez Volador",EMO="🐠",UNIT="estrellas",TIP="Toca para impulsarte fuera del agua y planear; recoge estrellas y evita a las gaviotas. Volver al agua te recarga.",INTRO="El pez volador salta sobre las olas. Toca para dar un aletazo: fuera del agua puedes dar 3 aletazos antes de volver a zambullirte. Recoge estrellas y esquiva las gaviotas.",HINT="Toca para aletear";
let p,it,sp,lv,fl;const SEA=600;
function init(){p={y:SEA,vy:0};it=[];sp=.5;lv=3;fl=3;}
function flap(){if(!live())return;if(p.y>=SEA-2)fl=3;if(fl<=0)return;fl--;p.vy=-520;K.sfx('jump');}
onTap(flap);K.on('Space',flap);
function update(dt){const under=p.y>SEA;p.vy+=(under?-900:900)*dt;if(!under)p.vy=Math.min(p.vy,260);p.y+=p.vy*dt;if(under){p.vy*=.92;if(p.y>SEA+60)p.y=SEA+60;if(Math.abs(p.y-SEA)<6&&Math.abs(p.vy)<60){p.y=SEA;p.vy=0;}fl=3;}if(p.y<90){p.y=90;p.vy=0;}
 sp-=dt;const v=240+score*3;if(sp<=0){sp=K.rnd(.5,1);const g=Math.random()<.35;it.push({x:660,y:K.rnd(160,520),g});}it.forEach(o=>o.x-=v*dt*(o.g?1.3:1));it=it.filter(o=>o.x>-50&&!o.h);for(const o of it)if(Math.hypot(o.x-150,o.y-p.y)<36){o.h=1;if(o.g){lv--;K.sfx('hit');K.shake(8,.3);if(lv<=0)over();}else{score++;K.sfx('coin');K.burst(o.x,o.y,10,['#ffd166'],140,.4,4);}}}
function draw(){const g=ctx.createLinearGradient(0,0,0,SEA);g.addColorStop(0,'#bde0fe');g.addColorStop(1,'#fff1e6');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,SEA+40);const s=ctx.createLinearGradient(0,SEA,0,H);s.addColorStop(0,'#00b4d8');s.addColorStop(1,'#023e8a');ctx.fillStyle=s;ctx.beginPath();ctx.moveTo(-20,H+20);for(let x=-20;x<=620;x+=20)ctx.lineTo(x,SEA+10+Math.sin(x*.04+t*4)*7);ctx.lineTo(620,H+20);ctx.fill();if(!p)return;
 it.forEach(o=>K.text(ctx,o.g?'🕊️':'⭐',o.x,o.y+14,o.g?46:38,'#000'));fish(150,p.y,26,'#4361ee',1);ctx.fillStyle='rgba(160,196,255,.9)';ctx.beginPath();ctx.moveTo(150,p.y);ctx.lineTo(120,p.y-36-Math.sin(t*20)*8);ctx.lineTo(170,p.y-6);ctx.fill();K.text(ctx,'Aletazos: '+'🔹'.repeat(fl),300,840,22,'#fff');hud('⭐ '+score+'   '+'❤'.repeat(lv));}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
