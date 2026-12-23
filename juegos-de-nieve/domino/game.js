// Dominó — partida a 50 puntos contra la máquina. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,640);
let hand,cpu,pool,chain,turn,sel,state='menu',ps=0,cs=0,msg='',t=0,B=[],cpuT=0,passes=0,ends=null;
function newRound(){const all=[];for(let a=0;a<=6;a++)for(let b=a;b<=6;b++)all.push([a,b]);for(let i=all.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[all[i],all[j]]=[all[j],all[i]];}
  hand=all.splice(0,7);cpu=all.splice(0,7);pool=all;chain=[];sel=-1;passes=0;ends=null;
  const hd=(h)=>Math.max(-1,...h.map(d=>d[0]===d[1]?d[0]:-1));turn=hd(cpu)>hd(hand)?'cpu':'you';msg=turn==='you'?'Empiezas tú: pon cualquier ficha':'Empieza la máquina';cpuT=0.9;state='play';}
function reset(){ps=0;cs=0;newRound();}
function L(){return chain.length?chain[0][0]:null;}function R(){return chain.length?chain[chain.length-1][1]:null;}
function fits(d){if(!chain.length)return ['R'];const o=[];if(d[0]===L()||d[1]===L())o.push('L');if(d[0]===R()||d[1]===R())o.push('R');return o;}
function place(d,side){if(!chain.length){chain.push([d[0],d[1]]);}else if(side==='L'){chain.unshift(d[1]===L()?[d[0],d[1]]:[d[1],d[0]]);}else{chain.push(d[0]===R()?[d[0],d[1]]:[d[1],d[0]]);}K.tone(side==='L'?520:620,0.06,'square',0.1);K.noise(0.05,0.15,2000);passes=0;}
function pips(h){return h.reduce((a,d)=>a+d[0]+d[1],0);}
function endRound(who){let pts,w;if(who==='block'){const a=pips(hand),b=pips(cpu);w=a<=b?'you':'cpu';pts=a+b;msg='¡Cierre! ';}else{w=who;pts=pips(w==='you'?cpu:hand);msg='';}
  if(w==='you'){ps+=pts;msg+='Ganas la mano: +'+pts;K.sfx('win');}else{cs+=pts;msg+='La máquina gana la mano: +'+pts;K.sfx('lose');}state='round';
  if(ps>=50||cs>=50){state='over';const win=ps>=50;const b=K.best('domino-wins',(K.load('domino-w',0)+(win?1:0)));if(win)K.save('domino-w',(K.load('domino-w',0))+1);
    setTimeout(()=>K.menu({big:win?'🏆':'🁫',title:win?'¡Has ganado la partida!':'Gana la máquina',text:'Tú '+ps+' · Máquina '+cs+'<br>Partidas ganadas: '+K.load('domino-w',0),btn:'↻ Nueva partida',onPlay:reset}),900);}}
function afterMove(who){const h=who==='you'?hand:cpu;if(!h.length){endRound(who);return;}turn=who==='you'?'cpu':'you';cpuT=0.8;}
function canPlay(h){return h.some(d=>fits(d).length);}
function youPlay(i,side){const d=hand[i],f=fits(d);if(!f.length){K.tone(150,0.1,'sawtooth',0.08);return;}if(f.length===2&&!side&&L()!==R()){sel=i;msg='¿En qué extremo? Toca ◀ o ▶';return;}
  place(d,side||f[0]);hand.splice(i,1);sel=-1;msg='';afterMove('you');}
function youDraw(){if(canPlay(hand))return;if(pool.length){hand.push(pool.pop());K.tone(400,0.05,'triangle',0.1);msg='Robas del pozo';}else{passes++;msg='Pasas';if(passes>=2){endRound('block');return;}turn='cpu';cpuT=0.8;}}
function cpuMove(){const opts=[];cpu.forEach((d,i)=>fits(d).forEach(s=>opts.push({i,s,v:d[0]+d[1]+(d[0]===d[1]?3:0)})));
  if(opts.length){opts.sort((a,b)=>b.v-a.v);const o=opts[0];place(cpu[o.i],o.s);cpu.splice(o.i,1);afterMove('cpu');return;}
  if(pool.length){cpu.push(pool.pop());K.tone(300,0.05,'triangle',0.08);cpuT=0.4;return;}passes++;msg='La máquina pasa';if(passes>=2){endRound('block');return;}turn='you';}
cv.addEventListener('pointerdown',e=>{if(!K.playing)return;const p=K.pos(e);for(let i=B.length-1;i>=0;i--){const b=B[i];if(p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h){b.fn();return;}}});
K.on('Space',()=>{if(!K.playing)return;if(state==='round')newRound();else if(state==='play'&&turn==='you')youDraw();});
function pipDots(x,y,s,n){const P={0:[],1:[[.5,.5]],2:[[.25,.25],[.75,.75]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.25,.25],[.75,.25],[.25,.75],[.75,.75]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]],6:[[.25,.22],[.75,.22],[.25,.5],[.75,.5],[.25,.78],[.75,.78]]};
  const cols=['#000','#e0244d','#1f6fff','#14a05a','#c2410c','#7c3aed','#0f766e'];ctx.fillStyle=cols[n];P[n].forEach(q=>{ctx.beginPath();ctx.arc(x+q[0]*s,y+q[1]*s,s*0.09,0,7);ctx.fill();});}
