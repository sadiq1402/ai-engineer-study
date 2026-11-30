// Design practice widgets. Timer: <div class="dtimer box" data-phases='[["Name",minutes],...]'></div>
// Rubric: <div class="drubric box" data-items='[{"t":"Criterion","d":"What a 2 looks like"}]' data-bands='[[0,"verdict"],[10,"verdict"]]'></div>
(function(){
var st=document.createElement('style');
st.textContent='.dtimer .clock{font:600 2.2rem "JetBrains Mono",monospace;margin:.2rem 0}'+
'.dtimer .ph{display:flex;flex-wrap:wrap;gap:.3rem;margin:.6rem 0}'+
'.dtimer .ph span{font:.78rem "JetBrains Mono",monospace;border:1px solid var(--rule);border-radius:4px;padding:.2rem .5rem;color:var(--muted)}'+
'.dtimer .ph span.on{border-color:var(--accent);color:var(--accent);font-weight:600}'+
'.dtimer .ph span.past{text-decoration:line-through;opacity:.6}'+
'.dtimer .msg{font-size:.9rem;color:var(--muted);min-height:1.4rem}'+
'.drubric .it{border-top:1px solid var(--rule);padding:.6rem 0}'+
'.drubric .it b{font-weight:600}.drubric .it small{display:block;color:var(--muted);font-size:.82rem;margin:.1rem 0 .3rem}'+
'.drubric .it label{display:inline-block;margin-right:1rem;font:.85rem "JetBrains Mono",monospace;cursor:pointer}'+
'.drubric .tot{font:600 1rem "JetBrains Mono",monospace;border-top:1px solid var(--rule);padding-top:.6rem}'+
'.drubric .vd{font-size:.92rem;color:var(--muted);margin-top:.3rem}';
document.head.appendChild(st);
function two(n){return (n<10?'0':'')+n}
document.querySelectorAll('.dtimer').forEach(function(el){
  var phases=JSON.parse(el.dataset.phases),total=0,ends=[];
  phases.forEach(function(p){total+=p[1]*60;ends.push(total)});
  var left=total,tick=null;
  el.innerHTML='<div class="clock"></div><div class="ph"></div><div class="msg"></div>'+
    '<div class="ctrl"><button data-a="go">Start</button><button class="ghost" data-a="reset">Reset</button></div>';
  var clock=el.querySelector('.clock'),ph=el.querySelector('.ph'),msg=el.querySelector('.msg'),go=el.querySelector('[data-a=go]');
  ph.innerHTML=phases.map(function(p){return '<span>'+p[0]+' '+p[1]+'m</span>'}).join('');
  function render(){
    clock.textContent=two(Math.floor(left/60))+':'+two(left%60);
    var el_=total-left,cur=ends.findIndex(function(e){return el_<e});
    [].forEach.call(ph.children,function(s,i){s.className=cur===-1||i<cur?'past':(i===cur?'on':'')});
    msg.textContent=left===0?'Time. Stop talking, then score yourself below.':(cur>=0&&tick?'Now: '+phases[cur][0]+'. Finish it and move on, even if it feels unfinished.':'');
  }
  function stop(){clearInterval(tick);tick=null;go.textContent='Start'}
  go.onclick=function(){
    if(tick){stop();render();return}
    if(left===0)left=total;
    go.textContent='Pause';
    tick=setInterval(function(){left--;if(left<=0){left=0;stop()}render()},1000);render();
  };
  el.querySelector('[data-a=reset]').onclick=function(){stop();left=total;render()};
  render();
});
document.querySelectorAll('.drubric').forEach(function(el){
  var items=JSON.parse(el.dataset.items),bands=JSON.parse(el.dataset.bands||'[]'),max=items.length*2;
  el.innerHTML=items.map(function(it,i){return '<div class="it"><b>'+(i+1)+'. '+it.t+'</b><small>'+it.d+'</small>'+
    [0,1,2].map(function(v){return '<label><input type="radio" name="r'+i+'-'+Math.random().toString(36).slice(2,6)+'" data-i="'+i+'" value="'+v+'"> '+v+'</label>'}).join('')+'</div>'}).join('')+
    '<div class="tot"></div><div class="vd"></div>';
  var got={};
  function render(){
    var s=0,n=0;for(var k in got){s+=got[k];n++}
    el.querySelector('.tot').textContent='Score: '+s+' / '+max+'  ('+n+' of '+items.length+' rated)';
    var v='';bands.forEach(function(b){if(s>=b[0])v=b[1]});
    el.querySelector('.vd').textContent=n===items.length?v:'Rate every criterion to see the verdict.';
  }
  el.addEventListener('change',function(e){var i=e.target.dataset.i;if(i!==undefined){got[i]=+e.target.value;render()}});
  render();
});
})();
