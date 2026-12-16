// Saca el Coche — desliza los vehículos para liberar la salida (puzles generados y resolubles). Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,820);
const N=6,S=84,X0=48,Y0=190,COLS=['#ff1744','#2979ff','#00c853','#ffab00','#aa00ff','#00b8d4','#ff6d00','#6d4c41','#c51162','#64dd17','#304ffe','#ffd600','#00bfa5'];
let cars,moves,best,lvl=K.load('saca-lv',0),state='menu',t=0,drag=null,exitT=0;
function grid(cs){const g=[];for(let r=0;r<N;r++)g.push(new Array(N).fill(-1));cs.forEach((c,i)=>{for(let k=0;k<c.len;k++){const r=c.h?c.r:c.r+k,cc=c.h?c.c+k:c.c;g[r][cc]=i;}});return g;}
function canMove(cs,i,d){const c=cs[i],g=grid(cs);if(c.h){const nc=d>0?c.c+c.len:c.c-1;return nc>=0&&nc<N&&g[c.r][nc]<0;}else{const nr=d>0?c.r+c.len:c.r-1;return nr>=0&&nr<N&&g[nr][c.c]<0;}}
function key(cs){return cs.map(c=>c.h?c.c:c.r).join(',');}
function solve(cs0,limit){const meta=cs0.map(c=>[c.h,c.len,c.h?c.r:c.c]);const st0=cs0.map(c=>c.h?c.c:c.r);const seen=new Set([st0.join(',')]);let q=[st0],d=0;const g=new Int8Array(36);
  while(q.length&&d<=limit){const nq=[];for(const st of q){if(st[0]===4)return d;g.fill(-1);for(let i=0;i<st.length;i++){const [h,len,fix]=meta[i];for(let k=0;k<len;k++){const r=h?fix:st[i]+k,c=h?st[i]+k:fix;g[r*6+c]=i;}}
    for(let i=0;i<st.length;i++){const [h,len,fix]=meta[i];for(const dd of [-1,1]){const np=dd>0?st[i]+len:st[i]-1;if(np<0||np>5)continue;const cell=h?fix*6+np:np*6+fix;if(g[cell]>=0)continue;const n=st.slice();n[i]+=dd;const k=n.join(',');if(!seen.has(k)){seen.add(k);nq.push(n);}}}}
    q=nq;d++;if(seen.size>40000)return -1;}return -1;}
function generate(minMoves){for(let tries=0;tries<120;tries++){const cs=[{r:2,c:K.ri(0,2),len:2,h:true}];let g=grid(cs);const want=9+Math.min(4,Math.floor(minMoves/4));for(let a=0;a<200&&cs.length<want;a++){const h=Math.random()<0.5,len=Math.random()<0.25?3:2,r=K.ri(0,h?5:N-len),c=K.ri(0,h?N-len:5);if(h&&r===2)continue;let ok=true;for(let k=0;k<len;k++){const rr=h?r:r+k,cc=h?c+k:c;if(g[rr][cc]>=0)ok=false;}if(ok){cs.push({r,c,len,h});g=grid(cs);}}
    const sol=solve(cs,40);if(sol>=minMoves)return {cs,sol};}
  const cs=[{r:2,c:0,len:2,h:true},{r:1,c:3,len:3,h:false},{r:3,c:4,len:2,h:false}];return {cs,sol:solve(cs,20)};}
