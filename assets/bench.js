// Benchmark matcher: <div data-match='[{"b":"MMLU","a":"...","note":"..."}]'></div>
document.querySelectorAll('[data-match]').forEach(root=>{
  const rows=JSON.parse(root.dataset.match);
  const opts=rows.map(r=>r.a).sort();
  let score=0;const tally=document.createElement('div');tally.className='mstat';
  rows.forEach(r=>{
    const row=document.createElement('div');row.className='mrow';
    const sel=document.createElement('select');
    sel.innerHTML='<option value="">— what does it measure? —</option>'+opts.map(o=>`<option>${o}</option>`).join('');
    const fb=document.createElement('div');fb.className='mfb';
    row.innerHTML=`<strong>${r.b}</strong>`;row.append(sel,fb);root.append(row);
    sel.addEventListener('change',()=>{
      if(row.classList.contains('done')||!sel.value)return;
      const ok=sel.value===r.a;row.classList.add('done',ok?'ok':'bad');sel.disabled=true;
      if(ok)score++;
      fb.textContent=(ok?'Right. ':'It measures: '+r.a+'. ')+r.note;
      tally.textContent=`${score} correct so far`;
    });
  });
  root.append(tally);
});
// Noise demo: <div data-noise></div>
document.querySelectorAll('[data-noise]').forEach(root=>{
  root.innerHTML=`<div class="ctrl"><label>Model A true accuracy <input type="range" min="50" max="95" value="80" data-k="pa"> <span data-v="pa"></span>%</label></div>
<div class="ctrl"><label>Model B true accuracy <input type="range" min="50" max="95" value="82" data-k="pb"> <span data-v="pb"></span>%</label></div>
<div class="ctrl"><label>Questions in your eval <input type="range" min="0" max="4" step="1" value="1" data-k="n"> <span data-v="n"></span></label></div>
<div class="ctrl"><button>Run the eval 200 times</button></div>
<div class="nout"></div>`;
  const N=[20,50,200,1000,5000];
  const $=k=>root.querySelector(`[data-k=${k}]`), out=root.querySelector('.nout');
  const val=()=>({pa:+$('pa').value/100,pb:+$('pb').value/100,n:N[+$('n').value]});
  const label=()=>{const v=val();root.querySelector('[data-v=pa]').textContent=Math.round(v.pa*100);root.querySelector('[data-v=pb]').textContent=Math.round(v.pb*100);root.querySelector('[data-v=n]').textContent=v.n;};
  const acc=(p,n)=>{let c=0;for(let i=0;i<n;i++)if(Math.random()<p)c++;return c/n;};
  const run=()=>{
    const {pa,pb,n}=val();let aWins=0,ties=0;const gaps=[];
    for(let t=0;t<200;t++){const a=acc(pa,n),b=acc(pb,n);if(a>b)aWins++;else if(a===b)ties++;gaps.push(b-a);}
    const ci=1.96*Math.sqrt(pa*(1-pa)/n)*100;
    const bWins=200-aWins-ties;
    out.innerHTML=`<p>With <b>${n}</b> questions, each score is roughly <b>±${ci.toFixed(1)} points</b> (95% interval).</p>
<div class="bar"><span class="lbl">B ranks higher</span><span class="track"><span class="fill" style="width:${bWins/2}%"></span></span><span class="pct">${(bWins/2).toFixed(0)}%</span></div>
<div class="bar pick"><span class="lbl">A ranks higher</span><span class="track"><span class="fill" style="width:${aWins/2}%"></span></span><span class="pct">${(aWins/2).toFixed(0)}%</span></div>
<div class="bar"><span class="lbl">Exact tie</span><span class="track"><span class="fill" style="width:${ties/2}%"></span></span><span class="pct">${(ties/2).toFixed(0)}%</span></div>
<p class="side">${Math.abs(pb-pa)*100<ci?'The true gap is smaller than the noise. A leaderboard ordering here is close to a coin flip.':'The true gap is larger than the noise, so the ranking is mostly stable.'}</p>`;
  };
  root.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{label();run();}));
  root.querySelector('button').addEventListener('click',run);label();run();
});
