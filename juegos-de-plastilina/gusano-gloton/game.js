// Gusano Glotón — guía al gusano de plastilina para comer bolitas y crecer sin morderse. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const N=15,S=36,X0=30,Y0=170;
let state='menu',t=0,body,dir,nd,food,score,acc,speed;
function B(x,y,r,c){ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.arc(x+2,y+4,r,0,7);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(x-r*.35,y-r*.35,r*.35,0,7);ctx.fill();}
function place(){do{food={x:K.ri(0,N-1),y:K.ri(0,N-1)};}while(body.some(b=>b.x===food.x&&b.y===food.y));}
function reset(){body=[{x:7,y:8},{x:6,y:8},{x:5,y:8}];dir={x:1,y:0};nd=dir;score=0;acc=0;speed=6;place();state='play';}
function turn(x,y){if(x===-dir.x&&y===-dir.y)return;nd={x,y};}
K.on('ArrowUp',()=>turn(0,-1));K.on('ArrowDown',()=>turn(0,1));K.on('ArrowLeft',()=>turn(-1,0));K.on('ArrowRight',()=>turn(1,0));
let sw=null;cv.addEventListener('pointerdown',e=>{sw=K.pos(e);});cv.addEventListener('pointerup',e=>{if(!sw||state!=='play'||!body){sw=null;return;}const p=K.pos(e)||sw,dx=p.x-sw.x,dy=p.y-sw.y;sw=null;if(Math.hypot(dx,dy)<20){const h=body[0],hx=X0+h.x*S+S/2,hy=Y0+h.y*S+S/2;if(dir.x)turn(0,p.y<hy?-1:1);else turn(p.x<hx?-1:1,0);return;}if(Math.abs(dx)>Math.abs(dy))turn(Math.sign(dx),0);else turn(0,Math.sign(dy));});
function update(dt){acc+=dt*speed;while(acc>=1){acc--;dir=nd;const h={x:body[0].x+dir.x,y:body[0].y+dir.y};if(h.x<0||h.y<0||h.x>=N||h.y>=N||body.some(b=>b.x===h.x&&b.y===h.y)){over();return;}body.unshift(h);if(h.x===food.x&&h.y===food.y){score++;speed=Math.min(14,6+score*.3);K.sfx('coin');K.burst(X0+h.x*S+S/2,Y0+h.y*S+S/2,10,['#ff5d8f','#ffd23f'],150,.4,5);place();}else body.pop();}}
function over(){state='over';K.sfx('lose');K.shake(8,.3);const r=K.best('gusano-gloton',score);setTimeout(()=>K.menu({big:'🐛',title:score+' bolitas',text:'Desliza o usa las flechas para girar. No choques con los bordes ni contigo. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#ffe5ec';ctx.fillRect(-20,-20,640,900);ctx.fillStyle='#b8f2e6';K.rr(ctx,X0-10,Y0-10,N*S+20,N*S+20,30);ctx.fill();ctx.fillStyle='rgba(0,0,0,.05)';for(let i=0;i<N;i++)for(let j=0;j<N;j++)if((i+j)%2)ctx.fillRect(X0+i*S,Y0+j*S,S,S);if(!body)return;
  B(X0+food.x*S+S/2,Y0+food.y*S+S/2+Math.sin(t*5)*2,12,'#ff5d8f');
  for(let i=body.length-1;i>=0;i--){const b=body[i];B(X0+b.x*S+S/2,Y0+b.y*S+S/2,i?16:19,i%2?'#7bd389':'#5fbf6f');}
  const h=body[0],hx=X0+h.x*S+S/2,hy=Y0+h.y*S+S/2;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(hx+dir.x*6-dir.y*7,hy+dir.y*6-dir.x*7,5,0,7);ctx.arc(hx+dir.x*6+dir.y*7,hy+dir.y*6+dir.x*7,5,0,7);ctx.fill();ctx.fillStyle='#222';ctx.beginPath();ctx.arc(hx+dir.x*8-dir.y*7,hy+dir.y*8-dir.x*7,2.4,0,7);ctx.arc(hx+dir.x*8+dir.y*7,hy+dir.y*8+dir.x*7,2.4,0,7);ctx.fill();
  K.text(ctx,'🐛 '+score,300,80,40,'#3a2e39');K.text(ctx,'Desliza para girar',300,800,20,'#3a2e39');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);K.drawParts(ctx);});
K.menu({big:'🐛',title:'Gusano Glotón',text:'Guía al gusano de plastilina hasta las bolitas rosas para que crezca. Desliza el dedo (o usa las flechas) para girar. Si choca con el borde o consigo mismo, se acaba.',onPlay:reset,hint:'Desliza para girar'});
window.__g={get state(){return state;},get len(){return body&&body.length;},turn};
})();
