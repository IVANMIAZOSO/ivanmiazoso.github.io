// Gaviota Ladrona — juego de la página Juegos del Mar. Código propio.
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
const SLUG="gaviota-ladrona",NAME="Gaviota Ladrona",EMO="🐦",UNIT="gaviotas",TIP="Toca cada gaviota antes de que llegue a la cesta de pescado. Si se llevan 5 peces, se acaba.",INTRO="Las gaviotas quieren robar el pescado del puerto. Tócalas para espantarlas antes de que lleguen a la cesta. Las grandes necesitan dos toques.",HINT="Toca las gaviotas";
let gs,lf,sp;const BX=300,BY=740;
function init(){gs=[];lf=5;sp=.6;}
onTap(p=>{for(const g of gs)if(!g.run&&Math.hypot(g.x-p.x,g.y-p.y)<50){g.hp--;K.sfx('pop');if(g.hp<=0){g.run=1;score++;K.burst(g.x,g.y,10,['#fff','#adb5bd'],160,.4,4);}return;}});
function update(dt){sp-=dt;if(sp<=0){sp=Math.max(.35,1.1-score*.015);const a=K.rnd(-Math.PI*.95,-Math.PI*.05),big=Math.random()<.2;gs.push({x:BX+Math.cos(a)*520,y:BY+Math.sin(a)*700,hp:big?2:1,big,v:K.rnd(90,130)+score*2});}
 gs.forEach(g=>{if(g.run){g.y-=300*dt;g.x+=(g.x<BX?-200:200)*dt;return;}const dx=BX-g.x,dy=BY-g.y,d=Math.hypot(dx,dy);if(d<40){g.run=1;g.stole=1;lf--;K.sfx('hit');K.shake(6,.2);if(lf<=0)over();return;}g.x+=dx/d*g.v*dt;g.y+=dy/d*g.v*dt;});gs=gs.filter(g=>g.y>-80&&g.x>-100&&g.x<700);}
function draw(){const s=ctx.createLinearGradient(0,0,0,H);s.addColorStop(0,'#a2d2ff');s.addColorStop(.7,'#caf0f8');s.addColorStop(.7,'#0096c7');s.addColorStop(1,'#023e8a');ctx.fillStyle=s;ctx.fillRect(-20,-20,640,900);ctx.fillStyle='#8d6e63';ctx.fillRect(140,760,320,30);if(!gs)return;
 ctx.fillStyle='#bc6c25';K.rr(ctx,BX-60,BY-20,120,60,12);ctx.fill();for(let i=0;i<lf;i++)fish(BX-40+i*20,BY-24,12,'#adb5bd',1);
 gs.forEach(g=>{const sc=g.big?1.5:1,fl=Math.sin(t*14+g.x)*14;ctx.save();ctx.translate(g.x,g.y);ctx.scale(sc,sc);ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(0,0,22,12,0,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(-26,-fl);ctx.lineTo(0,-4);ctx.lineTo(26,-fl);ctx.stroke();ctx.fillStyle='#ffb703';ctx.beginPath();ctx.moveTo(20,-2);ctx.lineTo(32,2);ctx.lineTo(20,5);ctx.fill();if(g.stole)fish(10,14,8,'#adb5bd',1);ctx.restore();});hud('🐦 '+score+'   🐟 '+lf);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
