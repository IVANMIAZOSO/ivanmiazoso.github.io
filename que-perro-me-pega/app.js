
const Q=window.QUIZ; const $=id=>document.getElementById(id);
let i=0, sc={};
function show(){
  if(i>=Q.questions.length) return result();
  const q=Q.questions[i]; $('q-prog').style.width=(i/Q.questions.length*100)+'%';
  $('q-num').textContent='Pregunta '+(i+1)+' de '+Q.questions.length; $('q-text').textContent=q.q;
  const box=$('q-ans'); box.innerHTML='';
  q.a.forEach(([txt,pts])=>{ const b=document.createElement('button'); b.type='button'; b.textContent=txt; b.onclick=()=>{ for(const k in pts) sc[k]=(sc[k]||0)+pts[k]; i++; show(); }; box.appendChild(b); });
  if(i===0) window.siteTrack&&siteTrack('quiz-start');
}
function result(key){
  $('quiz').classList.add('hidden'); $('res').classList.remove('hidden');
  const order=Object.keys(Q.results).sort((a,b)=>(sc[b]||0)-(sc[a]||0));
  key=key||order[0]; const r=Q.results[key]; const alt=Q.results[order[1]];
  $('r-emoji').textContent=r.emoji; $('r-title').textContent=r.title; $('r-desc').innerHTML=r.desc;
  $('r-alt').textContent=alt&&alt!==r?('Tu segunda opción: '+alt.title):'';
  const ul=$('r-links'); ul.innerHTML='';
  (r.amazon||[]).forEach(([lab,q])=>{ const li=document.createElement('li'); const a=document.createElement('a'); a.textContent=lab+' →'; a.dataset.amazon=q;
    const C=window.SITE_CONFIG||{}; let u='https://www.amazon.es/s?k='+encodeURIComponent(q); if(C.amazonTag){u+='&tag='+encodeURIComponent(C.amazonTag); a.rel='sponsored nofollow noopener';} else a.rel='nofollow noopener';
    a.href=u; a.target='_blank'; a.onclick=()=>window.siteTrack&&siteTrack('amazon-'+key); li.appendChild(a); ul.appendChild(li); });
  history.replaceState(null,'','#r='+key); window.siteTrack&&siteTrack('quiz-result-'+key);
  window.scrollTo({top:$('res').offsetTop-10,behavior:'smooth'});
}
$('again').onclick=()=>{ i=0; sc={}; $('res').classList.add('hidden'); $('quiz').classList.remove('hidden'); history.replaceState(null,'',location.pathname); show(); };
$('share').onclick=async()=>{ const t=Q.shareText.replace('{r}',$('r-title').textContent); try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); $('share').textContent='¡Copiado!'; } }catch(e){} window.siteTrack&&siteTrack('share'); };
const m=location.hash.match(/^#r=(\w+)/); if(m && Q.results[m[1]]) result(m[1]); else show();
