// Latency calculator. Mount: <div class="lat box" data-lat data-presets='{"label":[in,out],...}'></div>
(function(){
document.querySelectorAll('[data-lat]').forEach(function(el){
  var presets=JSON.parse(el.dataset.presets||'{}');
  var f=[['in','Input tokens',10,20000,10,2000],['out','Output tokens',1,4000,1,300],['pre','Prefill tok/s',500,20000,100,5000],['dec','Decode tok/s',10,300,5,60],['net','Network + queue ms',0,2000,50,300]];
  el.innerHTML=f.map(function(r){return '<label class="row"><span>'+r[1]+'</span><input type="range" data-k="'+r[0]+'" min="'+r[2]+'" max="'+r[3]+'" step="'+r[4]+'" value="'+r[5]+'"><output></output></label>'}).join('')+
   '<div class="presets">'+Object.keys(presets).map(function(k){return '<button class="ghost" data-p="'+k+'">'+k+'</button>'}).join('')+'</div>'+
   '<div class="tl"><span class="seg net"></span><span class="seg pre"></span><span class="seg dec"></span></div>'+
   '<div class="legend"><span class="k net"></span>network/queue <span class="k pre"></span>prefill <span class="k dec"></span>decode</div><div class="res"></div>';
  var inp={};el.querySelectorAll('input').forEach(function(i){inp[i.dataset.k]=i});
  function s(x){return x<1?Math.round(x*1000)+' ms':x.toFixed(2)+' s'}
  function render(){var v={};for(var k in inp){v[k]=+inp[k].value;inp[k].nextElementSibling.textContent=v[k]}
    var net=v.net/1000,pre=v.in/v.pre,dec=v.out/v.dec,ttft=net+pre,tot=ttft+dec;
    el.querySelector('.seg.net').style.width=(net/tot*100)+'%';el.querySelector('.seg.pre').style.width=(pre/tot*100)+'%';el.querySelector('.seg.dec').style.width=(dec/tot*100)+'%';
    el.querySelector('.res').innerHTML='TTFT <b>'+s(ttft)+'</b> · total <b>'+s(tot)+'</b> · decode is <b>'+Math.round(dec/tot*100)+'%</b> of the wait';}
  el.addEventListener('input',render);
  el.addEventListener('click',function(e){var p=presets[e.target.dataset.p];if(p){inp['in'].value=p[0];inp.out.value=p[1];render()}});
  render();
});
})();
