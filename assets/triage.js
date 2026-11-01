// <div class="triage box" data-triage='[{"t":"task","a":0-3,"why":"..."}]' data-levels='["Off","Low","Medium","High"]'></div>
document.querySelectorAll('[data-triage]').forEach(box=>{
  const items=JSON.parse(box.dataset.triage);
  const levels=box.dataset.levels?JSON.parse(box.dataset.levels):['Off','Low','Medium','High'];
  let right=0,answered=0;
  const score=document.createElement('div');score.className='score';
  items.forEach(it=>{
    const row=document.createElement('div');row.className='item';
    const p=document.createElement('p');p.textContent=it.t;row.appendChild(p);
    const btns=document.createElement('div');
    const fb=document.createElement('div');fb.className='fb';
    levels.forEach((lv,i)=>{
      const b=document.createElement('button');b.className='ghost';b.textContent=lv;
      b.addEventListener('click',()=>{
        if(row.classList.contains('done'))return;
        row.classList.add('done');answered++;
        const d=Math.abs(i-it.a);
        btns.children[it.a].classList.add('ok');
        if(d)b.classList.add(d===1?'close':'bad');else right++;
        fb.textContent=(d===0?'Spot on. ':d===1?'Close, one step off. ':'Not quite. ')+'Best: '+levels[it.a]+'. '+it.why;
        score.textContent=answered+'/'+items.length+' triaged · '+right+' exact';
      });
      btns.appendChild(b);
    });
    row.appendChild(btns);row.appendChild(fb);box.appendChild(row);
  });
  score.textContent='0/'+items.length+' triaged';box.appendChild(score);
});
