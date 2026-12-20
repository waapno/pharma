(function(){
  'use strict';
  document.querySelectorAll('[data-year]').forEach(function(el){el.textContent=new Date().getFullYear();});
  function tick(){
    var state=window.PharmaSchedule.getSchedule(new Date());
    document.querySelectorAll('[data-schedule]').forEach(function(el){el.textContent=(state.inWindow?'Právě ve vysílacím okně':'Právě mimo vysílací okno')+' · '+state.time+' Praha';});
  }
  tick();setInterval(tick,30000);
  var toastTimer;
  function toast(message){var el=document.getElementById('toast');el.textContent=message;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(function(){el.classList.remove('visible');},5000);}
  document.querySelectorAll('[data-copy-command]').forEach(function(button){
    button.addEventListener('click',async function(){
      var url=new URL('pharma.html',window.location.href);
      var text='PHARMA — waapnův život bez scénáře. POV, outdoor coop a výzvy s followery. Vysílací okno 7:30–19:30 (Praha), oznámené sidequesty offline. '+(url.protocol==='file:'?'https://waapno.siphcf.eu/pharma':url.href);
      try{
        if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);}
        else{var field=document.createElement('textarea');field.value=text;field.style.position='fixed';field.style.top='0';field.style.opacity='0';document.body.appendChild(field);field.focus();field.select();var copied=document.execCommand('copy');field.remove();button.focus();if(!copied)throw new Error('copy failed');}
        toast(url.protocol==='file:'?'Zkopírováno. Před vložením do bota doplň veřejnou adresu stránky.':'Odpověď pro !pharma zkopírována. Vlož ji do svého chatového bota.');
      }catch(error){window.prompt('Zkopíruj odpověď pro příkaz !pharma:',text);}
    });
  });
})();
