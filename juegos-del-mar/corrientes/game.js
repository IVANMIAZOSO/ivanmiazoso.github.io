// Corrientes — juego de la página Juegos del Mar. Código propio.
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
const SLUG="corrientes",NAME="Corrientes",EMO="🧭",UNIT="niveles",TIP="Toca una flecha para girarla. Pulsa «Soltar» cuando el camino de corrientes lleve al pez hasta la anémona.",INTRO="Gira las flechas de corriente para que el pez payaso llegue a su anémona. Cuando creas que el camino está listo, pulsa «Soltar» y mira cómo nada.",HINT="Toca las flechas y luego «Soltar»";
const N=6,S=86,X0=42,Y0=170,DX=[1,0,-1,0],DY=[0,1,0,-1];let g,st,go,fx,lv,path;
function gen(){for(let tries=0;tries<200;tries++){g=[];for(let r=0;r<N;r++){g.push([]);for(let c=0;c<N;c++)g[r].push({d:K.ri(0,3),f:0});}let r=K.ri(0,N-1),c=0,seen=new Set([r*N+c]),p=[[r,c]];st={r,c};while(c<N-1&&p.length<30){const opts=[0,1,3].filter(d=>{const nr=r+DY[d],nc=c+DX[d];return nr>=0&&nr<N&&nc>=0&&nc<N&&!seen.has(nr*N+nc);});if(!opts.length)break;const d=opts[K.ri(0,opts.length-1)];g[r][c].sol=d;r+=DY[d];c+=DX[d];seen.add(r*N+c);p.push([r,c]);}if(c===N-1){g[r][c].goal=1;path=p;for(let i=0;i<p.length-1;i++){const k=g[p[i][0]][p[i][1]];k.d=(k.sol+K.ri(1,3))%4;}const rocks=Math.min(8,2+lv);for(let i=0;i<rocks;i++){const rr=K.ri(0,N-1),cc=K.ri(0,N-1);if(!seen.has(rr*N+cc))g[rr][cc].rock=1;}return;}}}
function init(){lv=0;gen();go=0;}
function release(){go=1;fx={r:st.r,c:st.c,k:0,steps:0};K.sfx('power');}
onTap(p=>{if(go)return;if(p.y>720&&p.y<800&&Math.abs(p.x-300)<120){release();return;}const c=Math.floor((p.x-X0)/S),r=Math.floor((p.y-Y0)/S);if(c<0||r<0||c>=N||r>=N)return;const k=g[r][c];if(k.rock||k.goal)return;k.d=(k.d+1)%4;K.sfx('click');});
function update(dt){if(!go)return;fx.k+=dt*4;if(fx.k>=1){fx.k=0;const k=g[fx.r][fx.c];if(k.goal){score++;lv++;K.sfx('win');K.burst(X0+fx.c*S+S/2,Y0+fx.r*S+S/2,20,['#ff9f1c','#fff'],180,.6,5);gen();go=0;return;}const nr=fx.r+DY[k.d],nc=fx.c+DX[k.d];fx.steps++;if(nr<0||nc<0||nr>=N||nc>=N||g[nr][nc].rock||fx.steps>40){K.sfx('hit');over();return;}fx.r=nr;fx.c=nc;}}
function draw(){sea('#48cae4','#0077b6');if(!g)return;for(let r=0;r<N;r++)for(let c=0;c<N;c++){const k=g[r][c],x=X0+c*S,y=Y0+r*S;ctx.fillStyle=(r+c)%2?'rgba(255,255,255,.14)':'rgba(255,255,255,.07)';ctx.fillRect(x,y,S,S);if(k.rock){K.text(ctx,'🪨',x+S/2,y+S/2+16,46,'#000');continue;}if(k.goal){K.text(ctx,'🪸',x+S/2,y+S/2+16,50,'#000');continue;}ctx.save();ctx.translate(x+S/2,y+S/2);ctx.rotate(k.d*Math.PI/2);ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.moveTo(26,0);ctx.lineTo(0,-20);ctx.lineTo(0,-8);ctx.lineTo(-24,-8);ctx.lineTo(-24,8);ctx.lineTo(0,8);ctx.lineTo(0,20);ctx.fill();ctx.restore();}
 const f=go?fx:{r:st.r,c:st.c,k:0};let x=X0+f.c*S+S/2,y=Y0+f.r*S+S/2;if(go&&!g[f.r][f.c].goal){const d=g[f.r][f.c].d;x+=DX[d]*S*f.k;y+=DY[d]*S*f.k;}fish(x,y,20,'#ff9f1c',1);
 if(!go){ctx.fillStyle='#ff8c69';K.rr(ctx,180,722,240,70,35);ctx.fill();K.text(ctx,'▶ Soltar',300,770,32,'#fff');}hud('🧭 Nivel '+(score+1),120);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
