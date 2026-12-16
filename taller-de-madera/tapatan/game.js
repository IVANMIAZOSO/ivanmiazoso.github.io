// Tres en Línea de Madera (inspirado en el tapatán filipino) — coloca y mueve tus 3 fichas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const ADJ=[[1,3,4],[0,2,4],[1,5,4],[0,6,4],[0,1,2,3,5,6,7,8],[2,8,4],[3,7,4],[6,8,4],[7,5,4]];
let state='menu',t=0,b,turn,sel,wins,losses,moves,msg;
const P=i=>({x:150+(i%3)*150,y:280+Math.floor(i/3)*150});
function reset(){b=Array(9).fill(0);turn=1;sel=-1;moves=0;msg='Coloca tus fichas';state='play';if(wins==null){wins=0;losses=0;}}
const cnt=p=>b.filter(v=>v===p).length;const win=p=>LINES.some(l=>l.every(i=>b[i]===p));
function legal(p){const m=[];if(cnt(p)<3){b.forEach((v,i)=>{if(!v)m.push([-1,i]);});}else{b.forEach((v,i)=>{if(v===p)ADJ[i].forEach(j=>{if(!b[j])m.push([i,j]);});});}return m;}
function apply(p,m){if(m[0]>=0)b[m[0]]=0;b[m[1]]=p;}function undo(p,m){b[m[1]]=0;if(m[0]>=0)b[m[0]]=p;}
function ai(){const ms=legal(2);if(!ms.length){end(1);return;}let pick=null;for(const m of ms){apply(2,m);const w=win(2);undo(2,m);if(w){pick=m;break;}}
  if(!pick){const safe=ms.filter(m=>{apply(2,m);const opp=legal(1).some(o=>{apply(1,o);const w=win(1);undo(1,o);return w;});undo(2,m);return !opp;});const pool=safe.length?safe:ms;pick=pool.find(m=>m[1]===4)||pool[K.ri(0,pool.length-1)];}
  apply(2,pick);K.tone(330,.06,'triangle',.1);moves++;if(win(2)){end(2);return;}turn=1;if(!legal(1).length)end(2);else if(moves>60)end(0);}
function end(w){state='over';if(w===1){wins++;K.sfx('win');}else if(w===2){losses++;K.sfx('lose');}const ttl=w===1?'¡Has ganado!':w===2?'Gana la madera oscura':'Tablas';setTimeout(()=>K.menu({big:'🪵',title:ttl,text:'Marcador: tú '+wins+' – '+losses+' máquina. Primero colocas tus 3 fichas; después mueves una por turno a un punto vecino libre siguiendo las líneas.',btn:'↻ Otra partida',onPlay:reset}),700);}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||turn!==1||!K.playing)return;const p=K.pos(e);let hit=-1;for(let i=0;i<9;i++){const q=P(i);if(Math.hypot(p.x-q.x,p.y-q.y)<55)hit=i;}if(hit<0)return;
  if(cnt(1)<3){if(b[hit])return;b[hit]=1;done();}else{if(b[hit]===1){sel=hit;K.sfx('click');}else if(!b[hit]&&sel>=0&&ADJ[sel].includes(hit)){b[sel]=0;b[hit]=1;sel=-1;done();}}});
function done(){K.tone(520,.06,'triangle',.1);moves++;if(win(1)){end(1);return;}turn=2;msg=cnt(1)<3?'Coloca tus fichas':'Toca una ficha y luego un punto vecino';setTimeout(()=>{if(state==='play')ai();},450);}
function draw(){K.base();ctx.fillStyle='#e6ccb2';ctx.fillRect(0,0,600,860);ctx.fillStyle='#b08968';K.rr(ctx,60,190,480,480,30);ctx.fill();for(let i=0;i<10;i++){ctx.strokeStyle='rgba(94,59,31,.15)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(60,210+i*48);ctx.bezierCurveTo(200,200+i*48,400,230+i*48,540,210+i*48);ctx.stroke();}
  ctx.strokeStyle='#5e3b1f';ctx.lineWidth=6;LINES.forEach(l=>{const a=P(l[0]),c=P(l[2]);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(c.x,c.y);ctx.stroke();});if(!b)return;
  for(let i=0;i<9;i++){const q=P(i);ctx.fillStyle='#5e3b1f';ctx.beginPath();ctx.arc(q.x,q.y,10,0,7);ctx.fill();if(b[i]){ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.arc(q.x+4,q.y+6,40,0,7);ctx.fill();ctx.fillStyle=b[i]===1?'#f4d9a8':'#6f4518';ctx.beginPath();ctx.arc(q.x,q.y,40,0,7);ctx.fill();ctx.strokeStyle=b[i]===1?'#d4a373':'#4a2c0f';ctx.lineWidth=3;for(let r=10;r<40;r+=10){ctx.beginPath();ctx.arc(q.x,q.y,r,0,7);ctx.stroke();}}if(i===sel){ctx.strokeStyle='#e76f51';ctx.lineWidth=5;ctx.beginPath();ctx.arc(q.x,q.y,48+Math.sin(t*6)*3,0,7);ctx.stroke();}}
  K.text(ctx,'Tres en Línea de Madera',300,60,30,'#3d2314');K.text(ctx,'Tú (claras) '+(wins||0)+' – '+(losses||0)+' Máquina',300,110,20,'#5e3b1f');K.text(ctx,turn===1?msg:'Piensa la máquina…',300,730,20,'#3d2314');}
K.loop(dt=>{t+=dt;draw();});
K.menu({big:'🪵',title:'Tres en Línea de Madera',text:'Un tres en raya que no termina en empate: cada jugador tiene solo 3 fichas. Primero las colocas y luego mueves una por turno a un punto vecino libre siguiendo las líneas (también las diagonales). Gana quien ponga sus 3 en línea.',onPlay:reset,hint:'Toca los puntos'});
window.__g={get state(){return state;},get b(){return b;},get turn(){return turn;}};
})();
