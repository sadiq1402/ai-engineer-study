// Weighted model scorecard with hard-requirement gates, plus a token cost estimator.
// <div class="msc box" data-msc='{"dims":[...],"models":[{"name","scores":[..],"has":{gateKey:bool}}],"gates":[{"key","label","on"}]}'></div>
// <div class="cost box" data-cost='{"req":5000,"inTok":1500,"outTok":400,"inPrice":1,"outPrice":5}'></div>
(function(){
  function el(t,a,h){const e=document.createElement(t);if(a)for(const k in a)e.setAttribute(k,a[k]);if(h!=null)e.innerHTML=h;return e;}
  document.querySelectorAll('[data-msc]').forEach(root=>{
    const cfg=JSON.parse(root.dataset.msc), dims=cfg.dims, models=cfg.models;
    const w=dims.map(d=>d.w==null?3:d.w);
    const gates=cfg.gates.map(g=>({...g,on:!!g.on}));
    const g=el('div',{class:'gates'},'<strong>Hard requirements</strong> (a model that fails one is out, whatever its score):');
    gates.forEach(gt=>{const l=el('label');const c=el('input',{type:'checkbox'});c.checked=gt.on;
      c.addEventListener('change',()=>{gt.on=c.checked;render();});l.append(c,' '+gt.label);g.append(l);});
    root.append(g);
    const t=el('table',{class:'grid'});
    let head='<tr><th>Dimension</th><th>Weight</th>'+models.map(m=>'<th>'+m.name+'</th>').join('')+'</tr>';
    t.innerHTML=head;
    dims.forEach((d,i)=>{
      const tr=el('tr');tr.append(el('td',null,d.name+(d.hint?'<br><small>'+d.hint+'</small>':'')));
      const wc=el('td');const r=el('input',{type:'range',min:0,max:5,step:1,value:w[i],'aria-label':'weight for '+d.name});
      const wv=el('span',{class:'wv'},w[i]);r.addEventListener('input',()=>{w[i]=+r.value;wv.textContent=r.value;render();});
      wc.append(r,wv);tr.append(wc);
      models.forEach(m=>{const c=el('td');const s=el('select',{'aria-label':m.name+' '+d.name});
        for(let v=1;v<=5;v++){const o=el('option',{value:v},v);if(v===m.scores[i])o.selected=true;s.append(o);}
        s.addEventListener('change',()=>{m.scores[i]=+s.value;render();});c.append(s);tr.append(c);});
      t.append(tr);
    });
    root.append(t);
    const out=el('div',{class:'res'});root.append(out);
    function render(){
      const tw=w.reduce((a,b)=>a+b,0)||1;
      const rows=models.map(m=>{
        const fails=gates.filter(gt=>gt.on&&!m.has[gt.key]).map(gt=>gt.label);
        const sc=m.scores.reduce((a,s,i)=>a+s*w[i],0)/tw;
        return {m,sc,fails};});
      const ok=rows.filter(r=>!r.fails.length);
      const best=ok.length?ok.reduce((a,b)=>b.sc>a.sc?b:a):null;
      out.innerHTML=rows.map(r=>{
        const pct=(r.sc/5*100).toFixed(0);
        return '<div class="bar'+(r===best?' pick':'')+(r.fails.length?' out':'')+'"><span class="lbl">'+r.m.name+'</span><span class="track"><span class="fill" style="width:'+pct+'%"></span></span><span class="pct">'+r.sc.toFixed(2)+'</span></div>'+
          (r.fails.length?'<div class="gate-fail">Gated out: '+r.fails.join(', ')+'</div>':'');
      }).join('')+'<p class="verdict">'+(best?'Pick to test first: <strong>'+best.m.name+'</strong> (weighted score out of 5).':'No model passes every hard requirement. Relax a gate or widen the shortlist.')+'</p>';
    }
    render();
  });
  document.querySelectorAll('[data-cost]').forEach(root=>{
    const c=JSON.parse(root.dataset.cost);
    const f=[['req','Requests per day'],['inTok','Input tokens per request'],['outTok','Output tokens per request'],['inPrice','Input price ($ per 1M tokens)'],['outPrice','Output price ($ per 1M tokens)']];
    const form=el('div',{class:'fields'});
    f.forEach(([k,lab])=>{const l=el('label',null,'<span>'+lab+'</span>');const i=el('input',{type:'number',min:0,step:'any',value:c[k]});
      i.addEventListener('input',()=>{c[k]=+i.value||0;render();});l.append(i);form.append(l);});
    root.append(form);const out=el('div',{class:'res'});root.append(out);
    const fmt=n=>'$'+n.toLocaleString(undefined,{maximumFractionDigits:n<10?2:0});
    function render(){
      const inC=c.req*c.inTok*c.inPrice/1e6, outC=c.req*c.outTok*c.outPrice/1e6, d=inC+outC;
      out.innerHTML='<div>Per day: <strong>'+fmt(d)+'</strong> (input '+fmt(inC)+' + output '+fmt(outC)+')</div>'+
        '<div>Per 30-day month: <strong>'+fmt(d*30)+'</strong></div>'+
        '<div>Per request: '+(c.req?fmt(d/c.req*1000)+' per 1,000 requests':'n/a')+'</div>';
    }
    render();
  });
})();
