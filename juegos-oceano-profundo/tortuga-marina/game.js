// Tortuga Marina — juego de la página Juegos del Mar. Código propio.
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
const SLUG="tortuga-marina",NAME="Tortuga Marina",EMO="🐢",UNIT="tortugas",TIP="Avanza cuando haya hueco entre los cangrejos y las gaviotas. Cada tortuga que llega al mar suma un punto.",INTRO="Lleva a las tortuguitas desde el nido hasta el mar cruzando la playa. Toca arriba, abajo o a los lados (o usa las flechas) para moverte una casilla.",HINT="Toca para avanzar";
let tu,ln,lv,hop;
function init(){tu={c:4,r:9};lv=3;hop=0;ln=[];for(let r=1;r<=8;r++){const v=(70+r*12)*(r%2?1:-1),n=r<5?2:3,it=[];for(let i=0;i<n;i++)it.push(i*(600/n)+K.rnd(0,60));ln.push({r,v,it,k:r<5?'🦅':'🦀'});}}
function mv(dc,dr){if(!live())return;tu.c=K.clamp(tu.c+dc,0,8);tu.r=K.clamp(tu.r+dr,0,9);hop=.12;K.sfx('click');if(tu.r===0){score++;K.sfx('coin');K.burst(tu.c*66+33,60,14,['#5ee7df','#fff'],160,.5,5);tu={c:4,r:9};ln.forEach(l=>l.v*=1.06);}}
K.on('ArrowUp',()=>mv(0,-1));K.on('ArrowDown',()=>mv(0,1));K.on('ArrowLeft',()=>mv(-1,0));K.on('ArrowRight',()=>mv(1,0));
onTap(p=>{const tx=tu.c*66+33,ty=tu.r*80+60,dx=p.x-tx,dy=p.y-ty;if(Math.abs(dy)>=Math.abs(dx))mv(0,dy<0?-1:1);else mv(dx<0?-1:1,0);});
function update(dt){hop=Math.max(0,hop-dt);const x=tu.c*66+33;ln.forEach(l=>{for(let i=0;i<l.it.length;i++){l.it[i]+=l.v*dt;if(l.it[i]>660)l.it[i]-=720;if(l.it[i]<-60)l.it[i]+=720;if(l.r===tu.r&&Math.abs(l.it[i]-x)<44){lv--;K.sfx('hit');K.shake(8,.3);tu={c:4,r:9};if(lv<=0)over();return;}}});}
function draw(){ctx.fillStyle='#f4d58d';ctx.fillRect(-20,-20,640,900);const g=ctx.createLinearGradient(0,0,0,100);g.addColorStop(0,'#0b6fa4');g.addColorStop(1,'#5ee7df');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,120);ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();for(let x=-20;x<=620;x+=10)ctx.lineTo(x,98+Math.sin(x*.05+t*3)*5);ctx.lineTo(620,110);ctx.lineTo(-20,110);ctx.fill();
 if(!ln)return;ctx.fillStyle='rgba(0,0,0,.05)';for(let r=1;r<=8;r+=2)ctx.fillRect(0,r*80+20,600,80);ctx.fillStyle='#bc8a5f';ctx.fillRect(0,740,600,120);K.text(ctx,'🥚 nido',300,840,22,'#fff');
 ln.forEach(l=>l.it.forEach(x=>{ctx.save();ctx.translate(x,l.r*80+60);if(l.v<0)ctx.scale(-1,1);K.text(ctx,l.k,0,14,48,'#000');ctx.restore();}));
 const x=tu.c*66+33,y=tu.r*80+60-hop*60;ctx.fillStyle='#2a9d8f';ctx.beginPath();ctx.ellipse(x,y,22,26,0,0,7);ctx.fill();ctx.fillStyle='#8ac926';ctx.beginPath();ctx.arc(x,y-30,10,0,7);ctx.fill();ctx.strokeStyle='#1b6f65';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,12,0,7);ctx.stroke();hud('🐢 '+score+'   '+'❤'.repeat(lv),40);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
