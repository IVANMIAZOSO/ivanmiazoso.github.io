
const $=id=>document.getElementById(id);
const f=(x,d)=>x.toLocaleString('es-ES',{maximumFractionDigits:d,minimumFractionDigits:d});
function cls(i){ if(i<18.5)return['Bajo peso','#2b8fd8']; if(i<25)return['Peso normal ✅','#1f9d5c']; if(i<30)return['Sobrepeso','#c98a00']; if(i<35)return['Obesidad grado I','#d64541']; if(i<40)return['Obesidad grado II','#b0302d']; return['Obesidad grado III','#8a1f1d']; }
function calc(){ const p=parseFloat($('peso').value), a=parseFloat($('alt').value)/100;
 if(!(p>0)||!(a>0.5)){ $('imc').textContent='-'; $('cat').textContent=''; $('ideal').textContent=''; return; }
 const i=p/(a*a), c=cls(i); $('imc').textContent=f(i,1); $('cat').textContent=c[0]; $('cat').style.color=c[1];
 const pos=Math.max(0,Math.min(1,(i-15)/25)); $('needle').style.left=(pos*100)+'%';
 const lo=18.5*a*a, hi=24.9*a*a; let t='Peso saludable para '+f(a*100,0)+' cm: entre '+f(lo,1)+' y '+f(hi,1)+' kg.';
 if(p>hi) t+=' Te separan unos '+f(p-hi,1)+' kg del rango normal.'; else if(p<lo) t+=' Estás '+f(lo-p,1)+' kg por debajo del rango normal.';
 $('ideal').textContent=t;
 const w=parseFloat($('cin').value), m=$('sexo').value==='m';
 if(w>0){ const lim1=m?80:94, lim2=m?88:102; $('waist').textContent='Cintura '+f(w,0)+' cm: '+(w>=lim2?'riesgo cardiovascular alto (≥ '+lim2+' cm).':w>=lim1?'riesgo aumentado (≥ '+lim1+' cm).':'dentro de lo recomendado (< '+lim1+' cm).')+' Ratio cintura/altura: '+f(w/(a*100),2)+(w/(a*100)>0.5?' (por encima de 0,5)':' (≤ 0,5, bien)')+'.'; }
 else $('waist').textContent='';
 window.siteTrack&&siteTrack('calc'); }
['peso','alt','cin','sexo'].forEach(id=>$(id).addEventListener('input',calc)); calc();
$('share').onclick=async()=>{ const t='⚖️ Calcula tu IMC y tu peso saludable en 10 segundos:'; try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); $('share').textContent='¡Copiado!'; } }catch(e){} window.siteTrack&&siteTrack('share'); };
