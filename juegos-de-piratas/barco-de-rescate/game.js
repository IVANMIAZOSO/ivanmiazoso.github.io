// Barco de Rescate — juego de la página Juegos del Mar. Código propio.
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
const SLUG="barco-de-rescate",NAME="Barco de Rescate",EMO="🛟",UNIT="rescates",TIP="Llega a cada náufrago antes de que se le acabe el aire y llévalo al faro. Esquiva las rocas.",INTRO="Conduce la lancha de rescate por el mar. Toca o arrastra hacia donde quieres ir: recoge a los náufragos y déjalos en el muelle del faro antes de que se agote su tiempo.",HINT="Toca hacia donde ir";
let b,sw,rocks,carry,lv;const DX=300,DY=800;
function spawn(){sw={x:K.rnd(50,550),y:K.rnd(140,560),tm:Math.max(8,16-score*.4)};}
function init(){b={x:300,y:740,tx:300,ty:740};carry=0;lv=3;rocks=[];for(let i=0;i<5;i++)rocks.push({x:K.rnd(60,540),y:K.rnd(180,640),r:K.rnd(22,36),vx:K.rnd(-40,40)});spawn();}
function update(dt){if(ptr){b.tx=ptr.x;b.ty=ptr.y;}if(K.down('ArrowLeft'))b.tx=b.x-50;if(K.down('ArrowRight'))b.tx=b.x+50;if(K.down('ArrowUp'))b.ty=b.y-50;if(K.down('ArrowDown'))b.ty=b.y+50;const dx=b.tx-b.x,dy=b.ty-b.y,d=Math.hypot(dx,dy);if(d>4){const v=Math.min(d,240*dt);b.x+=dx/d*v;b.y+=dy/d*v;b.a=Math.atan2(dy,dx);}b.x=K.clamp(b.x,20,580);b.y=K.clamp(b.y,110,830);
 rocks.forEach(r=>{r.x+=r.vx*dt;if(r.x<30||r.x>570)r.vx*=-1;if(!b.cd&&Math.hypot(r.x-b.x,r.y-b.y)<r.r+18){lv--;b.cd=1.2;K.sfx('hit');K.shake(8,.3);if(lv<=0)over();}});if(b.cd)b.cd=Math.max(0,b.cd-dt);
 if(!carry){sw.tm-=dt;if(sw.tm<=0){lv--;K.sfx('hit');if(lv<=0){over();return;}spawn();}if(Math.hypot(sw.x-b.x,sw.y-b.y)<36){carry=1;K.sfx('coin');}}else if(Math.hypot(DX-b.x,DY-b.y)<70){carry=0;score++;K.sfx('win');K.burst(DX,DY,16,['#ffd166','#fff'],170,.5,5);spawn();}}
function draw(){sea('#48cae4','#0077b6');if(!b)return;ctx.fillStyle='#8d6e63';ctx.fillRect(DX-80,DY-10,160,60);ctx.fillStyle='#e63946';ctx.fillRect(DX+60,DY-80,20,80);ctx.fillStyle='#fff';ctx.fillRect(DX+60,DY-56,20,12);K.text(ctx,'muelle',DX-20,DY+30,20,'#fff');
 rocks.forEach(r=>{ctx.fillStyle='#495057';ctx.beginPath();ctx.arc(r.x,r.y,r.r,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.arc(r.x,r.y,r.r+6+Math.sin(t*3)*2,0,7);ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=2;ctx.stroke();});
 if(!carry){K.text(ctx,'🙋',sw.x,sw.y+14,40,'#000');ctx.strokeStyle='#ff8c69';ctx.lineWidth=5;ctx.beginPath();ctx.arc(sw.x,sw.y,32,-Math.PI/2,-Math.PI/2+Math.PI*2*sw.tm/Math.max(8,16-score*.4));ctx.stroke();}
 ctx.save();ctx.translate(b.x,b.y);ctx.rotate((b.a||-Math.PI/2)+Math.PI/2);ctx.globalAlpha=b.cd&&Math.floor(t*10)%2?.4:1;ctx.fillStyle='#ff6f4f';ctx.beginPath();ctx.moveTo(0,-30);ctx.lineTo(16,0);ctx.lineTo(14,24);ctx.lineTo(-14,24);ctx.lineTo(-16,0);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(-8,-4,16,14);if(carry)K.text(ctx,'🙋',0,16,22,'#000');ctx.restore();hud('🛟 '+score+'   '+'❤'.repeat(lv));}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
