// Torbellino — juego de la página Juegos del Mar. Código propio.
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
const SLUG="torbellino",NAME="Torbellino",EMO="🌀",UNIT="anillos",TIP="Suelta la perla cuando el hueco del anillo esté justo debajo. Si cae sobre la parte roja, se rompe.",INTRO="La perla está en lo alto de un remolino de anillos que giran. Toca (o pulsa espacio) para dejarla caer por el hueco de cada anillo.",HINT="Toca para dejar caer";
let rs,pl,fall;
function addR(i){rs.push({y:300+i*130,a:Math.random()*6,v:(K.rnd(1,1.8)+score*.04)*(Math.random()<.5?1:-1),gap:Math.max(.55,1.1-score*.02)});}
function init(){rs=[];for(let i=0;i<5;i++)addR(i);pl={y:200};fall=0;}
function drop(){if(live()&&!fall){fall=1;K.sfx('click');}}
onTap(drop);K.on('Space',drop);
function norm(a){a%=Math.PI*2;return a<0?a+Math.PI*2:a;}
function update(dt){rs.forEach(r=>r.a+=r.v*dt);if(fall){pl.y+=520*dt;const r=rs[0];if(pl.y>=r.y-14){const rel=norm(Math.PI/2-r.a);if(rel<r.gap){score++;K.sfx('coin');K.burst(300,r.y,12,['#ffd166','#fff'],150,.4,4);rs.shift();rs.forEach(q=>q.y-=130);pl.y=200;fall=0;addR(4);}else{K.sfx('hit');K.burst(300,r.y-14,20,['#fff'],200,.6,5);over();}}}}
function draw(){sea('#5e60ce','#03045e');if(!rs)return;ctx.save();ctx.translate(300,0);rs.forEach(r=>{ctx.lineWidth=22;ctx.strokeStyle='#ef476f';ctx.beginPath();ctx.ellipse(0,r.y,170,46,0,r.a+r.gap,r.a+Math.PI*2);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(0,r.y,170,46,0,r.a+r.gap,r.a+Math.PI*2);ctx.stroke();});ctx.restore();
 ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(300+(fall?0:0),pl.y,14,0,7);ctx.fill();ctx.fillStyle='rgba(255,192,203,.7)';ctx.beginPath();ctx.arc(295,pl.y-5,5,0,7);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.3)';ctx.setLineDash([5,8]);ctx.beginPath();ctx.moveTo(300,pl.y+20);ctx.lineTo(300,rs[0].y);ctx.stroke();ctx.setLineDash([]);hud('🌀 '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
