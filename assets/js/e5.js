/* Filtre commun au tableau et aux fiches ; sans serveur. */
(function(){
  'use strict';
  var filter=document.getElementById('skill-filter');
  if(!filter)return;
  var rows=Array.from(document.querySelectorAll('.matrix tbody tr'));
  var cards=Array.from(document.querySelectorAll('.real-card[data-skills]'));
  function update(){
    var selected=filter.value;
    function matches(el){return selected==='all'||el.dataset.skills.split(' ').includes(selected);}
    rows.concat(cards).forEach(function(el){el.hidden=!matches(el);});
    var n=rows.filter(matches).length;
    document.getElementById('filter-count').textContent=n+' réalisation'+(n===1?'':'s');
    document.getElementById('no-results').hidden=n!==0;
  }
  filter.addEventListener('change',update);
  function revealHash(){var el=document.getElementById(location.hash.slice(1));if(el&&el.hidden){filter.value='all';update();el.scrollIntoView();}}
  window.addEventListener('hashchange',revealHash);
  document.getElementById('print-matrix').addEventListener('click',function(){
    document.body.classList.add('print-matrix'); window.print(); document.body.classList.remove('print-matrix');
  });
  window.addEventListener('afterprint',function(){document.body.classList.remove('print-matrix');});
  update();revealHash();
})();
