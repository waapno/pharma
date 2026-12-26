const test=require('node:test');
const assert=require('node:assert/strict');
const {getLanguage,scheduleText,commandText}=require('../js/i18n.js');
test('English is selected only by lang=en; Czech is the default',()=>{
  assert.equal(getLanguage('?lang=en'),'en');
  for(const value of ['', '?lang=cs', '?lang=de', '?lang=EN'])assert.equal(getLanguage(value),'cs');
});
test('English streaming status retains Prague time and does not claim to be live',()=>{
  assert.equal(scheduleText({inWindow:true,time:'07:30'},'en'),'Within the streaming window · 07:30 Prague time');
  assert.equal(scheduleText({inWindow:false,time:'19:30'},'en'),'Outside the streaming window · 19:30 Prague time');
});
test('Czech streaming status is retained',()=>{
  assert.equal(scheduleText({inWindow:true,time:'07:30'},'cs'),'Právě ve vysílacím okně · 07:30 Praha');
});
test('English chat reply keeps the hours, offline exceptions and supplied link',()=>{
  assert.equal(commandText('https://example.org/pharma.html?lang=en','en'),'PHARMA — waapno’s unscripted life. POV streams, outdoor co-op activities and challenges with followers. Streaming window: 07:30–19:30 (Prague time). Offline during announced side quests. https://example.org/pharma.html?lang=en');
});
test('Czech chat reply is retained',()=>{
  assert.equal(commandText('https://example.org/pharma.html','cs'),'PHARMA — waapnův život bez scénáře. POV, outdoor coop a výzvy s followery. Vysílací okno 7:30–19:30 (Praha), oznámené sidequesty offline. https://example.org/pharma.html');
});
