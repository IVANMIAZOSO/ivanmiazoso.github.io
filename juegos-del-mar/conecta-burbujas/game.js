// Conecta Burbujas — juego de la página Juegos del Mar. Código propio.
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
const SLUG="conecta-burbujas",NAME="Conecta Burbujas",EMO="🔵",UNIT="puntos",TIP="Explota grupos grandes de una vez: los puntos crecen con el cuadrado del tamaño del grupo. La partida acaba cuando no quedan grupos.",INTRO="Toca un grupo de dos o más burbujas del mismo color que se toquen para explotarlas. Las de arriba caen y las columnas vacías se juntan. ¡Busca grupos enormes!",HINT="Toca grupos de 2 o más";
const C=10,R=12,S=56,X0=20,Y0=150,CL=['#ff70a6','#70d6ff','#ffd670','#80ed99'];let g;
function init(){g=[];for(let c=0;c<C;c++){g.push([]);for(let r=0;r<R;r++)g[c].push(K.ri(0,3));}}
function at(c,r){return g[c]&&g[c][r];}
function group(c,r){const v=at(c,r);if(v==null)return[];const st=[[c,r]],seen=new Set([c+','+r]);for(let i=0;i<st.length;i++){const[x,y]=st[i];[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const k=(x+a)+','+(y+b);if(!seen.has(k)&&at(x+a,y+b)===v){seen.add(k);st.push([x+a,y+b]);}});}return st;}
function anyMove(){for(let c=0;c<g.length;c++)for(let r=0;r<g[c].length;r++)if(at(c+1,r)===g[c][r]||at(c,r+1)===g[c][r])return true;return false;}
onTap(p=>{const c=Math.floor((p.x-X0)/S),r=Math.floor((Y0+R*S-p.y)/S);if(c<0||r<0||c>=C||r>=R)return;const gr=group(c,r);if(gr.length<2){K.sfx('click');return;}score+=gr.length*gr.length;K.tone(300+gr.length*30,.15,'sine',.2);gr.forEach(([x,y])=>{K.burst(X0+x*S+S/2,Y0+(R-1-y)*S+S/2,4,[CL[g[x][y]]],120,.4,4);g[x][y]=null;});g=g.map(col=>col.filter(v=>v!=null)).filter(col=>col.length);if(!g.length){score+=500;K.sfx('win');}if(!anyMove())setTimeout(over,500);});
function update(dt){}
function draw(){sea('#3a0ca3','#03045e');if(!g)return;g.forEach((col,c)=>col.forEach((v,r)=>{const x=X0+c*S+S/2,y=Y0+(R-1-r)*S+S/2;ctx.fillStyle=CL[v];ctx.beginPath();ctx.arc(x,y,S*.44,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.arc(x-8,y-8,6,0,7);ctx.fill();}));hud('🔵 '+score,100);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
