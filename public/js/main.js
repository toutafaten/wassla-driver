(function(){
  var d=document, card=d.getElementById('card'), reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1) Store de l'appareil : mis en avant (reflet + halo)
  var ua=navigator.userAgent||'', ios=/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/i.test(ua)&&navigator.maxTouchPoints>1);
  var android=/Android/i.test(ua);
  var pick=ios?'ios':android?'android':null;
  if(pick){var el=d.querySelector('[data-store="'+pick+'"]'); if(el) el.classList.add('rec');}

  // 2) Fond + carte qui suivent doucement le curseur (écrans avec souris uniquement)
  if(!reduce && matchMedia('(hover:hover) and (pointer:fine)').matches){
    var raf=0;
    addEventListener('pointermove',function(e){
      if(raf) return;
      raf=requestAnimationFrame(function(){
        raf=0;
        var x=e.clientX/innerWidth-.5, y=e.clientY/innerHeight-.5;
        d.body.style.setProperty('--mx',x.toFixed(3));
        d.body.style.setProperty('--my',y.toFixed(3));
        card.style.setProperty('--ry',(x*7).toFixed(2)+'deg');
        card.style.setProperty('--rx',(-y*7).toFixed(2)+'deg');
      });
    });
    d.addEventListener('pointerleave',function(){card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg');});
  }

  // 3) Partage : feuille de partage native, sinon copie du lien
  var btn=d.getElementById('share'), toast=d.getElementById('toast'), t;
  btn.addEventListener('click',function(){
    var data={title:d.title,url:location.href};
    if(navigator.share){navigator.share(data).catch(function(){});return;}
    var done=function(){toast.textContent=btn.dataset.copied;toast.classList.add('on');clearTimeout(t);t=setTimeout(function(){toast.classList.remove('on');},2000);};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(location.href).then(done);}
    else{var i=d.createElement('input');i.value=location.href;d.body.appendChild(i);i.select();try{d.execCommand('copy');done();}catch(e){}i.remove();}
  });
})();
