/* Прогресс чекбоксов страниц блоков: localStorage per-page + индикатор выполнения */
(function(){
  var KEY = 'blocksProgress';
  var PAGE = location.pathname.split('/').pop() || 'r2-blocks.html';
  function load(){ try{ return JSON.parse(localStorage.getItem(KEY)||'{}')[PAGE]||{}; }catch(e){ return {}; } }
  function save(st){ var a={}; try{ a=JSON.parse(localStorage.getItem(KEY)||'{}'); }catch(e){} a[PAGE]=st; localStorage.setItem(KEY, JSON.stringify(a)); }
  var st = load();
  var boxes=[].slice.call(document.querySelectorAll('.chk input[type="checkbox"]'));
  var ids=[];
  boxes.forEach(function(b,i){ var id='c'+(i+1); ids.push(id);
    if(st[id]) b.checked=true;
    b.addEventListener('change',function(){ st[id]=b.checked; save(st); bar(); });
  });
  function bar(){
    var n=0; boxes.forEach(function(b){ if(b.checked) n++; });
    var el=document.getElementById('progbar'); if(!el) return;
    var pct=boxes.length?Math.round(n/boxes.length*100):0;
    el.innerHTML='Отмечено: <b>'+n+'</b> из '+boxes.length+
      ' <span style="display:inline-block;width:110px;height:8px;background:var(--border);border-radius:4px;vertical-align:middle;margin:0 6px">'+
      '<span style="display:block;height:100%;width:'+pct+'%;background:#d9480f;border-radius:4px"></span></span>'+pct+'%';
  }
  bar();
})();