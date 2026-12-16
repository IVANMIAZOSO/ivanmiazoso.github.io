// Pinta por Números — dibujos de píxeles para colorear por números. Dibujos y código propios.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,880);
const PICS=[
{n:'Corazón',p:{'.':'#fff4f8','R':'#ff3d6e','W':'#ffffff','D':'#c2185b'},g:["............","..RR....RR..",".RRRR..RRRR.","RRWRRRRRRRRR","RWRRRRRRRRRR","RRRRRRRRRRRD",".RRRRRRRRRD.","..RRRRRRRD..","...RRRRRD...","....RRRD....",".....RD.....","............"]},
{n:'Seta',p:{'.':'#e8f6ff','R':'#e53935','W':'#ffffff','S':'#ffe0b2','K':'#3e2723','G':'#66bb6a'},g:["....RRRR....","..RRWWRRRR..",".RRWWWWRRWR.",".RRRWWRRWWWR","RRRRRRRRRWWR","RWWRRRRRRRRR","RWWWRRRWWRRR",".RRRRRRWWRR.","...SSSSSS...","...SKSSKS...","...SSSSSS...","GGGGGGGGGGGG"]},
{n:'Gato',p:{'.':'#fffbe6','O':'#ff9800','K':'#212121','P':'#f48fb1','W':'#ffffff','G':'#43a047'},g:[".O........O.",".OO......OO.",".OOO....OOO.",".OOOOOOOOOO.","OOOOOOOOOOOO","OOWGOOOOWGOO","OOKKOOOOKKOO","OOOOOPPOOOOO","OWWOOKKOOWWO","OOOOKOOKOOOO",".OOOOOOOOOO.","..OOOOOOOO.."]},
{n:'Casita',p:{'.':'#b3e5fc','R':'#d84315','Y':'#fff176','B':'#8d6e63','W':'#ffffff','G':'#7cb342','D':'#5d4037'},g:[".....RR.....","....RRRR....","...RRRRRR...","..RRRRRRRR..",".RRRRRRRRRR.","RRRRRRRRRRRR",".YYYYYYYYYY.",".YWWYYYYWWY.",".YWWYDDYWWY.",".YYYYDDYYYY.",".YYYYDDYYYY.","GGGGGGGGGGGG"]},
{n:'Pez',p:{'.':'#4fc3f7','Y':'#ffca28','O':'#fb8c00','K':'#212121','W':'#ffffff','B':'#0277bd'},g:["............","....YYYY....","..YYOYYOYY..",".WKYOYYOYY.O","YKKYOYYOYYOO","YYYYOYYOYYYO","YYYYOYYOYYOO",".YYYOYYOYY.O","..YYOYYOYY..","....YYYY....","..B.....B...","....B.....B."]},
{n:'Helado',p:{'.':'#f3e5f5','P':'#f06292','M':'#a1887f','W':'#ffffff','C':'#ffb74d','R':'#e53935','D':'#c77d2b'},g:[".....RR.....","....RRRR....","...PPPPPP...","..PWPPPPPP..","..PPPPPPWP..","..MMMMMMMM..","..MWMMMMMM..","...CCCCCC...","...CDCCDC...","....CCCC....","....CDCC....",".....CC....."]}];
let pic,cells,cur=1,keys,state='menu',t=0,idx=0,mist=0,painting=false,done=0;const N=12,S=44,OX=36,OY=120;
function load(){pic=PICS[idx%PICS.length];keys=Object.keys(pic.p);cells=[];for(let y=0;y<N;y++){cells.push([]);for(let x=0;x<N;x++){const ch=(pic.g[y]||'')[x]||'.';cells[y].push({k:keys.indexOf(ch),c:-1});}}cur=1;mist=0;}
function reset(){idx=0;done=0;load();state='play';}
function paint(p){const x=Math.floor((p.x-OX)/S),y=Math.floor((p.y-OY)/S);if(x<0||y<0||x>=N||y>=N)return;const c=cells[y][x];if(c.c===c.k)return;if(c.c===cur)return;c.c=cur;
  if(cur===c.k){K.tone(400+cur*80,0.04,'triangle',0.08);if(cells.every(r=>r.every(q=>q.c===q.k))){done++;K.sfx('win');K.burst(300,380,60,Object.values(pic.p),320,1,8);idx++;setTimeout(()=>{if(idx>=PICS.length){state='over';K.menu({big:'🎨',title:'¡Galería completa!',text:'Has pintado los '+PICS.length+' dibujos. Errores en el último: '+mist,btn:'↻ Pintar de nuevo',onPlay:reset});}else load();},1300);}}
  else{mist++;K.tone(160,0.05,'square',0.04);}}
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play')return;const p=K.pos(e);if(p.y>680){const n=keys.length,w=Math.min(76,540/n);for(let i=0;i<n;i++){const x=300-n*w/2+i*w;if(p.x>x&&p.x<x+w-6&&p.y>690&&p.y<770){cur=i;K.sfx('click');}}return;}painting=true;paint(p);});
cv.addEventListener('pointermove',e=>{if(painting&&K.playing)paint(K.pos(e));});['pointerup','pointercancel','pointerleave'].forEach(ev=>cv.addEventListener(ev,()=>painting=false));
for(let i=1;i<=7;i++)K.on('Digit'+i,()=>{if(keys&&i<keys.length)cur=i;});K.on('Digit0',()=>cur=0);
function lum(h){const n=parseInt(h.slice(1),16);return((n>>16)*0.3+((n>>8)&255)*0.59+(n&255)*0.11);}
function draw(){K.base();ctx.fillStyle='#c5f0d8';ctx.fillRect(0,0,600,880);ctx.fillStyle='rgba(255,90,95,.12)';for(let y=0;y<880;y+=18)for(let x=(y/18)%2*9;x<600;x+=18){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
  if(!pic)return;K.text(ctx,'PINTA POR NÚMEROS',300,40,34,'#ff5a5f');K.text(ctx,'Dibujo '+(idx%PICS.length+1)+'/'+PICS.length+' · ¿Qué será?',300,82,20,'#111');
  ctx.fillStyle='#fff';K.rr(ctx,OX-10,OY-10,N*S+20,N*S+20,14);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.stroke();
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const c=cells[y][x],px=OX+x*S,py=OY+y*S;const ok=c.c===c.k;ctx.fillStyle=ok?pic.p[keys[c.k]]:c.c>=0?pic.p[keys[c.c]]+'66':(c.k===cur?'#fff59d':'#fff');ctx.fillRect(px,py,S,S);
    if(!ok){ctx.strokeStyle='#ddd';ctx.lineWidth=1;ctx.strokeRect(px+0.5,py+0.5,S-1,S-1);ctx.fillStyle='#777';ctx.font='15px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(c.k,px+S/2,py+S/2);}}
  const n=keys.length,w=Math.min(76,540/n);keys.forEach((k,i)=>{const x=300-n*w/2+i*w,col=pic.p[k];const sel=i===cur;ctx.fillStyle=col;K.rr(ctx,x,sel?684:694,w-6,72,14);ctx.fill();ctx.strokeStyle=sel?'#ff5a5f':'#111';ctx.lineWidth=sel?5:3;ctx.stroke();K.text(ctx,String(i),x+(w-6)/2,(sel?684:694)+36,28,lum(col)>150?'#111':'#fff');});
  const left=cells.flat().filter(c=>c.c!==c.k&&c.k===cur).length,total=cells.flat().filter(c=>c.c!==c.k).length;K.text(ctx,'Color '+cur+': faltan '+left+' · Total: '+total+' · Fallos: '+mist,300,800,20,'#111');
  ctx.font='16px Nunito,sans-serif';ctx.fillStyle='#333';ctx.textAlign='center';ctx.fillText('Elige un color abajo y arrastra para pintar las casillas con su número',300,840);K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,300);draw();});
K.menu({big:'🎨',title:'Pinta por Números',text:'Cada casilla tiene un número: pinta cada una con el color que lleva ese número y descubre el dibujo escondido. Hay seis dibujos de píxeles para completar.',onPlay:reset,hint:'Elige el color abajo y toca o arrastra · teclas 0-7'});
window.__g={get state(){return state;},get cells(){return cells;},get idx(){return idx;},setColor:i=>cur=i,paint};
})();
