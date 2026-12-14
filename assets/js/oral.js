(function(){
  'use strict';
  var display=document.getElementById('oral-timer'), start=document.getElementById('timer-start'), reset=document.getElementById('timer-reset');
  var interval=null, end=0, remaining=120;
  function show(){display.textContent=String(Math.floor(remaining/60)).padStart(2,'0')+':'+String(remaining%60).padStart(2,'0');}
  function stop(){clearInterval(interval);interval=null;start.textContent=remaining===0?'Recommencer':'Reprendre';}
  start.addEventListener('click',function(){if(interval!==null){stop();return;}if(remaining===0)remaining=120;end=Date.now()+remaining*1000;start.textContent='Pause';show();interval=setInterval(function(){remaining=Math.max(0,Math.ceil((end-Date.now())/1000));show();if(!remaining)stop();},200);});
  reset.addEventListener('click',function(){stop();remaining=120;show();start.textContent='Démarrer 2 min';});
})();
