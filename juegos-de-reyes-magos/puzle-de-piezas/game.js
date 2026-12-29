// Puzle de Piezas — rompecabezas con paisajes pintados por el propio juego. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const BX=60,BY=90,BS=480;let img,pieces,n,state='menu',t=0,drag=null,timer,lvl=K.load('puzle-lv',0),done;
function paint(seed){const c=document.createElement('canvas');c.width=c.height=BS;const g=c.getContext('2d');const R=(()=>{let s=seed*9973+7;return ()=>{s=(s*16807)%2147483647;return s/2147483647;};})();const hue=Math.floor(R()*360),night=R()<0.3;
  const sky=g.createLinearGradient(0,0,0,BS);sky.addColorStop(0,night?'#0d1b4c':'hsl('+hue+',80%,70%)');sky.addColorStop(0.6,night?'#3a2a6b':'hsl('+((hue+40)%360)+',90%,80%)');sky.addColorStop(1,'#fff3c4');g.fillStyle=sky;g.fillRect(0,0,BS,BS);
  if(night){g.fillStyle='#fff';for(let i=0;i<80;i++){g.fillRect(R()*BS,R()*BS*0.5,2,2);}}g.fillStyle=night?'#fffde7':'#fff59d';g.beginPath();g.arc(80+R()*320,90+R()*60,40+R()*20,0,7);g.fill();
  for(let i=0;i<4&&!night;i++){g.fillStyle='rgba(255,255,255,.85)';const x=R()*BS,y=40+R()*120;g.beginPath();g.arc(x,y,26,0,7);g.arc(x+30,y-10,34,0,7);g.arc(x+62,y,24,0,7);g.fill();}
  for(let l=0;l<3;l++){g.fillStyle='hsl('+((hue+180+l*25)%360)+','+(40+l*10)+'%,'+(night?15+l*8:55-l*12)+'%)';g.beginPath();g.moveTo(0,BS);let y=220+l*60;for(let x=0;x<=BS;x+=20){y+=(R()-0.5)*40;y=K.clamp(y,150+l*50,330+l*40);g.lineTo(x,y);}g.lineTo(BS,BS);g.fill();}
  g.fillStyle=night?'#1b3a2a':'#66bb6a';g.fillRect(0,390,BS,90);g.fillStyle=night?'#0f2a1f':'#43a047';for(let i=0;i<30;i++)g.fillRect(R()*BS,395+R()*80,3,8);
  const hx=60+R()*300;g.fillStyle='#ef5350';g.fillRect(hx,330,100,70);g.fillStyle='#8d6e63';g.beginPath();g.moveTo(hx-12,332);g.lineTo(hx+50,280);g.lineTo(hx+112,332);g.fill();g.fillStyle=night?'#ffeb3b':'#81d4fa';g.fillRect(hx+14,348,22,22);g.fillRect(hx+64,348,22,22);g.fillStyle='#5d4037';g.fillRect(hx+40,365,20,35);
  for(let i=0;i<5;i++){const x=R()*BS,s=0.7+R()*0.6;g.fillStyle='#6d4c41';g.fillRect(x-4*s,360,8*s,40);g.fillStyle='hsl('+(100+R()*40)+',60%,'+(night?20:38)+'%)';g.beginPath();g.arc(x,345,28*s,0,7);g.fill();}
  for(let i=0;i<12;i++){g.fillStyle=['#ff4081','#ffeb3b','#fff','#e040fb'][i%4];g.beginPath();g.arc(R()*BS,410+R()*60,4,0,7);g.fill();}return c;}
