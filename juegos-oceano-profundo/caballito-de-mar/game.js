// Caballito de Mar — juego de la página Juegos del Mar. Código propio.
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
const SLUG="caballito-de-mar",NAME="Caballito de Mar",EMO="🌊",UNIT="bocados",TIP="Toca para cambiar el color del caballito antes de que llegue cada plancton. Si el color no coincide, pierdes una vida.",INTRO="El caballito de mar solo come plancton de su mismo color. Toca la pantalla (o la barra espaciadora) para cambiar su color entre rosa, amarillo y verde.",HINT="Toca para cambiar de color";
const CL=['#ff70a6','#ffd670','#70d6ff'];let ci,pk,lv,sp;
function init(){ci=0;pk=[];lv=3;sp=1;}
function sw(){if(!live())return;ci=(ci+1)%3;K.sfx('click');}
onTap(sw);K.on('Space',sw);
function update(dt){sp-=dt;const v=180+score*6;if(sp<=0){sp=Math.max(.55,1.3-score*.02);pk.push({y:-20,c:K.ri(0,2)});}
 for(let i=pk.length-1;i>=0;i--){const p=pk[i];p.y+=v*dt;if(p.y>=640){pk.splice(i,1);if(p.c===ci){score++;K.sfx('pop');K.burst(300,640,10,[CL[p.c]],150,.4,4);}else{lv--;K.sfx('hit');K.shake(8,.3);if(lv<=0)over();}}}}
function draw(){sea('#4fd1e8','#03045e');if(!pk)return;pk.forEach(p=>{ctx.fillStyle=CL[p.c];ctx.beginPath();ctx.arc(300+Math.sin(p.y*.03)*20,p.y,16,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.arc(294+Math.sin(p.y*.03)*20,p.y-5,5,0,7);ctx.fill();});
 const c=CL[ci];ctx.save();ctx.translate(300,700+Math.sin(t*3)*6);ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,-50,30,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(30,-46,24,10,0,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(0,0,26,42,0,0,7);ctx.fill();ctx.lineWidth=14;ctx.strokeStyle=c;ctx.beginPath();ctx.arc(-14,50,20,-1.2,2.6);ctx.stroke();ctx.fillStyle='#123';ctx.beginPath();ctx.arc(8,-56,6,0,7);ctx.fill();ctx.restore();
 CL.forEach((cc,i)=>{ctx.fillStyle=cc;ctx.globalAlpha=i===ci?1:.35;ctx.beginPath();ctx.arc(240+i*60,820,14,0,7);ctx.fill();});ctx.globalAlpha=1;hud('🌊 '+score+'   '+'❤'.repeat(lv));}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
