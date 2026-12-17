// Nado del Salmón — juego de la página Juegos del Mar. Código propio.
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
const SLUG="nado-del-salmon",NAME="Nado del Salmón",EMO="🐟",UNIT="cascadas",TIP="Salta cada cascada en el carril donde no haya osos. Cada cascada superada suma un punto.",INTRO="El salmón remonta el río hasta su nacimiento. Cambia de carril a los lados para esquivar troncos y osos, y salta las cascadas cuando llegues a ellas.",HINT="Toca a los lados o usa ← →";
let ln,ob,sp,lv;
function init(){ln=1;ob=[];sp=.6;lv=3;}
function mv(d){if(live()){ln=K.clamp(ln+d,0,2);K.sfx('click');}}
K.on('ArrowLeft',()=>mv(-1));K.on('ArrowRight',()=>mv(1));onTap(p=>mv(p.x<200?-1:p.x>400?1:0));
function update(dt){const v=260+score*8;sp-=dt;if(sp<=0){sp=Math.max(.55,1.1-score*.02);if(Math.random()<.3)ob.push({k:'fall',y:-40,free:K.ri(0,2)});else ob.push({k:Math.random()<.5?'🪵':'🐻',y:-40,l:K.ri(0,2)});}
 ob.forEach(o=>{o.y+=v*dt;if(!o.done&&o.y>=680){o.done=1;const bad=o.k==='fall'?o.free!==ln:o.l===ln;if(o.k==='fall'&&!bad){score++;K.sfx('jump');K.burst(ln*200+100,680,10,['#fff','#90e0ef'],150,.4,4);}if(bad){lv--;K.sfx('hit');K.shake(8,.3);if(lv<=0)over();}}});ob=ob.filter(o=>o.y<920);}
function draw(){ctx.fillStyle='#606c38';ctx.fillRect(-20,-20,640,900);ctx.fillStyle='#48cae4';ctx.fillRect(10,-20,580,900);ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=3;for(let i=0;i<18;i++){const y=((i*61+t*300)%900)-20;ctx.beginPath();ctx.moveTo((i*97)%560+20,y);ctx.lineTo((i*97)%560+50,y);ctx.stroke();}if(!ob)return;
 ob.forEach(o=>{if(o.k==='fall'){for(let l=0;l<3;l++){if(l===o.free){ctx.fillStyle='rgba(255,255,255,.75)';ctx.fillRect(l*200+20,o.y-16,160,32);K.text(ctx,'⬆',l*200+100,o.y+12,30,'#0077b6');}else{ctx.fillStyle='#6c757d';ctx.fillRect(l*200+14,o.y-26,172,52);K.text(ctx,'🐻',l*200+100,o.y+14,40,'#000');}}}else K.text(ctx,o.k,o.l*200+100,o.y+18,52,'#000');});
 ctx.save();ctx.translate(ln*200+100,700);ctx.rotate(-Math.PI/2);fish(0,0,30,'#ff8fab',1);ctx.restore();hud('🐟 '+score+'   '+'❤'.repeat(lv));}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
