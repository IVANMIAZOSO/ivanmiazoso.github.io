// Juego de la Oca — tablero clásico de 63 casillas contra tres rivales. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,640,880);
const OCAS=[5,9,14,18,23,27,32,36,41,45,50,54,59],COL=['#ff5a5f','#2b59c3','#2f8a3c','#e0a800'],NM=['Tú','Rojo','Azul','Verde'].map((n,i)=>i?['','Azul','Verde','Amarillo'][i]:'Tú');
const CS=64,BX=32,BY=110;let cells=[],pl,turn,state='menu',die=1,rolling=0,msg='',t=0,anim=null,queue=[];
(function(){const C=9,R=8;let x0=0,y0=0,x1=C-1,y1=R-1;const o=[];while(x0<=x1&&y0<=y1){for(let x=x0;x<=x1;x++)o.push([x,y1]);y1--;for(let y=y1;y>=y0;y--)o.push([x1,y]);x1--;if(y0<=y1){for(let x=x1;x>=x0;x--)o.push([x,y0]);y0++;}if(x0<=x1){for(let y=y0;y<=y1;y++)o.push([x0,y]);x0++;}}cells=o.slice(0,64);})();
function cxy(n){const c=cells[n];return{x:BX+c[0]*CS+CS/2,y:BY+c[1]*CS+CS/2};}
function special(n){if(OCAS.includes(n))return'oca';return{6:'puente',12:'puente',19:'posada',26:'dados',53:'dados',31:'pozo',42:'laberinto',56:'carcel',58:'muerte',63:'meta'}[n]||'';}
function reset(){pl=[0,1,2,3].map(i=>({pos:0,skip:0,well:false}));turn=0;rolling=0;state='play';msg='Tira el dado';anim=null;}
function nextTurn(again){if(state!=='play')return;if(!again){do{turn=(turn+1)%4;if(pl[turn].skip>0){pl[turn].skip--;msg=NM[turn]+' pierde el turno';}else if(pl[turn].well){msg=NM[turn]+' sigue en el pozo';}else break;}while(true);}
  rolling=turn===0?0:0.9;if(turn===0)msg=(again?'¡Repites! ':'')+'Tira el dado';}
function moveTo(p,to,cb){anim={p,from:pl[p].pos,to,t:0,cb};}
function land(p){const n=pl[p].pos,s=special(n);let again=false;
  if(s==='oca'){const nx=OCAS.find(o=>o>n);if(nx){msg='De oca a oca y tiro porque me toca';K.sfx('coin');moveTo(p,nx,()=>nextTurn(true));return;}msg='¡Oca! Repites';again=true;}
  else if(s==='puente'){const to=n===6?12:6;msg='De puente a puente y tiro porque me lleva la corriente';K.sfx('jump');moveTo(p,to,()=>nextTurn(true));return;}
  else if(s==='dados'){const to=n===26?53:26;msg='De dados a dados y tiro porque me ha tocado';K.sfx('power');moveTo(p,to,()=>nextTurn(true));return;}
  else if(s==='posada'){pl[p].skip=1;msg=NM[p]+' descansa en la posada (pierde 1 turno)';K.tone(300,0.2,'triangle',0.1);}
  else if(s==='pozo'){pl.forEach((q,i)=>{if(i!==p&&q.well)q.well=false;});pl[p].well=true;msg=NM[p]+' cae al pozo: sale cuando otro caiga';K.sfx('hit');}
  else if(s==='laberinto'){msg='Laberinto: vuelve a la 30';K.sfx('hit');moveTo(p,30,()=>nextTurn(false));return;}
  else if(s==='carcel'){pl[p].skip=2;msg=NM[p]+' va a la cárcel (2 turnos)';K.sfx('hit');}
  else if(s==='muerte'){msg='¡La muerte! Vuelta a empezar';K.sfx('lose');moveTo(p,0,()=>nextTurn(false));return;}
  else if(s==='meta'){state='over';K.sfx(p===0?'win':'lose');setTimeout(()=>{const w=K.load('oca-w',0)+(p===0?1:0);K.save('oca-w',w);K.menu({big:p===0?'🏆':'🪿',title:p===0?'¡Has llegado al jardín de la oca!':'Gana '+NM[p],text:'Partidas ganadas: '+w,btn:'↻ Otra partida',onPlay:reset});},900);return;}
  nextTurn(again);}
