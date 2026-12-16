// Binario — rellena soles y lunas: misma cantidad por fila y columna y nunca tres seguidos. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let N=6,sol,P,fix,state='menu',t=0,time=0,err=[],lvl=0,won=0;
function gen(){const g=Array.from({length:N},()=>Array(N).fill(-1));
  function ok(r,c,v){g[r][c]=v;let good=true;const row=g[r],col=g.map(x=>x[c]);if(row.filter(x=>x===v).length>N/2||col.filter(x=>x===v).length>N/2)good=false;
    if(good&&c>=2&&row[c-1]===v&&row[c-2]===v)good=false;if(good&&r>=2&&g[r-1][c]===v&&g[r-2][c]===v)good=false;
    if(good&&c===N-1){for(let k=0;k<r;k++)if(g[k].join()===row.join()){good=false;break;}}g[r][c]=-1;return good;}
  function bt(i){if(i===N*N)return true;const r=Math.floor(i/N),c=i%N;const vs=Math.random()<0.5?[0,1]:[1,0];for(const v of vs){if(ok(r,c,v)){g[r][c]=v;if(bt(i+1))return true;g[r][c]=-1;}}return false;}
  bt(0);return g;}
function solve(p){const g=p.map(r=>r.slice());let ch=true;
  const lines=()=>{const L=[];for(let i=0;i<N;i++){L.push([...Array(N).keys()].map(j=>[i,j]));L.push([...Array(N).keys()].map(j=>[j,i]));}return L;};const LS=lines();
  while(ch){ch=false;for(const L of LS){const v=L.map(([r,c])=>g[r][c]);
      for(let k=0;k<N;k++){if(v[k]!==-1)continue;const a=v[k-1],b=v[k-2],c=v[k+1],d=v[k+2];let f=-1;
        if(a!=null&&a!==-1&&a===b)f=1-a;else if(c!=null&&c!==-1&&c===d)f=1-c;else if(a!=null&&a!==-1&&a===c)f=1-a;
        if(f>=0){const [r,cc]=L[k];g[r][cc]=f;v[k]=f;ch=true;}}
      for(const s of [0,1]){if(v.filter(x=>x===s).length===N/2&&v.includes(-1)){L.forEach(([r,c],k)=>{if(v[k]===-1){g[r][c]=1-s;v[k]=1-s;}});ch=true;}}}}
  return g.every(r=>r.every(x=>x!==-1))?g:null;}
function build(){N=[6,6,8,8,10][Math.min(lvl,4)];sol=gen();P=sol.map(r=>r.slice());const cells=[];for(let r=0;r<N;r++)for(let c=0;c<N;c++)cells.push([r,c]);for(let i=cells.length-1;i>0;i--){const j=K.ri(0,i);[cells[i],cells[j]]=[cells[j],cells[i]];}
  for(const [r,c] of cells){const v=P[r][c];P[r][c]=-1;if(!solve(P))P[r][c]=v;}fix=P.map(r=>r.map(v=>v!==-1));time=0;err=[];}
function reset(){lvl=0;won=0;build();state='play';}
function check(){err=[];for(let i=0;i<N;i++){const row=P[i],col=P.map(x=>x[i]);for(let k=0;k<N-2;k++){if(row[k]!==-1&&row[k]===row[k+1]&&row[k]===row[k+2])err.push(['r',i]);if(col[k]!==-1&&col[k]===col[k+1]&&col[k]===col[k+2])err.push(['c',i]);}
    [0,1].forEach(s=>{if(row.filter(x=>x===s).length>N/2)err.push(['r',i]);if(col.filter(x=>x===s).length>N/2)err.push(['c',i]);});}
  if(!err.length&&P.every(r=>r.every(x=>x!==-1))){won++;K.sfx('win');K.burst(300,450,50,['#ffd23f','#2b59c3','#ff5a5f'],320,0.9,7);lvl++;if(lvl>=5){state='over';const r=K.best('binario',Math.round(time),true);setTimeout(()=>K.menu({big:'☀️🌙',title:'¡Cinco tableros resueltos!',text:'Has completado hasta el tablero de 10×10.',btn:'↻ Empezar de nuevo',onPlay:reset}),800);}else setTimeout(build,900);}}
