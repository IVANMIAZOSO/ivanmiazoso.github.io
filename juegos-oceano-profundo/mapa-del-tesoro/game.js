// Mapa del Tesoro — juego de la página Juegos del Mar. Código propio.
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
const SLUG="mapa-del-tesoro",NAME="Mapa del Tesoro",EMO="🗺️",UNIT="tesoros",TIP="Cada casilla que cavas te dice si estás frío, templado o caliente. Usa las pistas para encontrar el cofre con pocas paladas.",INTRO="El cofre está enterrado en algún lugar de la isla. Toca una casilla para cavar: el color te dice lo cerca que estás. Encuéntralo antes de gastar 8 paladas.",HINT="Toca para cavar";
const N=8,S=66,X0=36,Y0=200;let tr,dug,pa,found;
function newMap(){tr={r:K.ri(0,N-1),c:K.ri(0,N-1)};dug=[];pa=8;found=0;}
function init(){newMap();}
onTap(p=>{if(found)return;const c=Math.floor((p.x-X0)/S),r=Math.floor((p.y-Y0)/S);if(c<0||r<0||c>=N||r>=N||dug.some(d=>d.r===r&&d.c===c))return;const d=Math.abs(r-tr.r)+Math.abs(c-tr.c);dug.push({r,c,d});pa--;K.sfx('click');if(d===0){found=1;score++;K.sfx('win');K.burst(X0+c*S+S/2,Y0+r*S+S/2,24,['#ffd166','#fff'],200,.6,5);setTimeout(()=>{if(state==='play')newMap();},1200);}else if(pa<=0){found=1;setTimeout(over,900);}});
function update(dt){}
function col(d){return d===0?'#ffd166':d<=1?'#ef233c':d<=2?'#ff8c42':d<=4?'#ffd6a5':'#a2d2ff';}
function draw(){sea('#48cae4','#0077b6');if(!tr)return;ctx.fillStyle='#e9c46a';K.rr(ctx,X0-14,Y0-14,N*S+28,N*S+28,40);ctx.fill();for(let r=0;r<N;r++)for(let c=0;c<N;c++){const x=X0+c*S,y=Y0+r*S,dd=dug.find(d=>d.r===r&&d.c===c);ctx.fillStyle=dd?col(dd.d):((r+c)%2?'#f4d58d':'#eecf7e');ctx.fillRect(x+2,y+2,S-4,S-4);if(dd&&dd.d===0)K.text(ctx,'💰',x+S/2,y+S/2+14,40,'#000');else if(dd)K.text(ctx,dd.d,x+S/2,y+S/2+10,26,'#3a2e39');}
 if(found&&pa<=0&&!dug.some(d=>d.d===0))K.text(ctx,'❌',X0+tr.c*S+S/2,Y0+tr.r*S+S/2+14,40,'#000');K.text(ctx,'🔴 caliente  🟠 templado  🔵 frío',300,780,22,'#fff');hud('💰 '+score+'   ⛏ '+pa,120);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
