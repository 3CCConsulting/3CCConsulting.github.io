(function(){
  var drops = document.querySelectorAll('.navdrop');
  function closeAll(except){
    drops.forEach(function(d){
      if(d !== except){
        d.classList.remove('open');
        var b = d.querySelector('.drop-toggle');
        if(b) b.setAttribute('aria-expanded','false');
      }
    });
  }
  drops.forEach(function(d){
    var b = d.querySelector('.drop-toggle');
    if(!b) return;
    b.addEventListener('click', function(e){
      e.preventDefault();
      var open = d.classList.toggle('open');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      closeAll(d);
    });
  });
  document.addEventListener('click', function(e){
    if(!e.target.closest('.navdrop')) closeAll(null);
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape') closeAll(null);
  });
})();
