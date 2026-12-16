// Cinco Dados — tira, guarda y anota combinaciones en 13 casillas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,880);
const CATS=[['Unos',1],['Doses',2],['Treses',3],['Cuatros',4],['Cincos',5],['Seises',6],['Trío','3k'],['Póker','4k'],['Full','fh'],['Escalera corta','ss'],['Escalera larga','ls'],['Cinco iguales','y'],['Suerte','ch']];
let D,hold,rolls,card,state='menu',t=0,spin=0,B=[],round;
function reset(){D=[1,2,3,4,5];hold=[0,0,0,0,0];rolls=0;card=new Array(13).fill(null);state='play';round=1;}
function cnt(){const c=[0,0,0,0,0,0,0];D.forEach(d=>c[d]++);return c;}
function score(k){const c=cnt(),s=D.reduce((a,b)=>a+b,0),mx=Math.max(...c),k2=CATS[k][1];if(typeof k2==='number')return c[k2]*k2;
  const has=(a)=>a.every(v=>c[v]>0);switch(k2){case '3k':return mx>=3?s:0;case '4k':return mx>=4?s:0;case 'fh':return (c.includes(3)&&c.includes(2))?25:0;case 'ss':return (has([1,2,3,4])||has([2,3,4,5])||has([3,4,5,6]))?30:0;case 'ls':return (has([1,2,3,4,5])||has([2,3,4,5,6]))?40:0;case 'y':return mx===5?50:0;case 'ch':return s;}return 0;}
function upper(){return card.slice(0,6).reduce((a,b)=>a+(b||0),0);}function total(){const u=upper();return card.reduce((a,b)=>a+(b||0),0)+(u>=63?35:0);}
function roll(){if(state!=='play'||rolls>=3||spin>0)return;spin=0.5;rolls++;K.noise(0.3,0.2,1500,null,'bandpass');}
function settle(){for(let i=0;i<5;i++)if(!hold[i])D[i]=K.ri(1,6);const c=cnt();if(Math.max(...c)===5){K.sfx('win');K.burst(300,180,40,['#ffd23f','#ff4d6d','#3dd2ff'],260,0.9,6);}else K.tone(600,0.05,'triangle',0.1);}
function pick(k){if(state!=='play'||rolls===0||card[k]!==null||spin>0)return;card[k]=score(k);K.sfx(card[k]?'coin':'click');rolls=0;hold=[0,0,0,0,0];round++;
  if(card.every(v=>v!==null)){state='over';const tt=total(),b=K.best('yatz',tt);K.sfx('win');setTimeout(()=>K.menu({big:'🎲',title:'¡Hoja completa!',text:'Puntos: <b>'+tt+'</b>'+(upper()>=63?' (incluye bonus +35)':'')+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra hoja',onPlay:reset}),700);}}
cv.addEventListener('pointerdown',e=>{if(!K.playing)return;const p=K.pos(e);for(const b of B)if(p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h){b.fn();return;}});
K.on('Space',roll);for(let i=1;i<=5;i++)K.on('Digit'+i,()=>{if(rolls>0)hold[i-1]^=1;});
function die(x,y,s,v,h,rot){ctx.save();ctx.translate(x+s/2,y+s/2);ctx.rotate(rot);ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=10;ctx.shadowOffsetY=4;ctx.fillStyle=h?'#ffe08a':'#fff';K.rr(ctx,-s/2,-s/2,s,s,16);ctx.fill();ctx.shadowBlur=0;if(h){ctx.strokeStyle='#ff8a00';ctx.lineWidth=4;K.rr(ctx,-s/2,-s/2,s,s,16);ctx.stroke();}
  const P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};ctx.fillStyle=v===1||v===4?'#e0244d':'#222';P[v].forEach(q=>{ctx.beginPath();ctx.arc(q[0]*s*0.26,q[1]*s*0.26,s*0.09,0,7);ctx.fill();});ctx.restore();}
function draw(){K.base();B=[];const g=ctx.createLinearGradient(0,0,0,880);g.addColorStop(0,'#0f5132');g.addColorStop(1,'#14532d');ctx.fillStyle=g;ctx.fillRect(0,0,600,880);if(!D)return;
  K.text(ctx,'Turno '+Math.min(13,round)+'/13',30,36,24,'#ffd23f','left');K.text(ctx,'Total: '+total(),570,36,24,'#fff','right');
  for(let i=0;i<5;i++){const x=24+i*114,y=80;const sp=spin>0&&!hold[i];die(x,y+(sp?Math.sin(t*40+i)*8:0),96,sp?K.ri(1,6):D[i],hold[i],sp?Math.sin(t*30+i):0);B.push({x,y,w:96,h:96,fn:()=>{if(rolls>0&&spin<=0){hold[i]^=1;K.sfx('click');}}});if(hold[i])K.text(ctx,'GUARDADO',x+48,y+112,13,'#ffd23f','center','Nunito,sans-serif');}
  const can=rolls<3&&state==='play';B.push({x:150,y:205,w:300,h:62,fn:roll});ctx.fillStyle=can?'#ff7a1a':'#555';K.rr(ctx,150,205,300,62,20);ctx.fill();K.text(ctx,rolls===0?'🎲 Tirar dados':can?'🎲 Volver a tirar ('+(3-rolls)+')':'Elige casilla',300,236,24,'#fff');
  for(let k=0;k<13;k++){const col=k<6?0:1,row=k<6?k:k-6,x=20+col*290,y=300+row*70,w=270,h=60;const done=card[k]!==null,pv=rolls>0&&!done?score(k):null;
    ctx.fillStyle=done?'rgba(255,255,255,.12)':'rgba(255,255,255,.92)';K.rr(ctx,x,y,w,h,12);ctx.fill();if(!done&&rolls>0)B.push({x,y,w,h,fn:()=>pick(k)});
    K.text(ctx,CATS[k][0],x+14,y+h/2,20,done?'#cfe':'#14532d','left','Nunito,sans-serif');K.text(ctx,done?String(card[k]):(pv!=null?String(pv):'–'),x+w-16,y+h/2,24,done?'#fff':(pv?'#e05a00':'#999'),'right');}
  const u=upper();K.text(ctx,'Bonus (63+ arriba): '+(u>=63?'+35 ✔':u+'/63'),160,300+6*70+30,17,'#ffd23f','center','Nunito,sans-serif');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(spin>0){spin-=dt;if(spin<=0)settle();}K.stepParts(dt,200);draw();});reset();state='menu';
K.menu({big:'🎲',title:'Cinco Dados',text:'Tira hasta 3 veces por turno, guardando los dados que quieras. Después anota el resultado en una de las 13 casillas (trío, full, escaleras, cinco iguales…). Si sumas 63 o más en la parte de números, ganas 35 de bonus.',onPlay:reset,hint:'Toca un dado para guardarlo · Espacio tira · teclas 1–5 guardan'});
window.__g={get state(){return state;},get dice(){return D;},set dice(v){D=v;},roll,pick,score,get rolls(){return rolls;},set rolls(v){rolls=v;},total};
})();
