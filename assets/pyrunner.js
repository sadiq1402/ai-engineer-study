// Runs Python in the browser via Pyodide (CPython compiled to WebAssembly).
// <div class="py box" data-py [data-predict] [data-expect="exact stdout"]><textarea>code</textarea></div>
// data-predict: learner types the output they expect before running; compared to real output.
// data-expect: learner edits code until stdout matches.
// Packages a cell imports (e.g. numpy) are fetched before it runs.
(function(){
let pyReady=null;
function loadPy(){
  if(pyReady)return pyReady;
  pyReady=new Promise((res,rej)=>{const s=document.createElement('script');
    s.src='https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
    s.onload=()=>loadPyodide().then(res,rej);s.onerror=()=>rej(new Error('Could not load Pyodide from the CDN.'));
    document.head.appendChild(s);});
  return pyReady;
}
const norm=s=>s.replace(/\r/g,'').split('\n').map(l=>l.trimEnd()).join('\n').trim();
document.querySelectorAll('[data-py]').forEach(el=>{
  const ta=el.querySelector('textarea');ta.spellcheck=false;
  ta.rows=Math.max(3,ta.value.split('\n').length);
  const predict='predict' in el.dataset, expect=el.dataset.expect;
  if(predict){ta.readOnly=true;}
  const bar=document.createElement('div');
  bar.innerHTML=(predict?`<span class="lbl">Your prediction of the printed output (separate lines with " / ")</span><input class="pred" placeholder="e.g. True / [1, 2]">`:'')+
    `<div class="ctrl"><button data-run>${predict?'Lock in and run':expect?'Run and check':'Run'}</button><button class="ghost" data-reset>Reset</button></div>
    <pre class="out">(output appears here)</pre><div class="verdict"></div>`;
  el.appendChild(bar);
  const out=bar.querySelector('.out'),ver=bar.querySelector('.verdict'),orig=ta.value,pred=bar.querySelector('.pred');
  // Tab inserts spaces instead of moving focus
  ta.addEventListener('keydown',e=>{if(e.key==='Tab'&&!ta.readOnly){e.preventDefault();const p=ta.selectionStart;ta.setRangeText('    ',p,ta.selectionEnd,'end');}});
  bar.querySelector('[data-reset]').onclick=()=>{ta.value=orig;out.textContent='(output appears here)';out.classList.remove('err');ver.textContent='';ver.className='verdict';if(pred){pred.value='';pred.disabled=false;}};
  bar.querySelector('[data-run]').onclick=async()=>{
    if(predict&&!pred.value.trim()){ver.textContent='Write a prediction first. Guessing is the point.';ver.className='verdict bad';return;}
    out.textContent='Loading Python… (first run downloads ~10 MB)';out.classList.remove('err');
    let py;try{py=await loadPy();}catch(e){out.textContent=e.message+' Paste the code into pythontutor.com instead.';out.classList.add('err');return;}
    let buf='';py.setStdout({batched:s=>buf+=s+'\n'});py.setStderr({batched:s=>buf+=s+'\n'});
    try{await py.loadPackagesFromImports(ta.value);await py.runPythonAsync(ta.value);out.textContent=buf||'(no output)';}
    catch(e){const m=String(e.message).trim().split('\n');out.textContent=buf+m.slice(m.findIndex(l=>l.startsWith('  File "<exec>"'))).join('\n');out.classList.add('err');}
    const got=norm(buf);
    if(predict){pred.disabled=true;const want=norm(pred.value.split(/\s*\/\s*/).join('\n'));
      const ok=want===got;ver.textContent=ok?'✓ Your mental model matched Python.':'✗ Your prediction differs. Compare it line by line with the real output; the gap is the lesson.';ver.className='verdict '+(ok?'ok':'bad');}
    else if(expect!==undefined){const ok=norm(expect)===got;ver.textContent=ok?'✓ Correct.':'✗ Not yet. Expected:\n'+expect;ver.className='verdict '+(ok?'ok':'bad');ver.style.whiteSpace='pre-wrap';}
  };
});
})();
