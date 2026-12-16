// Reinas — una corona por fila, columna y color, sin que se toquen. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const COLS=['#ffb3ba','#ffdfba','#ffffba','#baffc9','#bae1ff','#d7baff','#ffc8f0','#c9f0e9','#f3d1a8','#c7c7ff'];
let N,reg,mark,state='menu',t=0,lvl=1,win=0,time0=0,el=0,errs=[];
function gen(n){for(let tries=0;tries<500;tries++){const p=[];const ok=(r,c)=>p.every((cc,rr)=>cc!==c&&!(Math.abs(rr-r)<=1&&Math.abs(cc-c)<=1));
  const bt=r=>{if(r===n)return true;const cs=[...Array(n).keys()].sort(()=>Math.random()-.5);for(const c of cs){if(ok(r,c)){p.push(c);if(bt(r+1))return true;p.pop();}}return false;};if(!bt(0))continue;
  const g=Array.from({length:n},()=>Array(n).fill(-1));const fr=[];p.forEach((c,r)=>{g[r][c]=r;fr.push([r,c]);});
  let left=n*n-n;while(left>0){const i=K.ri(0,fr.length-1);const[r,c]=fr[i];const nb=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[r+a,c+b]).filter(([a,b])=>a>=0&&b>=0&&a<n&&b<n&&g[a][b]<0);if(!nb.length){fr.splice(i,1);continue;}const[a,b]=nb[K.ri(0,nb.length-1)];g[a][b]=g[r][c];fr.push([a,b]);left--;}
  return g;}return null;}
function reset(){N=Math.min(9,4+lvl);reg=gen(N);mark=Array.from({length:N},()=>Array(N).fill(0));win=0;time0=performance.now();errs=[];state='play';}
const S=()=>Math.floor(540/N),OX=()=>(600-S()*N)/2,OY=180;
function check(){const Q=[];for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(mark[r][c]===2)Q.push([r,c]);const bad=new Set();
  for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){const[a,b]=Q[i],[c,d]=Q[j];if(a===c||b===d||reg[a][b]===reg[c][d]||(Math.abs(a-c)<=1&&Math.abs(b-d)<=1)){bad.add(a*N+b);bad.add(c*N+d);}}
  errs=[...bad];if(Q.length===N&&!bad.size){win=1;el=(performance.now()-time0)/1000;K.sfx('win');K.burst(300,180+N*S()/2,60,COLS,320,1,6);const rb=K.best('reinas-'+N,Math.round(el),true);
    setTimeout(()=>K.menu({big:'👑',title:'¡Resuelto en '+el.toFixed(0)+' s!',text:'Tablero de '+N+'×'+N+'. '+(rb.record?'¡Récord en este tamaño!':'Récord: '+rb.best+' s'),btn:lvl<5?'▶ Siguiente (más grande)':'↻ Otro tablero',onPlay:()=>{if(lvl<5)lvl++;reset();}}),1200);}}
