// Faro Nocturno — juego de la página Juegos del Mar. Código propio.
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
const SLUG="faro-nocturno",NAME="Faro Nocturno",EMO="🗼",UNIT="barcos",TIP="Mantén la luz sobre cada barco hasta que se ponga verde y cambie de rumbo. Si un barco llega a las rocas, pierdes una vida.",INTRO="Es de noche y los barcos no ven las rocas. Gira la luz del faro (arrastrando o con ← →) e ilumina cada barco hasta que dé la vuelta.",HINT="Arrastra para girar la luz";
let ang,sh,lv,sp;const FX=300,FY=790;
function init(){ang=-Math.PI/2;sh=[];lv=3;sp=.5;}
function update(dt){if(K.down('ArrowLeft'))ang-=2.2*dt;if(K.down('ArrowRight'))ang+=2.2*dt;if(ptr&&ptr.y<FY)ang=Math.atan2(ptr.y-FY,ptr.x-FX);ang=K.clamp(ang,-Math.PI+.15,-.15);
 sp-=dt;if(sp<=0){sp=Math.max(1,2.6-score*.06);const x=K.rnd(40,560);sh.push({x,y:-30,tx:K.rnd(150,450),l:0,v:K.rnd(40,60)+score*1.5,back:0});}
 for(let i=sh.length-1;i>=0;i--){const s=sh[i];if(s.back){s.y-=120*dt;if(s.y<-60)sh.splice(i,1);continue;}const dx=s.tx-s.x,dy=700-s.y,d=Math.hypot(dx,dy);s.x+=dx/d*s.v*dt;s.y+=dy/d*s.v*dt;
  const a=Math.atan2(s.y-FY,s.x-FX);let df=Math.abs(a-ang);if(df<.16&&s.y<FY-60){s.l+=dt*1.1;if(s.l>=1){s.back=1;score++;K.sfx('coin');K.burst(s.x,s.y,12,['#80ed99','#fff'],150,.5,4);}}
  if(s.y>=690){sh.splice(i,1);lv--;K.sfx('boom');K.shake(10,.4);if(lv<=0)over();}}}
function draw(){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#03045e');g.addColorStop(1,'#023e8a');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);ctx.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<30;i++)ctx.fillRect((i*137)%600,(i*71)%300,2,2);if(!sh)return;
 ctx.fillStyle='#495057';for(let i=0;i<6;i++){ctx.beginPath();ctx.ellipse(60+i*100,720,50,26,0,0,7);ctx.fill();}
 ctx.save();ctx.globalAlpha=.35;ctx.fillStyle='#fff3b0';ctx.beginPath();ctx.moveTo(FX,FY-70);ctx.arc(FX,FY-70,900,ang-.16,ang+.16);ctx.fill();ctx.restore();
 sh.forEach(s=>{ctx.save();ctx.translate(s.x,s.y);ctx.fillStyle=s.back?'#80ed99':'#e5e5e5';ctx.beginPath();ctx.moveTo(-26,0);ctx.lineTo(26,0);ctx.lineTo(18,14);ctx.lineTo(-18,14);ctx.fill();ctx.fillRect(-2,-30,4,30);ctx.beginPath();ctx.moveTo(2,-28);ctx.lineTo(20,-4);ctx.lineTo(2,-4);ctx.fill();if(!s.back){ctx.fillStyle='#ffd166';ctx.fillRect(-20,20,40*s.l,5);}ctx.restore();});
 ctx.fillStyle='#e63946';ctx.beginPath();ctx.moveTo(FX-28,FY+60);ctx.lineTo(FX-16,FY-60);ctx.lineTo(FX+16,FY-60);ctx.lineTo(FX+28,FY+60);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(FX-22,FY-20,44,18);ctx.fillRect(FX-25,FY+20,50,18);ctx.fillStyle='#ffd166';ctx.beginPath();ctx.arc(FX,FY-70,14,0,7);ctx.fill();hud('🚢 '+score+'   '+'❤'.repeat(lv));}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
