// Buzo del Tesoro — juego de la página Juegos del Mar. Código propio.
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
const SLUG="buzo-del-tesoro",NAME="Buzo del Tesoro",EMO="🤿",UNIT="monedas",TIP="Vigila la barra de oxígeno: sube a la superficie para respirar antes de que se acabe. Las anguilas quitan una vida.",INTRO="Bucea hasta el fondo para recoger monedas de oro. El oxígeno se gasta bajo el agua y se recarga en la superficie. Esquiva las anguilas.",HINT="Toca o arrastra hacia donde quieres nadar";
let b,o2,co,an,lv;
function init(){b={x:300,y:140,tx:300,ty:140};o2=1;lv=3;co=[];an=[];for(let i=0;i<5;i++)co.push({x:K.rnd(40,560),y:K.rnd(600,800)});for(let i=0;i<3;i++)an.push({y:300+i*150,x:K.rnd(0,600),v:K.rnd(80,140)*(i%2?1:-1)});}
function update(dt){if(ptr){b.tx=ptr.x;b.ty=ptr.y;}if(K.down('ArrowLeft'))b.tx=b.x-60;if(K.down('ArrowRight'))b.tx=b.x+60;if(K.down('ArrowUp'))b.ty=b.y-60;if(K.down('ArrowDown'))b.ty=b.y+60;
 const dx=b.tx-b.x,dy=b.ty-b.y,d=Math.hypot(dx,dy);if(d>3){const v=Math.min(d,210*dt);b.x+=dx/d*v;b.y+=dy/d*v;}b.x=K.clamp(b.x,20,580);b.y=K.clamp(b.y,120,820);
 if(b.y<150)o2=Math.min(1,o2+dt*.5);else o2-=dt*(.075+score*.002);if(o2<=0){o2=0;over();return;}
 co.forEach(c=>{if(Math.hypot(c.x-b.x,c.y-b.y)<34){score++;K.sfx('coin');K.burst(c.x,c.y,10,['#ffd166'],150,.4,4);c.x=K.rnd(40,560);c.y=K.rnd(560,810);}});
 an.forEach(a=>{a.x+=a.v*(1+score*.03)*dt;if(a.x>680)a.x=-80;if(a.x<-80)a.x=680;if(!a.cd&&Math.abs(a.x-b.x)<60&&Math.abs(a.y-b.y)<22){lv--;a.cd=1.2;K.sfx('hit');K.shake(8,.3);if(lv<=0)over();}if(a.cd)a.cd=Math.max(0,a.cd-dt);});}
function draw(){sea('#90e0ef','#023e8a');if(!b)return;ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(0,110,600,6);sand(830);co.forEach(c=>{ctx.fillStyle='#ffd166';ctx.beginPath();ctx.arc(c.x,c.y,13,0,7);ctx.fill();ctx.fillStyle='#e09f3e';ctx.beginPath();ctx.arc(c.x,c.y,7,0,7);ctx.fill();});
 an.forEach(a=>{ctx.strokeStyle=a.cd?'#ffffff':'#57cc99';ctx.lineWidth=14;ctx.lineCap='round';ctx.beginPath();for(let i=0;i<8;i++){const x=a.x-Math.sign(a.v)*i*9,y=a.y+Math.sin(t*8+i*.8)*6;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();ctx.fillStyle='#ffd166';ctx.beginPath();ctx.arc(a.x,a.y-3,3,0,7);ctx.fill();});
 ctx.fillStyle='#ff6f4f';ctx.beginPath();ctx.ellipse(b.x,b.y,16,26,0,0,7);ctx.fill();ctx.fillStyle='#ffd6a5';ctx.beginPath();ctx.arc(b.x,b.y-26,13,0,7);ctx.fill();ctx.fillStyle='#4cc9f0';K.rr(ctx,b.x-11,b.y-33,22,11,5);ctx.fill();ctx.fillStyle='#adb5bd';ctx.fillRect(b.x-24,b.y-14,8,26);
 ctx.fillStyle='rgba(0,0,0,.3)';K.rr(ctx,150,70,300,18,9);ctx.fill();ctx.fillStyle=o2<.3?'#ef476f':'#5ee7df';K.rr(ctx,150,70,300*o2,18,9);ctx.fill();hud('🪙 '+score+'   '+'❤'.repeat(lv),50);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
