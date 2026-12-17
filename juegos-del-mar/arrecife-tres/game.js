// Arrecife Tres — juego de la página Juegos del Mar. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860),W=600,H=860;
let state='menu',t=0,score=0;
function sea(a,b){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,a||'#4fd1e8');g.addColorStop(1,b||'#06406e');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);ctx.fillStyle='rgba(255,255,255,.06)';for(let i=0;i<5;i++){const o=Math.sin(t*.6+i)*30;ctx.beginPath();ctx.moveTo(40+i*130+o,-10);ctx.lineTo(90+i*130+o,-10);ctx.lineTo(60+i*140,H);ctx.lineTo(10+i*140,H);ctx.fill();}ctx.fillStyle='rgba(255,255,255,.25)';for(let i=0;i<14;i++){const x=(i*97)%600,y=H-((t*40+i*173)%H);ctx.beginPath();ctx.arc(x+Math.sin(t*2+i)*6,y,2+i%4,0,7);ctx.fill();}}
function fish(x,y,s,c,d,eye){ctx.save();ctx.translate(x,y);ctx.scale(d<0?-1:1,1);ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,0,s,s*.62,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(-s*.8,0);ctx.lineTo(-s*1.5,-s*.55+Math.sin(t*12+x)*s*.1);ctx.lineTo(-s*1.5,s*.55+Math.sin(t*12+x)*s*.1);ctx.fill();ctx.fillStyle='rgba(255,255,255,.3)';ctx.beginPath();ctx.ellipse(-s*.1,-s*.25,s*.5,s*.18,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(s*.45,-s*.15,s*.2,0,7);ctx.fill();ctx.fillStyle=eye||'#123';ctx.beginPath();ctx.arc(s*.5,-s*.15,s*.1,0,7);ctx.fill();ctx.restore();}
function bub(x,y,r,a){ctx.strokeStyle='rgba(255,255,255,'+(a||.7)+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.18)';ctx.fill();ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.arc(x-r*.35,y-r*.35,r*.18,0,7);ctx.fill();}
function sand(y){ctx.fillStyle='#e9c46a';ctx.beginPath();ctx.moveTo(-20,H+20);for(let x=-20;x<=620;x+=40)ctx.lineTo(x,y+Math.sin(x*.03)*8);ctx.lineTo(620,H+20);ctx.fill();ctx.fillStyle='#ff8c69';for(let i=0;i<6;i++){const x=40+i*105;ctx.fillRect(x,y-30,6,30);ctx.beginPath();ctx.arc(x+3,y-30,9,0,7);ctx.fill();}}
const live=()=>state==='play'&&K.playing;
function onTap(fn){cv.addEventListener('pointerdown',e=>{e.preventDefault();if(live())fn(K.pos(e));});}
let ptr=null;cv.addEventListener('pointerdown',e=>{ptr=K.pos(e);});cv.addEventListener('pointermove',e=>{if(ptr||e.pointerType==='mouse')ptr=K.pos(e);});addEventListener('pointerup',()=>{if(ptr&&ptr.keep!==1)ptr=null;});
function hud(s,y){K.text(ctx,s,300,y||56,30,'#ffffff');}
const SLUG="arrecife-tres",NAME="Arrecife Tres",EMO="🪸",UNIT="puntos",TIP="Intercambia dos piezas vecinas para alinear tres o más iguales. Tienes 25 movimientos.",INTRO="Desliza o toca dos piezas vecinas del arrecife para cambiarlas de sitio. Si alineas tres o más iguales en fila o columna, desaparecen y suman puntos.",HINT="Toca dos piezas vecinas";
const N=8,S=66,X0=36,Y0=200,E=['🐠','🐚','⭐','🦀','🐙','🪼'];let g,sel,mv,busy;
function rnd(){return K.ri(0,5);}
function matches(){const m=new Set();for(let r=0;r<N;r++)for(let c=0;c<N;c++){const v=g[r][c];if(v<0)continue;if(c<N-2&&g[r][c+1]===v&&g[r][c+2]===v)[0,1,2].forEach(k=>m.add(r*N+c+k));if(r<N-2&&g[r+1][c]===v&&g[r+2][c]===v)[0,1,2].forEach(k=>m.add((r+k)*N+c));}return m;}
function init(){g=[];for(let r=0;r<N;r++){g.push([]);for(let c=0;c<N;c++){let v;do{v=rnd();}while((c>1&&g[r][c-1]===v&&g[r][c-2]===v)||(r>1&&g[r-1][c]===v&&g[r-2][c]===v));g[r].push(v);}}sel=null;mv=25;busy=0;}
function resolve(){let m=matches(),chain=0;while(m.size){chain++;score+=m.size*10*chain;m.forEach(k=>{const r=Math.floor(k/N),c=k%N;K.burst(X0+c*S+S/2,Y0+r*S+S/2,5,['#fff','#ffd166'],120,.4,4);g[r][c]=-1;});for(let c=0;c<N;c++){const col=[];for(let r=N-1;r>=0;r--)if(g[r][c]>=0)col.push(g[r][c]);for(let r=N-1,i=0;r>=0;r--,i++)g[r][c]=i<col.length?col[i]:rnd();}m=matches();}if(chain)K.sfx(chain>1?'power':'coin');return chain;}
onTap(p=>{const c=Math.floor((p.x-X0)/S),r=Math.floor((p.y-Y0)/S);if(c<0||r<0||c>=N||r>=N)return;if(!sel){sel={r,c};K.sfx('click');return;}if(Math.abs(sel.r-r)+Math.abs(sel.c-c)!==1){sel={r,c};return;}const a=sel;sel=null;[g[a.r][a.c],g[r][c]]=[g[r][c],g[a.r][a.c]];if(!resolve()){[g[a.r][a.c],g[r][c]]=[g[r][c],g[a.r][a.c]];K.sfx('hit');}else{mv--;if(mv<=0)setTimeout(over,600);}});
function update(dt){}
function draw(){sea('#5ee7df','#0b6fa4');if(!g)return;ctx.fillStyle='rgba(3,29,58,.45)';K.rr(ctx,X0-8,Y0-8,N*S+16,N*S+16,20);ctx.fill();for(let r=0;r<N;r++)for(let c=0;c<N;c++){const x=X0+c*S,y=Y0+r*S;ctx.fillStyle=(r+c)%2?'rgba(255,255,255,.12)':'rgba(255,255,255,.05)';ctx.fillRect(x,y,S,S);if(sel&&sel.r===r&&sel.c===c){ctx.strokeStyle='#ffd166';ctx.lineWidth=4;ctx.strokeRect(x+3,y+3,S-6,S-6);}K.text(ctx,E[g[r][c]],x+S/2,y+S/2+15,42,'#000');}
 hud('🪸 '+score+'   Movimientos: '+mv,120);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
