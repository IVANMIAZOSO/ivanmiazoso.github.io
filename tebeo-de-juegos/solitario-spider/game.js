// Solitario Araña — 1 o 2 palos. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,680);
const RN=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'],SU=['♠','♥'],CW=86,CH=118;
let cols,stock,done,moves,state='menu',suits=K.load('spider-s',1),t=0,sel=null,undo=[],anim=[],msg='';
function reset(){const d=[];for(let k=0;k<8;k++)for(let n=1;n<=13;n++)d.push({n,s:suits===1?0:k%2,up:false});for(let i=d.length-1;i>0;i--){const j=K.ri(0,i);[d[i],d[j]]=[d[j],d[i]];}
  cols=[];for(let c=0;c<10;c++){cols.push([]);const n=c<4?6:5;for(let i=0;i<n;i++)cols[c].push(d.pop());cols[c][cols[c].length-1].up=true;}stock=d;done=0;moves=0;state='play';sel=null;undo=[];msg='';}
function snap(){undo.push(JSON.stringify({cols,stock,done,moves}));if(undo.length>60)undo.shift();}
function doUndo(){if(!undo.length||state!=='play')return;const o=JSON.parse(undo.pop());cols=o.cols;stock=o.stock;done=o.done;moves=o.moves;K.sfx('click');}
function movable(c,i){const col=cols[c];if(!col[i]||!col[i].up)return false;for(let k=i;k<col.length-1;k++){if(col[k].s!==col[k+1].s||col[k].n!==col[k+1].n+1)return false;}return true;}
function canDrop(c,card){const col=cols[c];if(!col.length)return true;const tp=col[col.length-1];return tp.up&&tp.n===card.n+1;}
function moveSeq(from,i,to){snap();const seq=cols[from].splice(i);cols[to].push(...seq);moves++;const l=cols[from];if(l.length&&!l[l.length-1].up)l[l.length-1].up=true;K.tone(500+seq.length*30,0.06,'triangle',0.1);checkRun(to);}
function checkRun(c){const col=cols[c];if(col.length<13)return;const s=col.length-13;if(col[s].n!==13||!movable(c,s))return;if(col.slice(s).some(x=>x.s!==col[s].s))return;
  col.splice(s);done++;const l=col;if(l.length&&!l[l.length-1].up)l[l.length-1].up=true;K.sfx('win');K.burst(80+c*92,400,40,['#ffd23f','#ff5a5f','#00d1ff'],300,0.9,7);
  if(done===8){state='over';const r=K.best('spider'+suits,moves,true);setTimeout(()=>K.menu({big:'🕷️',title:'¡Solitario completado!',text:'Movimientos: '+moves+(r.record?' · ¡Récord!':' · Mejor: '+r.best),btn:'↻ Otra partida',onPlay:reset,extra:sb(),bind:bd}),900);}}
function deal(){if(!stock.length)return;snap();for(let c=0;c<10&&stock.length;c++){const k=stock.pop();k.up=true;cols[c].push(k);}moves++;K.noise(0.2,0.12,2500);for(let c=0;c<10;c++)checkRun(c);}
function off(c){const col=cols[c];const ups=col.filter(x=>x.up).length,dn=col.length-ups;const avail=680-140-CH-dn*12;return Math.min(30,ups>1?avail/(ups-1):30);}
function cy(c,i){const col=cols[c];let y=20;const o=off(c);for(let k=0;k<i;k++)y+=col[k].up?o:12;return y;}
function hit(p){for(let c=0;c<10;c++){const x=12+c*94;if(p.x<x||p.x>x+CW)continue;const col=cols[c];for(let i=col.length-1;i>=0;i--){const y=cy(c,i);if(p.y>=y&&p.y<=y+(i===col.length-1?CH:Math.max(12,cy(c,i+1)-y)))return{c,i};}if(!col.length&&p.y>20&&p.y<20+CH)return{c,i:-1};}return null;}
function auto(c,i){const card=cols[c][i];let best=-1,sc=-1;for(let d=0;d<10;d++){if(d===c||!canDrop(d,card))continue;const col=cols[d];let s=col.length?(col[col.length-1].s===card.s?3:2):(i===0?0:1);if(s>sc){sc=s;best=d;}}return best;}
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play')return;const p=K.pos(e);
  if(p.x>840&&p.y>540){deal();return;}if(p.x>12&&p.x<150&&p.y>560){doUndo();return;}
  const h=hit(p);if(!h){sel=null;return;}
  if(sel&&h.c!==sel.c){if(canDrop(h.c,cols[sel.c][sel.i]))moveSeq(sel.c,sel.i,h.c);else K.tone(150,0.1,'square',0.05);sel=null;return;}
  if(h.i<0||!movable(h.c,h.i)){sel=null;K.tone(150,0.08,'square',0.05);return;}
  const d=auto(h.c,h.i);if(d>=0){moveSeq(h.c,h.i,d);sel=null;}else sel=h;});
