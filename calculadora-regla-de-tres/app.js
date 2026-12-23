
const $=id=>document.getElementById(id);
const n=id=>parseFloat(String($(id).value).replace(',','.'));
const f=x=>Number.isFinite(x)?x.toLocaleString('es-ES',{maximumFractionDigits:4}):'-';
let mode='d';
const EX={d:'Ejemplo: si 3 kg cuestan 4,5 €, ¿cuánto cuestan 10 kg?',i:'Ejemplo: si 3 pintores tardan 4,5 días, ¿cuánto tardan 10 pintores?'};
document.querySelectorAll('.r3-tab').forEach(b=>b.onclick=()=>{ document.querySelectorAll('.r3-tab').forEach(o=>o.classList.toggle('on',o===b)); mode=b.dataset.m; $('simple').hidden=mode==='c'; $('comp').hidden=mode!=='c'; if(EX[mode])$('ex').textContent=EX[mode]; calc(); });
function calc(){ let x,how;
 if(mode!=='c'){ const a=n('a'),b=n('b'),c=n('c');
  if(mode==='d'){ x=b*c/a; how='Directa: X = '+f(b)+' × '+f(c)+' ÷ '+f(a); } else { x=a*b/c; how='Inversa: X = '+f(a)+' × '+f(b)+' ÷ '+f(c); }
  $('x').textContent=f(x); }
 else { const p1=n('p1'),q1=n('q1'),r1=n('r1'),p2=n('p2'),q2=n('q2');
  const k1=$('t1').value==='d'?p2/p1:p1/p2, k2=$('t2').value==='d'?q2/q1:q1/q2; x=r1*k1*k2;
  how='Compuesta: X = '+f(r1)+' × '+($('t1').value==='d'?f(p2)+'/'+f(p1):f(p1)+'/'+f(p2))+' × '+($('t2').value==='d'?f(q2)+'/'+f(q1):f(q1)+'/'+f(q2)); $('rx').textContent=f(x); }
 $('res').textContent=Number.isFinite(x)?'X = '+f(x):'Revisa los datos (no se puede dividir entre 0)'; $('how').textContent=Number.isFinite(x)?how+' = '+f(x):''; window.siteTrack&&siteTrack('calc'); }
document.querySelectorAll('#simple input,#comp input,#comp select').forEach(i=>i.addEventListener('input',calc));
$('b').value='4.5'; calc();
$('share').onclick=async()=>{ const t='➗ Calculadora de regla de tres (directa, inversa y compuesta) con el paso a paso:'; try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); $('share').textContent='¡Copiado!'; } }catch(e){} window.siteTrack&&siteTrack('share'); };
