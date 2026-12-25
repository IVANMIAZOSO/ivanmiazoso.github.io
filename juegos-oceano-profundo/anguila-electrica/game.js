// Anguila Eléctrica — juego de la página Juegos del Mar. Código propio.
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
const SLUG="anguila-electrica",NAME="Anguila Eléctrica",EMO="⚡",UNIT="faroles",TIP="Suelta justo cuando la carga esté dentro de la franja verde. Cada acierto estrecha la franja.",INTRO="La anguila eléctrica enciende los peces farol del fondo. Mantén pulsado para cargar energía y suelta cuando la barra esté dentro de la franja verde. Tres fallos y se acaba.",HINT="Mantén pulsado y suelta en el verde";
let ch,hold,lo,hi,lv,lamps,fb;
function band(){const w=Math.max(.06,.25-score*.012),c=K.rnd(.25,.9);lo=c-w/2;hi=c+w/2;}
function init(){ch=0;hold=0;lv=3;lamps=[];fb=0;band();}
function down(){if(live()){hold=1;ch=0;}}function up(){if(!hold||!live())return;hold=0;if(ch>=lo&&ch<=hi){score++;K.sfx('power');lamps.push({x:K.rnd(60,540),y:K.rnd(600,780)});fb=.3;}else{lv--;K.sfx('hit');K.shake(6,.2);if(lv<=0){over();return;}}ch=0;band();}
cv.addEventListener('pointerdown',e=>{e.preventDefault();down();});addEventListener('pointerup',up);K.on('Space',()=>{if(!hold)down();});addEventListener('keyup',e=>{if(e.code==='Space')up();});
function update(dt){if(hold){ch+=dt*(.55+score*.02);if(ch>1.05){ch=0;lv--;hold=0;K.sfx('hit');if(lv<=0){over();return;}band();}}fb=Math.max(0,fb-dt);}
function draw(){sea('#023e8a','#03045e');if(!lamps)return;lamps.forEach(l=>{ctx.shadowColor='#ffd166';ctx.shadowBlur=24;fish(l.x,l.y,16,'#ffd166',1);ctx.shadowBlur=0;});
 ctx.strokeStyle=fb?'#fff':'#57cc99';ctx.lineWidth=26;ctx.lineCap='round';ctx.beginPath();for(let i=0;i<14;i++){const x=120+i*26,y=300+Math.sin(t*4+i*.6)*20;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();if(hold){ctx.strokeStyle='#fff3b0';ctx.lineWidth=3;for(let k=0;k<4;k++){ctx.beginPath();let x=120+Math.random()*340,y=300;ctx.moveTo(x,y);for(let j=0;j<4;j++){x+=K.rnd(-20,20);y+=K.rnd(-30,30);ctx.lineTo(x,y);}ctx.stroke();}}
 ctx.fillStyle='rgba(255,255,255,.15)';K.rr(ctx,100,440,400,40,20);ctx.fill();ctx.fillStyle='rgba(128,237,153,.7)';ctx.fillRect(100+lo*400,440,(hi-lo)*400,40);ctx.fillStyle='#ffd166';K.rr(ctx,100,448,Math.min(1,ch)*400,24,12);ctx.fill();K.text(ctx,hold?'¡Suelta en el verde!':'Mantén pulsado',300,530,28,'#fff');hud('⚡ '+score+'   '+'❤'.repeat(lv));}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
