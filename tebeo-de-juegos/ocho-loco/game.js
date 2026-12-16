// Ocho Loco — juego de descarte contra dos rivales. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,640,860);
const SU=['♠','♥','♦','♣'],SCOL=['#1b1b2f','#e2364f','#e2364f','#1b1b2f'],RN=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'];
let deck,pile,hands,turn,cur,state='menu',ct=0,choose=false,msg='',t=0,draw2=0,wins=K.load('ocho-w',0),dir=1,HB=[],SB=[];
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=K.ri(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}
function reset(){deck=[];for(let s=0;s<4;s++)for(let n=1;n<=13;n++)deck.push({s,n});shuffle(deck);hands=[[],[],[]];for(let i=0;i<7;i++)hands.forEach(h=>h.push(deck.pop()));
  let f;do{f=deck.pop();if(f.n===8||f.n===2){deck.unshift(f);f=null;}}while(!f);pile=[f];cur=f.s;turn=0;state='play';choose=false;draw2=0;dir=1;msg='Te toca: juega el mismo palo o número';}
const top=()=>pile[pile.length-1];
const ok=c=>c.n===8||c.s===cur||c.n===top().n;
function take(p,n){for(let i=0;i<n;i++){if(!deck.length){const tp=pile.pop();deck=shuffle(pile);pile=[tp];}if(deck.length)hands[p].push(deck.pop());}}
function next(){turn=(turn+dir+3)%3;ct=0.9;if(draw2){take(turn,2);msg=(turn===0?'Robas 2':'Rival '+turn+' roba 2');draw2=0;K.tone(180,0.2,'sawtooth',0.08);turn=(turn+dir+3)%3;}
  if(turn===0&&state==='play')msg+=(msg?' · ':'')+'Tu turno';}
function playCard(p,i,suit){const c=hands[p].splice(i,1)[0];pile.push(c);cur=c.s;K.tone(p===0?560:420,0.07,'triangle',0.1);
  if(c.n===2)draw2=1;if(c.n===12)dir=-dir;
  if(!hands[p].length){state='over';const w=p===0;if(w){wins++;K.save('ocho-w',wins);}K.sfx(w?'win':'lose');setTimeout(()=>K.menu({big:w?'🏆':'🎴',title:w?'¡Te has quedado sin cartas!':'Gana el rival '+p,text:'Victorias: '+wins,btn:'↻ Otra mano',onPlay:reset}),800);return;}
  if(c.n===8){if(p===0){choose=true;msg='Elige el palo';return;}cur=suit;msg='Rival '+p+' cambia a '+SU[suit];}else msg='';
  next();}
function botMove(){const h=hands[turn];let idx=h.findIndex(c=>ok(c)&&c.n!==8);if(idx<0)idx=h.findIndex(c=>ok(c));
  if(idx<0){take(turn,1);const c=h[h.length-1];if(ok(c))idx=h.length-1;else{msg='Rival '+turn+' roba';next();return;}}
  const cnt=[0,0,0,0];h.forEach(c=>{if(c.n!==8)cnt[c.s]++;});playCard(turn,idx,cnt.indexOf(Math.max(...cnt)));}
function userTap(p){if(choose){for(const b of SB)if(Math.hypot(p.x-b.x,p.y-b.y)<44){cur=b.s;choose=false;msg='Cambias a '+SU[b.s];next();return;}return;}
  if(turn!==0)return;if(p.x>180&&p.x<280&&p.y>330&&p.y<470){take(0,1);const c=hands[0][hands[0].length-1];if(!ok(c)){msg='Robas y pasas';next();}else msg='Has robado una que sirve';K.sfx('click');return;}
  for(let k=HB.length-1;k>=0;k--){const b=HB[k];if(p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+130){if(ok(hands[0][b.i]))playCard(0,b.i);else{msg='Esa carta no se puede jugar';K.tone(150,0.1,'square',0.06);}return;}}}
