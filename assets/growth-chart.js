// <div class="growth box" data-growth-chart data-max="1000" data-n="100"></div>
// SVG chart of operation counts for 1, log n, n, n log n, n² with an n slider and linear/log y-axis toggle.
document.querySelectorAll('[data-growth-chart]').forEach(root=>{
  const NS='http://www.w3.org/2000/svg',W=600,H=300,P={l:52,r:12,t:12,b:30};
  const max=+root.dataset.max||1000;let n=+root.dataset.n||100,logY=false;
  const lg=x=>Math.log2(Math.max(x,1));
  const S=[
    {k:'c1',lbl:'O(1)',f:()=>1},
    {k:'clog',lbl:'O(log n)',f:x=>lg(x)},
    {k:'cn',lbl:'O(n)',f:x=>x},
    {k:'cnlog',lbl:'O(n log n)',f:x=>x*lg(x)},
    {k:'cn2',lbl:'O(n²)',f:x=>x*x}];
  const fmt=v=>v>=1e6?(v/1e6).toFixed(v>=1e7?0:1)+'M':v>=1e4?Math.round(v/1e3)+'k':String(Math.round(v));
  root.innerHTML=`<div class="gc-ctrl"><label>n = <b class="gc-n"></b> <input type="range" min="2" max="${max}" value="${n}" aria-label="n"></label>
    <label><input type="checkbox" class="gc-log"> log-scale y</label></div>
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Operation counts by growth rate"></svg>
    <table class="gc-tab"><tr>${S.map(s=>`<th><span class="gc-key ${s.k}"></span>${s.lbl}</th>`).join('')}</tr><tr class="gc-vals"></tr></table>
    <p class="gc-note"></p>`;
  const svg=root.querySelector('svg'),slider=root.querySelector('input[type=range]'),nOut=root.querySelector('.gc-n'),
    vals=root.querySelector('.gc-vals'),note=root.querySelector('.gc-note');
  const el=(t,a,txt)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;svg.append(e);return e;};
  function draw(){
    svg.innerHTML='';const top=n*n,ymax=logY?Math.log10(top+1):top;
    const X=x=>P.l+(x-1)/(n-1)*(W-P.l-P.r),Y=v=>{const u=logY?Math.log10(v+1):v;return H-P.b-u/ymax*(H-P.t-P.b);};
    const ticks=logY?Array.from({length:Math.floor(ymax)+1},(_,i)=>10**i):[0,top/4,top/2,3*top/4,top];
    ticks.forEach(t=>{const y=Y(t);el('line',{x1:P.l,x2:W-P.r,y1:y,y2:y,class:'gc-grid'});el('text',{x:P.l-6,y:y+4,class:'gc-axis','text-anchor':'end'},fmt(t));});
    el('text',{x:W-P.r,y:H-8,class:'gc-axis','text-anchor':'end'},'n = '+n);el('text',{x:P.l,y:H-8,class:'gc-axis'},'1');
    S.forEach(s=>{let d='';const steps=Math.min(200,n);
      for(let i=0;i<=steps;i++){const x=1+(n-1)*i/steps;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(s.f(x)).toFixed(1);}
      el('path',{d,class:'gc-line '+s.k});});
    nOut.textContent=n;
    vals.innerHTML=S.map(s=>`<td>${fmt(s.f(n))}</td>`).join('');
    note.textContent=`At n = ${n}, the O(n²) loop does ${fmt(n*n)} steps: ${Math.round(n*n/Math.max(1,n*lg(n)))}× the O(n log n) work and ${n}× the O(n) work.`;
  }
  slider.oninput=()=>{n=+slider.value;draw();};
  root.querySelector('.gc-log').onchange=e=>{logY=e.target.checked;draw();};
  draw();
});
