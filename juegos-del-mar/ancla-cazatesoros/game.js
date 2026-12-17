// Ancla Cazatesoros — juego de la página Juegos del Mar. Código propio.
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
const SLUG="ancla-cazatesoros",NAME="Ancla Cazatesoros",EMO="⚓",UNIT="monedas",TIP="Lanza el ancla cuando apunte a un tesoro valioso. Las rocas pesan mucho y valen poco. Tienes 60 segundos.",INTRO="El ancla se balancea desde el barco. Toca para lanzarla: engancha cofres, perlas y monedas del fondo. Lo pesado sube más despacio.",HINT="Toca para lanzar el ancla";
let an,it,tm;const OX=300,OY=150;
function init(){an={a:0,d:1,len:60,st:'sw',hold:null};tm=60;it=[];for(let i=0;i<9;i++)spawn();}
function spawn(){const k=K.ri(0,9);const T=k<3?{e:'🪨',v:2,w:3,r:34}:k<6?{e:'🪙',v:10,w:1,r:18}:k<8?{e:'🦪',v:25,w:1.5,r:24}:{e:'💰',v:50,w:2.5,r:32};it.push(Object.assign({x:K.rnd(50,550),y:K.rnd(400,800)},T));}
function fire(){if(live()&&an.st==='sw'){an.st='out';K.sfx('shoot');}}
onTap(fire);K.on('Space',fire);
function update(dt){tm-=dt;if(tm<=0){tm=0;over();return;}if(an.st==='sw'){an.a+=an.d*1.6*dt;if(Math.abs(an.a)>1.2)an.d*=-1;}else if(an.st==='out'){an.len+=520*dt;const x=OX+Math.sin(an.a)*an.len,y=OY+Math.cos(an.a)*an.len;for(let i=0;i<it.length;i++){const o=it[i];if(Math.hypot(o.x-x,o.y-y)<o.r+12){an.hold=o;it.splice(i,1);an.st='in';break;}}if(x<0||x>600||y>860)an.st='in';}else{an.len-=(an.hold?520/an.hold.w:600)*dt;if(an.hold){an.hold.x=OX+Math.sin(an.a)*an.len;an.hold.y=OY+Math.cos(an.a)*an.len+16;}if(an.len<=60){an.len=60;if(an.hold){score+=an.hold.v;K.sfx('coin');K.burst(OX,OY+40,10,['#ffd166'],140,.4,4);an.hold=null;spawn();}an.st='sw';}}}
function draw(){sea('#90e0ef','#03045e');ctx.fillStyle='#caf0f8';ctx.fillRect(-20,-20,640,130);ctx.fillStyle='#6f4518';ctx.beginPath();ctx.moveTo(200,90);ctx.lineTo(400,90);ctx.lineTo(370,130);ctx.lineTo(230,130);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(300,20);ctx.lineTo(360,80);ctx.lineTo(300,80);ctx.fill();sand(830);if(!it)return;
 it.forEach(o=>K.text(ctx,o.e,o.x,o.y+o.r*.5,o.r*1.6,'#000'));const x=OX+Math.sin(an.a)*an.len,y=OY+Math.cos(an.a)*an.len;ctx.strokeStyle='#adb5bd';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(OX,OY-20);ctx.lineTo(x,y);ctx.stroke();K.text(ctx,'⚓',x,y+16,40,'#000');if(an.hold)K.text(ctx,an.hold.e,an.hold.x,an.hold.y+an.hold.r*.5,an.hold.r*1.6,'#000');hud('🪙 '+score+'   ⏱ '+Math.ceil(tm),180);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
