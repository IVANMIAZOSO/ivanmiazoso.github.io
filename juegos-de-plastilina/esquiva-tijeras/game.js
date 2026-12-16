// Esquiva Tijeras — eres una bolita de plastilina: las tijeras te persiguen, ¡que no te corten! Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,me,sc,score,tgt,sp,stars;
function reset(){me={x:300,y:500};tgt={x:300,y:500};sc=[];score=0;sp=1;stars=[];state='play';}
cv.addEventListener('pointerdown',e=>{tgt=K.pos(e);});cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='mouse')tgt=K.pos(e);});
function update(dt){score+=dt;let kx=0,ky=0;if(K.down('ArrowLeft','KeyA'))kx--;if(K.down('ArrowRight','KeyD'))kx++;if(K.down('ArrowUp','KeyW'))ky--;if(K.down('ArrowDown','KeyS'))ky++;if(kx||ky)tgt={x:me.x+kx*50,y:me.y+ky*50};
  me.x+=(tgt.x-me.x)*Math.min(1,dt*8);me.y+=(tgt.y-me.y)*Math.min(1,dt*8);me.x=K.clamp(me.x,25,575);me.y=K.clamp(me.y,110,835);
  sp-=dt;if(sp<=0){sp=Math.max(.6,2.2-score*.03);const side=K.ri(0,3);const p=[{x:K.ri(0,600),y:90},{x:620,y:K.ri(100,860)},{x:K.ri(0,600),y:880},{x:-20,y:K.ri(100,860)}][side];const a=Math.atan2(me.y-p.y,me.x-p.x);sc.push({x:p.x,y:p.y,a,v:220+score*3,life:5});}
  if(Math.random()<dt*.5)stars.push({x:K.ri(40,560),y:K.ri(130,820),l:5});stars.forEach(s=>s.l-=dt);stars=stars.filter(s=>{if(Math.hypot(s.x-me.x,s.y-me.y)<32){score+=5;K.sfx('coin');return false;}return s.l>0;});
  sc.forEach(s=>{const want=Math.atan2(me.y-s.y,me.x-s.x);let d=Math.atan2(Math.sin(want-s.a),Math.cos(want-s.a));s.a+=K.clamp(d,-1.2*dt,1.2*dt);s.x+=Math.cos(s.a)*s.v*dt;s.y+=Math.sin(s.a)*s.v*dt;s.life-=dt;if(Math.hypot(s.x-me.x,s.y-me.y)<28)over();});sc=sc.filter(s=>s.life>0);}
function over(){if(state!=='play')return;state='over';K.sfx('lose');K.burst(me.x,me.y,24,['#ff5d8f'],220,.6,6);const s=Math.floor(score);const r=K.best('esquiva-tijeras',s);setTimeout(()=>K.menu({big:'✂️',title:s+' puntos',text:'Las tijeras giran despacio: esquívalas con un quiebro en el último momento. Las estrellas dan 5 puntos. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function draw(){K.base();ctx.fillStyle='#f0efeb';ctx.fillRect(0,0,600,860);ctx.strokeStyle='rgba(0,0,0,.05)';for(let i=0;i<20;i++){ctx.beginPath();ctx.moveTo(0,i*45);ctx.lineTo(600,i*45);ctx.stroke();}if(!me)return;
  stars.forEach(s=>K.text(ctx,'⭐',s.x,s.y,28,'#000'));sc.forEach(s=>{ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);const o=Math.abs(Math.sin(t*12))*.4;ctx.fillStyle='#adb5bd';ctx.save();ctx.rotate(o);ctx.beginPath();ctx.moveTo(0,-3);ctx.lineTo(34,0);ctx.lineTo(0,4);ctx.fill();ctx.restore();ctx.save();ctx.rotate(-o);ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(34,0);ctx.lineTo(0,3);ctx.fill();ctx.restore();ctx.strokeStyle='#ef233c';ctx.lineWidth=4;ctx.beginPath();ctx.arc(-10,-8,7,0,7);ctx.arc(-10,8,7,0,7);ctx.stroke();ctx.restore();});
  const sq=1+Math.sin(t*8)*.06;ctx.fillStyle='#ff5d8f';ctx.beginPath();ctx.ellipse(me.x,me.y,20*sq,20/sq,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.arc(me.x-6,me.y-7,6,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(me.x-6,me.y,2.5,0,7);ctx.arc(me.x+6,me.y,2.5,0,7);ctx.fill();
  K.text(ctx,Math.floor(score)+' pts',300,60,32,'#3a2e39');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();K.drawParts(ctx);});
K.menu({big:'✂️',title:'Esquiva Tijeras',text:'Eres una bolita de plastilina y las tijeras te persiguen. Toca o arrastra para moverte (o usa las flechas). Las tijeras giran despacio: haz quiebros en el último momento. Las estrellas dan 5 puntos.',onPlay:reset,hint:'Arrastra para huir'});
window.__g={get state(){return state;},get score(){return score;}};
})();