function roll(){if(state!=='play'||anim||rolling<0)return;die=K.ri(1,6);rolling=-0.6;K.noise(0.3,0.15,1500);}
function afterRoll(){const p=turn;let to=pl[p].pos+die;if(to>63)to=63-(to-63);msg=NM[p]+' saca un '+die;moveTo(p,to,()=>land(p));}
cv.addEventListener('pointerdown',e=>{if(K.playing&&turn===0&&rolling===0&&!anim)roll();});K.on('Space',()=>{if(K.playing&&turn===0&&rolling===0&&!anim)roll();});
function goose(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#fff';ctx.strokeStyle='#111';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,6,13,9,0,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(6,2);ctx.quadraticCurveTo(14,-6,9,-14);ctx.lineTo(4,-12);ctx.quadraticCurveTo(8,-6,2,0);ctx.fill();ctx.stroke();ctx.fillStyle='#ff9a2e';ctx.beginPath();ctx.moveTo(9,-14);ctx.lineTo(17,-12);ctx.lineTo(9,-10);ctx.fill();ctx.restore();}
const ICON={puente:'🌉',posada:'🏨',dados:'🎲',pozo:'🕳️',laberinto:'🌀',carcel:'🔒',muerte:'💀',meta:'🏁'};
function draw(){K.base();ctx.fillStyle='#ffde59';ctx.fillRect(0,0,640,880);ctx.fillStyle='rgba(43,89,195,.15)';for(let y=0;y<880;y+=18)for(let x=(y/18)%2*9;x<640;x+=18){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
  K.text(ctx,'JUEGO DE LA OCA',320,50,42,'#ff5a5f');
  for(let n=0;n<=63;n++){const c=cells[n],x=BX+c[0]*CS,y=BY+c[1]*CS,s=special(n);ctx.fillStyle=n===0?'#ddd':s==='oca'?'#7fd3ff':s?'#ffb3b3':n%2?'#fff':'#fff3c4';ctx.fillRect(x+1,y+1,CS-2,CS-2);ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.strokeRect(x+1,y+1,CS-2,CS-2);
    ctx.fillStyle='#111';ctx.font='bold 14px sans-serif';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText(n===0?'SALIDA':String(n),x+5,y+4);
    if(s==='oca')goose(x+CS/2,y+CS/2+6,1.1);else if(ICON[s]){ctx.font='26px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(ICON[s],x+CS/2,y+CS/2+8);}}
  if(!pl)return;
  pl.forEach((q,i)=>{let n=q.pos,pos=cxy(n);if(anim&&anim.p===i){const a=anim,k=Math.min(1,a.t),dir=a.to>=a.from?1:-1,steps=Math.abs(a.to-a.from),f=a.from+dir*Math.floor(k*steps),g=Math.min(63,Math.max(0,f+dir)),fr=k*steps%1;const A=cxy(f),B=cxy(k>=1?a.to:g);pos={x:A.x+(B.x-A.x)*fr,y:A.y+(B.y-A.y)*fr-Math.abs(Math.sin(fr*Math.PI))*14};}
    const ox=(i%2)*16-8,oy=Math.floor(i/2)*16-8;ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(pos.x+ox,pos.y+oy+8,9,4,0,0,7);ctx.fill();ctx.fillStyle=COL[i];ctx.beginPath();ctx.arc(pos.x+ox,pos.y+oy,10,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.stroke();});
  const dy=660;ctx.fillStyle='#fff';K.rr(ctx,20,dy,600,200,22);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.stroke();
  const dv=rolling<0?K.ri(1,6):die;ctx.save();ctx.translate(110,dy+100);if(rolling<0)ctx.rotate(Math.sin(t*30)*0.4);ctx.fillStyle='#fff';K.rr(ctx,-45,-45,90,90,16);ctx.fill();ctx.lineWidth=4;ctx.stroke();ctx.fillStyle='#111';
  const D={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[dv];D.forEach(([a,b])=>{ctx.beginPath();ctx.arc(a*22,b*22,8,0,7);ctx.fill();});ctx.restore();
  pl.forEach((q,i)=>{ctx.fillStyle=COL[i];ctx.beginPath();ctx.arc(200,dy+40+i*40,11,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=2;ctx.stroke();K.text(ctx,NM[i]+': '+q.pos+(q.skip?' ⏸'+q.skip:'')+(q.well?' 🕳️':''),222,dy+40+i*40,18,i===turn?'#ff5a5f':'#111','left');});
  ctx.font='17px Nunito,sans-serif';ctx.fillStyle='#111';ctx.textAlign='left';const words=msg.split(' ');let line='',ly=dy+50;words.forEach(w=>{if(ctx.measureText(line+w).width>210){ctx.fillText(line,395,ly);line='';ly+=22;}line+=w+' ';});ctx.fillText(line,395,ly);
  if(turn===0&&rolling===0&&!anim&&state==='play')K.text(ctx,'¡Toca para tirar!',505,dy+170,20,'#2b59c3');}
K.loop(dt=>{t+=dt;if(state==='play'){if(anim){anim.t+=dt/(0.12*Math.max(1,Math.abs(anim.to-anim.from)));if(anim.t>=1){const a=anim;pl[a.p].pos=a.to;anim=null;K.tone(600,0.04,'triangle',0.08);a.cb&&a.cb();}}
  else if(rolling<0){rolling+=dt;if(rolling>=0){rolling=0;afterRoll();}}else if(turn!==0&&rolling>0){rolling-=dt;if(rolling<=0){rolling=0;roll();}}}draw();});
K.menu({big:'🪿',title:'Juego de la Oca',text:'Llega el primero a la casilla 63 con la tirada exacta. «De oca a oca y tiro porque me toca». Cuidado con la posada, el pozo, el laberinto, la cárcel y la muerte.',onPlay:reset,hint:'Toca la pantalla o pulsa Espacio para tirar'});
window.__g={get state(){return state;},get pl(){return pl;},get turn(){return turn;},roll,special};
})();
