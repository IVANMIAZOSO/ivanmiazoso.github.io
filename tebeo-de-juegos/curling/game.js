// Curling — lanza las piedras, barre el hielo y acércate al centro de la diana. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,880);
const HX=300,HY=200,SR=17,PER=4,ENDS=3;
let stones,cur,turn,thrown,endN,score,state='menu',t=0,aim=null,spin=1,sweep=false,ct=0,msg='',endT=0,sweepFx=[];
function newEnd(){stones=[];cur=null;thrown=[0,0];msg='Tu tiro: arrastra hacia abajo y suelta';ct=0.8;}
function reset(){endN=1;score=[0,0];turn=0;newEnd();state='play';}
function launch(team,vx,vy,sp){cur={x:300,y:820,vx,vy,team,spin:sp,moving:true};stones.push(cur);thrown[team]++;K.noise(0.5,0.08,800,null,'lowpass');}
function physics(dt){const n=4;let any=false;for(let k=0;k<n;k++){const h=dt/n;stones.forEach(s=>{const v=Math.hypot(s.vx,s.vy);if(v<2){s.vx=s.vy=0;return;}any=true;const fr=(s===cur&&sweep?34:60);const nv=Math.max(0,v-fr*h);s.vx*=nv/v;s.vy*=nv/v;if(s===cur&&s.spin)s.vx+=s.spin*16*h*(1-Math.min(1,v/500));s.x+=s.vx*h;s.y+=s.vy*h;});
    for(let i=0;i<stones.length;i++)for(let j=i+1;j<stones.length;j++){const a=stones[i],b=stones[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<SR*2&&d>0){const nx=dx/d,ny=dy/d,ov=SR*2-d;a.x-=nx*ov/2;a.y-=ny*ov/2;b.x+=nx*ov/2;b.y+=ny*ov/2;const rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv<0){const j2=-0.95*rv;a.vx-=j2*nx;a.vy-=j2*ny;b.vx+=j2*nx;b.vy+=j2*ny;K.tone(180,0.06,'triangle',0.12);}}}}
  stones=stones.filter(s=>s.x>40+SR-6&&s.x<560-SR+6&&s.y>40);return any;}
