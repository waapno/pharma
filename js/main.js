(function(){
  'use strict';
  document.querySelectorAll('[data-year]').forEach(function(el){el.textContent=new Date().getFullYear();});
  function tick(){
    var state=window.PharmaSchedule.getSchedule(new Date());
    document.querySelectorAll('[data-schedule]').forEach(function(el){el.textContent=window.PharmaLanguage.scheduleText(state,window.PharmaLanguage.current());});
  }
  tick();setInterval(tick,30000);
  document.addEventListener('pharma:languagechange',function(){tick();var el=document.getElementById('toast');el.classList.remove('visible');el.textContent='';});
  var toastTimer;
  function toast(message){var el=document.getElementById('toast');el.textContent=message;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(function(){el.classList.remove('visible');},5000);}
  document.querySelectorAll('[data-copy-command]').forEach(function(button){
    button.addEventListener('click',async function(){
      var url=new URL('pharma.html',window.location.href);
      var english=window.PharmaLanguage.current()==='en';
      if(english)url.searchParams.set('lang','en');
      var publicUrl=url.protocol==='file:'?'https://waapno.siphcf.eu/pharma'+(english?'?lang=en':''):url.href;
      var text=window.PharmaLanguage.commandText(publicUrl,english?'en':'cs');
      try{
        if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);}
        else{var field=document.createElement('textarea');field.value=text;field.style.position='fixed';field.style.top='0';field.style.opacity='0';document.body.appendChild(field);field.focus();field.select();var copied=document.execCommand('copy');field.remove();button.focus();if(!copied)throw new Error('copy failed');}
        toast(english?(url.protocol==='file:'?'Copied. Check the public page address before adding this reply to your bot.':'The !pharma reply has been copied. Paste it into your chat bot.'):(url.protocol==='file:'?'Zkopírováno. Před vložením do bota doplň veřejnou adresu stránky.':'Odpověď pro !pharma zkopírována. Vlož ji do svého chatového bota.'));
      }catch(error){window.prompt(english?'Copy the reply for the !pharma command:':'Zkopíruj odpověď pro příkaz !pharma:',text);}
    });
  });
})();
