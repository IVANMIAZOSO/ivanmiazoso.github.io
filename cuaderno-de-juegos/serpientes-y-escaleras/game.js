// Serpientes y Escaleras — carrera de dados contra la máquina. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,840);
const S=56,X0=20,Y0=150;const JUMP={3:22,8:30,28:84,58:77,75:86,80:99,21:41,90:91, 17:4,54:34,62:19,64:60,87:24,93:73,95:75,98:79,49:11};
let pos,turn,state='menu',die=1,rolling=0,t=0,cpuT=0,anim=null,msg='',B=[];
function reset(){pos=[0,0];turn=0;state='play';msg='Tira el dado';anim=null;}
function cell(n){const i=n-1,r=Math.floor(i/10),c=r%2===0?i%10:9-i%10;return [X0+c*S+S/2,Y0+(9-r)*S+S/2];}
function roll(){if(state!=='play'||rolling>0||anim)return;rolling=0.6;K.tone(300,0.05,'square',0.06);}
function endRoll(){die=K.ri(1,6);const p=turn;let target=pos[p]+die;if(target>100){msg=(p?'La máquina':'Tú')+' necesita exacto';next();return;}anim={p,steps:die,t:0};}
function next(){if(die===6&&state==='play'){msg+=' · ¡6: repite!';}else turn=1-turn;cpuT=0.9;}
function step(dt){if(rolling>0){rolling-=dt;if(Math.floor(rolling*20)%2===0)die=K.ri(1,6);if(rolling<=0)endRoll();}
  if(anim){anim.t+=dt;if(anim.t>0.22){anim.t=0;if(anim.steps>0){pos[anim.p]++;anim.steps--;K.tone(500+pos[anim.p]*4,0.05,'triangle',0.1);}
    else{const p=anim.p,j=JUMP[pos[p]];anim=null;if(j){const up=j>pos[p];msg=(p?'La máquina':'Tú')+(up?' sube por una escalera 🪜':' cae por una serpiente 🐍');K.sfx(up?'power':'hit');pos[p]=j;}else msg=(p?'La máquina':'Tú')+' saca '+die;
      if(pos[p]===100){state='over';K.sfx(p===0?'win':'lose');if(p===0){K.save('sye-w',K.load('sye-w',0)+1);}K.burst(cell(100)[0],cell(100)[1],40,['#ffd23f','#ff4d6d','#3dd2ff'],260,0.9,6);setTimeout(()=>K.menu({big:p===0?'🏆':'🤖',title:p===0?'¡Has llegado a la meta!':'Gana la máquina',text:'Victorias: <b>'+K.load('sye-w',0)+'</b>',btn:'↻ Otra partida',onPlay:reset}),1000);return;}next();}}}
  if(state==='play'&&turn===1&&!rolling&&!anim){cpuT-=dt;if(cpuT<=0)roll();}}
