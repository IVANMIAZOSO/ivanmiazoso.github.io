// Cangrejo Ermitaño — juego de la página Juegos del Mar. Código propio.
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
const SLUG="cangrejo-ermitano",NAME="Cangrejo Ermitaño",EMO="🦀",UNIT="casas",TIP="Elige la concha que sea justo un poco más grande que el cangrejo: ni demasiado pequeña ni la más grande.",INTRO="El cangrejo ermitaño crece y necesita una casa nueva. Toca la concha que le quede perfecta: la más pequeña de las que son más grandes que él.",HINT="Toca la concha correcta";
let cr,sh,tm,lim,lv;
function next(){cr=K.rnd(30,60);const n=Math.min(5,3+Math.floor(score/6));const s=[cr*K.rnd(1.08,1.2)];while(s.length<n){const v=cr*K.rnd(.6,1.9);if(s.every(x=>Math.abs(x-v)>7))s.push(v);}sh=s.sort(()=>Math.random()-.5).map((r,i)=>({r,x:60+i*(480/(n-1)),ok:0}));const good=Math.min(...sh.filter(o=>o.r>cr).map(o=>o.r));sh.forEach(o=>o.ok=o.r===good);lim=Math.max(2,5-score*.12);tm=lim;}
function init(){lv=3;next();}
onTap(p=>{const o=sh.find(o=>Math.abs(o.x-p.x)<Math.max(48,o.r)&&Math.abs(560-p.y)<Math.max(70,o.r+20));if(!o)return;if(o.ok){score++;K.sfx('coin');K.burst(o.x,560,12,['#ffd166','#fff'],150,.5,4);}else{lv--;K.sfx('hit');K.shake(8,.3);if(lv<=0){over();return;}}next();});
function update(dt){tm-=dt;if(tm<=0){lv--;K.sfx('hit');if(lv<=0){over();return;}next();}}
function draw(){sea('#90e0ef','#0096c7');sand(640);if(!sh)return;ctx.fillStyle='rgba(0,0,0,.25)';K.rr(ctx,150,95,300,14,7);ctx.fill();ctx.fillStyle='#ffd166';K.rr(ctx,150,95,300*tm/lim,14,7);ctx.fill();
 ctx.save();ctx.translate(300,300);const s=cr/40;ctx.scale(s,s);ctx.fillStyle='#e63946';ctx.beginPath();ctx.ellipse(0,0,40,26,0,0,7);ctx.fill();ctx.strokeStyle='#e63946';ctx.lineWidth=7;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(-30,8+i*8);ctx.lineTo(-56,24+i*12);ctx.stroke();ctx.beginPath();ctx.moveTo(30,8+i*8);ctx.lineTo(56,24+i*12);ctx.stroke();}ctx.beginPath();ctx.arc(-50,-20,13,0,7);ctx.arc(50,-20,13,0,7);ctx.fillStyle='#e63946';ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-12,-30,7,0,7);ctx.arc(12,-30,7,0,7);ctx.fill();ctx.restore();K.text(ctx,'¿Qué concha le queda justa?',300,420,26,'#fff');
 sh.forEach(o=>{ctx.save();ctx.translate(o.x,580);ctx.fillStyle='#f4a261';ctx.beginPath();for(let a=0;a<12.5;a+=.2){const r=o.r*(1-a/14);ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r*.8-o.r*.2);}ctx.fill();ctx.strokeStyle='#bc6c25';ctx.lineWidth=3;ctx.stroke();ctx.restore();});hud('🏠 '+score+'   '+'❤'.repeat(lv),60);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
