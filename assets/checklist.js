// Persists checkbox state per page in localStorage. Mount: <ul class="plan" data-plan="week-01">…<input type="checkbox" data-k="id">
document.querySelectorAll('[data-plan]').forEach(ul=>{
  const key='teach2:'+ul.dataset.plan;let st={};
  try{st=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
  const boxes=[...ul.querySelectorAll('input[data-k]')];
  const bar=document.querySelector(`[data-progress="${ul.dataset.plan}"]`);
  const upd=()=>{const d=boxes.filter(b=>b.checked).length;if(bar)bar.textContent=`${d} / ${boxes.length} done`;};
  boxes.forEach(b=>{b.checked=!!st[b.dataset.k];b.closest('li').classList.toggle('done',b.checked);
    b.addEventListener('change',()=>{st[b.dataset.k]=b.checked;b.closest('li').classList.toggle('done',b.checked);
      try{localStorage.setItem(key,JSON.stringify(st))}catch(e){}upd();});});
  upd();
});
