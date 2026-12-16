// Diez Mil — tira 6 dados, guarda los que puntúan y arriesga o planta. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let dice,kept,held,turnPts,sc,who,state='menu',t=0,rolling=0,msg='',aiT=0;const GOAL=5000;
function scoreSet(v){const c=[0,0,0,0,0,0,0];v.forEach(x=>c[x]++);let s=0;if(v.length===6&&c.slice(1).every(n=>n===1))return 1500;if(v.length===6&&c.filter(n=>n===2).length===3)return 750;
  for(let f=1;f<=6;f++){if(c[f]>=3){let b=f===1?1000:f*100;b*=Math.pow(2,c[f]-3);s+=b;c[f]=0;}}s+=c[1]*100+c[5]*50;c[1]=0;c[5]=0;return c.slice(1).some(n=>n)?-1:s;}
function anyScore(v){const c=[0,0,0,0,0,0,0];v.forEach(x=>c[x]++);return c[1]||c[5]||c.some(n=>n>=3)||(v.length===6&&(c.slice(1).every(n=>n===1)||c.filter(n=>n===2).length===3));}
function reset(){sc=[0,0];who=0;newTurn();state='play';}
function newTurn(){dice=[];held=[];kept=0;turnPts=0;msg=who?'Turno de la máquina':'Tu turno: tira los dados';roll(6);}
function roll(n){dice=Array.from({length:n},()=>K.ri(1,6));held=Array(n).fill(false);rolling=0.6;K.noise(0.4,0.15,900,null,'bandpass');setTimeout(()=>{if(!anyScore(dice)){msg='¡Sin puntos! Pierdes '+turnPts;turnPts=0;K.sfx('lose');setTimeout(pass,1400);}},650);}
function selVal(){const v=dice.filter((d,i)=>held[i]);return v.length?scoreSet(v):0;}
function rerun(){const s=selVal();if(s<=0){msg='Elige dados que puntúen';K.tone(150,0.08,'square',0.06);return;}turnPts+=s;const left=dice.length-held.filter(Boolean).length;roll(left||6);msg='Llevas '+turnPts+' este turno';}
function bank(){const s=selVal();if(s<0)return;turnPts+=Math.max(0,s);sc[who]+=turnPts;K.sfx('coin');msg=(who?'La máquina guarda ':'Guardas ')+turnPts;if(sc[who]>=GOAL){state='over';setTimeout(()=>{K.sfx(who?'lose':'win');const rb=who?null:K.best('diezmil-wins',(K.load('best-diezmil-wins',0)||0)+1);K.menu({big:'🎲',title:who?'Gana la máquina':'¡Has ganado!',text:'Marcador '+sc[0]+' - '+sc[1]+' (a '+GOAL+').',btn:'↻ Otra partida',onPlay:reset});},900);return;}setTimeout(pass,900);}
function pass(){if(state!=='play')return;who=1-who;newTurn();aiT=1.2;}
function aiStep(){if(rolling>0)return;if(!anyScore(dice))return;// elige todos los dados que puntúan
  held=dice.map(()=>false);const c={};dice.forEach((d,i)=>{(c[d]=c[d]||[]).push(i);});for(const f in c){if(c[f].length>=3||f==='1'||f==='5')c[f].forEach(i=>held[i]=true);}if(scoreSet(dice)>0)held=dice.map(()=>true);
  const s=selVal(),left=dice.length-held.filter(Boolean).length;if(turnPts+s>=350&&(left<=2&&left>0||turnPts+s>=600||sc[1]+turnPts+s>=GOAL))bank();else rerun();aiT=1.3;}
const B={roll:{x:60,y:740,w:220,h:70},bank:{x:320,y:740,w:220,h:70}};
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing||who||rolling>0)return;const p=K.pos(e);dice.forEach((d,i)=>{const x=pos(i).x,y=pos(i).y;if(Math.abs(p.x-x)<46&&Math.abs(p.y-y)<46){held[i]=!held[i];K.sfx('click');}});const hit=b=>p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+b.h;if(hit(B.roll))rerun();if(hit(B.bank)&&(turnPts+Math.max(0,selVal())>0)&&selVal()>=0)bank();});
K.on('Space',()=>{if(!who)rerun();});K.on('Enter',()=>{if(!who&&selVal()>=0&&turnPts+selVal()>0)bank();});
const pos=i=>({x:130+(i%3)*170,y:380+Math.floor(i/3)*150});
function die(v,x,y,h,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle='rgba(0,0,0,.2)';K.rr(ctx,-40,-36,86,86,16);ctx.fill();ctx.fillStyle=h?'#ffd166':'#fffaf0';K.rr(ctx,-43,-43,86,86,16);ctx.fill();ctx.strokeStyle='#3d3d3d';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle=v===1||v===5?'#e63946':'#3d3d3d';const P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[v];P.forEach(([a,b])=>{ctx.beginPath();ctx.arc(a*22,b*22,8,0,7);ctx.fill();});ctx.restore();}
function draw(){K.base();ctx.fillStyle='#9a031e';ctx.fillRect(0,0,600,860);ctx.fillStyle='#5f0f40';K.rr(ctx,20,250,560,460,30);ctx.fill();ctx.fillStyle='rgba(255,255,255,.04)';for(let i=0;i<60;i++)ctx.fillRect((i*67)%560+20,(i*131)%460+250,3,3);
  K.text(ctx,'DIEZ MIL',300,60,44,'#ffd166');if(!dice)return;K.text(ctx,'Tú '+sc[0]+'   ·   Máquina '+sc[1],300,115,26,'#fff');K.text(ctx,'Meta: '+GOAL,300,148,18,'#ffccd5');K.text(ctx,msg,300,200,22,'#fff');K.text(ctx,'Este turno: '+turnPts+(selVal()>0?' + '+selVal():''),300,232,20,'#ffd166');
  dice.forEach((d,i)=>{const p=pos(i);die(rolling>0?K.ri(1,6):d,p.x,p.y+(held[i]?-10:0),held[i],rolling>0?Math.sin(t*30+i)*0.6:((i*37)%7-3)*0.03);});
  const on=!who&&rolling<=0;[['roll','🎲 Tirar','#ff7a59'],['bank','💰 Plantarse','#06a77d']].forEach(([k,tx,c])=>{const b=B[k];ctx.globalAlpha=on?1:.4;ctx.fillStyle=c;K.rr(ctx,b.x,b.y,b.w,b.h,18);ctx.fill();K.text(ctx,tx,b.x+b.w/2,b.y+b.h/2,24,'#fff');ctx.globalAlpha=1;});
  K.text(ctx,'1 = 100 · 5 = 50 · trío = valor×100 (tres 1 = 1000) · escalera 1-6 = 1500',300,835,14,'#ffccd5');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(rolling>0)rolling-=dt;if(state==='play'&&K.playing&&who===1){aiT-=dt;if(aiT<=0)aiStep();}K.stepParts(dt,300);draw();});
K.menu({big:'🎲',title:'Diez Mil',text:'Tira 6 dados y aparta los que puntúan (1, 5, tríos, escalera…). Puedes volver a tirar los demás para sumar más, pero si sale una tirada sin puntos pierdes lo del turno. Gana quien llegue antes a 5000.',onPlay:reset,hint:'Toca dados para apartarlos · Espacio tira · Enter se planta'});
window.__g={get state(){return state;},get dice(){return dice;},get sc(){return sc;},get who(){return who;},scoreSet};
})();
