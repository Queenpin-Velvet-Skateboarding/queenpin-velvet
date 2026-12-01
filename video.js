/* Filme zuverlässig abspielen (iPhone: Stromsparmodus, versteckte Ansichten).
   Klappt das Abspielen nicht, wird das Schlussbild gezeigt. */
(function(){
  function ende(v){var n=(v.getAttribute('src')||'').split('/').pop().replace('.mp4','');return 'assets/ende/'+n+'.jpg';}
  function sichtbar(v){return v.getClientRects().length>0;}
  function zeigeEnde(v){if(!v.dataset.ende){v.dataset.ende='1';v.poster=ende(v);try{v.removeAttribute('autoplay');v.pause();}catch(e){}v.style.opacity=1;}}
  function spiel(v){
    if(!sichtbar(v)||v.dataset.ende)return;
    if(v.readyState===0){try{v.load();}catch(e){}}
    var p;try{p=v.play();}catch(e){zeigeEnde(v);return;}
    if(p&&p.catch)p.catch(function(){zeigeEnde(v);});
    var t0=Date.now();
    (function prüf(){if(v.dataset.ende)return;if(v.currentTime>0.05||v.ended)return;if(Date.now()-t0>2500){zeigeEnde(v);return;}setTimeout(prüf,300);})();
  }
  function alle(){document.querySelectorAll('video').forEach(spiel);}
  window.qpVideoStart=spiel;
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',alle);else alle();
  window.addEventListener('hashchange',function(){setTimeout(alle,80);});
  window.addEventListener('popstate',function(){setTimeout(alle,80);});
  document.addEventListener('click',function(){setTimeout(alle,80);},true);
  document.addEventListener('touchstart',function(){document.querySelectorAll('video').forEach(function(v){if(sichtbar(v)&&v.paused&&!v.ended&&!v.dataset.ende)spiel(v);});},{passive:true});
})();
