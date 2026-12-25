// Submarino Amarillo — juego de la página Juegos del Mar. Código propio.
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
const SLUG="submarino-amarillo",NAME="Submarino Amarillo",EMO="🟡",UNIT="metros",TIP="Mantén pulsado para subir y suelta para bajar. Las paredes de la cueva se estrechan cuanto más avanzas.",INTRO="Pilota el submarino por una cueva submarina. Mantén pulsado (o la barra espaciadora) para subir; al soltar, el submarino baja. No toques las rocas.",HINT="Mantén pulsado para subir";
let s,cols,off,hold,dist;
function init(){s={y:430,v:0};cols=[];off=0;dist=0;let c=430,g=420;for(let i=0;i<16;i++)cols.push({c,g});}
cv.addEventListener('pointerdown',()=>hold=1);addEventListener('pointerup',()=>hold=0);
function update(dt){const h=hold||K.down('Space','ArrowUp');s.v+=(h?-900:700)*dt;s.v=K.clamp(s.v,-380,420);s.y+=s.v*dt;const spd=180+Math.min(200,dist*.4);off+=spd*dt;dist+=spd*dt/40;score=Math.floor(dist);
 while(off>=40){off-=40;cols.shift();const L=cols[cols.length-1],g=Math.max(220,420-dist*.9);cols.push({c:K.clamp(L.c+K.rnd(-45,45),g/2+40,860-g/2-40),g});}
 const i=Math.floor((150+off)/40),C=cols[i];if(s.y-18<C.c-C.g/2||s.y+18>C.c+C.g/2){K.burst(150,s.y,24,['#ffd166','#fff'],220,.6,5);over();}
 if(Math.random()<dt*8)K.burst(105,s.y+4,1,['rgba(255,255,255,.7)'],40,.8,4);}
function draw(){sea('#1fa2c9','#031d3a');if(!cols)return;ctx.fillStyle='#3d2c4f';for(let i=0;i<cols.length;i++){const x=i*40-off,C=cols[i];ctx.fillRect(x,-20,41,C.c-C.g/2+20);ctx.fillRect(x,C.c+C.g/2,41,900);}
 ctx.fillStyle='#5a3f73';for(let i=0;i<cols.length;i++){const x=i*40-off,C=cols[i];ctx.fillRect(x,C.c-C.g/2-10,41,10);ctx.fillRect(x,C.c+C.g/2,41,10);}
 ctx.save();ctx.translate(150,s.y);ctx.rotate(K.clamp(s.v/1200,-.3,.3));ctx.fillStyle='#ffd166';ctx.beginPath();ctx.ellipse(0,0,40,20,0,0,7);ctx.fill();ctx.fillRect(-8,-34,22,16);ctx.fillStyle='#4cc9f0';[-14,4,22].forEach(x=>{ctx.beginPath();ctx.arc(x,0,6,0,7);ctx.fill();});ctx.fillStyle='#e09f3e';ctx.fillRect(-48,-8,10,16);ctx.restore();hud(score+' m');}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