function load(n){lvl=n;const g=generate(Math.min(4+n*2,16));cars=g.cs;best=g.sol;moves=0;state='play';exitT=0;}
function cellAt(p){return [Math.floor((p.y-Y0)/S),Math.floor((p.x-X0)/S)];}
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play')return;const p=K.pos(e),[r,c]=cellAt(p);if(r<0||r>=N||c<0||c>=N)return;const i=grid(cars)[r][c];if(i>=0)drag={i,p,moved:0,start:cars[i].h?cars[i].c:cars[i].r};});
window.addEventListener('pointermove',e=>{if(!drag)return;const p=K.pos(e),c=cars[drag.i];const delta=Math.round(((c.h?p.x-drag.p.x:p.y-drag.p.y))/S);const target=drag.start+delta;let cur=c.h?c.c:c.r;while(cur!==target){const d=target>cur?1:-1;if(!canMove(cars,drag.i,d))break;if(c.h)c.c+=d;else c.r+=d;cur+=d;K.tone(500,0.02,'triangle',0.06);}});
window.addEventListener('pointerup',()=>{if(!drag)return;const c=cars[drag.i];moves+=Math.abs((c.h?c.c:c.r)-drag.start);drag=null;if(cars[0].c===4&&state==='play'){state='exit';K.sfx('win');}});
function vehicle(c,i){const x=X0+c.c*S+5,y=Y0+c.r*S+5,w=(c.h?c.len*S:S)-10,h=(c.h?S:c.len*S)-10;const ex=i===0&&state==='exit'?exitT*600:0;ctx.fillStyle='rgba(0,0,0,.3)';K.rr(ctx,x+4+ex,y+6,w,h,14);ctx.fill();ctx.fillStyle=i===0?'#ff1744':COLS[1+(i%(COLS.length-1))];K.rr(ctx,x+ex,y,w,h,14);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.25)';K.rr(ctx,x+ex+6,y+6,w-12,(c.h?h*0.35:h*0.2),8);ctx.fill();ctx.fillStyle='rgba(20,30,60,.55)';if(c.h){ctx.fillRect(x+ex+w*0.6,y+10,w*0.16,h-20);ctx.fillRect(x+ex+w*0.15,y+10,w*0.12,h-20);}else{ctx.fillRect(x+10,y+h*0.6,w-20,h*0.14);ctx.fillRect(x+10,y+h*0.16,w-20,h*0.1);}if(i===0)K.text(ctx,'★',x+ex+w/2,y+h/2,30,'#fff');if(drag&&drag.i===i){ctx.strokeStyle='#fff';ctx.lineWidth=4;K.rr(ctx,x,y,w,h,14);ctx.stroke();}}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,820);g.addColorStop(0,'#ffecb3');g.addColorStop(1,'#ffcc80');ctx.fillStyle=g;ctx.fillRect(0,0,600,820);if(!cars)return;
  K.text(ctx,'Nivel '+(lvl+1),40,50,34,'#e65100','left');K.text(ctx,'Pasos: '+moves,560,40,22,'#6d4c41','right');K.text(ctx,'Mínimo posible: '+best,560,72,18,'#8d6e63','right','Nunito,sans-serif');K.text(ctx,'Saca el coche rojo ★ por la salida →',300,140,22,'#bf360c');
  ctx.fillStyle='#5d4037';K.rr(ctx,X0-16,Y0-16,N*S+32,N*S+32,20);ctx.fill();ctx.fillStyle='#8d6e63';ctx.fillRect(X0,Y0,N*S,N*S);ctx.strokeStyle='rgba(0,0,0,.15)';ctx.lineWidth=2;for(let i=1;i<N;i++){ctx.beginPath();ctx.moveTo(X0+i*S,Y0);ctx.lineTo(X0+i*S,Y0+N*S);ctx.moveTo(X0,Y0+i*S);ctx.lineTo(X0+N*S,Y0+i*S);ctx.stroke();}
  ctx.fillStyle='#8d6e63';ctx.fillRect(X0+N*S,Y0+2*S+4,24,S-8);K.text(ctx,'SALIDA',X0+N*S+2,Y0+2*S-14,14,'#bf360c','center','Nunito,sans-serif');ctx.save();ctx.beginPath();ctx.rect(0,0,600,820);ctx.clip();cars.forEach(vehicle);ctx.restore();
  K.text(ctx,'Arrastra cada vehículo en su dirección',300,Y0+N*S+50,18,'#6d4c41','center','Nunito,sans-serif');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='exit'){exitT+=dt;if(exitT>0.8){state='won';const st=moves<=best?3:moves<=best*1.5?2:1;lvl+1>K.load('saca-lv',0)&&K.save('saca-lv',lvl+1);K.burst(560,Y0+2.5*S,40,['#ffd23f','#ff1744','#fff'],260,0.8,6);
  K.menu({big:'⭐'.repeat(st),title:'¡Salida libre!',text:'Nivel '+(lvl+1)+' en '+moves+' pasos (mínimo posible: '+best+')',btn:'▶ Nivel '+(lvl+2),onPlay:()=>load(lvl+1)});}}K.stepParts(dt,200);draw();});
load(lvl);state='menu';K.menu({big:'🚗',title:'Saca el Coche',text:'El coche rojo está atrapado en el aparcamiento. Desliza los demás vehículos (solo pueden moverse hacia delante o hacia atrás) hasta abrirle camino hacia la salida de la derecha. Cada nivel se genera al azar y siempre tiene solución.',onPlay:()=>{state='play';},btn:lvl?'▶ Seguir (nivel '+(lvl+1)+')':'▶ Jugar',hint:'Arrastra los vehículos con el ratón o el dedo'});
window.__g={get state(){return state;},get cars(){return cars;},get best(){return best;},solve,load,set state(v){state=v;}};
})();
