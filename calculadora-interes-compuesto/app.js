
const $=id=>document.getElementById(id);
const eur=x=>x.toLocaleString('es-ES',{style:'currency',currency:'EUR',maximumFractionDigits:0});
function calc(){ const ini=Math.max(0,parseFloat($('ini').value)||0), men=Math.max(0,parseFloat($('men').value)||0);
 const r=(parseFloat($('tin').value)||0)/100/12, n=Math.min(60,Math.max(1,parseInt($('anos').value)||1));
 let cap=ini, rows='';
 for(let y=1;y<=n;y++){ for(let m=0;m<12;m++){ cap=cap*(1+r)+men; } const ap=ini+men*12*y; rows+='<tr><td>'+y+'</td><td>'+eur(ap)+'</td><td>'+eur(Math.max(0,cap-ap))+'</td><td>'+eur(cap)+'</td></tr>'; }
 const ap=ini+men*12*n, it=cap-ap;
 $('fin').textContent=eur(cap); $('desg').textContent='Has aportado '+eur(ap)+' y los intereses suman '+eur(it)+' ('+(cap>0?Math.round(it/cap*100):0)+' % del total).';
 const p=cap>0?Math.max(0,Math.min(100,ap/cap*100)):100; $('b1').style.width=p+'%'; $('b2').style.width=(100-p)+'%';
 $('tabla').querySelector('tbody').innerHTML=rows; window.siteTrack&&siteTrack('calc'); }
['ini','men','tin','anos'].forEach(id=>$(id).addEventListener('input',calc)); calc();
$('share').onclick=async()=>{ const t='📈 Calcula cuánto crece tu ahorro con el interés compuesto:'; try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); $('share').textContent='¡Copiado!'; } }catch(e){} };
