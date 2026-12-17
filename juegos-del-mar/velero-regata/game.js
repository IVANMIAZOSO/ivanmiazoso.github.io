// Velero Regata — juego de la página Juegos del Mar. Código propio.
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
const SLUG="velero-regata",NAME="Velero Regata",EMO="⛵",UNIT="boyas",TIP="Pasa entre cada pareja de boyas. Si te saltas una puerta o chocas con una boya, pierdes una vida.",INTRO="Gobierna el velero en una regata. Muévete a los lados para pasar por dentro de cada puerta de boyas rojas y verdes.",HINT="Arrastra o usa ← →";
let bx,gs,lv,sp,spd;
function init(){bx=300;gs=[];lv=3;sp=0;spd=200;}
function update(dt){if(K.down('ArrowLeft'))bx-=340*dt;if(K.down('ArrowRight'))bx+=340*dt;if(ptr)bx+=K.clamp(ptr.x-bx,-460*dt,460*dt);bx=K.clamp(bx,30,570);spd=200+score*6;sp-=dt;if(sp<=0){sp=Math.max(.9,1.6-score*.02);const w=Math.max(120,220-score*3);gs.push({y:-30,c:K.rnd(40+w/2,560-w/2),w,ok:0});}
 gs.forEach(g=>{g.y+=spd*dt;if(!g.ok&&g.y>=700){g.ok=1;if(Math.abs(bx-g.c)<g.w/2-14){score++;K.sfx('coin');K.burst(bx,700,10,['#80ed99','#fff'],150,.4,4);}else{lv--;K.sfx('hit');K.shake(8,.3);if(lv<=0)over();}}});gs=gs.filter(g=>g.y<900);}
function draw(){ctx.fillStyle='#00b4d8';ctx.fillRect(-20,-20,640,900);ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=3;for(let i=0;i<20;i++){const y=((i*53+t*(spd||200))%900)-20,x=(i*137)%600;ctx.beginPath();ctx.arc(x,y,14,Math.PI*1.1,Math.PI*1.9);ctx.stroke();}if(!gs)return;
 gs.forEach(g=>{[[g.c-g.w/2,'#ef476f'],[g.c+g.w/2,'#06d6a0']].forEach(([x,c])=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,g.y,14,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(x-14,g.y-3,28,6);});ctx.strokeStyle='rgba(255,255,255,.35)';ctx.setLineDash([8,8]);ctx.beginPath();ctx.moveTo(g.c-g.w/2,g.y);ctx.lineTo(g.c+g.w/2,g.y);ctx.stroke();ctx.setLineDash([]);});
 ctx.save();ctx.translate(bx,700);ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.moveTo(-14,40);ctx.lineTo(-30,90);ctx.lineTo(30,90);ctx.lineTo(14,40);ctx.fill();ctx.fillStyle='#8d6e63';ctx.beginPath();ctx.moveTo(0,-30);ctx.quadraticCurveTo(26,10,16,44);ctx.lineTo(-16,44);ctx.quadraticCurveTo(-26,10,0,-30);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(2,-60);ctx.lineTo(40,20);ctx.lineTo(2,20);ctx.fill();ctx.fillStyle='#ffd166';ctx.beginPath();ctx.moveTo(-2,-50);ctx.lineTo(-30,16);ctx.lineTo(-2,16);ctx.fill();ctx.restore();hud('⛵ '+score+'   '+'❤'.repeat(lv));}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
