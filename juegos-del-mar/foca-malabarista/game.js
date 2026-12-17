// Foca Malabarista — juego de la página Juegos del Mar. Código propio.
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
const SLUG="foca-malabarista",NAME="Foca Malabarista",EMO="🦭",UNIT="segundos",TIP="Mueve la foca por debajo de la pelota para que no se caiga de su nariz. El viento la empuja cada vez más.",INTRO="La foca mantiene una pelota en equilibrio sobre la nariz. Muévete a izquierda y derecha para que la pelota no se caiga. ¡Aguanta todo lo que puedas!",HINT="Arrastra o usa ← →";
let f,b,wind,el;
function init(){f={x:300,v:0};b={off:0,v:0};wind=0;el=0;}
function update(dt){el+=dt;score=Math.floor(el);let tx=f.x;if(K.down('ArrowLeft'))tx=f.x-80;if(K.down('ArrowRight'))tx=f.x+80;if(ptr)tx=ptr.x;const nv=K.clamp((tx-f.x)*6,-500,500);const acc=(nv-f.v);f.v=nv;f.x=K.clamp(f.x+f.v*dt,80,520);
 wind=Math.sin(el*.7)*(20+el*2)+Math.sin(el*2.3)*(10+el);b.v+=(b.off*1.8-acc*.9+wind*.6)*dt;b.off+=b.v*dt;if(Math.abs(b.off)>60){K.sfx('hit');over();}}
function draw(){sea('#a2d2ff','#0077b6');ctx.fillStyle='#adb5bd';ctx.beginPath();ctx.ellipse(300,840,340,90,0,0,7);ctx.fill();if(!f)return;const x=f.x;ctx.fillStyle='#6c757d';ctx.beginPath();ctx.ellipse(x,700,55,95,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(x,580,40,0,7);ctx.fill();ctx.fillStyle='#495057';ctx.beginPath();ctx.ellipse(x,612,16,10,0,0,7);ctx.fill();ctx.fillStyle='#123';ctx.beginPath();ctx.arc(x-14,570,5,0,7);ctx.arc(x+14,570,5,0,7);ctx.fill();ctx.beginPath();ctx.arc(x,556,7,0,7);ctx.fill();
 const ang=b.off/60*1.2,bx=x+Math.sin(ang)*70,by=550-Math.cos(ang)*70+20;ctx.fillStyle='#ef476f';ctx.beginPath();ctx.arc(bx,by-20,34,0,7);ctx.fill();ctx.fillStyle='#ffd166';ctx.beginPath();ctx.moveTo(bx,by-20);ctx.arc(bx,by-20,34,t*3,t*3+1.2);ctx.fill();ctx.fillStyle='#06d6a0';ctx.beginPath();ctx.moveTo(bx,by-20);ctx.arc(bx,by-20,34,t*3+2.1,t*3+3.3);ctx.fill();
 K.text(ctx,(wind>0?'💨→ ':'← 💨 ')+Math.abs(Math.round(wind)),300,120,26,'#fff');hud('🦭 '+score+' s');}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
