// Kraken Furioso — juego de la página Juegos del Mar. Código propio.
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
const SLUG="kraken-furioso",NAME="Kraken Furioso",EMO="🦑",UNIT="segundos",TIP="Fíjate en el carril que se ilumina en rojo y sal de él antes de que caiga el tentáculo.",INTRO="El kraken golpea el mar con sus tentáculos. Cambia de carril (tocando a los lados o con ← →) para esquivar los golpes. ¡Aguanta todo lo posible!",HINT="Toca izquierda o derecha";
let ln,hits,el,sp,lv;
function init(){ln=2;hits=[];el=0;sp=1;lv=3;}
function mv(d){if(live()){ln=K.clamp(ln+d,0,4);K.sfx('click');}}
K.on('ArrowLeft',()=>mv(-1));K.on('ArrowRight',()=>mv(1));onTap(p=>mv(p.x<300?-1:1));
function update(dt){el+=dt;score=Math.floor(el);sp-=dt;if(sp<=0){sp=Math.max(.45,1.3-el*.02);const n=el>25&&Math.random()<.4?2:1;for(let i=0;i<n;i++)hits.push({l:K.ri(0,4),w:Math.max(.55,1-el*.01),s:0});}
 hits.forEach(h=>{h.s+=dt;if(!h.done&&h.s>=h.w){h.done=1;K.sfx('boom');K.shake(6,.2);if(h.l===ln){lv--;K.sfx('hit');if(lv<=0)over();}}});hits=hits.filter(h=>h.s<h.w+.4);}
function draw(){sea('#3a0ca3','#10002b');if(!hits)return;for(let i=0;i<5;i++){ctx.fillStyle=i%2?'rgba(255,255,255,.04)':'rgba(255,255,255,.08)';ctx.fillRect(i*120,0,120,H);}
 hits.forEach(h=>{const x=h.l*120+60;if(!h.done){ctx.fillStyle='rgba(239,71,111,'+(.15+.35*h.s/h.w)+')';ctx.fillRect(h.l*120,0,120,H);}else{ctx.fillStyle='#c77dff';ctx.beginPath();ctx.moveTo(x-40,-20);ctx.quadraticCurveTo(x+30,400,x-10,800);ctx.lineTo(x+30,800);ctx.quadraticCurveTo(x+60,400,x+40,-20);ctx.fill();ctx.fillStyle='#e0aaff';for(let y=100;y<780;y+=70){ctx.beginPath();ctx.arc(x+8,y,9,0,7);ctx.fill();}}});
 const x=ln*120+60;ctx.fillStyle='#ffd166';ctx.beginPath();ctx.moveTo(x-34,740);ctx.lineTo(x+34,740);ctx.lineTo(x+24,770);ctx.lineTo(x-24,770);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(x,680);ctx.lineTo(x+28,736);ctx.lineTo(x,736);ctx.fill();hud('🦑 '+score+' s   '+'❤'.repeat(lv));}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
