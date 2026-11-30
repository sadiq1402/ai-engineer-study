// <div class="classify box" data-trace-review='{"cats":["A","B"],"items":[{"title":"..","text":"<html transcript>","answer":0,"note":"reference note","why":".."}]}'></div>
// The learner writes a free-text failure note first, then picks a category; the reference note and reason appear after.
document.querySelectorAll('[data-trace-review]').forEach(root=>{
  const {cats,items}=JSON.parse(root.dataset.traceReview);let idx=0,right=0;const done=new Set();
  const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;};
  const st=document.createElement('style');
  st.textContent='.tr-line{font:.85rem/1.5 "JetBrains Mono",monospace;margin:.15rem 0}.tr-line b{color:var(--accent)}.tr-meta{color:var(--muted)}'+
    '.tr-note{width:100%;min-height:3.2rem;font:.9rem/1.4 "Source Serif 4",Georgia,serif;background:var(--bg);color:var(--fg);border:1px solid var(--rule);border-radius:4px;padding:.5rem}'+
    '.tr-msg{font-size:.85rem;color:var(--bad);margin-top:.3rem}.tr-ref{display:none;border-left:3px solid var(--ok);padding:.2rem .7rem;margin-top:.6rem;font-size:.9rem}';
  root.append(st);
  const card=el('div','cl-card'),area=el('div','cl-row'),ctrl=el('div','ctrl'),score=el('span','cl-score');
  const prev=el('button','ghost','← prev'),next=el('button','','next →');
  ctrl.append(prev,next,score);root.append(card,area,ctrl);
  function render(){
    const it=items[idx];
    card.innerHTML='';card.append(el('div','cl-title',`Trace ${idx+1} of ${items.length} · ${it.title}`),el('div','cl-text',it.text));
    area.innerHTML='';
    const lock=done.has(idx);
    area.append(el('div','cl-q','1. Your failure note: what is the first thing that went wrong? One sentence, your own words. Write "none" if nothing did.'));
    const ta=el('textarea','tr-note');ta.spellcheck=false;ta.value=it.mine||'';ta.disabled=lock;ta.oninput=()=>{it.mine=ta.value;};area.append(ta);
    area.append(el('div','cl-q','2. Now pick the category that fits your note best.'));
    const opts=el('div','cl-opts'),msg=el('div','tr-msg'),ref=el('div','tr-ref',`<strong>Reference note:</strong> ${it.note}<br><span class="tr-meta">${it.why}</span>`);
    cats.forEach((c,i)=>{const b=el('button','ghost',c);b.type='button';b.disabled=lock&&i!==it.answer&&i!==it.picked;
      b.onclick=()=>{
        if(done.has(idx))return;
        if(!ta.value.trim()){msg.textContent='Write your note first. Choosing a category before you have described the failure is how you stop seeing new ones.';return;}
        done.add(idx);it.picked=i;ta.disabled=true;msg.textContent='';
        opts.children[it.answer].classList.add('ok');if(i!==it.answer)b.classList.add('bad');else right++;
        ref.style.display='block';update();
      };opts.append(b);});
    if(lock){opts.children[it.answer].classList.add('ok');if(it.picked!==it.answer)opts.children[it.picked].classList.add('bad');ref.style.display='block';}
    area.append(opts,msg,ref);
    prev.disabled=idx===0;next.disabled=idx===items.length-1;update();
  }
  function update(){score.textContent=`${right}/${done.size} categories matched · ${done.size}/${items.length} traces reviewed`;}
  prev.onclick=()=>{if(idx>0){idx--;render();}};next.onclick=()=>{if(idx<items.length-1){idx++;render();}};
  render();
});
