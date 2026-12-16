// El Barquero — cruza el río con el lobo, la cabra y la col sin que nadie se coma a nadie. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const LV=[{n:'Lobo, cabra y col',it:[{e:'🐺',k:'lobo'},{e:'🐐',k:'cabra'},{e:'🥬',k:'col'}],cap:1,bad:[['lobo','cabra'],['cabra','col']]},
{n:'Zorro, gallina y maíz',it:[{e:'🦊',k:'lobo'},{e:'🐔',k:'cabra'},{e:'🌽',k:'col'}],cap:1,bad:[['lobo','cabra'],['cabra','col']]},
{n:'Gato, ratón, queso y perro',it:[{e:'🐶',k:'perro'},{e:'🐱',k:'gato'},{e:'🐭',k:'raton'},{e:'🧀',k:'queso'}],cap:2,bad:[['perro','gato'],['gato','raton'],['raton','queso']]}];
let state='menu',t=0,lv,side,boat,bx,moving,trips,msg,solved;
function load(i){lv=i;side={};LV[i].it.forEach(o=>side[o.k]=0);boat=[];bx=0;moving=0;trips=0;msg='Toca a quien quieras subir a la barca';}
function reset(){solved=0;load(0);state='play';}
const where=k=>boat.includes(k)?'b':side[k];
function check(){const L=LV[lv];const farm=bx;// el barquero está en la orilla bx
  for(const s of [0,1]){if(s===farm)continue;const here=L.it.filter(o=>side[o.k]===s&&!boat.includes(o.k)).map(o=>o.k);for(const [a,b] of L.bad)if(here.includes(a)&&here.includes(b)){return L.it.find(o=>o.k===a).e+' se ha comido a '+L.it.find(o=>o.k===b).e;}}return null;}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||moving||!K.playing)return;const p=K.pos(e);const L=LV[lv];
  if(p.y>560&&p.y<660&&Math.abs(p.x-(bx?440:160))<110&&p.y>600){go();return;}
  L.it.forEach((o,i)=>{const pos=itemPos(o.k,i);if(Math.hypot(p.x-pos.x,p.y-pos.y)<40){if(boat.includes(o.k)){boat=boat.filter(x=>x!==o.k);side[o.k]=bx;K.sfx('click');}else if(side[o.k]===bx&&boat.length<L.cap){boat.push(o.k);K.sfx('click');}}});});
function go(){moving=1;K.noise(.3,.04,500);}
function itemPos(k,i){if(boat.includes(k)){const j=boat.indexOf(k);return{x:(bx?440:160)+(moving?(bx?-1:1)*moving*0:0)-30+j*60,y:570};}const s=side[k];return{x:s?510:90,y:200+i*90};}
function update(dt){if(moving){moving+=dt*0.9;if(moving>=2){moving=0;bx=1-bx;trips++;boat.forEach(k=>side[k]=bx);const bad=check();if(bad){msg=bad;K.sfx('lose');state='over';const r=K.best('el-barquero',solved);setTimeout(()=>K.menu({big:'⛵',title:'¡Ay!',text:bad+'. Piensa: a veces hay que llevar a alguien de vuelta. Acertijos resueltos: '+solved+'. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Reintentar',onPlay:()=>{state='play';load(lv);}}),600);return;}
  if(LV[lv].it.every(o=>side[o.k]===1)&&!boat.length||LV[lv].it.every(o=>side[o.k]===1)&&bx===1){solved++;K.sfx('win');K.burst(450,300,30,['#ffd166','#2a9d8f'],220,.7,6);msg='¡Resuelto en '+trips+' viajes!';setTimeout(()=>{if(lv<LV.length-1)load(lv+1);else{state='over';K.best('el-barquero',solved);K.menu({big:'🏆',title:'¡Todos resueltos!',text:'Has cruzado el río en los '+LV.length+' acertijos.',btn:'↻ Empezar de nuevo',onPlay:reset});}},1200);}else msg='Viajes: '+trips;}}}
function draw(){K.base();ctx.fillStyle='#95d5b2';ctx.fillRect(0,0,600,860);ctx.fillStyle='#48cae4';ctx.fillRect(180,0,240,860);for(let i=0;i<12;i++){ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=2;const y=(i*80+t*30)%860;ctx.beginPath();ctx.moveTo(200,y);ctx.quadraticCurveTo(300,y+10,400,y);ctx.stroke();}if(lv==null)return;const L=LV[lv];
  K.text(ctx,L.n,300,40,24,'#1b4332');K.text(ctx,'Barca: '+L.cap+' pasajero'+(L.cap>1?'s':'')+' + barquero',300,76,16,'#1b4332');
  const shift=moving?(moving<1?0:0):0;const boatX=moving?(bx?440-(moving/2)*280:160+(moving/2)*280):(bx?440:160);ctx.fillStyle='#7f5539';ctx.beginPath();ctx.moveTo(boatX-100,590);ctx.lineTo(boatX+100,590);ctx.lineTo(boatX+70,640);ctx.lineTo(boatX-70,640);ctx.fill();K.text(ctx,'🧑‍🌾',boatX+70,560,40,'#000');
  L.it.forEach((o,i)=>{let p=itemPos(o.k,i);if(boat.includes(o.k))p={x:boatX-40+boat.indexOf(o.k)*55,y:565};ctx.fillStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.arc(p.x,p.y,36,0,7);ctx.fill();K.text(ctx,o.e,p.x,p.y+2,44,'#000');});
  if(!moving){ctx.fillStyle='#2a9d8f';K.rr(ctx,(bx?440:160)-90,670,180,60,16);ctx.fill();K.text(ctx,'⛵ Cruzar',bx?440:160,700,24,'#fff');}
  K.text(ctx,msg,300,800,18,'#1b4332');K.drawParts(ctx);}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||moving||!K.playing)return;const p=K.pos(e);if(p.y>670&&p.y<730&&Math.abs(p.x-(bx?440:160))<90)go();});
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'⛵',title:'El Barquero',text:'Un acertijo clásico: lleva a todos a la otra orilla. En la barca solo cabe el barquero y un pasajero (o dos en el último). Si dejas solos al lobo y la cabra, o a la cabra con la col, alguien se come a alguien. Toca para subir o bajar pasajeros y pulsa Cruzar.',onPlay:reset,hint:'Toca pasajeros y Cruzar'});
window.__g={get state(){return state;},get side(){return side;},get bx(){return bx;},get lv(){return lv;}};
})();
