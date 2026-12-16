// Saca Bloques — saca piezas de la torre de madera sin que se caiga. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const ROWS=12,BW=60,BH=36;
let state='menu',t=0,tower,wob,score,pull,falling,tilt;
function reset(){tower=[];for(let r=0;r<ROWS;r++)tower.push([1,1,1]);wob=0;score=0;pull=null;falling=0;tilt=0;state='play';}
function stab(){let s=0;for(let r=0;r<tower.length-1;r++){const row=tower[r];const n=row.reduce((a,b)=>a+b,0);if(n===1&&!row[1])return -1;if(n===2&&!row[1])s+=0;else if(n===1)s+=1.2;else if(n===2)s+=0.5;}return s;}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||pull||!K.playing)return;const p=K.pos(e);for(let r=0;r<tower.length-1;r++){const y=760-(r+1)*BH;if(p.y>y&&p.y<y+BH){const c=Math.floor((p.x-210)/BW);if(c>=0&&c<3&&tower[r][c]){pull={r,c,k:0,sweet:K.rnd(.35,.75),zone:.18};}}}});
window.addEventListener('pointerup',()=>{if(!pull)return;const p=pull;pull=null;const ok=Math.abs(p.k-p.sweet)<p.zone;if(p.k<0.98){wob+=0.25;K.sfx('bad');return;}
});
function update(dt){if(pull){pull.k+=dt*0.9;const d=Math.abs(pull.k-pull.sweet);wob=Math.max(wob,0.1+d*0.1);if(pull.k>=1){tower[pull.r][pull.c]=0;const s=stab();if(s<0||wob>1.1||s+wob*4>10){collapse();return;}const top=tower[tower.length-1];const idx=top.indexOf(0);if(idx<0)tower.push([1,0,0]);else top[idx]=1;score++;K.tone(500+score*20,.06,'triangle',.1);pull=null;}}
  wob=Math.max(0,wob-dt*0.25);tilt=Math.sin(t*8)*wob*0.03;if(falling){falling+=dt;}}
function collapse(){state='over';falling=0.01;K.sfx('lose');K.shake(12,.6);K.noise(.6,.2,300);const r=K.best('saca-bloques',score);setTimeout(()=>K.menu({big:'🧱',title:score+' piezas',text:'¡Se cayó la torre! Nunca dejes una fila con una sola pieza en un lado, y suelta cuando la pieza haya salido del todo. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Montar otra torre',onPlay:reset}),1200);}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#fefae0';ctx.fillRect(-20,-20,640,900);ctx.fillStyle='#bc6c25';ctx.fillRect(-20,760,640,120);for(let i=0;i<8;i++){ctx.fillStyle='rgba(0,0,0,.07)';ctx.fillRect(-20,770+i*14,640,2);}if(!tower)return;
  ctx.save();ctx.translate(300,760);ctx.rotate(tilt+(falling?falling*0.8:0));tower.forEach((row,r)=>{const y=-(r+1)*BH;const along=r%2===0;row.forEach((b,c)=>{if(!b)return;let off=0;if(pull&&pull.r===r&&pull.c===c)off=pull.k*120;const fy=falling?falling*falling*300*(r/ROWS):0;ctx.fillStyle=(r+c)%2?'#dda15e':'#d4a373';K.rr(ctx,-90+c*BW+off+(along?0:0),y+fy,BW-3,BH-3,5);ctx.fill();ctx.strokeStyle='rgba(94,59,31,.35)';ctx.lineWidth=1.5;for(let g=1;g<3;g++){ctx.beginPath();ctx.moveTo(-90+c*BW+off+4,y+fy+g*11);ctx.lineTo(-90+c*BW+off+BW-8,y+fy+g*11+Math.sin(c+g+r)*3);ctx.stroke();}});});ctx.restore();
  if(pull){ctx.fillStyle='rgba(0,0,0,.4)';K.rr(ctx,100,120,400,26,10);ctx.fill();ctx.fillStyle='#e76f51';ctx.fillRect(104,124,392*pull.k,18);}
  ctx.fillStyle='rgba(0,0,0,.3)';K.rr(ctx,100,80,400,20,8);ctx.fill();ctx.fillStyle=wob>.7?'#e63946':'#2a9d8f';ctx.fillRect(104,84,Math.min(392,392*wob),12);K.text(ctx,'Tambaleo',300,64,16,'#5e3b1f');
  K.text(ctx,score+' piezas',300,30,28,'#3d2314');K.text(ctx,'Mantén pulsada una pieza hasta sacarla',300,820,18,'#fefae0');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);else if(falling)falling+=dt;draw(dt);});
K.menu({big:'🧱',title:'Saca Bloques',text:'Mantén pulsada una pieza de la torre hasta que salga del todo (si sueltas antes, la torre se tambalea). Cada pieza sacada se pone arriba. Ojo: una fila con una sola pieza en un extremo se cae, y si tambalea demasiado, también.',onPlay:reset,hint:'Mantén pulsada una pieza'});
window.__g={get state(){return state;},get score(){return score;},get tower(){return tower;}};
})();
