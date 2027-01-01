// Conecta Parejas — une fichas iguales con un camino de 3 tramos como máximo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,640);
const SYM=['🐶','🐱','🐸','🐵','🦊','🐷','🐮','🐔','🐧','🐙','🦄','🐝','🐞','🐢','🦀','🐳','🍎','🍉'];
const CO=12,RO=8,S=64,OX=96,OY=60;
let g,sel=null,state='menu',t=0,level=1,timeLeft=0,path=null,pt=0,score=0,shuf=3;
function reset(){level=1;score=0;shuf=3;build();state='play';}
function build(){const n=CO*RO;const pool=[];const kinds=Math.min(SYM.length,8+level*2);for(let i=0;i<n/2;i++){const s=SYM[i%kinds];pool.push(s,s);}for(let i=pool.length-1;i>0;i--){const j=K.ri(0,i);[pool[i],pool[j]]=[pool[j],pool[i]];}
  g=[];for(let y=0;y<RO+2;y++){g.push([]);for(let x=0;x<CO+2;x++)g[y].push(x>0&&y>0&&x<=CO&&y<=RO?pool.pop():null);}timeLeft=200-level*15;sel=null;if(!anyMove())shuffle();}
function route(a,b){if(g[a.y][a.x]!==g[b.y][b.x]||(a.x===b.x&&a.y===b.y))return null;const W=CO+2,H=RO+2;const D=[[1,0],[-1,0],[0,1],[0,-1]];
  const best={};const q=[];for(let d=0;d<4;d++){q.push({x:a.x,y:a.y,d,turns:0,prev:null});}
  while(q.length){const c=q.shift();const nx=c.x+D[c.d][0],ny=c.y+D[c.d][1];if(nx<0||ny<0||nx>=W||ny>=H)continue;
    const node={x:nx,y:ny,d:c.d,turns:c.turns,prev:c};if(nx===b.x&&ny===b.y){const pts=[];let k=node;while(k){pts.unshift([k.x,k.y]);k=k.prev;}return pts;}
    if(g[ny][nx])continue;const kk=nx+','+ny+','+c.d;if(best[kk]!=null&&best[kk]<=c.turns)continue;best[kk]=c.turns;
    for(let d=0;d<4;d++){const tt=c.turns+(d===c.d?0:1);if(tt>2)continue;if(d===c.d)q.unshift({x:nx,y:ny,d,turns:tt,prev:node});else q.push({x:nx,y:ny,d,turns:tt,prev:node});}}
  return null;}
function cells(){const o=[];for(let y=1;y<=RO;y++)for(let x=1;x<=CO;x++)if(g[y][x])o.push({x,y});return o;}
function anyMove(){const c=cells();for(let i=0;i<c.length;i++)for(let j=i+1;j<c.length;j++)if(g[c[i].y][c[i].x]===g[c[j].y][c[j].x]&&route(c[i],c[j]))return[c[i],c[j]];return null;}
function shuffle(){const c=cells();const v=c.map(p=>g[p.y][p.x]);for(let k=0;k<50;k++){for(let i=v.length-1;i>0;i--){const j=K.ri(0,i);[v[i],v[j]]=[v[j],v[i]];}c.forEach((p,i)=>g[p.y][p.x]=v[i]);if(!c.length||anyMove())break;}}
function tap(p){if(p.y>600){if(p.x<480){const m=anyMove();if(m){sel=null;path={pts:[[m[0].x,m[0].y],[m[1].x,m[1].y]],hint:true};pt=0.8;timeLeft-=5;}}else if(shuf>0){shuf--;shuffle();K.sfx('power');}return;}
  const x=Math.floor((p.x-OX)/S)+1,y=Math.floor((p.y-OY)/S)+1;if(x<1||y<1||x>CO||y>RO||!g[y][x])return;
  if(!sel){sel={x,y};K.sfx('click');return;}if(sel.x===x&&sel.y===y){sel=null;return;}
  const r=route(sel,{x,y});if(r){path={pts:r};pt=0.35;g[sel.y][sel.x]=null;g[y][x]=null;sel=null;score+=10+level;timeLeft=Math.min(timeLeft+2,300);K.sfx('coin');K.burst(OX+(x-0.5)*S,OY+(y-0.5)*S,14,['#ffd23f','#ff5a5f'],200,0.5,6);
    if(!cells().length){level++;K.sfx('win');score+=Math.round(timeLeft);build();}else if(!anyMove())shuffle();}
  else{sel={x,y};K.tone(160,0.08,'square',0.05);}}
