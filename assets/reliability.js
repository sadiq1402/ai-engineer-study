(function(){
  document.querySelectorAll('[data-rel]').forEach(function(el){
    el.innerHTML='<div class="ctrl"><label>per-step success p <input type="range" min="80" max="99.9" step="0.1" value="95" data-p> <span data-pv></span></label>'+
      '<label>steps n <input type="range" min="1" max="50" step="1" value="10" data-n> <span data-nv></span></label></div>'+
      '<div class="rel-out" data-out></div><div class="rel-grid" data-grid></div>';
    var p=el.querySelector('[data-p]'),n=el.querySelector('[data-n]');
    function f(x){return (x*100).toFixed(1)+'%';}
    function draw(){
      var pv=p.value/100,nv=+n.value,all=Math.pow(pv,nv);
      el.querySelector('[data-pv]').textContent=f(pv);
      el.querySelector('[data-nv]').textContent=nv;
      el.querySelector('[data-out]').innerHTML='End-to-end success: <strong>'+f(all)+'</strong> &nbsp;·&nbsp; about '+Math.round((1-all)*1000)+' of 1,000 student sessions hit at least one failure';
      var g='';for(var i=1;i<=nv;i++){var v=Math.pow(pv,i);g+='<span title="after step '+i+': '+f(v)+'" style="height:'+(v*100)+'%"></span>';}
      el.querySelector('[data-grid]').innerHTML=g;
    }
    p.oninput=n.oninput=draw;draw();
  });
  document.querySelectorAll('[data-diag]').forEach(function(el){
    el.querySelectorAll('.diag-case').forEach(function(c){
      c.querySelectorAll('[data-pick]').forEach(function(sel){
        sel.onchange=function(){
          var ok=sel.value===sel.getAttribute('data-pick');
          sel.classList.toggle('ok',ok);sel.classList.toggle('bad',!ok);
          var all=[].every.call(c.querySelectorAll('[data-pick]'),function(s){return s.classList.contains('ok');});
          c.classList.toggle('done',all);
        };
      });
    });
  });
})();
