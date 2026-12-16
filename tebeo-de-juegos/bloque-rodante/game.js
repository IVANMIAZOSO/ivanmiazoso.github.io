// Bloque Rodante — rueda un bloque de 1×1×2 hasta que caiga de pie en el agujero. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,640);
const LV=[["S###......","#####.....","######....",".######...","....##G#..",".....###.."],
["######....","#S#####...","######....","....##....","....##....","....######",".....##G##","......####"],
["...#######..","...###..##..","S####...####","####.....#G#","####.....###","..+++++++###","..++++++++.."],
["##########..","#S##....###.","####....####",".###.....###","......##.###","#######G####","#######.###.","#####......."]];
let g,bl,goal,lvl=0,moves=0,state='menu',t=0,fall=0,anim=null,minM=0,total=0;
const tile=(x,y)=>y>=0&&y<g.length&&x>=0&&x<g[y].length&&g[y][x]!=='.';
function mv(s,d){const[x,y,o]=s;if(o===0){if(d==='R')return[x+1,y,1];if(d==='L')return[x-2,y,1];if(d==='D')return[x,y+1,2];return[x,y-2,2];}
  if(o===1){if(d==='R')return[x+2,y,0];if(d==='L')return[x-1,y,0];if(d==='D')return[x,y+1,1];return[x,y-1,1];}
  if(d==='R')return[x+1,y,2];if(d==='L')return[x-1,y,2];if(d==='D')return[x,y+2,0];return[x,y-1,0];}
const okS=s=>{const[x,y,o]=s;if(o===0)return tile(x,y)&&g[y][x]!=='+';if(o===1)return tile(x,y)&&tile(x+1,y);return tile(x,y)&&tile(x,y+1);};
function bfs(start){const q=[[...start,0]],seen=new Set([start.join()]);while(q.length){const[x,y,o,n]=q.shift();if(o===0&&x===goal[0]&&y===goal[1])return n;for(const d of 'RLUD'){const s=mv([x,y,o],d);const k=s.join();if(!seen.has(k)&&okS(s)){seen.add(k);q.push([...s,n+1]);}}}return -1;}
function genLevel(){for(let tries=0;tries<300;tries++){const W=14,H=9;g=Array.from({length:H},()=>Array(W).fill('.'));let s=[K.ri(1,3),K.ri(1,H-2),0];const st=s.slice();const mark=b=>{const[x,y,o]=b;g[y][x]='#';if(o===1)g[y][x+1]='#';if(o===2)g[y+1][x]='#';};mark(s);
    for(let i=0;i<40+lvl*4;i++){const d='RRLUDD'[K.ri(0,5)]||'R';const n=mv(s,d);const[x,y,o]=n;if(x<0||y<0||x+(o===1)>=W||y+(o===2)>=H)continue;s=n;mark(s);}
    if(s[2]!==0||(s[0]===st[0]&&s[1]===st[1]))continue;for(let k=0;k<8;k++){const x=K.ri(0,W-1),y=K.ri(0,H-1);if(g[y][x]==='.'&&((g[y][x-1]||'.')!=='.'||(g[y-1]&&g[y-1][x]!=='.')))g[y][x]='#';}
    goal=[s[0],s[1]];g=g.map(r=>r.join(''));const m=bfs(st);if(m>=8+Math.min(lvl,10)){bl=st;minM=m;return;}}
  lvl=0;load();}
