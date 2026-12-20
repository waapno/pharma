/* Vysílací okno není skutečný stav kanálu. Všechny časy jsou Europe/Prague. */
(function(root){
  'use strict';
  function getSchedule(date){
    var parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Prague',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(date);
    var hour=Number(parts.find(function(p){return p.type==='hour';}).value);
    var minute=Number(parts.find(function(p){return p.type==='minute';}).value);
    var minutes=hour*60+minute;
    return {inWindow:minutes>=450&&minutes<1170,time:String(hour).padStart(2,'0')+':'+String(minute).padStart(2,'0')};
  }
  root.PharmaSchedule={getSchedule:getSchedule};
  if(typeof module!=='undefined'&&module.exports)module.exports=root.PharmaSchedule;
})(typeof window==='undefined'?globalThis:window);
