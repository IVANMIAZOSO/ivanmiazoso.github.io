// Colores del Arrecife — juego de la página Juegos del Mar. Código propio.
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
const SLUG="colores-del-arrecife",NAME="Colores del Arrecife",EMO="🎨",UNIT="aciertos",TIP="Fíjate en el color del pez, no en la palabra escrita. Tienes 40 segundos y los fallos restan tiempo.",INTRO="Aparece un pez con un nombre de color escrito encima. Toca el botón del color del PEZ, aunque la palabra diga otro color. ¡Que no te engañe!",HINT="Toca el color del pez";
const CN=['ROJO','AZUL','VERDE','AMARILLO'],CC=['#ef233c','#3a86ff','#2dc653','#ffd60a'];let fc,wd,tm,fl;
function next(){fc=K.ri(0,3);wd=Math.random()<.75?(fc+K.ri(1,3))%4:fc;}
function init(){tm=40;fl=0;next();}
onTap(p=>{if(p.y<640||p.y>820)return;const i=Math.floor(p.x/150);if(i<0||i>3)return;if(i===fc){score++;K.sfx('coin');}else{tm-=3;fl=.25;K.sfx('hit');K.shake(6,.2);}next();});
['Digit1','Digit2','Digit3','Digit4'].forEach((k,i)=>K.on(k,()=>{if(!live())return;if(i===fc){score++;K.sfx('coin');}else{tm-=3;fl=.25;K.sfx('hit');}next();}));
function update(dt){fl=Math.max(0,fl-dt);tm-=dt;if(tm<=0){tm=0;over();}}
function draw(){sea('#caf0f8','#48cae4');if(fc==null)return;if(fl){ctx.fillStyle='rgba(239,35,60,.25)';ctx.fillRect(0,0,600,860);}fish(300,380,110,CC[fc],1);K.text(ctx,CN[wd],300,200,64,CC[(wd+2)%4]);
 for(let i=0;i<4;i++){ctx.fillStyle=CC[i];K.rr(ctx,i*150+12,660,126,140,26);ctx.fill();K.text(ctx,(i+1)+'',i*150+75,750,40,'#fff');}hud('🎨 '+score+'   ⏱ '+Math.ceil(tm),80);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