function load(){if(lvl<LV.length){g=LV[lvl].slice();g.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='S')bl=[x,y,0];if(c==='G')goal=[x,y];}));minM=bfs(bl);}else genLevel();moves=0;fall=0;anim=null;}
function reset(){lvl=0;total=0;load();state='play';}
function go(d){if(state!=='play'||fall>0||anim||!K.playing)return;const n=mv(bl,d);anim={from:bl,to:n,t:0,d};moves++;total++;K.tone(260,0.07,'triangle',0.12);}
function settle(){bl=anim.to;anim=null;if(!okS(bl)){fall=1;K.sfx('lose');return;}if(bl[2]===0&&bl[0]===goal[0]&&bl[1]===goal[1]){K.sfx('win');fall=-1;}}
['ArrowLeft','KeyA'].forEach(k=>K.on(k,()=>go('L')));['ArrowRight','KeyD'].forEach(k=>K.on(k,()=>go('R')));['ArrowUp','KeyW'].forEach(k=>K.on(k,()=>go('U')));['ArrowDown','KeyS'].forEach(k=>K.on(k,()=>go('D')));
K.swipe(cv,d=>go({left:'L',right:'R',up:'U',down:'D'}[d]));
cv.addEventListener('pointerdown',e=>{if(!K.isTouch){const p=K.pos(e);if(p.y>590&&p.x>800){load();}}});
K.pad([{l:'◀',k:'ArrowLeft'},{l:'▲',k:'ArrowUp'},{l:'▼',k:'ArrowDown'},{l:'▶',k:'ArrowRight',pos:'r'}]);
K.on('KeyR',()=>{if(state==='play')load();});
const TS=46;let OX=0,OY=0;
function iso(x,y,z){return{x:OX+(x-y)*TS*0.62+x*TS*0.38,y:OY+(x+y)*TS*0.3+y*TS*0.25-z*TS*0.8};}
function face(pts,c){ctx.fillStyle=c;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.stroke();}
function box(x,y,w,d,h,z,top,side,front){const P=(a,b,c)=>iso(a,b,c);face([P(x,y+d,z),P(x+w,y+d,z),P(x+w,y+d,z+h),P(x,y+d,z+h)],front);face([P(x+w,y,z),P(x+w,y+d,z),P(x+w,y+d,z+h),P(x+w,y,z+h)],side);face([P(x,y,z+h),P(x+w,y,z+h),P(x+w,y+d,z+h),P(x,y+d,z+h)],top);}
function draw(){K.base();const gr=ctx.createLinearGradient(0,0,0,640);gr.addColorStop(0,'#ff8fab');gr.addColorStop(1,'#ffd166');ctx.fillStyle=gr;ctx.fillRect(0,0,960,640);ctx.fillStyle='rgba(255,255,255,.15)';for(let y=0;y<640;y+=20)for(let x=(y/20)%2*10;x<960;x+=20){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
  if(!g)return;const W=Math.max(...g.map(r=>r.length)),H=g.length;OX=480-(W*TS*1.0-H*TS*0.62)/2-W*0+0;OX=480-((W-H)*TS*0.62+W*TS*0.38)/2;OY=320-((W+H)*TS*0.3+H*TS*0.25)/2+40;
  for(let y=0;y<H;y++)for(let x=0;x<g[y].length;x++){const c=g[y][x];if(c==='.')continue;if(c==='G'){const a=iso(x,y,0),b=iso(x+1,y,0),cc=iso(x+1,y+1,0),d=iso(x,y+1,0);face([a,b,cc,d],'#1b1b2f');continue;}box(x+0.04,y+0.04,0.92,0.92,0.25,-0.25,c==='+'?'#ffb347':(x+y)%2?'#ffffff':'#e6f3ff',c==='+'?'#d9822b':'#9fb8d6',c==='+'?'#e6952f':'#c4d6ec');}
  let s=anim?anim.from:bl,dz=fall>0?-(1-fall)*6:0;const[x,y,o]=s;let w=o===1?2:1,d=o===2?2:1,h=o===0?2:1;
  if(anim){const k=Math.min(1,anim.t),e=k<0.5?2*k*k:1-Math.pow(-2*k+2,2)/2;const[x2,y2,o2]=anim.to;const w2=o2===1?2:1,d2=o2===2?2:1,h2=o2===0?2:1;const lift=Math.sin(k*Math.PI)*0.5;
    box(x+(x2-x)*e,y+(y2-y)*e,w+(w2-w)*e,d+(d2-d)*e,h+(h2-h)*e,lift,'#ff5a5f','#c22f3a','#e0434d');}
  else if(fall>=0||fall<0){const sink=fall<0?(1+fall)*2.2:0;box(x,y,w,d,h,dz-sink,'#ff5a5f','#c22f3a','#e0434d');}
  K.text(ctx,'Nivel '+(lvl+1)+' · Movimientos: '+moves+' (mínimo '+minM+')',480,36,26,'#fff');if(!K.isTouch)K.text(ctx,'R reinicia',880,610,18,'#fff');}
K.loop(dt=>{t+=dt;if(anim){anim.t+=dt*7;if(anim.t>=1)settle();}if(fall>0){fall-=dt*1.4;if(fall<=0){fall=0;load();}}else if(fall<0){fall+=dt*1.2;if(fall>=0){fall=0;lvl++;load();K.burst(480,320,40,['#ffd23f','#fff'],300,0.8,7);}}draw();});
K.menu({big:'🧱',title:'Bloque Rodante',text:'Rueda el bloque por las baldosas hasta que caiga de pie en el agujero negro. Si una parte del bloque se sale del suelo, se cae. Las baldosas naranjas son frágiles: no aguantan el bloque de pie. Después de los 4 niveles diseñados, los siguientes se crean al azar y todos tienen solución.',onPlay:reset,hint:'Flechas/WASD · desliza el dedo · R reinicia'});
window.__g={get state(){return state;},get bl(){return bl;},get lvl(){return lvl;},get minM(){return minM;},go,bfs:()=>bfs(bl)};
})();
