// Escoba del 15 — con baraja española: suma 15 con tu carta y las de la mesa. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,640,860);
const PAL=['oros','copas','espadas','bastos'],PC=['#e9a400','#d62828','#3a86ff','#2d6a4f'],PE=['🪙','🍷','🗡️','🪵'];
const val=c=>c.n<=7?c.n:c.n-2;// sota 8, caballo 9, rey 10 -> valores 8,9,10
const lab=c=>c.n<=7?c.n:['S','C','R'][c.n-8];
let state='menu',t=0,deck,mesa,hand,ai,cap,esc,turn,sel,msg,last,tot;
function mk(){const d=[];for(let p=0;p<4;p++)for(let n=1;n<=10;n++)d.push({p,n});for(let i=d.length-1;i>0;i--){const j=K.ri(0,i);[d[i],d[j]]=[d[j],d[i]];}return d;}
function deal(){hand=deck.splice(0,3);ai=deck.splice(0,3);}
function reset(){deck=mk();mesa=deck.splice(0,4);cap=[[],[]];esc=[0,0];deal();turn=0;sel=new Set();msg='Elige carta y cartas de la mesa que sumen 15';last=null;tot=tot||[0,0];state='play';}
function subsets(c){const r=[];const m=mesa.length;for(let s=1;s<(1<<m);s++){let sum=val(c);const pick=[];for(let i=0;i<m;i++)if(s>>i&1){sum+=val(mesa[i]);pick.push(i);}if(sum===15)r.push(pick);}return r;}
function play(who,ci,pick){const H=who?ai:hand;const c=H.splice(ci,1)[0];if(pick&&pick.length){const got=pick.map(i=>mesa[i]);mesa=mesa.filter((_,i)=>!pick.includes(i));cap[who].push(c,...got);last=who;if(!mesa.length){esc[who]++;msg=(who?'La máquina':'¡Tú')+' hace escoba!';K.sfx(who?'bad':'win');K.burst(320,400,40,['#ffe066','#ff7a6b'],250,1,5);}else{msg=(who?'La máquina':'Tú')+' se lleva '+got.length+' carta(s)';K.sfx('coin');}}else{mesa.push(c);msg=(who?'La máquina':'Tú')+' deja '+lab(c)+' de '+PAL[c.p];K.tone(300,0.05,'triangle',0.06);}
  sel=new Set();turn=1-turn;if(!hand.length&&!ai.length){if(deck.length)deal();else return end();}if(turn===1)setTimeout(aiMove,900);}
