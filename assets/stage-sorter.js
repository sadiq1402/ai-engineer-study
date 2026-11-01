// <div class="sorter" data-stages='["A","B"]' data-items='[{"out":"...","ans":0,"why":"..."}]'></div>
document.querySelectorAll('.sorter').forEach(el=>{
  const stages=JSON.parse(el.dataset.stages), items=JSON.parse(el.dataset.items);
  let score=0, answered=0;
  const tally=document.createElement('div'); tally.className='tally';
  const upd=()=>tally.textContent=`${score} / ${answered} correct · ${items.length-answered} left`;
  items.forEach(it=>{
    const card=document.createElement('div'); card.className='item';
    const out=document.createElement('div'); out.className='out'; out.textContent=it.out; card.appendChild(out);
    const row=document.createElement('div'); row.className='opts';
    const fb=document.createElement('div'); fb.className='fb';
    stages.forEach((s,i)=>{
      const b=document.createElement('button'); b.className='ghost'; b.textContent=s;
      b.addEventListener('click',()=>{
        if(card.classList.contains('done'))return;
        card.classList.add('done'); answered++;
        const ok=i===it.ans; if(ok)score++;
        row.children[it.ans].classList.add('ok'); if(!ok)b.classList.add('bad');
        fb.textContent=(ok?'Correct. ':'Not quite: '+stages[it.ans]+'. ')+it.why; upd();
      });
      row.appendChild(b);
    });
    card.append(row,fb); el.appendChild(card);
  });
  upd(); el.appendChild(tally);
});