const geo=()=>{const S=Math.floor(520/N);return{S,ox:(600-S*N)/2,oy:150};};
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play')return;const p=K.pos(e),{S,ox,oy}=geo();if(p.y>760){if(p.x<300){P=P.map((r,i)=>r.map((v,j)=>fix[i][j]?v:-1));err=[];}else{const em=[];for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(P[r][c]!==sol[r][c])em.push([r,c]);if(em.length){const [r,c]=em[K.ri(0,em.length-1)];P[r][c]=sol[r][c];fix[r][c]=true;time+=15;K.sfx('power');check();}}return;}
  const c=Math.floor((p.x-ox)/S),r=Math.floor((p.y-oy)/S);if(r<0||c<0||r>=N||c>=N||fix[r][c])return;P[r][c]=P[r][c]===-1?0:P[r][c]===0?1:-1;K.tone(P[r][c]===0?660:P[r][c]===1?440:300,0.05,'triangle',0.1);check();});
function sun(x,y,r){ctx.fillStyle='#ffb000';ctx.strokeStyle='#111';ctx.lineWidth=2.5;for(let i=0;i<8;i++){const a=i*Math.PI/4+t*0.5;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r*0.7,y+Math.sin(a)*r*0.7);ctx.lineTo(x+Math.cos(a+0.2)*r,y+Math.sin(a+0.2)*r);ctx.lineTo(x+Math.cos(a-0.2)*r,y+Math.sin(a-0.2)*r);ctx.fill();}ctx.beginPath();ctx.arc(x,y,r*0.6,0,7);ctx.fill();ctx.stroke();}
function moon(x,y,r){ctx.fillStyle='#4a6bff';ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(x,y,r*0.8,0.6,Math.PI*2-0.6+Math.PI*0,false);ctx.arc(x+r*0.35,y-r*0.15,r*0.6,Math.PI*2-0.9,0.9,true);ctx.closePath();ctx.fill();ctx.stroke();}
function draw(){K.base();ctx.fillStyle='#ffd8e6';ctx.fillRect(0,0,600,860);ctx.fillStyle='rgba(43,89,195,.12)';for(let y=0;y<860;y+=18)for(let x=(y/18)%2*9;x<600;x+=18){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
  K.text(ctx,'BINARIO',300,45,46,'#ff5a5f');if(!P)return;K.text(ctx,'Tablero '+(lvl+1)+'/5 ('+N+'×'+N+') · '+Math.floor(time)+' s',300,95,22,'#111');
  const {S,ox,oy}=geo();ctx.fillStyle='#fff';K.rr(ctx,ox-8,oy-8,S*N+16,S*N+16,16);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.stroke();
  for(let r=0;r<N;r++)for(let c=0;c<N;c++){const x=ox+c*S,y=oy+r*S,bad=err.some(e=>(e[0]==='r'&&e[1]===r)||(e[0]==='c'&&e[1]===c));ctx.fillStyle=bad?'#ffd0d0':fix[r][c]?'#eee6d6':'#fff';ctx.fillRect(x+2,y+2,S-4,S-4);ctx.strokeStyle='#bbb';ctx.lineWidth=1;ctx.strokeRect(x+2,y+2,S-4,S-4);
    if(P[r][c]===0)sun(x+S/2,y+S/2,S*0.38);else if(P[r][c]===1)moon(x+S/2,y+S/2,S*0.4);}
  ctx.font='17px Nunito,sans-serif';ctx.fillStyle='#111';ctx.textAlign='center';ctx.fillText('Igual número de soles y lunas en cada fila y columna · nunca 3 iguales seguidos',300,705);
  [['🧽 Borrar',150],['💡 Pista (+15 s)',450]].forEach(([l,x])=>{ctx.fillStyle='#fff';K.rr(ctx,x-125,770,250,56,16);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.stroke();K.text(ctx,l,x,798,22,'#111');});K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)time+=dt;K.stepParts(dt,300);draw();});
K.menu({big:'☀️🌙',title:'Binario',text:'Rellena el tablero con soles y lunas. Cada fila y cada columna lleva el mismo número de cada uno, y nunca puede haber tres iguales seguidos. Todos los tableros se resuelven con lógica, sin adivinar.',onPlay:reset,hint:'Toca una casilla: sol → luna → vacía'});
window.__g={get state(){return state;},get P(){return P;},get sol(){return sol;},get N(){return N;},check,set:(r,c,v)=>{P[r][c]=v;check();}};
})();