function aiMove(){if(state!=='play')return;let best=null;ai.forEach((c,ci)=>subsets(c).forEach(p=>{const sc=p.length+(p.length===mesa.length?10:0)+p.filter(i=>mesa[i].p===0).length*0.5+(p.some(i=>mesa[i].p===0&&mesa[i].n===7)||c.p===0&&c.n===7?3:0);if(!best||sc>best.sc)best={ci,p,sc};}));if(best)play(1,best.ci,best.p);else{let ci=0;ai.forEach((c,i)=>{if(val(c)<val(ai[ci]))ci=i;});play(1,ci,null);}}
function points(w){const c=cap[w],o=cap[1-w];let p=esc[w];if(c.length>o.length)p++;const oc=x=>x.filter(k=>k.p===0).length;if(oc(c)>oc(o))p++;if(c.some(k=>k.p===0&&k.n===7))p++;const s7=x=>x.filter(k=>k.n===7).length;if(s7(c)>s7(o))p++;return p;}
function end(){if(mesa.length&&last!=null)cap[last].push(...mesa);mesa=[];const a=points(0),b=points(1);tot[0]+=a;tot[1]+=b;state='over';K.sfx(a>=b?'win':'lose');const r=K.best('escoba',a-b);setTimeout(()=>K.menu({big:'🧹',title:a>b?'¡Ganas la mano '+a+'–'+b+'!':a===b?'Empate '+a+'–'+b:'Pierdes '+a+'–'+b,text:'Puntos: escobas, más cartas, más oros, el siete de oros y más sietes. Marcador total: tú '+tot[0]+' – máquina '+tot[1]+'.',btn:'↻ Otra mano',onPlay:reset}),800);}
function card(x,y,c,on,small){const w=small?70:92,h=small?104:136;ctx.fillStyle='rgba(61,44,46,.25)';K.rr(ctx,x+3,y+6,w,h,10);ctx.fill();ctx.fillStyle=on?'#fff3c4':'#fffaf3';K.rr(ctx,x,y,w,h,10);ctx.fill();ctx.strokeStyle=on?'#ff7a6b':PC[c.p];ctx.lineWidth=on?5:3;ctx.stroke();K.text(ctx,lab(c)+'',x+18,y+20,22,PC[c.p]);K.text(ctx,PE[c.p],x+w/2,y+h/2+6,small?30:40,'#000');K.text(ctx,'('+val(c)+')',x+w-20,y+h-16,14,'#8a7072');}
const mesaPos=i=>({x:40+(i%5)*114,y:260+Math.floor(i/5)*150});const handPos=i=>({x:150+i*120,y:640});
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing||turn!==0)return;const p=K.pos(e);for(let i=0;i<mesa.length;i++){const q=mesaPos(i);if(p.x>q.x&&p.x<q.x+92&&p.y>q.y&&p.y<q.y+136){sel.has(i)?sel.delete(i):sel.add(i);K.sfx('click');return;}}
  for(let i=0;i<hand.length;i++){const q=handPos(i);if(p.x>q.x&&p.x<q.x+92&&p.y>q.y&&p.y<q.y+136){const pick=[...sel];if(pick.length){const s=val(hand[i])+pick.reduce((a,j)=>a+val(mesa[j]),0);if(s!==15){msg='Suma '+s+', no 15. Ajusta la selección';K.sfx('bad');return;}play(0,i,pick);}else{const can=subsets(hand[i]);if(can.length===1){play(0,i,can[0]);}else if(can.length>1){msg='Marca en la mesa qué cartas te llevas';K.sfx('bad');}else play(0,i,null);}return;}}});
function draw(){K.base();ctx.fillStyle='#2d6a4f';ctx.fillRect(0,0,640,860);ctx.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<40;i++)ctx.fillRect((i*71)%640,(i*113)%860,30,2);if(!mesa)return;
  ai.forEach((c,i)=>{ctx.fillStyle='#ff7a6b';K.rr(ctx,200+i*84,40,70,104,10);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();K.text(ctx,'✿',235+i*84,92,30,'#fff');});K.text(ctx,'Máquina · '+cap[1].length+' cartas · '+esc[1]+' escobas',320,170,18,'#c9f0e4');
  mesa.forEach((c,i)=>{const q=mesaPos(i);card(q.x,q.y,c,sel.has(i));});hand.forEach((c,i)=>{const q=handPos(i);card(q.x,q.y,c,false);});
  K.text(ctx,'Tú · '+cap[0].length+' cartas · '+esc[0]+' escobas · mazo '+deck.length,320,800,18,'#c9f0e4');K.text(ctx,msg,320,220,19,'#fff');if(turn===1&&state==='play')K.text(ctx,'Juega la máquina…',320,610,18,'#ffe066');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,300);draw();});
K.menu({big:'🧹',title:'Escoba del 15',text:'Baraja española (sota 8, caballo 9, rey 10). Juega una carta y llévate cartas de la mesa que, junto con la tuya, sumen 15. Si dejas la mesa vacía, ¡escoba! Al final puntúan las escobas, tener más cartas, más oros, el siete de oros y más sietes.',onPlay:reset,hint:'Marca cartas de la mesa y toca tu carta'});
window.__g={get state(){return state;},get mesa(){return mesa;},get hand(){return hand;},get turn(){return turn;},subsets,play};
})();
