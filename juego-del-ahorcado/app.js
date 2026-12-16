
const $=id=>document.getElementById(id), W=window.WORDS, CN=window.CATS;
const ALPHA='ABCDEFGHIJKLMNÑOPQRSTUVWXYZ', MAX=6;
const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
let cat='dia', word='', catName='', guessed=new Set(), fails=0, over=false, hintUsed=false, last='';
let racha=+(localStorage.getItem('ah-racha')||0), record=+(localStorage.getItem('ah-record')||0);
const dkey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
function dailyWord(){ const all=Object.keys(W).filter(k=>k!=='navidad').flatMap(k=>W[k].map(w=>[w,k])); const d=new Date(); let h=d.getFullYear()*372+d.getMonth()*31+d.getDate(); h=(h*2654435761)>>>0; return all[h%all.length]; }
let trail=[];
function pick(){ if(cat==='dia') return dailyWord(); const keys=cat==='todo'?Object.keys(W):[cat]; const k=keys[Math.floor(Math.random()*keys.length)]; const L=W[k].filter(w=>w!==last); const w=L[Math.floor(Math.random()*L.length)]; return [w,k]; }
function newGame(){ [word,catName]=pick(); last=word; guessed=new Set(); fails=0; over=false; hintUsed=false; trail=[]; $('hint').style.display=cat==='dia'?'none':''; $('msg').textContent=''; $('msg').className='msg'; $('hint').disabled=false; render(); const sv=cat==='dia'&&JSON.parse(localStorage.getItem('ah-dia-'+dkey())||'null'); if(sv){ sv.g.forEach(l=>guessed.add(l)); fails=sv.f; trail=sv.t; over=true; $('msg').textContent=(sv.w?'🎉 Palabra del día acertada':'💀 Hoy no ha podido ser')+'. Vuelve mañana o juega por categorías.'; $('msg').className='msg '+(sv.w?'win':'lose'); render(); } window.siteTrack&&siteTrack('nueva'); }
function letters(){ return [...new Set(plain(word))].filter(c=>c!==' '); }
function render(){
  $('word').innerHTML=[...word].map(c=> c===' ' ? '<span class="sp"></span>' : '<span>'+((guessed.has(plain(c))||over)?c:'')+'</span>').join('');
  [...$('parts').children].forEach((p,i)=>p.style.display=i<fails?'inline':'none');
  $('fallos').textContent=fails; $('cat-name').textContent='Categoría: '+CN[catName].replace(/^\S+\s/,'');
  $('racha').textContent=racha; $('record').textContent=record;
  const kb=$('kb'); kb.innerHTML='';
  [...ALPHA].forEach(l=>{ const b=document.createElement('button'); b.type='button'; b.textContent=l; if(guessed.has(l)){ b.disabled=true; b.className=plain(word).includes(l)?'ok':'ko'; } if(over) b.disabled=true; b.onclick=()=>guess(l); kb.appendChild(b); });
}
function guess(l){ if(over||guessed.has(l)) return; guessed.add(l);
  if(!plain(word).includes(l)) fails++; trail.push(plain(word).includes(l)?'🟩':'🟥');
  if(letters().every(c=>guessed.has(c))){ over=true; racha++; if(racha>record) record=racha; $('msg').textContent='🎉 ¡Bien! La palabra era '+word+'. Racha: '+racha; $('msg').className='msg win'; window.siteTrack&&siteTrack('win'); }
  else if(fails>=MAX){ over=true; racha=0; $('msg').textContent='💀 ¡Ahorcado! La palabra era '+word+'.'; $('msg').className='msg lose'; window.siteTrack&&siteTrack('lose'); }
  if(over&&cat==='dia') localStorage.setItem('ah-dia-'+dkey(),JSON.stringify({g:[...guessed],f:fails,t:trail,w:fails<MAX})); localStorage.setItem('ah-racha',racha); localStorage.setItem('ah-record',record); render(); }
$('hint').onclick=()=>{ if(over) return; const rest=letters().filter(c=>!guessed.has(c)); if(!rest.length) return; if(hintUsed){ $('msg').textContent='Ya has usado la pista en esta palabra.'; return; } hintUsed=true; $('hint').disabled=true; const l=rest[Math.floor(Math.random()*rest.length)]; guess(l); };
$('nueva').onclick=()=>{ if(cat==='dia'){ const b=document.querySelector('#cats [data-v=todo]'); b.click(); return; } newGame(); };
document.querySelectorAll('#cats button').forEach(b=>b.onclick=()=>{ cat=b.dataset.v; document.querySelectorAll('#cats button').forEach(x=>x.classList.toggle('on',x===b)); newGame(); });
document.addEventListener('keydown',e=>{ if(e.target.matches('input,textarea')) return; if(e.key==='Enter'){ $('nueva').click(); return; } const L=e.key.toUpperCase(); if(L.length===1&&(ALPHA.includes(L)||'ÁÉÍÓÚÜ'.includes(L))) guess(plain(L)); });
$('share').onclick=async()=>{ const d=new Date(); const t=(cat==='dia'&&over)?'🎯 Ahorcado del día '+d.getDate()+'/'+(d.getMonth()+1)+': '+(fails<MAX?'acertada con '+fails+' fallo'+(fails===1?'':'s'):'ahorcado 💀')+'\n'+trail.join('')+'\n¿Lo haces mejor?':'🎯 Ahorcado: mi récord de racha es '+record+' palabra'+(record===1?'':'s')+' seguidas. ¿Me superas?';
  try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); $('share').textContent='¡Copiado!'; } }catch(e){} window.siteTrack&&siteTrack('share'); };
newGame();
