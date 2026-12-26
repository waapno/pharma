/* Language is kept in the page URL, including when the site is opened locally. */
(function(root){
  'use strict';
  function getLanguage(search){return new URLSearchParams(search).get('lang')==='en'?'en':'cs';}
  function scheduleText(state,language){
    return language==='en'
      ?(state.inWindow?'Within the streaming window':'Outside the streaming window')+' · '+state.time+' Prague time'
      :(state.inWindow?'Právě ve vysílacím okně':'Právě mimo vysílací okno')+' · '+state.time+' Praha';
  }
  function commandText(url,language){
    return language==='en'
      ?'PHARMA — waapno’s unscripted life. POV streams, outdoor co-op activities and challenges with followers. Streaming window: 07:30–19:30 (Prague time). Offline during announced side quests. '+url
      :'PHARMA — waapnův život bez scénáře. POV, outdoor coop a výzvy s followery. Vysílací okno 7:30–19:30 (Praha), oznámené sidequesty offline. '+url;
  }
  var api={getLanguage:getLanguage,scheduleText:scheduleText,commandText:commandText};
  root.PharmaLanguage=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  if(typeof document==='undefined')return;
  var language=getLanguage(root.location.search);
  var translations=root.PharmaTranslations;
  var records=[];
  var walker=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT);
  var node;
  while((node=walker.nextNode())){
    if(node.parentElement.closest('script,style,[data-schedule],[data-year],#toast,.language-switch'))continue;
    var key=node.nodeValue.trim();
    if(Object.prototype.hasOwnProperty.call(translations,key))records.push({node:node,original:node.nodeValue,key:key});
  }
  var attributes=[];
  document.querySelectorAll('[alt],[aria-label],meta[name="description"]').forEach(function(el){
    ['alt','aria-label','content'].forEach(function(name){
      var value=el.getAttribute(name);
      if(value&&Object.prototype.hasOwnProperty.call(translations,value))attributes.push({el:el,name:name,original:value});
    });
  });
  var links=[];
  document.querySelectorAll('a[href]').forEach(function(el){
    var href=el.getAttribute('href');
    if(/^(index|pharma|donate)\.html(?:[?#]|$)/.test(href))links.push({el:el,original:href});
  });
  function apply(next,updateUrl){
    language=next==='en'?'en':'cs';
    document.documentElement.lang=language;
    records.forEach(function(record){record.node.nodeValue=language==='en'?record.original.replace(record.key,translations[record.key]):record.original;});
    attributes.forEach(function(record){record.el.setAttribute(record.name,language==='en'?translations[record.original]:record.original);});
    document.querySelectorAll('[data-language]').forEach(function(button){button.setAttribute('aria-pressed',String(button.dataset.language===language));});
    links.forEach(function(record){
      var url=new URL(record.original,root.location.href);
      if(language==='en')url.searchParams.set('lang','en');else url.searchParams.delete('lang');
      record.el.setAttribute('href',url.pathname.substring(url.pathname.lastIndexOf('/')+1)+url.search+url.hash);
    });
    if(updateUrl){
      var current=new URL(root.location.href);
      if(language==='en')current.searchParams.set('lang','en');else current.searchParams.delete('lang');
      try{root.history.replaceState(null,'',current.href);}catch(error){/* Some file viewers restrict history changes; links still retain the choice. */}
    }
    document.dispatchEvent(new CustomEvent('pharma:languagechange',{detail:{language:language}}));
  }
  api.current=function(){return language;};
  document.querySelectorAll('[data-language]').forEach(function(button){button.addEventListener('click',function(){apply(button.dataset.language,true);});});
  root.addEventListener('popstate',function(){apply(getLanguage(root.location.search),false);});
  apply(language,false);
})(typeof window==='undefined'?globalThis:window);
