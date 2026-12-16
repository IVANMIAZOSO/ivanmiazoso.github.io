// Mahjong Solitario — fichas en capas, retira parejas libres. Código propio (siempre resoluble).
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,640,760);
const SYM=['🐉','🀄','🌸','🎋','🍑','🐼','🏮','🌙','⭐','🍵','🐟','🦋','🍄','🔔','🎐','🐯','🌊','🍙','🪁'];
const TW=62,TH=78,OX=72,OY=150;
let tiles,sel=null,state='menu',t=0,score=0,hint=null,time=0,shuf=0,pairs=0;
function layout(){const P=[];for(let y=0;y<6;y++)for(let x=0;x<8;x++)P.push({x,y,z:0});for(let y=1;y<5;y++)for(let x=1;x<7;x++)P.push({x,y,z:1});for(let y=2;y<4;y++)for(let x=3;x<5;x++)P.push({x,y,z:2});return P;}
function key(x,y,z){return x+','+y+','+z;}
function freeIn(set,p){if(set.has(key(p.x,p.y,p.z+1)))return false;return !set.has(key(p.x-1,p.y,p.z))||!set.has(key(p.x+1,p.y,p.z));}
function assign(pos){for(let tries=0;tries<200;tries++){const set=new Set(pos.map(p=>key(p.x,p.y,p.z)));const rem=pos.slice();const out=[];let ok=true;
  const pool=[];for(let i=0;i<pos.length/2;i++)pool.push(SYM[Math.floor(i/2)%SYM.length]);for(let i=pool.length-1;i>0;i--){const j=K.ri(0,i);[pool[i],pool[j]]=[pool[j],pool[i]];}
  while(rem.length){const fr=rem.filter(p=>freeIn(set,p));if(fr.length<2){ok=false;break;}const a=fr.splice(K.ri(0,fr.length-1),1)[0],b=fr[K.ri(0,fr.length-1)];const s=pool.pop();
    [a,b].forEach(p=>{out.push({x:p.x,y:p.y,z:p.z,s});set.delete(key(p.x,p.y,p.z));rem.splice(rem.indexOf(p),1);});}
  if(ok)return out;}return null;}
function reset(){tiles=assign(layout());sel=null;state='play';score=0;hint=null;time=0;shuf=0;pairs=tiles.length/2;}
function curSet(){return new Set(tiles.map(p=>key(p.x,p.y,p.z)));}
function isFree(p){return freeIn(curSet(),p);}
function findPair(){const s=curSet();const fr=tiles.filter(p=>freeIn(s,p));for(let i=0;i<fr.length;i++)for(let j=i+1;j<fr.length;j++)if(fr[i].s===fr[j].s)return[fr[i],fr[j]];return null;}
function reshuffle(){const pos=tiles.map(p=>({x:p.x,y:p.y,z:p.z}));const nt=assign(pos);if(nt){tiles=nt;shuf++;K.sfx('power');}}
function scr(p){return{x:OX+p.x*TW-p.z*6,y:OY+p.y*TH-p.z*8};}
function tap(p){const order=tiles.slice().sort((a,b)=>b.z-a.z);for(const tl of order){const s=scr(tl);if(p.x>=s.x&&p.x<=s.x+TW&&p.y>=s.y&&p.y<=s.y+TH){
    if(!isFree(tl)){K.tone(150,0.08,'square',0.05);return;}
    if(sel===tl){sel=null;return;}if(sel&&sel.s===tl.s){const s1=scr(sel);tiles.splice(tiles.indexOf(sel),1);tiles.splice(tiles.indexOf(tl),1);sel=null;hint=null;score+=10;K.sfx('coin');K.burst(s.x+TW/2,s.y+TH/2,16,['#ffd23f','#ff5a5f'],200,0.6,6);K.burst(s1.x+TW/2,s1.y+TH/2,16,['#00d1ff','#fff'],200,0.6,6);
      if(!tiles.length){state='over';const r=K.best('mahjong-t',Math.round(time),true);K.sfx('win');setTimeout(()=>K.menu({big:'🀄',title:'¡Tablero despejado!',text:'Tiempo: '+Math.round(time)+' s'+(r.record?' · ¡Récord!':' · Mejor: '+r.best+' s')+'<br>Barajadas: '+shuf,btn:'↻ Otro tablero',onPlay:reset}),700);}
      else if(!findPair()){reshuffle();}return;}
    sel=tl;K.sfx('click');return;}}
  if(p.y>690){if(p.x<320){hint=findPair();K.tone(700,0.1,'sine',0.1);}else reshuffle();}}
cv.addEventListener('pointerdown',e=>{if(K.playing&&state==='play')tap(K.pos(e));});
K.on('KeyH',()=>{if(state==='play')hint=findPair();});
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,760);g.addColorStop(0,'#ff5a5f');g.addColorStop(1,'#ffb347');ctx.fillStyle=g;ctx.fillRect(0,0,640,760);
  ctx.fillStyle='rgba(255,255,255,.15)';for(let y=0;y<760;y+=18)for(let x=(y/18)%2*9;x<640;x+=18){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
  if(!tiles)return;K.text(ctx,'Fichas: '+tiles.length+' · '+Math.floor(time)+' s',320,40,28,'#fff');
  const s=curSet();const order=tiles.slice().sort((a,b)=>a.z-b.z||a.y-b.y||b.x-a.x);
  for(const tl of order){const p=scr(tl),fr=freeIn(s,tl),hi=sel===tl||(hint&&hint.includes(tl)&&Math.sin(t*8)>0);
    ctx.fillStyle='#b0742f';K.rr(ctx,p.x+5,p.y+6,TW-2,TH-2,8);ctx.fill();ctx.fillStyle=hi?'#fff59d':fr?'#fffaf0':'#e8dcc6';K.rr(ctx,p.x,p.y,TW-2,TH-2,8);ctx.fill();ctx.strokeStyle=hi?'#00b3ff':'#111';ctx.lineWidth=hi?4:2;ctx.stroke();
    ctx.font='38px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.globalAlpha=fr?1:0.7;ctx.fillText(tl.s,p.x+TW/2-1,p.y+TH/2);ctx.globalAlpha=1;}
  [['💡 Pista',160],['🔀 Barajar',480]].forEach(([l,x])=>{ctx.fillStyle='#fff';K.rr(ctx,x-120,700,240,46,14);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.stroke();K.text(ctx,l,x,723,22,'#111');});K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)time+=dt;K.stepParts(dt,300);draw();});
K.menu({big:'🀄',title:'Mahjong Solitario',text:'Retira las fichas por parejas iguales. Solo se pueden coger las fichas libres: las que no tienen nada encima y tienen libre el lado izquierdo o el derecho. Cada tablero tiene solución.',onPlay:reset,hint:'Toca dos fichas iguales · H pista'});
window.__g={get state(){return state;},get tiles(){return tiles;},findPair,tap,scr};
})();
