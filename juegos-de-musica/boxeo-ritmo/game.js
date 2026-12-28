// Guantes de Papel — boxeo de reflejos: esquiva cuando el rival avisa y golpea cuando baja la guardia. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,me,op,act,tell,round,flash,msg,msgT,combo,score;
const OPS=[{n:'Paco Papel',c:'#ff8fab',sp:1.0},{n:'Tijeras Tina',c:'#7bdff2',sp:0.8},{n:'Cartón Carlos',c:'#b8e0a0',sp:0.62}];
function reset(){round=0;score=0;start();state='play';}
function start(){me={hp:100,dodge:0,dir:0,punch:0};op={hp:100,st:'idle',tm:1.2,side:0,stun:0,hurt:0};combo=0;msg=OPS[round].n;msgT=1.5;}
function input(a){if(state!=='play'||!K.playing)return;if(a==='L'||a==='R'){if(me.dodge>0)return;me.dodge=0.42;me.dir=a==='L'?-1:1;K.noise(0.06,0.04,900);return;}
  if(me.punch>0||me.dodge>0)return;me.punch=0.22;const open=op.st==='stun'||op.st==='rec';if(open){const d=op.st==='stun'?12:6;op.hp-=d;combo++;score+=10*combo;op.hurt=0.2;K.tone(140,0.08,'square',0.18);K.burst(300,330,10,['#ffd166','#fff'],220,0.4,5);K.shake(5,0.15);if(op.hp<=0)ko();}
  else{op.st='block';op.tm=0.35;combo=0;K.tone(320,0.04,'triangle',0.08);}}
function ko(){K.sfx('win');K.burst(300,330,60,['#ffd166','#ff8fab','#7bdff2'],320,1,6);msg='¡K.O.!';msgT=1.4;op.st='ko';setTimeout(()=>{if(round<2){round++;start();}else{state='over';const r=K.best('boxeo',score);K.menu({big:'🥊',title:'¡Campeón de papel!',text:'Has tumbado a los tres rivales. Puntos: '+score+'. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otra vez',onPlay:reset});}},1500);}
cv.addEventListener('pointerdown',e=>{const p=K.pos(e);if(p.y>700){input(p.x<200?'L':p.x>400?'R':'P');}else input(p.x<150?'L':p.x>450?'R':'P');});
K.on('ArrowLeft',()=>input('L'));K.on('ArrowRight',()=>input('R'));K.on('Space',()=>input('P'));K.on('ArrowUp',()=>input('P'));
function update(dt){const o=OPS[round];me.dodge=Math.max(0,me.dodge-dt);me.punch=Math.max(0,me.punch-dt);op.hurt=Math.max(0,op.hurt-dt);if(msgT>0)msgT-=dt;if(op.st==='ko')return;op.tm-=dt;
  if(op.tm<=0){if(op.st==='idle'||op.st==='block'){op.st='tell';op.side=Math.random()<.5?-1:1;op.tm=0.55*o.sp+0.15;K.tone(op.side<0?500:600,0.08,'sine',0.08);}
    else if(op.st==='tell'){op.st='hit';op.tm=0.18;const dodged=me.dodge>0&&me.dir===-op.side;if(dodged){K.tone(880,0.06,'triangle',0.08);}else{me.hp-=14;combo=0;K.sfx('hit');K.shake(10,0.3);flash=0.25;if(me.hp<=0){state='over';K.sfx('lose');setTimeout(()=>K.menu({big:'🥊',title:'¡Al suelo!',text:'Te ha tumbado '+o.n+'. Esquiva hacia el lado contrario al guante que brilla y golpea cuando el rival quede aturdido.',btn:'↻ Revancha',onPlay:reset}),900);}}op.dod=dodged;}
    else if(op.st==='hit'){if(op.dod){op.st='stun';op.tm=0.9*o.sp+0.2;msg='¡Ahora!';msgT=0.5;}else{op.st='rec';op.tm=0.3;}}
    else{op.st='idle';op.tm=K.rnd(0.6,1.3)*o.sp;}}
  if(flash>0)flash-=dt;}
