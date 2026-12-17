// Delfín Acróbata — juego de la página Juegos del Mar. Código propio.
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
const SLUG="delfin-acrobata",NAME="Delfín Acróbata",EMO="🐬",UNIT="aros",TIP="Salta en el momento justo para pasar por dentro de los aros. Si un aro pasa sin que lo atravieses, pierdes una vida.",INTRO="El delfín nada hacia los aros que cuelgan sobre el agua. Toca (o pulsa espacio) para saltar; cuanto más tiempo pulses, más alto salta.",HINT="Mantén pulsado para saltar más";
let d,rg,lv,sp,ch,hold;const SEA=560;
function init(){d={y:SEA,vy:0,air:0};rg=[];lv=3;sp=1;ch=0;}
cv.addEventListener('pointerdown',()=>{hold=1;jump();});addEventListener('pointerup',()=>hold=0);K.on('Space',()=>jump());
function jump(){if(!live()||d.air)return;d.vy=-560;d.air=1;K.sfx('jump');}
function update(dt){const h=hold||K.down('Space');d.vy+=(h&&d.vy<0?900:1700)*dt;d.y+=d.vy*dt;if(d.y>=SEA){if(d.air)K.burst(160,SEA,12,['#fff','#90e0ef'],150,.5,4);d.y=SEA;d.vy=0;d.air=0;}
 sp-=dt;const v=220+score*5;if(sp<=0){sp=K.rnd(1.1,1.9);rg.push({x:660,y:K.rnd(260,480),done:0});}
 rg.forEach(r=>{r.x-=v*dt;if(!r.done&&r.x<160){r.done=1;if(Math.abs(d.y-r.y)<34){score++;K.sfx('coin');K.burst(160,r.y,14,['#ffd166','#ff8c69'],170,.5,5);}else{lv--;K.sfx('hit');if(lv<=0)over();}}});rg=rg.filter(r=>r.x>-60);}
function draw(){const g=ctx.createLinearGradient(0,0,0,SEA);g.addColorStop(0,'#ffafcc');g.addColorStop(1,'#ffe5b4');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,SEA+40);ctx.fillStyle='#ffd166';ctx.beginPath();ctx.arc(470,200,60,0,7);ctx.fill();const s=ctx.createLinearGradient(0,SEA,0,H);s.addColorStop(0,'#48cae4');s.addColorStop(1,'#023e8a');ctx.fillStyle=s;ctx.beginPath();ctx.moveTo(-20,H+20);for(let x=-20;x<=620;x+=20)ctx.lineTo(x,SEA+20+Math.sin(x*.04+t*3)*6);ctx.lineTo(620,H+20);ctx.fill();if(!d)return;
 rg.forEach(r=>{ctx.strokeStyle='#495057';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(r.x,0);ctx.lineTo(r.x,r.y-40);ctx.stroke();ctx.strokeStyle=r.done?'#80ed99':'#ef476f';ctx.lineWidth=10;ctx.beginPath();ctx.ellipse(r.x,r.y,16,40,0,0,7);ctx.stroke();});
 ctx.save();ctx.translate(160,d.y+20);ctx.rotate(K.clamp(d.vy/900,-.7,.7));ctx.fillStyle='#5390d9';ctx.beginPath();ctx.ellipse(0,0,46,18,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(-40,0);ctx.lineTo(-62,-16);ctx.lineTo(-62,16);ctx.fill();ctx.beginPath();ctx.moveTo(-4,-16);ctx.lineTo(8,-32);ctx.lineTo(14,-14);ctx.fill();ctx.fillStyle='#caf0f8';ctx.beginPath();ctx.ellipse(10,7,30,8,0,0,Math.PI);ctx.fill();ctx.fillStyle='#123';ctx.beginPath();ctx.arc(28,-4,3,0,7);ctx.fill();ctx.restore();hud('⭕ '+score+'   '+'❤'.repeat(lv),60);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
