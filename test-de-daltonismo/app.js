/* utilidades comunes */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function confetti(cols,n){ if(RM) return; const cv=document.createElement('canvas'); cv.className='tconf'; document.body.appendChild(cv);
  const d=Math.min(devicePixelRatio||1,2); cv.width=innerWidth*d; cv.height=innerHeight*d; const x=cv.getContext('2d'); x.scale(d,d);
  const P=[]; for(let i=0;i<(n||140);i++) P.push({x:innerWidth/2+(Math.random()-.5)*200,y:innerHeight*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*13-4,s:Math.random()*8+5,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:cols[i%cols.length]});
  let t=0; (function f(){ x.clearRect(0,0,innerWidth,innerHeight); P.forEach(p=>{p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore();});
    if(++t<170) requestAnimationFrame(f); else cv.remove(); })(); }
async function shareText(t,btn){ try{ if(navigator.share){ await navigator.share({text:t}); return; } }catch(e){ return; }
  try{ await navigator.clipboard.writeText(t); if(btn){ const o=btn.innerHTML; btn.innerHTML='✅ ¡Copiado!'; setTimeout(()=>btn.innerHTML=o,1800);} }catch(e){ prompt('Copia el texto:',t); } }
function waLink(t){ return 'https://wa.me/?text='+encodeURIComponent(t); }
function rng(seed){ let a=seed>>>0; return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function dayNum(){ const d=new Date(); return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,11,16))/864e5); }
let _ac=null; function beep(f=660,ms=120,type='sine',vol=.08){ try{ _ac=_ac||new (window.AudioContext||window.webkitAudioContext)(); const o=_ac.createOscillator(),g=_ac.createGain(); o.type=type;o.frequency.value=f;g.gain.value=vol;o.connect(g);g.connect(_ac.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,_ac.currentTime+ms/1000);o.stop(_ac.currentTime+ms/1000+.02);}catch(e){} }
function shuffle(a,r=Math.random){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }


