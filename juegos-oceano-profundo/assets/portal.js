(function(){
var q=document.getElementById('q'), tiles=[].slice.call(document.querySelectorAll('#all .tile')), cat='', none=document.getElementById('none');
function f(){ var t=(q.value||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''), n=0;
  tiles.forEach(function(el){ var ok=(!cat||el.dataset.cat===cat)&&(!t||el.dataset.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').indexOf(t)>=0); el.hidden=!ok; if(ok) n++; });
  none.hidden=n>0; }
q.addEventListener('input',f);
[].forEach.call(document.querySelectorAll('.chip'),function(c){ c.onclick=function(){ [].forEach.call(document.querySelectorAll('.chip'),function(o){o.classList.remove('on');}); c.classList.add('on'); cat=c.dataset.c; f(); }; });
try{ var r=JSON.parse(localStorage.getItem('jo-recent')||'[]'); var g=document.getElementById('recentg'), m=0;
  r.forEach(function(s){ var el=tiles.find(function(t){ return t.getAttribute('href')===s+'/'; }); if(el&&m<4){ g.appendChild(el.cloneNode(true)); m++; } });
  if(m) document.getElementById('recent').hidden=false; }catch(e){}
})();