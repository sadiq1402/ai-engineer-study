// Real BPE tokenizer demo. Mount: <div class="tok box" data-tok data-presets='{"label":"text",...}'></div>
import('https://cdn.jsdelivr.net/npm/gpt-tokenizer/+esm').then(({encode, decode})=>{
const hues=[[255,214,153],[173,216,230],[200,230,180],[240,190,220],[220,210,255]];
document.querySelectorAll('[data-tok]').forEach(el=>{
  const presets=JSON.parse(el.dataset.presets||'{}');
  el.innerHTML=`<textarea spellcheck="false"></textarea>
   <div class="presets">${Object.keys(presets).map(k=>`<button class="ghost" data-p="${k}">${k}</button>`).join('')}
   <button class="ghost" data-ids>show IDs</button></div>
   <div class="stats"></div><div class="chips"></div>`;
  const ta=el.querySelector('textarea'),chips=el.querySelector('.chips'),stats=el.querySelector('.stats');let ids=false;
  function render(){const t=ta.value,toks=encode(t),words=t.trim()?t.trim().split(/\s+/).length:0;
    stats.textContent=`${[...t].length} characters · ${words} words · ${toks.length} tokens · ${words?(toks.length/words).toFixed(2):'–'} tokens/word`;
    chips.innerHTML=toks.map((id,i)=>{const [r,g,b]=hues[i%hues.length];const s=ids?id:decode([id]).replace(/ /g,'␣').replace(/\n/g,'↵');
      return `<span style="background:rgba(${r},${g},${b},.55);color:#111" title="id ${id}">${s.replace(/</g,'&lt;')||'�'}</span>`}).join('');}
  el.addEventListener('click',e=>{if(e.target.dataset.p){ta.value=presets[e.target.dataset.p];render()}if('ids' in e.target.dataset){ids=!ids;render()}});
  ta.addEventListener('input',render);ta.value=Object.values(presets)[0]||'';render();
});
});
