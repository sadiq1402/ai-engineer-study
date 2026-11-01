// Context budget simulator. Mount: <div class="cb box" data-cb data-window="32000"></div>
document.querySelectorAll('[data-cb]').forEach(el=>{
  const W=+el.dataset.window||32000;
  const parts=[
    {k:'sys',name:'System prompt',unit:'tokens',min:0,max:8000,step:250,v:1500,per:1,c:'#8a6fb0'},
    {k:'turn',name:'Chat turns',unit:'turns (~350 tok each)',min:0,max:80,step:1,v:10,per:350,c:'#4f8fbf'},
    {k:'rag',name:'RAG chunks',unit:'chunks (~800 tok each)',min:0,max:30,step:1,v:5,per:800,c:'#5f9e6e'},
    {k:'tool',name:'Tool outputs',unit:'results (~1500 tok each)',min:0,max:15,step:1,v:1,per:1500,c:'#c9963b'},
    {k:'out',name:'Reserved for answer',unit:'tokens (max_tokens)',min:0,max:8000,step:250,v:2000,per:1,c:'#b5523b'}];
  el.innerHTML=`<div class="cb-win mono">window: ${W.toLocaleString()} tokens (toy size)</div>
   <div class="cb-bar"><div class="cb-fill"></div><div class="cb-limit"></div></div>
   <div class="cb-legend"></div>
   ${parts.map(p=>`<label class="cb-row mono"><span>${p.name}</span><input type="range" min="${p.min}" max="${p.max}" step="${p.step}" value="${p.v}" data-k="${p.k}"><output></output></label>`).join('')}
   <div class="ctrl">When it overflows: <select class="cb-pol"><option value="error">reject (API 400)</option><option value="fifo">drop oldest turns</option><option value="rag">drop RAG chunks first</option></select></div>
   <div class="cb-msg"></div>`;
  const fill=el.querySelector('.cb-fill'),msg=el.querySelector('.cb-msg'),pol=el.querySelector('.cb-pol');
  el.querySelector('.cb-limit').style.left=(100/1.5)+'%';
  function render(){
    const n={};parts.forEach(p=>{const i=el.querySelector(`[data-k=${p.k}]`);n[p.k]=+i.value;
      i.nextElementSibling.textContent=`${i.value} ${p.per>1?'×'+p.per:''}`.trim()});
    let tok=k=>n[k]*parts.find(p=>p.k===k).per, total=()=>parts.reduce((s,p)=>s+tok(p.k),0);
    const before=total();let dropped='',note='';
    if(before>W&&pol.value!=='error'){
      const order=pol.value==='fifo'?['turn','rag']:['rag','turn'];
      for(const k of order){const per=parts.find(p=>p.k===k).per;let d=0;
        while(total()>W&&n[k]>0){n[k]--;d++}
        if(d)dropped+=`${d} ${k==='turn'?'oldest turn(s)':'RAG chunk(s)'}, `}
    }
    const t=total(),scale=W*1.5;
    fill.innerHTML=parts.map(p=>{const w=Math.min(tok(p.k),Math.max(0,scale))/scale*100;
      return w?`<span style="width:${w}%;background:${p.c}" title="${p.name}: ${tok(p.k)} tokens"></span>`:''}).join('');
    el.querySelector('.cb-legend').innerHTML=parts.map(p=>`<span><i style="background:${p.c}"></i>${p.name} ${tok(p.k).toLocaleString()}</span>`).join('');
    const pct=Math.round(t/W*100);
    if(t>W){msg.className='cb-msg bad';msg.textContent=`${t.toLocaleString()} / ${W.toLocaleString()} (${pct}%). Request rejected: "prompt is too long". Nothing is generated.`}
    else if(dropped){msg.className='cb-msg warn';msg.textContent=`Fits after silently dropping ${dropped.slice(0,-2)}. The model never sees them, and won't tell you they're gone.`}
    else if(pct>75){msg.className='cb-msg warn';msg.textContent=`${pct}% full. It fits, but long, noisy context dilutes attention: recall of facts buried in the middle gets worse.`}
    else {msg.className='cb-msg ok';msg.textContent=`${pct}% full. Fits with headroom.`}
  }
  el.addEventListener('input',render);render();
});
