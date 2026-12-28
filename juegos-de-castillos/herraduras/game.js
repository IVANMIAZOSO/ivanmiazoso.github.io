// Herraduras — lanza herraduras al poste: rodear el poste vale 3, cerca vale 1. Contra la máquina. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const PX=300,PY=260;let state='menu',t=0,sc,turn,left,fly,drag,landed,msg;
function reset(){sc=[0,0];turn=0;left=[4,4];landed=[];fly=null;msg='Desliza hacia arriba para lanzar';state='play';}
function throwIt(dx,pow){fly={x:300,y:780,tx:300+dx,ty:780-pow*620,u:0,who:turn};K.noise(.1,.05,1500);}
cv.addEventListener('pointerdown',e=>{if(state==='play'&&K.playing&&!fly&&turn===0)drag={a:K.pos(e),b:K.pos(e)};});cv.addEventListener('pointermove',e=>{if(drag)drag.b=K.pos(e);});
window.addEventListener('pointerup',()=>{if(!drag)return;const dy=drag.a.y-drag.b.y,dx=(drag.b.x-drag.a.x)*0.8;drag=null;if(dy<40)return;throwIt(dx+K.rnd(-10,10),Math.min(1.1,dy/480)+K.rnd(-.03,.03));});
function ai(){const err=0.06;throwIt(K.rnd(-30,30),(780-PY)/620+K.rnd(-err,err));}
function land(f){const d=Math.hypot(f.tx-PX,(f.ty-PY)*1.6);let p=0;if(d<22){p=3;msg=(f.who?'La máquina':'¡Tú')+' rodea el poste! +3';K.tone(880,.2,'sine',.12);K.burst(PX,PY,30,['#ffd166','#fff'],220,.8,5);}else if(d<70){p=1;msg=(f.who?'Máquina':'Tú')+': cerca, +1';K.tone(300,.1,'square',.1);}else{msg=(f.who?'Máquina':'Tú')+': lejos, 0';K.tone(150,.1,'triangle',.08);}
  sc[f.who]+=p;landed.push({x:f.tx,y:f.ty,who:f.who,ring:p===3});left[f.who]--;turn=1-turn;if(left[0]+left[1]===0){setTimeout(()=>{if(sc[0]>=11||sc[1]>=11){state='over';K.sfx(sc[0]>sc[1]?'win':'lose');const r=K.best('herraduras',sc[0]-sc[1]);K.menu({big:'🧲',title:sc[0]>sc[1]?'¡Ganas '+sc[0]+'–'+sc[1]+'!':'Gana la máquina '+sc[1]+'–'+sc[0],text:'Se juega a 11 puntos.',btn:'↻ Otra partida',onPlay:reset});}else{left=[4,4];landed=[];turn=0;msg='Nueva ronda';}},900);}else if(turn===1)setTimeout(ai,700);}
function update(dt){if(fly){fly.u+=dt*1.4;if(fly.u>=1){const f=fly;fly=null;land(f);}}}
function shoe(x,y,s,c,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.strokeStyle=c;ctx.lineWidth=7*s;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,0,16*s,0.3,Math.PI*2-0.3+Math.PI,false);ctx.stroke();ctx.restore();}
function draw(){K.base();ctx.fillStyle='#cde7b0';ctx.fillRect(0,0,600,860);ctx.fillStyle='#d4a373';ctx.beginPath();ctx.moveTo(220,180);ctx.lineTo(380,180);ctx.lineTo(500,860);ctx.lineTo(100,860);ctx.fill();ctx.fillStyle='#c08552';ctx.beginPath();ctx.ellipse(PX,PY,90,40,0,0,7);ctx.fill();ctx.fillStyle='#6c757d';ctx.fillRect(PX-4,PY-50,8,54);if(!sc)return;
  landed.forEach(l=>shoe(l.x,l.y,0.8,l.who?'#495057':'#e76f51',l.ring?0:1));if(fly){const u=fly.u,x=300+(fly.tx-300)*u,y=780+(fly.ty-780)*u-Math.sin(u*Math.PI)*200;shoe(x,y,1.4-u*0.6,fly.who?'#495057':'#e76f51',u*12);}
  if(drag){ctx.setLineDash([6,8]);ctx.strokeStyle='rgba(61,35,20,.6)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(300,780);const dy=drag.a.y-drag.b.y;ctx.lineTo(300+(drag.b.x-drag.a.x)*.8,780-Math.min(1.1,Math.max(0,dy/480))*620);ctx.stroke();ctx.setLineDash([]);}
  K.text(ctx,'Tú '+sc[0]+' – '+sc[1]+' Máquina',300,50,32,'#3d2314');K.text(ctx,'Herraduras: tú '+left[0]+' · máquina '+left[1],300,92,18,'#5e3b1f');K.text(ctx,msg,300,130,20,'#a4161a');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🧲',title:'Herraduras',text:'Desliza hacia arriba para lanzar la herradura al poste: cuanto más largo el trazo, más lejos. Rodear el poste vale 3 puntos y quedar cerca, 1. Cuatro herraduras por ronda, a 11 puntos contra la máquina.',onPlay:reset,hint:'Desliza hacia arriba'});
window.__g={get state(){return state;},get sc(){return sc;},throwIt};
})();
