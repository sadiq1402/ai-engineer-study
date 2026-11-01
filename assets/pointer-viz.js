// <div class="pviz box" data-pointer-viz data-steps='{"arr":[1,3,4], "steps":[{"p":{"L":0,"R":2},"hl":[0,2],"say":"1 + 4 = 5"}]}'></div>
// Step-through array visualiser. Each step: p = named pointers {name: index}, optional hl = [lo, hi] shaded range,
// optional done = [indices] marked as answer, say = caption (HTML allowed). Reusable for two pointers, sliding window, binary search.
document.querySelectorAll('[data-pointer-viz]').forEach(root=>{
  let cfg;try{cfg=JSON.parse(root.dataset.steps);}catch(e){root.textContent='pointer-viz: bad data-steps JSON';return;}
  const arr=cfg.arr||[],steps=cfg.steps||[];let i=0;
  root.innerHTML=`${cfg.title?`<div class="pv-title">${cfg.title}</div>`:''}<div class="pv-row" role="list"></div>
    <p class="pv-say" aria-live="polite"></p>
    <div class="ctrl"><button class="ghost pv-prev">← Prev</button><span class="pv-count"></span><button class="pv-next">Next →</button></div>`;
  const row=root.querySelector('.pv-row'),say=root.querySelector('.pv-say'),cnt=root.querySelector('.pv-count'),
    prev=root.querySelector('.pv-prev'),next=root.querySelector('.pv-next');
  function draw(){
    const s=steps[i]||{},p=s.p||{},hl=s.hl,done=s.done||[];
    row.innerHTML=arr.map((v,k)=>{
      const names=Object.keys(p).filter(n=>p[n]===k);
      const cls=['pv-cell'];if(hl&&k>=hl[0]&&k<=hl[1])cls.push('pv-in');if(hl&&(k<hl[0]||k>hl[1]))cls.push('pv-out');if(done.includes(k))cls.push('pv-done');
      return `<div class="${cls.join(' ')}" role="listitem"><span class="pv-idx">${k}</span><span class="pv-val">${v}</span><span class="pv-ptr">${names.join(' ')||'&nbsp;'}</span></div>`;}).join('');
    say.innerHTML=s.say||'';cnt.textContent=`step ${i+1} / ${steps.length}`;
    prev.disabled=i===0;next.disabled=i>=steps.length-1;
  }
  prev.onclick=()=>{if(i>0){i--;draw();}};next.onclick=()=>{if(i<steps.length-1){i++;draw();}};
  draw();
});
