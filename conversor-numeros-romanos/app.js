
const $=id=>document.getElementById(id);
const MAP=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
function toRoman(n){
  if(!Number.isInteger(n)||n<1||n>3999) return null;
  let r='', steps=[], x=n;
  for(const [v,s] of MAP){
    let c=0; while(x>=v){ r+=s; x-=v; c++; }
    if(c>0) steps.push(s.repeat(c)+' = '+(v*c));
  }
  return {roman:r, steps};
}
function fromRoman(str){
  const s=str.trim().toUpperCase();
  if(!s) return {empty:true};
  if(!/^[IVXLCDM]+$/.test(s)) return {err:'Solo se admiten las letras I, V, X, L, C, D y M.'};
  const val={I:1,V:5,X:10,L:50,C:100,D:500,M:1000};
  let tot=0, i=0;
  while(i<s.length){
    const a=val[s[i]], b=val[s[i+1]]||0;
    if(a<b){ tot+=b-a; i+=2; } else { tot+=a; i++; }
  }
  const canon=toRoman(tot);
  if(!canon||canon.roman!==s) return {err:'No es un número romano canónico (¿querías decir '+(canon?canon.roman:'1–3999')+'?).'};
  return {num:tot, steps:canon.steps};
}
function showArab(){
  const raw=$('arab').value.trim();
  $('res-err').textContent='';
  if(!raw){ $('rom').value=''; $('res-big').textContent='—'; $('res-steps').textContent=''; return; }
  const n=parseInt(raw,10);
  const out=toRoman(n);
  if(!out){ $('res-err').textContent='Introduce un número entero entre 1 y 3.999.'; $('res-big').textContent='—'; $('res-steps').textContent=''; return; }
  $('rom').value=out.roman;
  $('res-lbl').textContent=n.toLocaleString('es-ES')+' en números romanos';
  $('res-big').textContent=out.roman;
  $('res-steps').textContent='Desglose: '+out.steps.join(' + ');
  window.siteTrack&&siteTrack('calc');
}
function showRom(){
  const out=fromRoman($('rom').value);
  $('res-err').textContent='';
  if(out.empty){ $('arab').value=''; $('res-big').textContent='—'; $('res-steps').textContent=''; return; }
  if(out.err){ $('res-err').textContent=out.err; return; }
  $('arab').value=out.num;
  $('res-lbl').textContent=$('rom').value.trim().toUpperCase()+' en número arábigo';
  $('res-big').textContent=out.num.toLocaleString('es-ES');
  $('res-steps').textContent='Desglose: '+out.steps.join(' + ');
  window.siteTrack&&siteTrack('calc');
}
$('arab').addEventListener('input',showArab);
$('rom').addEventListener('input',showRom);
document.querySelectorAll('.ex').forEach(b=>b.onclick=()=>{ $('arab').value=b.dataset.n; showArab(); });
$('copy').onclick=async()=>{ const r=$('rom').value.trim(); if(!r) return; try{ await navigator.clipboard.writeText(r); $('copy').textContent='¡Copiado '+r+'!'; setTimeout(()=>$('copy').textContent='📋 Copiar romano',1600); }catch(e){} };
$('share').onclick=async()=>{ const t='🏛️ '+$('arab').value+' en números romanos es '+$('rom').value+' · Conversor gratis:'; try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); $('share').textContent='¡Copiado!'; } }catch(e){} };
showArab();