cv.addEventListener('pointerdown',e=>{if(K.playing&&state==='play')tap(K.pos(e));});
function over(){state='over';const r=K.best('onet',score);K.sfx('lose');K.menu({big:'⏰',title:'¡Se acabó el tiempo!',text:'Nivel '+level+' · Puntos: '+score+(r.record?' · ¡Récord!':' · Mejor: '+r.best),btn:'↻ Jugar otra vez',onPlay:reset});}
function draw(){K.base();ctx.fillStyle='#7b2ff7';ctx.fillRect(0,0,960,640);ctx.fillStyle='rgba(255,255,255,.1)';for(let y=0;y<640;y+=20)for(let x=(y/20)%2*10;x<960;x+=20){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
  if(!g)return;K.text(ctx,'Nivel '+level+' · '+score+' pts',200,30,26,'#ffd23f');
  ctx.fillStyle='rgba(0,0,0,.3)';K.rr(ctx,420,18,440,22,11);ctx.fill();ctx.fillStyle=timeLeft<30?'#ff5a5f':'#3dff8b';K.rr(ctx,420,18,440*Math.max(0,timeLeft)/(200-level*15),22,11);ctx.fill();
  for(let y=1;y<=RO;y++)for(let x=1;x<=CO;x++){const s=g[y][x];if(!s)continue;const px=OX+(x-1)*S,py=OY+(y-1)*S,hi=sel&&sel.x===x&&sel.y===y;
    ctx.fillStyle='#2a0a55';K.rr(ctx,px+4,py+5,S-6,S-6,10);ctx.fill();ctx.fillStyle=hi?'#fff59d':'#fff';K.rr(ctx,px+2,py+2,S-6,S-6,10);ctx.fill();ctx.strokeStyle=hi?'#00d1ff':'#111';ctx.lineWidth=hi?4:2;ctx.stroke();
    ctx.font='38px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,px+S/2-1,py+S/2+1);}
  if(path&&pt>0){ctx.strokeStyle=path.hint?'#00d1ff':'#ffd23f';ctx.lineWidth=6;ctx.lineJoin='round';ctx.beginPath();path.pts.forEach(([x,y],i)=>{const px=OX+(x-0.5)*S,py=OY+(y-0.5)*S;i?ctx.lineTo(px,py):ctx.moveTo(px,py);});ctx.stroke();}
  [['💡 Pista (−5 s)',240],['🔀 Barajar ('+shuf+')',720]].forEach(([l,x])=>{ctx.fillStyle='#fff';K.rr(ctx,x-130,592,260,42,14);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.stroke();K.text(ctx,l,x,613,20,'#111');});
  K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(pt>0)pt-=dt;if(state==='play'&&K.playing){timeLeft-=dt;if(timeLeft<=0)over();}K.stepParts(dt,300);draw();});
K.menu({big:'🐼',title:'Conecta Parejas',text:'Une dos animales iguales con una línea de tres tramos como máximo que no atraviese otras fichas. La línea puede pasar por fuera del tablero. Limpia el tablero antes de que se acabe el tiempo.',onPlay:reset,hint:'Toca dos fichas iguales'});
window.__g={get state(){return state;},get level(){return level;},anyMove,route,get g(){return g;},tap};
})();