cv.addEventListener('pointerdown',e=>{if(!K.playing)return;if(turn===0)roll();});K.on('Space',()=>{if(K.playing&&turn===0)roll();});
const COL=['#ff9aa2','#ffdac1','#e2f0cb','#b5ead7','#c7ceea','#ffd6e0','#fff1a8'];
function snake(a,b,i){const [x1,y1]=cell(a),[x2,y2]=cell(b);const cols=['#2ecc71','#e67e22','#9b59b6','#e74c3c','#16a085','#d35400','#c0392b','#8e44ad','#27ae60'];ctx.strokeStyle=cols[i%cols.length];ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();const n=20;for(let k=0;k<=n;k++){const f=k/n,x=x1+(x2-x1)*f+Math.sin(f*Math.PI*3)*18,y=y1+(y2-y1)*f;k?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();ctx.fillStyle=cols[i%cols.length];ctx.beginPath();ctx.arc(x1,y1,11,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x1-4,y1-3,3,0,7);ctx.arc(x1+4,y1-3,3,0,7);ctx.fill();}
function ladder(a,b){const [x1,y1]=cell(a),[x2,y2]=cell(b);const ang=Math.atan2(y2-y1,x2-x1),px=Math.sin(ang)*9,py=-Math.cos(ang)*9;ctx.strokeStyle='#8a5a2b';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x1+px,y1+py);ctx.lineTo(x2+px,y2+py);ctx.moveTo(x1-px,y1-py);ctx.lineTo(x2-px,y2-py);ctx.stroke();const L=Math.hypot(x2-x1,y2-y1),n=Math.floor(L/18);ctx.lineWidth=3;for(let k=1;k<n;k++){const f=k/n,x=x1+(x2-x1)*f,y=y1+(y2-y1)*f;ctx.beginPath();ctx.moveTo(x+px,y+py);ctx.lineTo(x-px,y-py);ctx.stroke();}}
function dieFace(x,y,s,v){ctx.fillStyle='#fff';K.rr(ctx,x,y,s,s,12);ctx.fill();ctx.strokeStyle='#333';ctx.lineWidth=2;K.rr(ctx,x,y,s,s,12);ctx.stroke();const P={1:[[.5,.5]],2:[[.25,.25],[.75,.75]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.25,.25],[.75,.25],[.25,.75],[.75,.75]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]],6:[[.25,.25],[.75,.25],[.25,.5],[.75,.5],[.25,.75],[.75,.75]]};ctx.fillStyle='#e0244d';P[v].forEach(q=>{ctx.beginPath();ctx.arc(x+q[0]*s,y+q[1]*s,s*0.09,0,7);ctx.fill();});}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,840);g.addColorStop(0,'#6dd5ed');g.addColorStop(1,'#2193b0');ctx.fillStyle=g;ctx.fillRect(0,0,600,840);if(!pos)return;
  for(let n=1;n<=100;n++){const [x,y]=cell(n);ctx.fillStyle=COL[(n+Math.floor((n-1)/10))%COL.length];ctx.fillRect(x-S/2,y-S/2,S,S);ctx.fillStyle='rgba(0,0,0,.45)';ctx.font='bold 13px Nunito,sans-serif';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText(String(n),x-S/2+4,y-S/2+3);}
  K.text(ctx,'🏁',cell(100)[0]+8,cell(100)[1]+8,24,'#fff');let si=0;for(const a in JUMP){const b=JUMP[a];if(b>+a)ladder(+a,b);}for(const a in JUMP){const b=JUMP[a];if(b<+a)snake(+a,b,si++);}
  [0,1].forEach(p=>{const [x,y]=pos[p]?cell(pos[p]):[X0-4+p*24,Y0+10*S+30];const bob=Math.sin(t*6+p)*3;ctx.fillStyle=p?'#2f6bff':'#ff3d6e';ctx.beginPath();ctx.arc(x+(p?8:-8),y-6+bob,13,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();K.text(ctx,p?'🤖':'Tú',x+(p?8:-8),y-6+bob,p?14:11,'#fff');});
  K.text(ctx,'Tú: '+pos[0],30,40,26,'#ff3d6e','left');K.text(ctx,'Máquina: '+pos[1],570,40,26,'#1f3fbf','right');K.text(ctx,msg,300,95,22,'#fff');
  dieFace(260,Y0+10*S+20,80,die);K.text(ctx,state==='play'?(turn===0?(rolling||anim?'':'Toca para tirar'):'Turno de la máquina'):'',300,Y0+10*S+125,20,'#fff');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(K.playing&&state==='play')step(dt);K.stepParts(dt,200);draw();});reset();state='menu';
K.menu({big:'🎲',title:'Serpientes y Escaleras',text:'Tira el dado y avanza. Las escaleras te suben y las serpientes te bajan. Con un 6 repites. Para llegar a la casilla 100 necesitas el número exacto.',onPlay:reset,hint:'Toca la pantalla o pulsa Espacio para tirar'});
window.__g={get state(){return state;},get pos(){return pos;},get turn(){return turn;},roll};
})();