(function(){"use strict";
var PLATES=[
  {num:"12",cat:"control",label:"Control",bg:["#5ea39d","#72b8b1","#88c7bf","#4e8f8a"],fg:["#e86f3a","#f28b50","#d95b2b","#f6a468"],seed:101},
  {num:"8",cat:"rg",label:"Rojo-Verde",bg:["#88a956","#9bb866","#739647","#abc47a"],fg:["#d66d52","#e38268","#c75c43","#ec977e"],seed:202},
  {num:"6",cat:"rg",label:"Rojo-Verde",bg:["#c97b5d","#d98e70","#b8694c","#e2a084"],fg:["#7b9e63","#8fb075","#6a8c53","#9fbe86"],seed:303},
  {num:"29",cat:"rg",label:"Rojo-Verde",bg:["#7e9f5e","#92b270","#6d8c4f","#a5c284"],fg:["#d1735a","#e0866e","#be6149","#e89b84"],seed:404},
  {num:"74",cat:"rg",label:"Rojo-Verde",bg:["#98a653","#abb865","#849443","#bac678"],fg:["#c97458","#d8886d","#b66348","#e39a80"],seed:505},
  {num:"45",cat:"rg",label:"Rojo-Verde",bg:["#8ca47a","#9fb58d","#7a9368","#b1c5a1"],fg:["#cf7b6a","#de8f7e","#bc6958","#e7a292"],seed:606},
  {num:"5",cat:"rg",label:"Rojo-Verde",bg:["#c78868","#d69b7c","#b67657","#e0ad91"],fg:["#849b6c","#96ad7e","#738a5b","#a8bd91"],seed:707},
  {num:"97",cat:"rg",label:"Rojo-Verde",bg:["#8a9f58","#9db26a","#778c47","#aec27d"],fg:["#cf6e62","#de8276","#bc5d52","#e7968b"],seed:808},
  {num:"16",cat:"rg",label:"Rojo-Verde",bg:["#9ca268","#afb47b","#898f56","#c0c58f"],fg:["#c47768","#d48b7c","#b16657","#df9e90"],seed:909},
  {num:"3",cat:"by",label:"Azul-Amarillo",bg:["#7b8fc7","#8fa2d6","#687cb5","#a3b4e2"],fg:["#c9b85b","#d8c86f","#b6a54a","#e3d684"],seed:1010},
  {num:"42",cat:"by",label:"Azul-Amarillo",bg:["#6ea8b8","#82b9c8","#5c95a6","#96c9d6"],fg:["#b590c9","#c5a3d7","#a27db7","#d3b6e3"],seed:1111},
  {num:"7",cat:"control",label:"Control",bg:["#6b8f9c","#7fa3b0","#5a7d8a","#93b6c2"],fg:["#e06a3b","#ed8052","#cc582a","#f4976b"],seed:1212}
];
function rng(s){return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function drawPlate(p){
  var cv=document.getElementById("plate"),ctx=cv.getContext("2d"),W=cv.width,H=cv.height,CX=W/2,CY=H/2,R=W*0.46;
  var off=document.createElement("canvas");off.width=W;off.height=H;var octx=off.getContext("2d");
  octx.fillStyle="#000";octx.fillRect(0,0,W,H);octx.fillStyle="#fff";
  octx.font="800 "+(p.num.length>1?156:196)+"px Space Grotesk,Nunito,sans-serif";
  octx.textAlign="center";octx.textBaseline="middle";octx.fillText(p.num,CX,CY+8);
  var mask=octx.getImageData(0,0,W,H).data;
  ctx.clearRect(0,0,W,H);var rand=rng(p.seed),circles=[];
  for(var i=0;i<4800;i++){
    var ang=rand()*Math.PI*2,dist=Math.sqrt(rand())*(R-6),x=CX+Math.cos(ang)*dist,y=CY+Math.sin(ang)*dist,r=3.0+rand()*4.6;
    if(Math.hypot(x-CX,y-CY)+r>R)continue;
    var ok=true;for(var j=0;j<circles.length;j++){var c=circles[j],dx=c[0]-x,dy=c[1]-y,md=c[2]+r+1.5;if(dx*dx+dy*dy<md*md){ok=false;break;}}
    if(ok)circles.push([x,y,r]);
  }
  for(var k=0;k<circles.length;k++){
    var pt=circles[k],ix=Math.max(0,Math.min(W-1,Math.round(pt[0]))),iy=Math.max(0,Math.min(H-1,Math.round(pt[1])));
    var isFg=mask[(iy*W+ix)*4]>120,pal=isFg?p.fg:p.bg;
    ctx.fillStyle=pal[Math.floor(rand()*pal.length)];ctx.beginPath();ctx.arc(pt[0],pt[1],pt[2],0,Math.PI*2);ctx.fill();
  }
}
var idx=0,answers=[],ansInput=document.getElementById("ans"),progTxt=document.getElementById("prog-txt"),progFill=document.getElementById("prog-fill"),catPill=document.getElementById("cat-pill");
function render(){var p=PLATES[idx];progTxt.textContent="Lámina "+(idx+1)+" de "+PLATES.length;progFill.style.width=Math.round(((idx+1)/PLATES.length)*100)+"%";catPill.textContent=p.label;ansInput.value="";drawPlate(p);}
function submit(val){var clean=(val===null?"":String(val).replace(/[^0-9]/g,""));answers.push({plate:PLATES[idx],given:clean,ok:clean===PLATES[idx].num});idx++;if(idx<PLATES.length){render();ansInput.focus();}else showResult();}
function showResult(){
  document.getElementById("quiz-view").classList.add("hidden");document.getElementById("res-view").classList.remove("hidden");
  var totalOk=answers.filter(function(a){return a.ok;}).length;
  var rg=answers.filter(function(a){return a.plate.cat==="rg";}),rgOk=rg.filter(function(a){return a.ok;}).length;
  var by=answers.filter(function(a){return a.plate.cat==="by";}),byOk=by.filter(function(a){return a.ok;}).length;
  var ctrl=answers.filter(function(a){return a.plate.cat==="control";}),ctrlOk=ctrl.filter(function(a){return a.ok;}).length;
  document.getElementById("res-score").textContent=totalOk+"/"+PLATES.length;
  var title="Visión cromática dentro de lo habitual",desc="Has acertado casi todas las láminas en todos los ejes de color. No se aprecian indicios claros de daltonismo en esta prueba orientativa.";
  if(ctrlOk<ctrl.length){title="Comprueba el brillo o la pantalla";desc="Has fallado alguna lámina de control de alto contraste. Revisa que no tengas filtro nocturno ni brillo muy bajo y vuelve a intentarlo.";}
  else if(rgOk<=5&&byOk>=1){title="Posible dificultad en el eje rojo-verde";desc="Has acertado "+rgOk+" de "+rg.length+" láminas rojo-verde. Es el patrón orientativo más frecuente (protanomalía o deuteranomalía). Te recomendamos confirmarlo con un especialista.";}
  else if(byOk===0&&rgOk>=6){title="Posible dificultad en el eje azul-amarillo";desc="Has fallado las láminas del eje azul-amarillo (tritanomalía orientativa). Prueba sin filtro de luz azul y consulta a un optometrista si persiste.";}
  else if(totalOk<10){title="Algunas confusiones leves de color";desc="Has fallado varias láminas. Puede deberse a la calibración de la pantalla o a una discromatopsia leve. Conviene repetir con buena luz o consultar a un especialista.";}
  document.getElementById("res-title").textContent=title;document.getElementById("res-desc").textContent=desc;
  document.getElementById("res-cats").innerHTML='<div class="cat-card"><b>Control (alto contraste)</b><span class="st">'+ctrlOk+'/'+ctrl.length+'</span><small>Verifica calibración de pantalla</small></div><div class="cat-card"><b>Eje Rojo-Verde</b><span class="st">'+rgOk+'/'+rg.length+'</span><small>Protanopía / Deuteranopía</small></div><div class="cat-card"><b>Eje Azul-Amarillo</b><span class="st">'+byOk+'/'+by.length+'</span><small>Tritanopía orientativa</small></div>';
  document.getElementById("res-rev").innerHTML=answers.map(function(a,i){return '<div class="rev-item '+(a.ok?"ok":"ko")+'"><span>#'+(i+1)+' ('+a.plate.num+')</span><b>'+(a.ok?"✓":"✗ "+(a.given||"—"))+'</b></div>';}).join("");
}
document.getElementById("next-btn").onclick=function(){submit(ansInput.value);};
document.getElementById("none-btn").onclick=function(){submit(null);};
document.getElementById("clear-btn").onclick=function(){ansInput.value="";ansInput.focus();};
ansInput.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();submit(ansInput.value);}});
document.getElementById("numpad").addEventListener("click",function(e){var b=e.target.closest("button[data-k]");if(!b)return;if(ansInput.value.length<2)ansInput.value+=b.dataset.k;});
document.getElementById("retry-btn").onclick=function(){idx=0;answers=[];document.getElementById("res-view").classList.add("hidden");document.getElementById("quiz-view").classList.remove("hidden");render();};
document.getElementById("share-btn").onclick=function(){var ok=answers.filter(function(a){return a.ok;}).length;var txt="He sacado "+ok+"/"+PLATES.length+" en el Test de Daltonismo Online 🎨 https://ivanmiazoso.github.io/test-de-daltonismo/";if(navigator.share)navigator.share({title:"Test de daltonismo",text:txt}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(txt).then(function(){document.getElementById("share-btn").textContent="✓ Copiado";setTimeout(function(){document.getElementById("share-btn").textContent="📤 Compartir resultado";},1800);});};
var SIMS={normal:[["Rojo","#e63946"],["Naranja","#f77f00"],["Amarillo","#f4c95d"],["Verde","#2a9d8f"],["Azul","#2563eb"],["Morado","#7c3aed"]],protan:[["Rojo","#6b6333"],["Naranja","#9e8d38"],["Amarillo","#e5d364"],["Verde","#8b8850"],["Azul","#2b62c9"],["Morado","#455fb5"]],deutan:[["Rojo","#927739"],["Naranja","#b3933d"],["Amarillo","#e7d46c"],["Verde","#8f8656"],["Azul","#2a67bf"],["Morado","#5064b0"]],tritan:[["Rojo","#e43d48"],["Naranja","#eb5f6b"],["Amarillo","#f2b6c2"],["Verde","#4497a6"],["Azul","#1e7c8a"],["Morado","#6e5561"]]};
function drawSim(mode){document.getElementById("sim-swatches").innerHTML=SIMS[mode].map(function(x){return '<div class="swatch" style="background:'+x[1]+'">'+x[0]+'</div>';}).join("");}
document.getElementById("sim-tabs").addEventListener("click",function(e){var b=e.target.closest("button[data-sim]");if(!b)return;document.querySelectorAll("#sim-tabs button").forEach(function(x){x.classList.remove("on");});b.classList.add("on");drawSim(b.dataset.sim);});
drawSim("normal");render();
})();
