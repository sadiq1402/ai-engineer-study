// Sampler lab. Mount: <div class="slab box" data-sampler data-prompt="..." data-tokens='[["tok",logit],...]'></div>
// Task picker: <div class="tpick box" data-taskpick data-tasks='[{"task":"...","answer":0,"why":"..."}]'></div>
(function(){
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function shape(toks,T,k,p){
 const t=Math.max(T,0.01), m=Math.max(...toks.map(x=>x[1]));
 let e=toks.map(([w,l])=>({w,v:Math.exp((l-m)/t)}));
 const s=e.reduce((a,x)=>a+x.v,0); e.forEach(x=>x.p=x.v/s);
 e.sort((a,b)=>b.p-a.p);
 let cum=0; e.forEach((x,i)=>{x.keep=i<k && (cum<p || i===0); cum+=x.p;});
 const ks=e.filter(x=>x.keep).reduce((a,x)=>a+x.p,0);
 e.forEach(x=>x.q=x.keep?x.p/ks:0); return e;
}
document.querySelectorAll('[data-sampler]').forEach(el=>{
 const toks=JSON.parse(el.dataset.tokens), n=toks.length;
 el.innerHTML=`<div class="mono prompt">${esc(el.dataset.prompt||'')}<span class="blank">▁▁▁</span></div><div class="dist"></div>
 <div class="ctrl"><label>temperature <input type="range" data-k="T" min="0" max="2" step="0.05" value="1"> <span data-v="T"></span></label>
 <label>top-k <input type="range" data-k="K" min="1" max="${n}" step="1" value="${n}"> <span data-v="K"></span></label>
 <label>top-p <input type="range" data-k="P" min="0.05" max="1" step="0.05" value="1"> <span data-v="P"></span></label></div>
 <div class="ctrl"><button data-a="draw">Sample 20 times</button><button class="ghost" data-a="greedy">Greedy preset</button><button class="ghost" data-a="reset">Reset</button></div>
 <div class="side log">Grey bars are excluded. Bar length is the final probability after renormalising.</div>`;
 const inp=k=>el.querySelector(`[data-k="${k}"]`), log=el.querySelector('.log');
 function cur(){const T=+inp('T').value;return shape(toks,T,+inp('K').value,+inp('P').value).map(x=>T===0?Object.assign(x,{q:0}):x);}
 function render(){
  const T=+inp('T').value, d=cur(); if(T===0){d[0].q=1;}
  el.querySelector('[data-v="T"]').textContent=T===0?'0 (greedy)':T.toFixed(2);
  el.querySelector('[data-v="K"]').textContent=inp('K').value;
  el.querySelector('[data-v="P"]').textContent=(+inp('P').value).toFixed(2);
  el.querySelector('.dist').innerHTML=d.map(x=>`<div class="bar${x.q>0?'':' out'}"><span class="lbl">${esc(x.w)}</span><span class="track"><span class="fill" style="width:${(x.q*100).toFixed(1)}%;display:block"></span></span><span class="pct">${(x.q*100).toFixed(0)}%</span></div>`).join('');
  const live=d.filter(x=>x.q>0).length; log.textContent=`${live} of ${n} tokens can still be picked.`+(live===1?' Output is now deterministic for this step.':'');
  return d;
 }
 el.addEventListener('input',render);
 el.addEventListener('click',e=>{const a=e.target.dataset.a;if(!a)return;
  if(a==='greedy'){inp('T').value=0;render();log.textContent+=' Greedy = always take the top token.';}
  if(a==='reset'){inp('T').value=1;inp('K').value=n;inp('P').value=1;render();}
  if(a==='draw'){const d=render(),c={};for(let i=0;i<20;i++){let r=Math.random(),pick=d[0].w;for(const x of d){if(r<x.q){pick=x.w;break;}r-=x.q;}c[pick]=(c[pick]||0)+1;}
   log.textContent='20 samples: '+Object.entries(c).sort((a,b)=>b[1]-a[1]).map(([w,v])=>`${w.trim()}×${v}`).join(', ');}
 });
 render();
});
document.querySelectorAll('[data-taskpick]').forEach(el=>{
 const tasks=JSON.parse(el.dataset.tasks), opts=['Low (T≈0)','Medium (T≈0.7)','High (T≈1+)'];
 el.innerHTML=tasks.map((t,i)=>`<div class="row" data-i="${i}"><div class="task">${esc(t.task)}</div><div>${opts.map((o,j)=>`<button class="ghost" data-j="${j}">${o}</button>`).join('')}</div><div class="fb"></div></div>`).join('')+'<div class="score mono"></div>';
 let got={};
 el.addEventListener('click',e=>{const j=e.target.dataset.j;if(j===undefined)return;const row=e.target.closest('.row'),t=tasks[+row.dataset.i];
  row.querySelectorAll('button').forEach(b=>b.classList.remove('ok','bad'));
  const ok=+j===t.answer;e.target.classList.add(ok?'ok':'bad');
  row.querySelector('.fb').textContent=(ok?'Yes. ':'Not quite. ')+t.why;
  if(!(row.dataset.i in got))got[row.dataset.i]=ok;
  el.querySelector('.score').textContent=`First-try score: ${Object.values(got).filter(Boolean).length} / ${tasks.length}`;
 });
});
})();
