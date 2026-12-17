// Medusa Saltarina — juego de la página Juegos del Mar. Código propio.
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
const SLUG="medusa-saltarina",NAME="Medusa Saltarina",EMO="🪼",UNIT="metros",TIP="Muévete a los lados para caer siempre sobre una burbuja. Las burbujas rosas te impulsan el doble.",INTRO="Ayuda a la medusa a subir hasta la superficie rebotando en las burbujas. Muévete a izquierda y derecha; si caes al fondo, se acaba.",HINT="Arrastra o usa ← →";
let m,pl,cam,top;
function init(){m={x:300,y:700,vx:0,vy:-700};pl=[];cam=0;top=700;for(let y=780;y>-600;y-=K.rnd(70,110))pl.push({x:K.rnd(60,540),y,b:Math.random()<.1,mv:Math.random()<.15?K.rnd(40,90):0});}
function update(dt){let tx=null;if(K.down('ArrowLeft'))m.x-=320*dt;else if(K.down('ArrowRight'))m.x+=320*dt;else if(ptr)tx=ptr.x;if(tx!=null)m.x+=K.clamp(tx-m.x,-400*dt,400*dt);if(m.x<-20)m.x=620;if(m.x>620)m.x=-20;
 m.vy+=1300*dt;const py=m.y;m.y+=m.vy*dt;pl.forEach(p=>{if(p.mv)p.x+=Math.sin(t*1.5+p.y)*p.mv*dt;if(m.vy>0&&py+20<=p.y&&m.y+20>=p.y&&Math.abs(m.x-p.x)<48){m.vy=p.b?-1250:-760;K.sfx(p.b?'power':'jump');K.burst(p.x,p.y,6,['#fff'],100,.3,3);}});
 if(m.y<top){top=m.y;}const want=m.y-380;if(want<cam)cam=want;score=Math.max(score,Math.floor((700-top)/20));
 const hi=Math.min(...pl.map(p=>p.y));if(hi>cam-200)pl.push({x:K.rnd(60,540),y:hi-K.rnd(80,Math.min(150,90+score*.3)),b:Math.random()<.1,mv:Math.random()<Math.min(.5,.15+score*.002)?K.rnd(40,100):0});pl=pl.filter(p=>p.y<cam+900);
 if(m.y>cam+900)over();}
function draw(){sea('#5ee7df','#0b6fa4');if(!m)return;ctx.save();ctx.translate(0,-cam);pl.forEach(p=>{ctx.save();ctx.translate(p.x,p.y);for(let i=-2;i<=2;i++)bub(i*18,Math.abs(i)*-2,11,.8);if(p.b){ctx.fillStyle='rgba(255,105,180,.5)';ctx.beginPath();ctx.ellipse(0,0,50,14,0,0,7);ctx.fill();}ctx.restore();});
 ctx.fillStyle='rgba(255,182,230,.9)';ctx.beginPath();ctx.arc(m.x,m.y,24,Math.PI,0);ctx.lineTo(m.x+24,m.y+4);ctx.lineTo(m.x-24,m.y+4);ctx.fill();ctx.strokeStyle='rgba(255,182,230,.8)';ctx.lineWidth=4;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(m.x+i*9,m.y+4);ctx.quadraticCurveTo(m.x+i*9+Math.sin(t*8+i)*8,m.y+20,m.x+i*9,m.y+36);ctx.stroke();}ctx.fillStyle='#3a2e39';ctx.beginPath();ctx.arc(m.x-8,m.y-8,3,0,7);ctx.arc(m.x+8,m.y-8,3,0,7);ctx.fill();ctx.restore();hud('🪼 '+score+' m');}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