function tile(x,y,s,d,vert,hi,dim){const w=vert?s:s*2,h=vert?s*2:s;ctx.save();ctx.globalAlpha=dim?0.45:1;ctx.shadowColor='rgba(0,0,0,.4)';ctx.shadowBlur=6;ctx.shadowOffsetY=3;ctx.fillStyle='#fbf6ea';K.rr(ctx,x,y,w,h,s*0.15);ctx.fill();ctx.restore();ctx.globalAlpha=dim?0.45:1;
  ctx.strokeStyle=hi?'#ffd23f':'#9b8f78';ctx.lineWidth=hi?4:1.2;K.rr(ctx,x,y,w,h,s*0.15);ctx.stroke();ctx.strokeStyle='#9b8f78';ctx.lineWidth=1.5;ctx.beginPath();if(vert){ctx.moveTo(x+4,y+s);ctx.lineTo(x+s-4,y+s);}else{ctx.moveTo(x+s,y+4);ctx.lineTo(x+s,y+s-4);}ctx.stroke();
  pipDots(x,y,s,d[0]);if(vert)pipDots(x,y+s,s,d[1]);else pipDots(x+s,y,s,d[1]);ctx.globalAlpha=1;}
function button(x,y,w,h,l,fn,col){B.push({x,y,w,h,fn});ctx.fillStyle=col;K.rr(ctx,x,y,w,h,14);ctx.fill();K.text(ctx,l,x+w/2,y+h/2,20,'#fff');}
function draw(){K.base();B=[];const g=ctx.createLinearGradient(0,0,0,640);g.addColorStop(0,'#7a4a24');g.addColorStop(1,'#4a2a12');ctx.fillStyle=g;ctx.fillRect(0,0,960,640);
  ctx.fillStyle='#1e6b46';K.rr(ctx,20,90,920,330,24);ctx.fill();ctx.strokeStyle='#c9a15a';ctx.lineWidth=6;K.rr(ctx,20,90,920,330,24);ctx.stroke();if(!hand)return;
  // máquina
  for(let i=0;i<cpu.length;i++){ctx.fillStyle='#fbf6ea';K.rr(ctx,480-cpu.length*19+i*38,18,32,58,6);ctx.fill();ctx.fillStyle='#c9a15a';ctx.fillRect(480-cpu.length*19+i*38+6,46,20,3);}
  K.text(ctx,'Máquina '+cs,40,40,22,'#ffd23f','left');K.text(ctx,'Tú '+ps,40,70,22,'#7dffb0','left');K.text(ctx,'Pozo: '+pool.length,920,40,20,'#fff','right');K.text(ctx,'a 50 puntos',920,70,16,'rgba(255,255,255,.7)','right','Nunito,sans-serif');
  // cadena en serpiente (filas de izquierda a derecha y vuelta)
  const n=chain.length;const s=n>16?24:n>10?30:36;const perRow=Math.floor(860/(s*2+4));const rows=Math.ceil(n/perRow)||1;let y0=255-rows*(s+14)/2;
  chain.forEach((d,i)=>{const r=Math.floor(i/perRow),k=i%perRow,rev=r%2===1,cnt=Math.min(perRow,n-r*perRow);const wid=cnt*(s*2+4);const xs=480-wid/2;const x=rev?xs+wid-(k+1)*(s*2+4):xs+k*(s*2+4);tile(x,y0+r*(s+14),s,rev?[d[1],d[0]]:d,false,false,false);});
  if(sel>=0){button(40,230,70,60,'◀',()=>youPlay(sel,'L'),'#2f9bff');button(850,230,70,60,'▶',()=>youPlay(sel,'R'),'#2f9bff');K.text(ctx,'izq.: '+L()+' · der.: '+R(),480,400,16,'#fff','center','Nunito,sans-serif');}
  K.text(ctx,msg||(turn==='you'?'Tu turno':'Piensa la máquina…'),480,450,24,'#fff');
  const s2=Math.min(46,840/(hand.length*1.1+1));hand.forEach((d,i)=>{const x=480-hand.length*s2*1.1/2+i*s2*1.1,y=490;const ok=state==='play'&&turn==='you'&&fits(d).length>0;tile(x,y,s2,d,true,sel===i,state==='play'&&turn==='you'&&!ok);if(state==='play'&&turn==='you')B.push({x,y,w:s2,h:s2*2,fn:()=>youPlay(i)});});
  if(state==='play'&&turn==='you'&&!canPlay(hand))button(780,560,160,56,pool.length?'Robar (Espacio)':'Pasar',youDraw,'#e2493b');
  if(state==='round')button(380,560,200,56,'Siguiente mano',newRound,'#22b35a');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing&&turn==='cpu'){cpuT-=dt;if(cpuT<=0){cpuT=0.6;cpuMove();}}K.stepParts(dt,200);draw();});
K.menu({big:'🁫',title:'Dominó',text:'Coloca fichas cuyo número coincida con uno de los extremos de la mesa. Si no puedes, roba del pozo. Gana la mano quien se quede sin fichas y suma los puntos del rival. Partida a 50.',onPlay:reset,hint:'Toca una ficha para jugarla · Espacio: robar / siguiente mano'});
window.__g={get state(){return state;},get turn(){return turn;},get hand(){return hand;},get chain(){return chain;},fits,youPlay,youDraw,get score(){return [ps,cs];}};
})();