K.on('KeyZ',()=>doUndo());K.on('Space',()=>{if(K.playing&&state==='play')deal();});
function card(x,y,c,hi){if(!c.up){ctx.fillStyle='#ff5a5f';K.rr(ctx,x,y,CW,CH,8);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<4;i++)for(let j=0;j<5;j++){ctx.beginPath();ctx.arc(x+14+i*19,y+14+j*22,4,0,7);ctx.fill();}return;}
  ctx.fillStyle='#fff';K.rr(ctx,x,y,CW,CH,8);ctx.fill();ctx.strokeStyle=hi?'#00b3ff':'#111';ctx.lineWidth=hi?5:2.5;ctx.stroke();const col=c.s?'#e2364f':'#151525';
  ctx.fillStyle=col;ctx.font='bold 24px Bangers,"Lilita One",sans-serif';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText(RN[c.n]+SU[c.s],x+7,y+4);ctx.font='44px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(SU[c.s],x+CW/2,y+CH/2+12);}
function draw(){K.base();ctx.fillStyle='#00a6a6';ctx.fillRect(0,0,960,680);ctx.fillStyle='rgba(255,255,255,.12)';for(let y=0;y<680;y+=20)for(let x=(y/20)%2*10;x<960;x+=20){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
  if(!cols)return;
  for(let c=0;c<10;c++){const x=12+c*94;ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=3;ctx.setLineDash([8,6]);K.rr(ctx,x,20,CW,CH,8);ctx.stroke();ctx.setLineDash([]);
    cols[c].forEach((k,i)=>card(x,cy(c,i),k,sel&&sel.c===c&&i>=sel.i));}
  for(let i=0;i<Math.ceil(stock.length/10);i++)card(850+i*8,550,{up:false});K.text(ctx,stock.length?'Repartir':'',893,530,20,'#fff');
  for(let i=0;i<done;i++){ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(400+i*26,640,11,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=2;ctx.stroke();}
  K.text(ctx,'Escaleras: '+done+'/8 · Movimientos: '+moves,500,610,20,'#fff');
  ctx.fillStyle='#fff';K.rr(ctx,12,600,138,52,14);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.stroke();K.text(ctx,'↶ Deshacer',81,626,20,'#111');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,300);draw();});
function sb(){return '<button type="button" class="play" id="s1" style="opacity:'+(suits===1?1:.6)+'">1 palo</button><button type="button" class="play" id="s2" style="opacity:'+(suits===2?1:.6)+'">2 palos</button>';}
function bd(ov){const a=ov.querySelector('#s1'),b=ov.querySelector('#s2');a.onclick=()=>{suits=1;K.save('spider-s',1);a.style.opacity=1;b.style.opacity=.6;};b.onclick=()=>{suits=2;K.save('spider-s',2);b.style.opacity=1;a.style.opacity=.6;};}
K.menu({big:'🕷️',title:'Solitario Araña',text:'Ordena las cartas de K a A dentro de las 10 columnas. Una escalera completa del mismo palo desaparece. Haz las 8 para ganar. Mueve grupos ordenados del mismo palo y reparte del mazo cuando te atasques.',onPlay:reset,extra:sb(),bind:bd,hint:'Toca una carta: se mueve sola al mejor sitio · Z deshacer · Espacio repartir'});
window.__g={get state(){return state;},get cols(){return cols;},get done(){return done;},deal,moveSeq,movable,canDrop};
})();