function tap(x,y,auto){if(state!=='play'||!K.playing||win)return;const s=S(),c=Math.floor((x-OX())/s),r=Math.floor((y-OY)/s);if(r<0||c<0||r>=N||c>=N)return;mark[r][c]=auto!=null?auto:(mark[r][c]+1)%3;K.tone(mark[r][c]===2?880:mark[r][c]===1?520:300,0.05,'triangle',0.06);check();}
let drag=null;cv.addEventListener('pointerdown',e=>{const p=K.pos(e);const s=S(),c=Math.floor((p.x-OX())/s),r=Math.floor((p.y-OY)/s);if(r>=0&&c>=0&&r<N&&c<N&&mark[r][c]===0){drag=1;tap(p.x,p.y,1);}else{drag=null;tap(p.x,p.y);}});
cv.addEventListener('pointermove',e=>{if(!drag)return;const p=K.pos(e);const s=S(),c=Math.floor((p.x-OX())/s),r=Math.floor((p.y-OY)/s);if(r>=0&&c>=0&&r<N&&c<N&&mark[r][c]===0)tap(p.x,p.y,1);});
window.addEventListener('pointerup',()=>drag=null);
function crown(x,y,s,col){ctx.save();ctx.translate(x,y);ctx.fillStyle=col;ctx.strokeStyle='#3a2f2f';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-s*.4,s*.25);ctx.lineTo(-s*.4,-s*.15);ctx.lineTo(-s*.2,s*.05);ctx.lineTo(0,-s*.3);ctx.lineTo(s*.2,s*.05);ctx.lineTo(s*.4,-s*.15);ctx.lineTo(s*.4,s*.25);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}
function draw(){K.base();ctx.fillStyle='#fdf6ec';ctx.fillRect(0,0,600,860);for(let i=0;i<6;i++){ctx.fillStyle=COLS[i];ctx.globalAlpha=.35;ctx.beginPath();ctx.arc(80+i*95,90+Math.sin(t+i)*8,40,0,7);ctx.fill();}ctx.globalAlpha=1;
  K.text(ctx,'REINAS',300,60,46,'#e85d75');if(!reg)return;K.text(ctx,N+'×'+N+' · '+(win?el.toFixed(0):((performance.now()-time0)/1000).toFixed(0))+' s',300,110,22,'#3a2f2f');K.text(ctx,'Una 👑 por fila, columna y color · no pueden tocarse',300,145,17,'#6b5b5b');
  const s=S(),ox=OX();ctx.fillStyle='rgba(58,47,47,.18)';ctx.fillRect(ox+6,OY+8,s*N,s*N);
  for(let r=0;r<N;r++)for(let c=0;c<N;c++){ctx.fillStyle=COLS[reg[r][c]];ctx.fillRect(ox+c*s,OY+r*s,s,s);if(errs.includes(r*N+c)){ctx.fillStyle='rgba(255,0,0,'+(0.25+0.15*Math.sin(t*8))+')';ctx.fillRect(ox+c*s,OY+r*s,s,s);}
    if(mark[r][c]===1){ctx.strokeStyle='#6b5b5b';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ox+c*s+s*.38,OY+r*s+s*.38);ctx.lineTo(ox+c*s+s*.62,OY+r*s+s*.62);ctx.moveTo(ox+c*s+s*.62,OY+r*s+s*.38);ctx.lineTo(ox+c*s+s*.38,OY+r*s+s*.62);ctx.stroke();}
    if(mark[r][c]===2)crown(ox+c*s+s/2,OY+r*s+s/2+(win?Math.sin(t*6+c)*3:0),s*.8,'#ffcf33');}
  ctx.strokeStyle='rgba(58,47,47,.25)';ctx.lineWidth=1;for(let i=0;i<=N;i++){ctx.beginPath();ctx.moveTo(ox+i*s,OY);ctx.lineTo(ox+i*s,OY+N*s);ctx.moveTo(ox,OY+i*s);ctx.lineTo(ox+N*s,OY+i*s);ctx.stroke();}
  ctx.strokeStyle='#3a2f2f';ctx.lineWidth=3.5;for(let r=0;r<N;r++)for(let c=0;c<N;c++){if(c<N-1&&reg[r][c]!==reg[r][c+1]){ctx.beginPath();ctx.moveTo(ox+(c+1)*s,OY+r*s);ctx.lineTo(ox+(c+1)*s,OY+(r+1)*s);ctx.stroke();}if(r<N-1&&reg[r][c]!==reg[r+1][c]){ctx.beginPath();ctx.moveTo(ox+c*s,OY+(r+1)*s);ctx.lineTo(ox+(c+1)*s,OY+(r+1)*s);ctx.stroke();}}
  ctx.strokeRect(ox,OY,s*N,s*N);K.text(ctx,'Toca: ✕ marca · 👑 corona · vacío. Arrastra para marcar ✕ varias.',300,OY+N*s+40,16,'#6b5b5b');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,300);draw();});
K.menu({big:'👑',title:'Reinas',text:'Coloca una corona en cada fila, cada columna y cada zona de color. Dos coronas nunca pueden tocarse, ni siquiera en diagonal. Toca una vez para marcar ✕ y dos para poner corona.',onPlay:reset,hint:'Toca o haz clic en las casillas'});
window.__g={get state(){return state;},get reg(){return reg;},get mark(){return mark;},get win(){return win;},tap,N:()=>N};
})();
