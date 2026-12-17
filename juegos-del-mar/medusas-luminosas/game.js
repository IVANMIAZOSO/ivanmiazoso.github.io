// Medusas Luminosas — juego de la página Juegos del Mar. Código propio.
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
const SLUG="medusas-luminosas",NAME="Medusas Luminosas",EMO="🪼",UNIT="rondas",TIP="Memoriza qué medusas se encienden y tócalas todas. Cada ronda se enciende una más.",INTRO="Algunas medusas se iluminan un momento. Cuando se apaguen, toca exactamente las que se encendieron. Si tocas una equivocada, se acaba.",HINT="Memoriza y toca";
const N=4;let lit,pick,ph,tm;
function round(){const n=Math.min(10,3+score);lit=new Set();while(lit.size<n)lit.add(K.ri(0,15));pick=new Set();ph='show';tm=Math.max(1,2-score*.05);}
function init(){round();}
onTap(p=>{if(ph!=='pick')return;const c=Math.floor((p.x-40)/130),r=Math.floor((p.y-200)/130);if(c<0||r<0||c>3||r>3)return;const i=r*4+c;if(pick.has(i))return;pick.add(i);if(lit.has(i)){K.tone(400+pick.size*60,.12,'sine',.18);if([...lit].every(x=>pick.has(x))){score++;K.sfx('coin');ph='ok';tm=.8;}}else{K.sfx('hit');ph='bad';tm=1.2;}});
function update(dt){tm-=dt;if(tm>0)return;if(ph==='show')ph='pick';else if(ph==='ok')round();else if(ph==='bad')over();}
function draw(){sea('#240046','#10002b');if(!lit)return;for(let i=0;i<16;i++){const x=40+(i%4)*130+60,y=200+Math.floor(i/4)*130+60+Math.sin(t*2+i)*5,on=(ph==='show'&&lit.has(i))||pick.has(i)||(ph==='bad'&&lit.has(i)),bad=pick.has(i)&&!lit.has(i);ctx.fillStyle=bad?'#ef233c':on?'#9bf6ff':'rgba(255,255,255,.18)';if(on){ctx.shadowColor='#9bf6ff';ctx.shadowBlur=30;}ctx.beginPath();ctx.arc(x,y,38,Math.PI,0);ctx.lineTo(x+38,y+6);ctx.lineTo(x-38,y+6);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=4;for(let k=-2;k<=2;k++){ctx.beginPath();ctx.moveTo(x+k*12,y+6);ctx.quadraticCurveTo(x+k*12+Math.sin(t*5+k)*6,y+24,x+k*12,y+44);ctx.stroke();}}
 K.text(ctx,ph==='show'?'¡Memoriza!':ph==='pick'?'Toca las que brillaban':ph==='ok'?'¡Muy bien!':'¡Ups!',300,150,32,'#fff');hud('🪼 Ronda '+(score+1),80);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
