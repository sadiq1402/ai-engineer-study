// <div class="classify box" data-classify='[{"title":"..","text":"..","qs":[{"q":"Axis","opts":["A","B"],"answer":0,"why":".."}]}]'></div>
document.querySelectorAll('[data-classify]').forEach(root=>{
  const items=JSON.parse(root.dataset.classify);let idx=0;
  const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;};
  const card=el('div','cl-card'),qs=el('div','cl-qs'),ctrl=el('div','ctrl'),score=el('span','cl-score');
  const prev=el('button','ghost','← prev'),next=el('button','','next →');
  ctrl.append(prev,next,score);root.append(card,qs,ctrl);
  function render(){
    const it=items[idx];let right=0,done=0;
    card.innerHTML='';card.append(el('div','cl-title',`${idx+1}/${items.length} · ${it.title}`),el('div','cl-text',it.text));
    qs.innerHTML='';
    it.qs.forEach(q=>{
      const row=el('div','cl-row'),why=el('div','cl-why',q.why);row.append(el('div','cl-q',q.q));
      const opts=el('div','cl-opts');
      q.opts.forEach((o,i)=>{const b=el('button','ghost',o);b.type='button';b.onclick=()=>{
        if(row.dataset.done)return;row.dataset.done=1;done++;
        opts.children[q.answer].classList.add('ok');if(i!==q.answer)b.classList.add('bad');else right++;
        why.style.display='block';score.textContent=`${right}/${done} on this card`;
      };opts.append(b);});
      row.append(opts,why);qs.append(row);
    });
    score.textContent='';prev.disabled=idx===0;next.disabled=idx===items.length-1;
  }
  prev.onclick=()=>{if(idx>0){idx--;render();}};next.onclick=()=>{if(idx<items.length-1){idx++;render();}};
  render();
});
