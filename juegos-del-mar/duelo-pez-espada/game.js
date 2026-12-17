// Duelo Pez Espada — juego de la página Juegos del Mar. Código propio.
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
const SLUG="duelo-pez-espada",NAME="Duelo Pez Espada",EMO="🗡️",UNIT="paradas",TIP="Desliza (o pulsa la flecha) en la misma dirección de la estocada antes de que llegue. Cada vez es más rápido.",INTRO="El pez espada rival ataca desde arriba, abajo, izquierda o derecha. Desliza el dedo hacia ese lado (o pulsa la flecha) para parar la estocada a tiempo.",HINT="Desliza hacia el ataque";
const D=[[0,-1,'↑'],[0,1,'↓'],[-1,0,'←'],[1,0,'→']];let at,tm,lim,lv,fl,sw;
function init(){lv=3;fl=0;next();}
function next(){at=K.ri(0,3);lim=Math.max(.45,1.4-score*.035);tm=lim;}
function act(i){if(!live())return;if(i===at){score++;K.sfx('coin');fl=.2;K.burst(300+D[i][0]*120,430+D[i][1]*120,12,['#fff','#ffd166'],200,.4,4);}else{lv--;K.sfx('hit');K.shake(8,.3);if(lv<=0){over();return;}}next();}
K.on('ArrowUp',()=>act(0));K.on('ArrowDown',()=>act(1));K.on('ArrowLeft',()=>act(2));K.on('ArrowRight',()=>act(3));
cv.addEventListener('pointerdown',e=>{sw=K.pos(e);});cv.addEventListener('pointerup',e=>{if(!sw)return;const p=K.pos(e),dx=p.x-sw.x,dy=p.y-sw.y;sw=null;if(Math.hypot(dx,dy)<25)return;act(Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?0:1));});
function update(dt){fl=Math.max(0,fl-dt);tm-=dt;if(tm<=0){lv--;K.sfx('hit');K.shake(8,.3);if(lv<=0){over();return;}next();}}
function draw(){sea('#00b4d8','#03045e');if(at==null)return;const d=D[at],k=tm/lim,x=300+d[0]*(60+k*200),y=430+d[1]*(60+k*200);ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(-d[1],-d[0]));fish(0,0,34,'#6c757d',1);ctx.fillStyle='#adb5bd';ctx.beginPath();ctx.moveTo(30,-4);ctx.lineTo(90,0);ctx.lineTo(30,4);ctx.fill();ctx.restore();
 fish(300,430,40,fl?'#ffd166':'#4361ee',1);ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(300,430,70,0,7);ctx.stroke();K.text(ctx,d[2],300,760,80,'#ffd166');ctx.fillStyle='#ef476f';ctx.fillRect(150,800,300*k,12);hud('🛡️ '+score+'   '+'❤'.repeat(lv));}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
