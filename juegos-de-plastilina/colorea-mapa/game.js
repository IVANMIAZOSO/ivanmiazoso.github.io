// Colorea el Mapa — pinta cada región para que ninguna toque a otra del mismo color. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const COL=['#ff5d8f','#4cc9f0','#ffd23f','#7bd389'],G=8,S=64,X0=44,Y0=170;
let state='menu',t=0,reg,cell,paint,sel,level,nreg,moves;
function gen(){nreg=Math.min(16,6+level*2);cell=Array(G*G).fill(-1);const seeds=[];for(let i=0;i<nreg;i++){let c;do c=K.ri(0,G*G-1);while(cell[c]>=0);cell[c]=i;seeds.push(c);}
  let changed=true;while(changed){changed=false;const order=[...Array(G*G).keys()].sort(()=>Math.random()-.5);for(const c of order){if(cell[c]>=0)continue;const nb=nbs(c).filter(n=>cell[n]>=0);if(nb.length){cell[c]=cell[nb[K.ri(0,nb.length-1)]];changed=true;}}}
  reg=[];for(let i=0;i<nreg;i++)reg.push(new Set());for(let c=0;c<G*G;c++)nbs(c).forEach(n=>{if(cell[n]!==cell[c])reg[cell[c]].add(cell[n]);});paint=Array(nreg).fill(-1);moves=0;}
function nbs(c){const x=c%G,y=Math.floor(c/G),o=[];if(x>0)o.push(c-1);if(x<G-1)o.push(c+1);if(y>0)o.push(c-G);if(y<G-1)o.push(c+G);return o;}
function reset(){level=1;sel=0;gen();state='play';}
const bad=r=>paint[r]>=0&&[...reg[r]].some(n=>paint[n]===paint[r]);
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);if(p.y>720&&p.y<800){const i=Math.floor((p.x-60)/120);if(i>=0&&i<4){sel=i;K.sfx('click');}return;}const x=Math.floor((p.x-X0)/S),y=Math.floor((p.y-Y0)/S);if(x<0||y<0||x>=G||y>=G)return;const r=cell[y*G+x];paint[r]=paint[r]===sel?-1:sel;moves++;K.tone(300+sel*80,.05,'triangle',.08);
  if(paint.every(v=>v>=0)&&!paint.some((v,i)=>bad(i))){K.sfx('win');K.burst(300,420,30,COL,220,.7,6);level++;setTimeout(gen,900);}});
function draw(){K.base();ctx.fillStyle='#fff8e7';ctx.fillRect(0,0,600,860);if(!cell)return;K.text(ctx,'Mapa '+level+' · '+nreg+' regiones',300,60,30,'#3a2e39');K.text(ctx,'Ninguna región junto a otra del mismo color',300,110,17,'#6c5f6b');
  for(let c=0;c<G*G;c++){const x=X0+(c%G)*S,y=Y0+Math.floor(c/G)*S,r=cell[c];ctx.fillStyle=paint[r]>=0?COL[paint[r]]:'#e9e3d6';ctx.fillRect(x,y,S,S);if(bad(r)){ctx.fillStyle='rgba(0,0,0,'+(.12+.08*Math.sin(t*8))+')';ctx.fillRect(x,y,S,S);}}
  ctx.strokeStyle='#3a2e39';ctx.lineWidth=4;ctx.lineCap='round';for(let c=0;c<G*G;c++){const x=X0+(c%G)*S,y=Y0+Math.floor(c/G)*S;if(c%G<G-1&&cell[c+1]!==cell[c]){ctx.beginPath();ctx.moveTo(x+S,y);ctx.lineTo(x+S,y+S);ctx.stroke();}if(c<G*(G-1)&&cell[c+G]!==cell[c]){ctx.beginPath();ctx.moveTo(x,y+S);ctx.lineTo(x+S,y+S);ctx.stroke();}}ctx.strokeRect(X0,Y0,G*S,G*S);
  COL.forEach((c,i)=>{const x=60+i*120;ctx.fillStyle=c;ctx.beginPath();ctx.arc(x+60,760,sel===i?36:28,0,7);ctx.fill();if(sel===i){ctx.strokeStyle='#3a2e39';ctx.lineWidth=4;ctx.stroke();}});K.text(ctx,'Elige color y toca una región',300,830,17,'#3a2e39');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,300);draw();});
K.menu({big:'🗺️',title:'Colorea el Mapa',text:'Pinta todas las regiones del mapa con cuatro colores sin que dos regiones vecinas tengan el mismo color. Elige un color abajo y toca una región; tócala otra vez para borrarla. Siempre hay solución.',onPlay:reset,hint:'Elige color y toca'});
window.__g={get state(){return state;},get level(){return level;},get paint(){return paint;}};
})();