function load(l){lvl=l;n=Math.min(7,3+Math.floor(l/2));img=paint(l*31+K.ri(1,9999));pieces=[];const s=BS/n;for(let r=0;r<n;r++)for(let c=0;c<n;c++){pieces.push({r,c,x:K.rnd(0,600-s*0.75),y:K.rnd(590,860-s*0.75),ok:false,z:Math.random()});}pieces.sort((a,b)=>a.z-b.z);state='play';timer=0;done=0;}
function sz(){return BS/n;}function sc(p){return p.ok||drag&&drag.p===p?1:0.75;}
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play')return;const q=K.pos(e);for(let i=pieces.length-1;i>=0;i--){const p=pieces[i];if(p.ok)continue;const s=sz()*sc(p);if(q.x>=p.x&&q.x<=p.x+s&&q.y>=p.y&&q.y<=p.y+s){pieces.splice(i,1);pieces.push(p);drag={p,dx:(q.x-p.x)/0.75,dy:(q.y-p.y)/0.75};K.sfx('click');return;}}});
window.addEventListener('pointermove',e=>{if(!drag)return;const q=K.pos(e);drag.p.x=q.x-drag.dx;drag.p.y=q.y-drag.dy;});
window.addEventListener('pointerup',()=>{if(!drag)return;const p=drag.p,s=sz(),tx=BX+p.c*s,ty=BY+p.r*s;if(Math.hypot(p.x-tx,p.y-ty)<s*0.3){p.x=tx;p.y=ty;p.ok=true;done++;pieces.splice(pieces.indexOf(p),1);pieces.unshift(p);K.tone(600+done*15,0.08,'triangle',0.12);K.burst(tx+s/2,ty+s/2,10,['#ffd23f','#fff'],160,0.4,4);
  if(done===n*n){state='won';K.sfx('win');lvl+1>K.load('puzle-lv',0)&&K.save('puzle-lv',lvl+1);const b=K.best('puzle-'+n,Math.round(timer),true);setTimeout(()=>K.menu({big:'🧩',title:'¡Puzle completo!',text:n+'×'+n+' piezas en <b>'+Math.round(timer)+' s</b>'+(b.record?'<br>🏆 ¡Récord en este tamaño!':'<br>Récord '+n+'×'+n+': '+b.best+' s'),btn:'▶ Siguiente puzle',onPlay:()=>load(lvl+1)}),900);}}drag=null;});
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#5c6bc0');g.addColorStop(1,'#26a69a');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);if(!img)return;
  K.text(ctx,'Puzle '+(lvl+1)+' · '+n+'×'+n,30,45,28,'#fff','left');K.text(ctx,'⏱ '+Math.floor(timer)+' s',570,45,24,'#fff','right');
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(BX-8,BY-8,BS+16,BS+16);ctx.globalAlpha=0.18;ctx.drawImage(img,BX,BY);ctx.globalAlpha=1;const s=sz();ctx.strokeStyle='rgba(255,255,255,.2)';ctx.lineWidth=1;for(let i=1;i<n;i++){ctx.beginPath();ctx.moveTo(BX+i*s,BY);ctx.lineTo(BX+i*s,BY+BS);ctx.moveTo(BX,BY+i*s);ctx.lineTo(BX+BS,BY+i*s);ctx.stroke();}
  ctx.fillStyle='rgba(255,255,255,.12)';K.rr(ctx,8,585,584,268,16);ctx.fill();
  pieces.forEach(p=>{const k=sc(p),w=s*k;if(!p.ok){ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(p.x+4,p.y+5,w,w);}ctx.drawImage(img,p.c*s,p.r*s,s,s,p.x,p.y,w,w);if(!p.ok){ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.strokeRect(p.x,p.y,w,w);}});K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)timer+=dt;K.stepParts(dt,200);draw();});load(lvl);state='menu';
K.menu({big:'🧩',title:'Puzle de Piezas',text:'Arrastra cada pieza a su sitio en el tablero: encaja sola cuando está cerca. Los paisajes los pinta el juego, así que cada puzle es distinto. Empieza con 3×3 y va creciendo hasta 7×7.',onPlay:()=>{state='play';},btn:lvl?'▶ Seguir (puzle '+(lvl+1)+')':'▶ Jugar',hint:'Arrastra con el ratón o el dedo'});
window.__g={get state(){return state;},get pieces(){return pieces;},get n(){return n;},solveAll:()=>{pieces.forEach(p=>{if(!p.ok){drag={p};p.x=BX+p.c*sz();p.y=BY+p.r*sz();window.dispatchEvent(new Event('pointerup'));}});}};
})();
