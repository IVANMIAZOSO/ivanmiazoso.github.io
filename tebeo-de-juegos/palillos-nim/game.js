// Palillos (Nim) — quien coge el último palillo pierde. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,820);
let rows,turn,state='menu',t=0,msg='',ct=0,lvl=K.load('nim-l',1),fall=[],wins=K.load('nim-w',0);
function reset(){rows=[1,3,5,7];turn=0;state='play';msg='Toca un palillo: te llevas ese y los de su derecha';fall=[];}
function take(r,n,who){const x0=300-(rows[r]-1)*30;for(let i=rows[r]-n;i<rows[r];i++)fall.push({x:x0+i*60,y:190+r*120,vy:-200,vx:K.rnd(-60,60),rot:0,c:who?'#2b59c3':'#ff5a5f'});rows[r]-=n;K.tone(who?380:560,0.08,'triangle',0.12);
  const left=rows.reduce((a,b)=>a+b,0);if(!left){state='over';const w=who===1;if(w){wins++;K.save('nim-w',wins);}K.sfx(w?'win':'lose');setTimeout(()=>K.menu({big:w?'🏆':'🥢',title:w?'¡La máquina se ha llevado el último!':'Te has llevado el último palillo',text:(w?'Has ganado. ':'Pierdes. ')+'Victorias: '+wins,btn:'↻ Otra partida',onPlay:reset,extra:lb(),bind:bd}),700);return;}
  turn=1-turn;ct=1;msg=turn?'Piensa la máquina…':'Tu turno';}
function best(){const nz=rows.filter(x=>x>0),big=rows.filter(x=>x>1).length;
  if(lvl===0||Math.random()<(lvl===1?0.35:0)){const r=rows.map((v,i)=>v?i:-1).filter(i=>i>=0);const i=r[K.ri(0,r.length-1)];return[i,K.ri(1,rows[i])];}
  if(big<=1){const ones=rows.filter(x=>x===1).length;const bi=rows.findIndex(x=>x>1);if(bi>=0){const keep=(ones%2===0)?1:0;return[bi,rows[bi]-keep];}const i=rows.findIndex(x=>x>0);return[i,1];}
  const x=rows.reduce((a,b)=>a^b,0);if(x){for(let i=0;i<4;i++){const tgt=rows[i]^x;if(tgt<rows[i])return[i,rows[i]-tgt];}}const i=rows.indexOf(Math.max(...rows));return[i,1];}
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play'||turn)return;const p=K.pos(e);const r=Math.round((p.y-190)/120);if(r<0||r>3||!rows[r])return;const x0=300-(rows[r]-1)*30;const i=Math.round((p.x-x0)/60);if(i<0||i>=rows[r])return;take(r,rows[r]-i,0);});
function stick(x,y,c,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);ctx.fillStyle='#f3c27a';ctx.strokeStyle='#111';ctx.lineWidth=3;K.rr(ctx,-9,-40,18,80,8);ctx.fill();ctx.stroke();ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,-40,13,0,7);ctx.fill();ctx.stroke();ctx.restore();}
function draw(){K.base();ctx.fillStyle='#ff9ec4';ctx.fillRect(0,0,600,820);ctx.fillStyle='rgba(255,255,255,.18)';for(let y=0;y<820;y+=18)for(let x=(y/18)%2*9;x<600;x+=18){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
  K.text(ctx,'PALILLOS',300,55,48,'#fff');if(!rows)return;
  rows.forEach((n,r)=>{const x0=300-(n-1)*30;ctx.fillStyle='rgba(0,0,0,.12)';K.rr(ctx,40,150+r*120,520,90,20);ctx.fill();for(let i=0;i<n;i++)stick(x0+i*60,195+r*120+Math.sin(t*3+i+r)*2,'#ff5a5f');});
  fall.forEach(f=>stick(f.x,f.y,f.c,f.rot));
  ctx.fillStyle='#fff';K.rr(ctx,40,660,520,70,18);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.stroke();ctx.font='19px Nunito,sans-serif';ctx.fillStyle='#111';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(msg,300,695);
  K.text(ctx,'Nivel: '+['Fácil','Normal','Experto'][lvl]+' · Victorias: '+wins,300,775,20,'#fff');}
K.loop(dt=>{t+=dt;fall.forEach(f=>{f.vy+=900*dt;f.y+=f.vy*dt;f.x+=f.vx*dt;f.rot+=dt*3;});fall=fall.filter(f=>f.y<900);if(state==='play'&&turn===1){ct-=dt;if(ct<=0){const m=best();take(m[0],m[1],1);}}draw();});
function lb(){return['Fácil','Normal','Experto'].map((n,i)=>'<button type="button" class="play lv" data-l="'+i+'" style="opacity:'+(lvl===i?1:.55)+'">'+n+'</button>').join('');}
function bd(ov){ov.querySelectorAll('.lv').forEach(b=>b.onclick=()=>{lvl=+b.dataset.l;K.save('nim-l',lvl);ov.querySelectorAll('.lv').forEach(x=>x.style.opacity=x===b?1:.55);});}
K.menu({big:'🥢',title:'Palillos',text:'Hay 16 palillos en 4 filas. Por turnos, quita los que quieras de una sola fila. Quien se lleve el último palillo pierde. En nivel experto la máquina juega perfecto: ¿sabes cómo ganarle?',onPlay:reset,extra:lb(),bind:bd,hint:'Toca un palillo: te llevas ese y los de su derecha'});
window.__g={get state(){return state;},get rows(){return rows;},get turn(){return turn;},take:(r,n)=>take(r,n,0),best};
})();