function glove(x,y,s,c){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,34*s,40*s,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(x-10*s,y-14*s,12*s,8*s,-.5,0,7);ctx.fill();ctx.strokeStyle='#3d2c2e';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(x,y,34*s,40*s,0,0,7);ctx.stroke();}
function draw(dt){K.base();K.applyShake(ctx,dt||0.016);ctx.fillStyle='#fdf0e6';ctx.fillRect(-20,-20,640,900);ctx.fillStyle='#ffd9cf';ctx.fillRect(-20,520,640,400);for(let i=0;i<3;i++){ctx.strokeStyle=['#ff7a6b','#fff','#2ec4b6'][i];ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-20,420+i*28);ctx.lineTo(640,420+i*28);ctx.stroke();}
  if(!op)return;const o=OPS[round];const ox=300+(op.st==='tell'?op.side*-10:0)+(op.hurt>0?Math.sin(t*60)*6:0),oy=300+(op.st==='stun'?Math.sin(t*6)*6:0)+(op.st==='ko'?120:0);
  ctx.save();if(op.st==='ko'){ctx.translate(ox,oy);ctx.rotate(0.5);ctx.translate(-ox,-oy);}
  ctx.fillStyle=o.c;K.rr(ctx,ox-80,oy-10,160,210,40);ctx.fill();ctx.strokeStyle='#3d2c2e';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#ffe0c2';ctx.beginPath();ctx.arc(ox,oy-60,62,0,7);ctx.fill();ctx.stroke();
  const eyes=op.st==='stun'||op.st==='ko'?'x':'o';ctx.fillStyle='#3d2c2e';if(eyes==='o'){ctx.beginPath();ctx.arc(ox-22,oy-70,7,0,7);ctx.arc(ox+22,oy-70,7,0,7);ctx.fill();}else{K.text(ctx,'✖ ✖',ox,oy-70,22,'#3d2c2e');if(op.st==='stun')K.text(ctx,'⭐ 💫 ⭐',ox,oy-140+Math.sin(t*5)*4,26,'#000');}
  ctx.beginPath();ctx.arc(ox,oy-38,14,0.1*Math.PI,0.9*Math.PI);ctx.stroke();
  const gl=op.st==='tell'||op.st==='hit';const lx=ox-95,rx=ox+95;const gy=op.st==='hit'?oy+80:op.st==='block'?oy-70:oy+10;
  glove(op.st==='hit'&&op.side<0?ox-30:lx,op.st==='hit'&&op.side<0?oy+160:gy,op.st==='hit'&&op.side<0?1.6:1,gl&&op.side<0?'#ff3d3d':'#e63946');glove(op.st==='hit'&&op.side>0?ox+30:rx,op.st==='hit'&&op.side>0?oy+160:gy,op.st==='hit'&&op.side>0?1.6:1,gl&&op.side>0?'#ff3d3d':'#e63946');
  if(op.st==='tell'){ctx.strokeStyle='#ffd166';ctx.lineWidth=6;ctx.beginPath();ctx.arc(op.side<0?lx:rx,gy,52+Math.sin(t*30)*4,0,7);ctx.stroke();}ctx.restore();
  const mx=300+me.dir*(me.dodge>0?150:0);glove(mx-110,760-(me.punch>0&&me.punch>0.11?250:0),1.3,'#2ec4b6');glove(mx+110,760,1.3,'#2ec4b6');
  if(flash>0){ctx.fillStyle='rgba(255,61,61,'+flash+')';ctx.fillRect(-20,-20,640,900);}
  const bar=(x,v,c,l)=>{ctx.fillStyle='rgba(0,0,0,.12)';K.rr(ctx,x,24,230,22,11);ctx.fill();ctx.fillStyle=c;K.rr(ctx,x,24,2.3*Math.max(0,v),22,11);ctx.fill();K.text(ctx,l,x+115,62,16,'#3d2c2e');};bar(30,me.hp,'#2ec4b6','Tú');bar(340,op.hp,o.c,o.n+' ('+(round+1)+'/3)');
  K.text(ctx,'Puntos '+score+(combo>1?' · combo x'+combo:''),300,100,20,'#3d2c2e');if(msgT>0)K.text(ctx,msg,300,180,44,'#ff7a6b');
  ['⬅ Esquiva','🥊 Golpe','Esquiva ➡'].forEach((l,i)=>{ctx.fillStyle='rgba(255,255,255,.75)';K.rr(ctx,14+i*196,800,180,48,14);ctx.fill();K.text(ctx,l,104+i*196,824,20,'#3d2c2e');});K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);});
K.menu({big:'🥊',title:'Guantes de Papel',text:'Cuando un guante del rival brilla, ¡va a pegar! Esquiva hacia el lado contrario y, mientras está aturdido, golpea sin parar. Si golpeas cuando tiene la guardia alta, te bloquea. Tumba a tres rivales.',onPlay:reset,hint:'← → esquivar · Espacio golpear · en móvil, botones de abajo'});
window.__g={get state(){return state;},get op(){return op;},get me(){return me;},input};
})();
