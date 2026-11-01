// Toy next-token simulator. Mount: <div class="sim box" data-sim></div>
// The "model" is a hand-written lookup of next-token probabilities keyed on the last two tokens.
(function(){
const M={
 "START":{"The":.55,"A":.3,"Once":.15},
 "The":{" cat":.4," model":.35," sky":.25}, "A":{" cat":.5," model":.5}, "Once":{" upon":1},
 " upon":{" a":1}, " a":{" time":.8," cat":.2}, " time":{",":1}, ",":{" the":.7," a":.3}, " the":{" cat":.5," model":.5},
 " cat":{" sat":.5," slept":.3," is":.2}, " model":{" predicts":.6," is":.4}, " sky":{" is":1},
 " sat":{" on":.85," quietly":.15}, " slept":{".":1}, " quietly":{".":1}, " on":{" the":.6," a":.4},
 " is":{" blue":.35," a":.25," wrong":.2," sure":.2}, " predicts":{" the":.7," a":.3},
 " blue":{".":1}, " wrong":{".":1}, " sure":{".":1}, ".":{"<end>":1}
};
function dist(last,T){const d=M[last]||{"<end>":1};const e=Object.entries(d).map(([k,p])=>[k,Math.pow(p,1/T)]);const s=e.reduce((a,[,v])=>a+v,0);return e.map(([k,v])=>[k,v/s]).sort((a,b)=>b[1]-a[1]);}
document.querySelectorAll('[data-sim]').forEach(el=>{
 el.innerHTML=`<div class="out"></div><div class="dist" style="margin-top:.8rem"></div>
 <div class="ctrl"><button data-a="step">Step: predict → choose → append</button><button class="ghost" data-a="run">Run to end</button><button class="ghost" data-a="reset">Reset</button>
 <label>temperature <input type="range" min="0.05" max="2" step="0.05" value="1"> <span class="t">1.00</span></label></div>
 <div class="side log">Press Step. Each press is one turn of the loop.</div>`;
 let toks=[],T=1;const out=el.querySelector('.out'),dv=el.querySelector('.dist'),log=el.querySelector('.log'),rng=el.querySelector('input'),tl=el.querySelector('.t');
 const last=()=>toks.length?toks[toks.length-1]:"START";
 function draw(pick){out.innerHTML=toks.map((t,i)=>`<span class="${i===toks.length-1&&pick?'new':''}">${t}</span>`).join('')||'<span style="opacity:.5">(empty context)</span>';
  dv.innerHTML=dist(last(),T).map(([k,p])=>`<div class="bar ${k===pick?'pick':''}"><span class="lbl">${JSON.stringify(k)}</span><span class="track"><span class="fill" style="display:block;width:${p*100}%"></span></span><span class="pct">${Math.round(p*100)}%</span></div>`).join('');}
 function step(){if(last()==="<end>")return false;const d=dist(last(),T);let r=Math.random(),pick=d[d.length-1][0];for(const[k,p]of d){if((r-=p)<0){pick=k;break;}}
  const shown=dist(last(),T);toks.push(pick);
  log.textContent=`Predicted ${shown.length} options → chose ${JSON.stringify(pick)} (${Math.round(shown.find(x=>x[0]===pick)[1]*100)}%) → appended. Context is now ${toks.length} tokens.`;
  dv.innerHTML=shown.map(([k,p])=>`<div class="bar ${k===pick?'pick':''}"><span class="lbl">${JSON.stringify(k)}</span><span class="track"><span class="fill" style="display:block;width:${p*100}%"></span></span><span class="pct">${Math.round(p*100)}%</span></div>`).join('');
  out.innerHTML=toks.map((t,i)=>`<span class="${i===toks.length-1?'new':''}">${t}</span>`).join('');return pick!=="<end>";}
 el.addEventListener('click',e=>{const a=e.target.dataset.a;if(a==='step')step();if(a==='run'){while(step());}if(a==='reset'){toks=[];log.textContent='Reset. Press Step.';draw();}});
 rng.addEventListener('input',()=>{T=+rng.value;tl.textContent=T.toFixed(2);if(!toks.length)draw();});
 draw();
});
})();