function scoreEnd(){const d=s=>Math.hypot(s.x-HX,s.y-HY);const inH=stones.filter(s=>d(s)<120+SR).sort((a,b)=>d(a)-d(b));if(!inH.length)return[-1,0];const w=inH[0].team;let n=0;for(const s of inH){if(s.team!==w)break;n++;}return[w,n];}
function aiThrow(){const tgt=stones.filter(s=>s.team===0&&Math.hypot(s.x-HX,s.y-HY)<130).sort((a,b)=>Math.hypot(a.x-HX,a.y-HY)-Math.hypot(b.x-HX,b.y-HY))[0];
  const tx=tgt&&Math.random()<0.6?tgt.x:HX+K.rnd(-25,25),ty=tgt?tgt.y+6:HY+K.rnd(-25,25);const dist=820-ty;const v=Math.sqrt(2*60*dist)*(tgt?1.12:1)*K.rnd(0.96,1.04);const a=Math.atan2(ty-820,tx-300)+K.rnd(-0.015,0.015);launch(1,Math.cos(a)*v,Math.sin(a)*v,0);}
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play')return;const p=K.pos(e);if(cur&&cur.moving&&cur.team===0){sweep=true;return;}if(turn===0&&!cur?.moving&&p.y>620){if(p.y>840){spin=spin===1?-1:spin===-1?0:1;K.sfx('click');return;}aim={x:p.x,y:p.y,sx:p.x,sy:p.y};}});
cv.addEventListener('pointermove',e=>{if(aim){const p=K.pos(e);aim.x=p.x;aim.y=p.y;}});
cv.addEventListener('pointerup',()=>{sweep=false;if(!aim)return;const dx=aim.sx-aim.x,dy=aim.sy-aim.y;aim=null;if(dy>-10){return;}const pw=Math.min(1,Math.hypot(dx,dy)/220);const v=pw*360;const a=Math.atan2(dy,dx);launch(0,Math.cos(a)*v,Math.sin(a)*v,spin*0.6);});
K.on('Space',()=>sweep=true);window.addEventListener('keyup',e=>{if(e.code==='Space')sweep=false;});
function stone(s){ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.arc(s.x+2,s.y+3,SR,0,7);ctx.fill();ctx.fillStyle='#9aa0a6';ctx.beginPath();ctx.arc(s.x,s.y,SR,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.stroke();ctx.fillStyle=s.team?'#ffd23f':'#ff3d3d';ctx.beginPath();ctx.arc(s.x,s.y,SR*0.65,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#111';ctx.fillRect(s.x-6,s.y-3,12,6);}
function draw(){K.base();ctx.fillStyle='#4a6bff';ctx.fillRect(0,0,600,880);ctx.fillStyle='#f3fbff';K.rr(ctx,40,30,520,840,14);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.stroke();
  ctx.strokeStyle='rgba(150,200,230,.4)';ctx.lineWidth=1;for(let i=0;i<40;i++){ctx.beginPath();ctx.moveTo(40+(i*53)%520,30+(i*97)%840);ctx.lineTo(60+(i*53)%520,36+(i*97)%840);ctx.stroke();}
  [[120,'#2b59c3'],[86,'#fff'],[52,'#ff3d3d'],[18,'#fff']].forEach(([r,c])=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(HX,HY,r,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=2;ctx.stroke();});
  ctx.strokeStyle='#ff3d3d';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(40,HY);ctx.lineTo(560,HY);ctx.moveTo(40,520);ctx.lineTo(560,520);ctx.stroke();ctx.strokeStyle='#2b59c3';ctx.beginPath();ctx.moveTo(HX,30);ctx.lineTo(HX,870);ctx.stroke();
  if(!stones)return;sweepFx.forEach(f=>{ctx.fillStyle='rgba(43,89,195,'+f.l+')';ctx.fillRect(f.x-14,f.y,28,3);});stones.forEach(stone);
  if(turn===0&&!(cur&&cur.moving)&&state==='play'){ctx.globalAlpha=0.5;stone({x:300,y:820,team:0});ctx.globalAlpha=1;}
  if(aim){const dx=aim.sx-aim.x,dy=aim.sy-aim.y,pw=Math.min(1,Math.hypot(dx,dy)/220),a=Math.atan2(dy,dx);ctx.strokeStyle='#ff5a5f';ctx.lineWidth=5;ctx.setLineDash([10,8]);ctx.beginPath();ctx.moveTo(300,820);ctx.lineTo(300+Math.cos(a)*300*pw,820+Math.sin(a)*300*pw);ctx.stroke();ctx.setLineDash([]);K.text(ctx,'Fuerza '+Math.round(pw*100)+'%',300,770,22,'#ff5a5f');}
  K.text(ctx,'Manga '+endN+'/'+ENDS+' · Tú '+score[0]+' - '+score[1]+' Máquina',300,18,20,'#fff');K.text(ctx,'Piedras: tú '+(PER-thrown[0])+' · máquina '+(PER-thrown[1]),300,560,18,'#2b59c3');
  ctx.fillStyle='#fff';K.rr(ctx,200,846,200,30,12);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=2;ctx.stroke();K.text(ctx,'Efecto: '+(spin===1?'↷ derecha':spin===-1?'↶ izquierda':'— recto'),300,861,16,'#111');
  if(msg)K.text(ctx,msg,300,600,20,'#111');if(sweep&&cur&&cur.moving)K.text(ctx,'🧹 ¡BARRIENDO!',300,650,26,'#2b59c3');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;sweepFx.forEach(f=>f.l-=dt*2);sweepFx=sweepFx.filter(f=>f.l>0);if(state==='play'&&K.playing){if(endT>0){endT-=dt;if(endT<=0){endN++;if(endN>ENDS){state='over';const w=score[0]>score[1]?0:score[0]<score[1]?1:-1;K.sfx(w===0?'win':'lose');K.menu({big:'🥌',title:w===0?'¡Ganas el partido!':w===1?'Gana la máquina':'¡Empate!',text:'Resultado: '+score[0]+' - '+score[1],btn:'↻ Otro partido',onPlay:reset});}else{newEnd();turn=0;}}}
  else{const mv=physics(dt);if(cur&&cur.moving&&sweep&&cur.team===0&&Math.random()<0.6)sweepFx.push({x:cur.x+K.rnd(-6,6),y:cur.y-26,l:1});if(cur&&cur.moving&&sweep&&Math.random()<0.15)K.noise(0.05,0.05,5000);
    if(cur&&cur.moving&&!mv){cur.moving=false;if(thrown[0]>=PER&&thrown[1]>=PER){const[w,n]=scoreEnd();if(w>=0)score[w]+=n;msg=w<0?'Manga sin puntos':(w===0?'¡Te llevas ':'La máquina se lleva ')+n+' punto'+(n>1?'s':'');K.sfx(w===0?'coin':'hit');endT=2.5;}else{turn=1-turn;ct=1;msg=turn?'Tira la máquina…':'Tu tiro: arrastra hacia abajo y suelta';}}
    else if(!(cur&&cur.moving)&&turn===1){ct-=dt;if(ct<=0){msg='';aiThrow();}}}}K.stepParts(dt,300);draw();});
K.menu({big:'🥌',title:'Curling',text:'Lanza 4 piedras por manga contra la máquina e intenta dejarlas lo más cerca posible del centro. Mientras tu piedra se desliza, mantén pulsado para barrer: así llega más lejos. Puedes darle efecto y sacar las piedras del rival. Se juegan 3 mangas.',onPlay:reset,hint:'Arrastra hacia abajo desde la parte baja y suelta · mantén pulsado para barrer · toca «Efecto» para cambiarlo'});
window.__g={get state(){return state;},get stones(){return stones;},get turn(){return turn;},get score(){return score;},launch};
})();
