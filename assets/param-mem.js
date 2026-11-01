// <div class="pmem box" data-pmem></div>
document.querySelectorAll('[data-pmem]').forEach(root=>{
  const presets={"Dense 8B":[8,8],"Dense 70B":[70,70],"Dense 405B":[405,405],"Mixtral 8x7B (MoE)":[46.7,12.9]};
  const prec={"FP32 (4 bytes)":4,"BF16 / FP16 (2 bytes)":2,"INT8 (1 byte)":1,"INT4 (0.5 byte)":0.5};
  root.innerHTML=`<div class="ctrl"><span>Model:</span><span class="pre"></span></div>
<div class="ctrl"><label>Total params (B) <input type="number" class="tot" min="0.1" step="0.1"></label>
<label>Active params (B) <input type="number" class="act" min="0.1" step="0.1"></label></div>
<div class="ctrl"><label>Precision <select class="prec"></select></label></div>
<div class="res"></div>`;
  const tot=root.querySelector('.tot'),act=root.querySelector('.act'),sel=root.querySelector('.prec'),res=root.querySelector('.res');
  Object.keys(prec).forEach(k=>sel.add(new Option(k,prec[k])));sel.value=2;
  Object.entries(presets).forEach(([k,[t,a]])=>{const b=document.createElement('button');b.className='ghost';b.textContent=k;
    b.onclick=()=>{tot.value=t;act.value=a;draw()};root.querySelector('.pre').append(b)});
  const gpus=[["Laptop / 16 GB",16],["24 GB GPU",24],["80 GB GPU",80],["8 × 80 GB node",640]];
  function draw(){
    const t=Math.max(+tot.value||0,0.1),a=Math.min(Math.max(+act.value||t,0.1),t),by=+sel.value,gb=t*by;
    const fits=gpus.map(([n,c])=>`<span class="${gb<=c*0.8?'fit':'nofit'}">${gb<=c*0.8?'✓':'✗'} ${n}</span>`).join(' ');
    res.innerHTML=`<div class="big">${gb.toFixed(gb<10?1:0)} GB <small>just to hold the weights</small></div>
<div class="bar"><span class="lbl">memory</span><span class="track"><span class="fill" style="width:${Math.min(100,gb/8.1)}%;display:block"></span></span><span class="pct">total</span></div>
<div class="bar pick"><span class="lbl">compute/token</span><span class="track"><span class="fill" style="width:${Math.min(100,a*by/8.1)}%;display:block"></span></span><span class="pct">active</span></div>
<p class="fits">${fits}</p>
<p class="note">${a<t?`MoE: you must <em>store</em> all ${t}B params but each token only <em>runs through</em> ~${a}B (${Math.round(100*a/t)}%). Memory is priced like a ${t}B model; speed per token is closer to a ${a}B one.`:`Dense: every token uses all ${t}B params, so memory and per-token compute scale together.`} Real serving needs extra room for the KV cache and activations (✓ assumes weights use ≤80% of memory).</p>`;
  }
  [tot,act,sel].forEach(e=>e.addEventListener('input',draw));
  tot.value=8;act.value=8;draw();
});
