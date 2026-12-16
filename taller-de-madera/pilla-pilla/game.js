// Pilla Pilla — en el patio del taller: huye de quien la liga y recoge bellotas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,me,its,nuts,score,tgt,trees;
function reset(){me={x:300,y:600};tgt={x:300,y:600};its=[{x:100,y:150,s:120}];nuts=[];score=0;trees=[];for(let i=0;i<6;i++)trees.push({x:K.ri(80,520),y:K.ri(180,700),r:32});for(let i=0;i<3;i++)addNut();state='play';}
function addNut(){nuts.push({x:K.ri(40,560),y:K.ri(140,800)});}
cv.addEventListener('pointerdown',e=>{tgt=K.pos(e);});cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='mouse')tgt=K.pos(e);});
function push(o,r){trees.forEach(tr=>{const d=Math.hypot(o.x-tr.x,o.y-tr.y);if(d<tr.r+r){const k=(tr.r+r-d)/d;o.x+=(o.x-tr.x)*k;o.y+=(o.y-tr.y)*k;}});o.x=K.clamp(o.x,20,580);o.y=K.clamp(o.y,130,840);}
function update(dt){let kx=0,ky=0;if(K.down('ArrowLeft','KeyA'))kx--;if(K.down('ArrowRight','KeyD'))kx++;if(K.down('ArrowUp','KeyW'))ky--;if(K.down('ArrowDown','KeyS'))ky++;if(kx||ky){tgt={x:me.x+kx*60,y:me.y+ky*60};}
  const dx=tgt.x-me.x,dy=tgt.y-me.y,d=Math.hypot(dx,dy);if(d>4){const sp=Math.min(230,d*6);me.x+=dx/d*sp*dt;me.y+=dy/d*sp*dt;}push(me,18);
  its.forEach((o,i)=>{const ox=me.x-o.x,oy=me.y-o.y,od=Math.hypot(ox,oy)||1;const wob=Math.sin(t*2+i)*0.5;o.x+=(ox/od+wob*oy/od*0.3)*o.s*dt;o.y+=(oy/od-wob*ox/od*0.3)*o.s*dt;push(o,18);if(od<34)over();});
  nuts=nuts.filter(n=>{if(Math.hypot(n.x-me.x,n.y-me.y)<30){score++;K.sfx('coin');K.burst(n.x,n.y,8,['#bc6c25','#dda15e'],120,.4,4);if(score%5===0){its.push({x:me.x>300?40:560,y:140,s:110+score*2});K.tone(200,.2,'sawtooth',.1);}its.forEach(o=>o.s=Math.min(200,o.s+2));return false;}return true;});while(nuts.length<3)addNut();}
function over(){if(state!=='play')return;state='over';K.sfx('lose');const r=K.best('pilla-pilla',score);setTimeout(()=>K.menu({big:'🏃',title:score+' bellotas',text:'¡Te han pillado! Usa los árboles para despistar: quien la liga va siempre directo hacia ti. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otra vez',onPlay:reset}),500);}
function person(x,y,c,face){ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(x,y+18,16,6,0,0,7);ctx.fill();ctx.fillStyle=c;K.rr(ctx,x-14,y-10,28,28,8);ctx.fill();ctx.fillStyle='#ffe0c2';ctx.beginPath();ctx.arc(x,y-20,13,0,7);ctx.fill();K.text(ctx,face,x,y-19,14,'#000');}
function draw(){K.base();ctx.fillStyle='#ddb892';ctx.fillRect(0,0,600,860);ctx.fillStyle='#7f5539';ctx.fillRect(0,0,600,120);for(let x=0;x<600;x+=40){ctx.fillStyle='#9c6644';ctx.fillRect(x+4,0,32,120);}if(!me)return;
  K.text(ctx,'🌰 '+score+' · persiguiendo: '+its.length,300,60,26,'#fff');nuts.forEach(n=>K.text(ctx,'🌰',n.x,n.y,28,'#000'));trees.forEach(tr=>{ctx.fillStyle='#7f5539';ctx.fillRect(tr.x-6,tr.y,12,26);ctx.fillStyle='#588157';ctx.beginPath();ctx.arc(tr.x,tr.y-6,tr.r,0,7);ctx.fill();ctx.fillStyle='#3a5a40';ctx.beginPath();ctx.arc(tr.x+8,tr.y-12,tr.r*.6,0,7);ctx.fill();});
  its.forEach(o=>person(o.x,o.y,'#e63946','😠'));person(me.x,me.y,'#3a86ff','😄');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();K.drawParts(ctx);});
K.menu({big:'🏃',title:'Pilla Pilla',text:'¡Te toca huir! Toca o arrastra para correr hacia ese punto (o usa las flechas). Recoge bellotas y esquiva a quien la liga; cada 5 bellotas se une otro perseguidor. Los árboles sirven para despistar.',onPlay:reset,hint:'Toca para correr'});
window.__g={get state(){return state;},get me(){return me;},get score(){return score;}};
})();