cv.addEventListener('pointerdown',e=>{if(K.playing&&state==='play')userTap(K.pos(e));});
K.on('Space',()=>{if(K.playing&&state==='play'&&turn===0&&!choose)userTap({x:230,y:400});});
function card(x,y,c,w,h,hi,dim){ctx.fillStyle='rgba(0,0,0,.3)';K.rr(ctx,x+3,y+5,w,h,9);ctx.fill();ctx.fillStyle=dim?'#d9d4c7':'#fff';K.rr(ctx,x,y,w,h,9);ctx.fill();ctx.lineWidth=hi?5:2.5;ctx.strokeStyle=hi?'#00d1ff':'#111';ctx.stroke();
  ctx.fillStyle=c.n===8?'#9b30ff':SCOL[c.s];ctx.font='bold 26px Bangers,"Lilita One",sans-serif';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText(RN[c.n],x+8,y+6);ctx.font='22px sans-serif';ctx.fillText(SU[c.s],x+8,y+34);
  ctx.font=(w*0.5)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(c.n===8?'★':SU[c.s],x+w/2+8,y+h/2+10);}
function back(x,y,w,h){ctx.fillStyle='#2b59c3';K.rr(ctx,x,y,w,h,8);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.stroke();ctx.fillStyle='#ffd23f';ctx.font='bold 22px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('8',x+w/2,y+h/2);}
function draw(){K.base();ctx.fillStyle='#ffde59';ctx.fillRect(0,0,640,860);ctx.fillStyle='rgba(255,80,80,.18)';for(let y=0;y<860;y+=18)for(let x=(y/18)%2*9;x<640;x+=18){ctx.beginPath();ctx.arc(x,y,3.5,0,7);ctx.fill();}
  if(!hands)return;
  [1,2].forEach(p=>{const h=hands[p],bx=p===1?40:420;ctx.fillStyle=turn===p?'#ff5a5f':'#fff';K.rr(ctx,bx,20,180,150,16);ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#111';ctx.stroke();
    for(let i=0;i<Math.min(h.length,8);i++)back(bx+16+i*14,50,50,72);K.text(ctx,'Rival '+p+': '+h.length,bx+90,145,22,'#fff');});
  back(180,330,100,140);K.text(ctx,'ROBAR',230,490,20,'#111');card(340,330,top(),100,140);
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(520,400,40,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.stroke();ctx.fillStyle=SCOL[cur];ctx.font='44px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(SU[cur],520,402);
  K.text(ctx,dir>0?'↻':'↺',600,330,34,'#111');
  ctx.fillStyle='#fff';K.rr(ctx,40,220,560,60,18);ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#111';ctx.stroke();K.text(ctx,msg||'…',320,250,22,'#ff5a5f');
  const h=hands[0],n=h.length,w=96,gap=Math.min(104,(600-w)/Math.max(1,n-1));HB=[];h.forEach((c,i)=>{const x=20+i*gap,pl=turn===0&&!choose&&ok(c),y=640-(pl?16+Math.sin(t*5+i)*3:0);HB.push({x,y,w:i===n-1?w:gap,i});card(x,y,c,w,136,pl,turn===0&&!pl);});
  K.text(ctx,'Tus cartas: '+n,320,820,22,'#111');
  if(choose){ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(0,0,640,860);K.text(ctx,'¿Qué palo quieres?',320,330,36,'#fff');SB=[];SU.forEach((s,i)=>{const x=140+i*120,y=430;SB.push({x,y,s:i});ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,44,0,7);ctx.fill();ctx.fillStyle=SCOL[i];ctx.font='52px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y+2);});}}
K.loop(dt=>{t+=dt;if(state==='play'&&turn!==0){ct-=dt;if(ct<=0)botMove();}draw();});
K.menu({big:'🎴',title:'Ocho Loco',text:'Quédate sin cartas antes que tus dos rivales. Juega una carta del mismo palo o número. El 8 es comodín y cambia el palo, el 2 hace robar dos al siguiente y la Q cambia el sentido.',onPlay:reset,hint:'Toca una carta · toca el mazo o Espacio para robar'});
window.__g={get state(){return state;},get hands(){return hands;},get turn(){return turn;},get cur(){return cur;}};
})();
