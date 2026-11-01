// <div class="q" data-answer="2"><p>Q</p><label>A</label>...<div class="why">Explain</div></div>
document.querySelectorAll('.q').forEach(q=>{
  const ans=+q.dataset.answer, opts=[...q.querySelectorAll('label')];
  opts.forEach((l,i)=>l.addEventListener('click',()=>{
    if(q.classList.contains('done'))return;
    q.classList.add('done');
    opts[ans].classList.add('ok'); if(i!==ans)l.classList.add('bad');
  }));
});
