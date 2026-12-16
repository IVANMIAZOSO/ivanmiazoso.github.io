// Tira y Afloja — tira de la cuerda al ritmo para arrastrar al otro equipo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
let state='menu',t=0,pos,lvl,beat,ok,msg,msgT,ai;
function reset(){lvl=1;start();state='play';}function start(){pos=0;beat=0;msg='';ai=0.55+lvl*0.12;}
let lastP=0;function pull(){if(state!=='play'||!K.playing)return;if(t-lastP<0.3){msg='¡Muy deprisa!';msgT=0.4;lastP=t;return;}lastP=t;const ph=(beat%1);const q=ph<0.18||ph>0.88?1:ph<0.3||ph>0.75?0.5:0.1;pos-=14*q;msg=q===1?'¡Perfecto!':q===.5?'Bien':'¡Sin ritmo!';msgT=0.4;K.tone(q===1?520:300,.05,'triangle',.1);}
cv.addEventListener('pointerdown',e=>{e.preventDefault();pull();});K.on('Space',pull);
function update(dt){beat+=dt*(1.6+lvl*0.15);pos+=ai*14*(1.6+lvl*0.15)*dt*0.9;if(msgT>0)msgT-=dt;if(Math.floor(beat)!==Math.floor(beat-dt*(1.6+lvl*.15)))K.tone(180,.06,'sine',.08);
  if(pos<=-200){K.sfx('win');state='over';const r=K.best('soga',lvl);setTimeout(()=>K.menu({big:'🪢',title:'¡Ganas la ronda '+lvl+'!',text:'El equipo rival será más fuerte.',btn:'▶ Ronda '+(lvl+1),onPlay:()=>{lvl++;start();state='play';}}),700);}
  if(pos>=200){K.sfx('lose');state='over';setTimeout(()=>K.menu({big:'🪢',title:'¡Al barro!',text:'Llegaste a la ronda '+lvl+'. Tira justo cuando el tambor late.',btn:'↻ Otra vez',onPlay:reset}),700);}}
function guy(x,y,c,dir,lean){ctx.save();ctx.translate(x,y);ctx.rotate(lean*dir);ctx.fillStyle=c;K.rr(ctx,-14,-60,28,44,8);ctx.fill();ctx.fillStyle='#ffe0c2';ctx.beginPath();ctx.arc(0,-72,12,0,7);ctx.fill();ctx.fillStyle='#3d2314';ctx.fillRect(-12,-16,8,26);ctx.fillRect(4,-16,8,26);ctx.restore();}
function draw(){K.base();ctx.fillStyle='#cde7b0';ctx.fillRect(0,0,960,540);ctx.fillStyle='#8a5a44';ctx.beginPath();ctx.ellipse(480,430,90,30,0,0,7);ctx.fill();ctx.fillStyle='#b5835a';ctx.fillRect(0,420,960,120);ctx.fillStyle='#6f4518';ctx.beginPath();ctx.ellipse(480,440,100,26,0,0,7);ctx.fill();if(pos==null)return;
  const o=pos;ctx.strokeStyle='#d4a373';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(120+o,360);ctx.lineTo(840+o,360);ctx.stroke();ctx.fillStyle='#e63946';ctx.fillRect(476+o,350,8,30);
  for(let i=0;i<3;i++){guy(160+i*80+o,420,'#2a9d8f',-1,0.35);guy(560+i*80+o+100,420,'#e76f51',1,0.35);}
  const ph=beat%1;ctx.fillStyle='#7f5539';ctx.beginPath();ctx.arc(480,110,46+(ph<0.15?10:0),0,7);ctx.fill();ctx.fillStyle='#f1e3cf';ctx.beginPath();ctx.arc(480,110,36+(ph<0.15?8:0),0,7);ctx.fill();
  K.text(ctx,'Ronda '+lvl,120,40,26,'#3d2314');K.text(ctx,'Toca al ritmo del tambor',480,190,20,'#3d2314');if(msgT>0)K.text(ctx,msg,480,240,30,'#a4161a');ctx.fillStyle='rgba(0,0,0,.15)';K.rr(ctx,280,30,400,14,7);ctx.fill();ctx.fillStyle='#2a9d8f';ctx.beginPath();ctx.arc(480-pos,37,12,0,7);ctx.fill();}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);draw();});
K.menu({big:'🪢',title:'Tira y Afloja',text:'Tu equipo (verde) tira hacia la izquierda. Toca justo cuando el tambor late para dar un tirón fuerte; si tiras sin ritmo, apenas avanzas. Arrastra al otro equipo hasta el barro.',onPlay:reset,hint:'Toca al ritmo'});
window.__g={get state(){return state;},get pos(){return pos;},pull};
})();
