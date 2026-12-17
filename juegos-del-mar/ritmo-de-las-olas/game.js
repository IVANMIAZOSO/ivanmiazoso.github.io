// Ritmo de las Olas — juego de la página Juegos del Mar. Código propio.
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
const SLUG="ritmo-de-las-olas",NAME="Ritmo de las Olas",EMO="🎵",UNIT="puntos",TIP="Toca el carril justo cuando la burbuja cruce la línea. «¡Perfecto!» vale el triple. Si fallas 10 burbujas, se acaba.",INTRO="Las burbujas bajan por cuatro carriles al ritmo de la música del mar. Toca el carril (o pulsa A, S, D, F) cuando la burbuja llegue a la línea dorada.",HINT="Toca al llegar a la línea";
const C=['#ff70a6','#ffd670','#70d6ff','#80ed99'],F=[262,330,392,523];let nt,miss,sp,msg,mt,beat;const LY=720;
function init(){nt=[];miss=0;sp=1;msg='';mt=0;beat=0;}
function hit(l){if(!live())return;let best=null,bd=90;nt.forEach(n=>{if(n.l===l&&!n.h){const d=Math.abs(n.y-LY);if(d<bd){bd=d;best=n;}}});if(best){best.h=1;const pf=bd<25;score+=pf?3:1;msg=pf?'¡Perfecto!':'¡Bien!';mt=.5;K.tone(F[l],.15,'sine',.2);K.burst(l*150+75,LY,10,[C[l],'#fff'],150,.4,4);}else{K.sfx('click');}}
['KeyA','KeyS','KeyD','KeyF'].forEach((k,i)=>K.on(k,()=>hit(i)));onTap(p=>hit(K.clamp(Math.floor(p.x/150),0,3)));
function update(dt){mt-=dt;const v=260+score*1.5;sp-=dt;if(sp<=0){beat++;sp=Math.max(.28,.6-score*.003);nt.push({l:beat%7<4?K.ri(0,3):(beat%4),y:-30});}
 nt.forEach(n=>{n.y+=v*dt;if(!n.h&&!n.m&&n.y>LY+60){n.m=1;miss++;msg='¡Uy!';mt=.4;if(miss>=10)over();}});nt=nt.filter(n=>n.y<900&&!n.h);}
function draw(){sea('#7209b7','#03045e');for(let i=0;i<4;i++){ctx.fillStyle='rgba(255,255,255,'+(i%2?.05:.1)+')';ctx.fillRect(i*150,0,150,H);}ctx.fillStyle='#ffd166';ctx.fillRect(0,LY-3,600,6);if(!nt)return;nt.forEach(n=>bub(n.l*150+75,n.y,28,.9));nt.forEach(n=>{ctx.fillStyle=C[n.l];ctx.globalAlpha=.6;ctx.beginPath();ctx.arc(n.l*150+75,n.y,22,0,7);ctx.fill();ctx.globalAlpha=1;});
 for(let i=0;i<4;i++){ctx.strokeStyle=C[i];ctx.lineWidth=4;ctx.beginPath();ctx.arc(i*150+75,LY,32,0,7);ctx.stroke();K.text(ctx,'ASDF'[i],i*150+75,820,26,'rgba(255,255,255,.6)');}if(mt>0)K.text(ctx,msg,300,400,46,'#ffd166');hud('🎵 '+score+'   Fallos: '+miss+'/10');}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
