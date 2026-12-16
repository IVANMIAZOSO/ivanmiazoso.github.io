// Camino Numerado — une los números en orden pasando por todas las casillas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let N,num,path,state='menu',t=0,lvl=1,win=0,t0=0,el=0;const OY=190;
function ham(n){const tot=n*n;for(let tr=0;tr<200;tr++){const vis=Array(tot).fill(false);const p=[K.ri(0,tot-1)];vis[p[0]]=true;
  const nb=i=>{const r=Math.floor(i/n),c=i%n,o=[];if(r>0)o.push(i-n);if(r<n-1)o.push(i+n);if(c>0)o.push(i-1);if(c<n-1)o.push(i+1);return o;};
  while(p.length<tot){const cur=p[p.length-1];const opts=nb(cur).filter(j=>!vis[j]);if(!opts.length)break;opts.sort((a,b)=>nb(a).filter(j=>!vis[j]).length-nb(b).filter(j=>!vis[j]).length+(Math.random()-.5)*0.6);const nx=opts[0];vis[nx]=true;p.push(nx);}
  if(p.length===tot)return p;}return null;}
function reset(){N=Math.min(8,3+lvl);const p=ham(N);num={};const k=Math.max(4,Math.round(N*N/4));const idx=[0,N*N-1];while(idx.length<k){const v=K.ri(1,N*N-2);if(!idx.includes(v))idx.push(v);}idx.sort((a,b)=>a-b);idx.forEach((v,i)=>num[p[v]]=i+1);
  const start=p[0];path=[start];win=0;t0=performance.now();state='play';}
const S=()=>Math.floor(540/N),OX=()=>(600-S()*N)/2;
function cell(x,y){const s=S(),c=Math.floor((x-OX())/s),r=Math.floor((y-OY)/s);return r<0||c<0||r>=N||c>=N?-1:r*N+c;}
function nextNum(){let k=1;for(const i of path)if(num[i]===k)k++;return k;}
function step(i){if(win||i<0)return;const last=path[path.length-1];const pi=path.indexOf(i);if(pi>=0){if(pi<path.length-1){path=path.slice(0,pi+1);K.tone(300,0.04,'sine',0.05);}return;}
  const r1=Math.floor(last/N),c1=last%N,r2=Math.floor(i/N),c2=i%N;if(Math.abs(r1-r2)+Math.abs(c1-c2)!==1)return;if(num[i]&&num[i]!==nextNum())return;path.push(i);K.tone(400+path.length*12,0.04,'triangle',0.06);if(num[i])K.sfx('coin');
  if(path.length===N*N&&nextNum()>Object.keys(num).length){win=1;el=(performance.now()-t0)/1000;K.sfx('win');K.burst(300,OY+N*S()/2,60,['#ff7a59','#ffd166','#06d6a0','#118ab2'],320,1,6);const rb=K.best('zip-'+N,Math.round(el),true);setTimeout(()=>K.menu({big:'🧵',title:'¡Camino completo en '+el.toFixed(0)+' s!',text:(rb.record?'¡Récord en '+N+'×'+N+'!':'Récord: '+rb.best+' s'),btn:lvl<5?'▶ Siguiente':'↻ Otro',onPlay:()=>{if(lvl<5)lvl++;reset();}}),1100);}}
let down=false;cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;down=true;const p=K.pos(e);const i=cell(p.x,p.y);if(i===path[0]&&path.length>1){path=[path[0]];return;}step(i);});
cv.addEventListener('pointermove',e=>{if(!down)return;const p=K.pos(e);step(cell(p.x,p.y));});window.addEventListener('pointerup',()=>down=false);
K.on('KeyZ',()=>{if(path.length>1)path.pop();});
function draw(){K.base();ctx.fillStyle='#fff4e6';ctx.fillRect(0,0,600,860);ctx.fillStyle='#ffd8b1';for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(i*80,0);ctx.lineTo(i*80+40,40+Math.sin(t*2+i)*6);ctx.lineTo(i*80+80,0);ctx.fill();}
  K.text(ctx,'CAMINO NUMERADO',300,80,40,'#ff7a59');if(!path)return;K.text(ctx,N+'×'+N+' · '+(win?el:(performance.now()-t0)/1000).toFixed(0)+' s · '+path.length+'/'+N*N,300,125,22,'#3d3d3d');K.text(ctx,'Arrastra desde el 1 y pasa por todas las casillas',300,158,17,'#7a6a5f');
  const s=S(),ox=OX();ctx.fillStyle='rgba(0,0,0,.12)';ctx.fillRect(ox+6,OY+8,s*N,s*N);
  for(let i=0;i<N*N;i++){const r=Math.floor(i/N),c=i%N;ctx.fillStyle=path.includes(i)?'#ffe1cf':'#ffffff';ctx.fillRect(ox+c*s+1,OY+r*s+1,s-2,s-2);}
  ctx.strokeStyle=win?'#06d6a0':'#ff7a59';ctx.lineWidth=s*.38;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();path.forEach((i,k)=>{const x=ox+(i%N)*s+s/2,y=OY+Math.floor(i/N)*s+s/2;k?ctx.lineTo(x,y):ctx.moveTo(x,y);});ctx.stroke();
  for(const k in num){const i=+k,x=ox+(i%N)*s+s/2,y=OY+Math.floor(i/N)*s+s/2;ctx.fillStyle='#3d3d3d';ctx.beginPath();ctx.arc(x,y,s*.3,0,7);ctx.fill();K.text(ctx,num[k]+'',x,y+1,s*.32,'#fff');}
  const last=path[path.length-1];ctx.strokeStyle='#118ab2';ctx.lineWidth=3;ctx.beginPath();ctx.arc(ox+(last%N)*s+s/2,OY+Math.floor(last/N)*s+s/2,s*.36+Math.sin(t*6)*2,0,7);ctx.stroke();
  K.text(ctx,'Vuelve atrás tocando una casilla del camino · Z deshace',300,OY+N*s+40,16,'#7a6a5f');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,300);draw();});
K.menu({big:'🧵',title:'Camino Numerado',text:'Traza un único camino que empiece en el 1, pase por los números en orden y llene todas las casillas del tablero sin cruzarse.',onPlay:reset,hint:'Arrastra el dedo o el ratón · Z deshace'});
window.__g={get state(){return state;},get path(){return path;},get num(){return num;},get win(){return win;},step,N:()=>N};
})();
